// The Worker at api.latinedicitur.com: the lexicon's API. So far it does two things. A reader sends a
// correction without an account; it is kept in the site owner's own D1 database, and an agent fetches it
// (scripts/fetch_corrections.py). And the words of a search that found no entry are counted, so that the
// editor knows what the lexicon lacks (scripts/fetch_missed.py).
//
//   GET  /, GET /v1                    what there is
//   POST /v1/corrections               a reader's correction
//   GET  /v1/corrections?status=new    the corrections, oldest first      (bearer token)
//   POST /v1/corrections/:id/status    {"status": "handled"}              (bearer token)
//   POST /v1/missed                    the words of a search that found nothing
//   GET  /v1/missed?since=2026-12-24   those words, the most wanted first (bearer token)
//
// It sets no cookie, writes no log, and keeps no IP address. See README.md.
//
// One module with nothing to build: it is uploaded as it stands. A Worker's other named exports would be
// taken for entry points, so the rules reach worker/test/ as `rules` on the default export.

const PER_SENDER = 20;   // corrections a day from one sender
const PER_DAY = 500;     // corrections a day from everyone, so that a flood cannot fill the database
const PAGE = 200;        // rows in one answer
// Missed searches are sent without a button, so there are more of them: a reader who looks up a whole
// text is within the first limit. They have marks and limits of their own, and never use up a correction.
const MISSED_PER_SENDER = 60, MISSED_PER_DAY = 3000;
const MISSED_KEPT = 365;   // days that a count of missed searches is kept; the nightly job deletes what is older

const HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' };
const answer = (status, body, headers = {}) => Response.json(body, { status, headers: { ...HEADERS, ...headers } });
const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = n => new Date(Date.now() - n * 86400e3).toISOString().slice(0, 10);

// The routes ---------------------------------------------------------------------------------------------
// Method, path (":id" is a number), handler. A handler gets { request, env, url, params, origin }. `cors`
// says which other origins a browser may ask from, route by route: a function of (origin, env); a route
// without it may be asked from none. Something new is a line here and a handler of its own.
const ROUTES = [
  { method: 'GET', path: '/', handler: describe },
  { method: 'GET', path: '/v1', handler: describe },
  { method: 'POST', path: '/v1/corrections', handler: receive, cors: ofTheSite },
  { method: 'GET', path: '/v1/corrections', handler: withToken(list) },
  { method: 'POST', path: '/v1/corrections/:id/status', handler: withToken(mark) },
  { method: 'POST', path: '/v1/missed', handler: miss, cors: ofTheSite },
  { method: 'GET', path: '/v1/missed', handler: withToken(listMissed) }
].map(entry => ({ ...entry, pattern: new RegExp(`^${entry.path.replace(':id', '(?<id>[1-9][0-9]{0,14})')}$`) }));

async function route(request, env) {
  const url = new URL(request.url), given = request.headers.get('Origin');
  const here = ROUTES.filter(entry => entry.pattern.test(url.pathname));
  if (!here.length) return answer(404, { ok: false, error: 'not found' });
  if (request.method === 'OPTIONS') {
    const open = here.filter(entry => entry.cors?.(given, env));
    if (!open.length) return answer(403, { ok: false, error: 'origin' });
    return new Response(null, { status: 204, headers: { ...HEADERS, ...cors(given),
      'Access-Control-Allow-Methods': open.map(entry => entry.method).join(', '), 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
  }
  const found = here.find(entry => entry.method === request.method);
  if (!found) return answer(405, { ok: false, error: 'method' }, { Allow: here.map(entry => entry.method).join(', ') });
  const origin = found.cors?.(given, env) ? given : null;
  const response = await found.handler({ request, env, url, params: found.pattern.exec(url.pathname).groups || {}, origin });
  if (origin) Object.entries(cors(origin)).forEach(([name, value]) => response.headers.set(name, value));
  return response;
}
const cors = origin => ({ 'Access-Control-Allow-Origin': origin, Vary: 'Origin' });

function describe() {
  return answer(200, { name: 'Latīnē dīcitur API', version: 'v1', routes: ROUTES.map(({ method, path }) => `${method} ${path}`) });
}

// The site's own pages only.
function ofTheSite(origin, env) {
  return !!origin && originsOf(env.ALLOWED_ORIGINS).includes(origin);
}

// Corrections --------------------------------------------------------------------------------------------
async function readJson(request) {
  if (!isJson(request.headers.get('Content-Type'))) return { status: 415, error: 'content type' };
  let text;
  try { text = await readBody(request); } catch { return { status: 400, error: 'encoding' }; }
  if (text === null) return { status: 413, error: `more than ${MAX_BODY} bytes` };
  try { return { body: JSON.parse(text) }; } catch { return { status: 400, error: 'json' }; }
}

async function receive({ request, env, origin }) {
  // A browser always says where a POST comes from; what does not say is refused too.
  if (!origin) return answer(403, { ok: false, error: 'origin' });
  const read = await readJson(request);
  if (read.error) return answer(read.status, { ok: false, error: read.error });
  const checked = validateCorrection(read.body, originsOf(env.ALLOWED_ORIGINS));
  if (!checked.ok) return answer(400, { ok: false, error: checked.error });
  // Without the salt a mark could be turned back into an address: better to store nothing.
  if (!env.IP_SALT) throw new Error('IP_SALT is not set');
  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (env.TURNSTILE_SECRET && !(await human(read.body.turnstile, env))) return answer(403, { ok: false, error: 'turnstile' });
  const day = today();
  if (!(await count(env, day, await senderMark(ip, day, env.IP_SALT), PER_SENDER)) || !(await count(env, day, '*', PER_DAY)))
    return answer(429, { ok: false, error: 'too many' });
  const row = checked.value;
  await env.DB.prepare('INSERT INTO corrections (received_at, entry, revision, url, kind, note, contact, lang) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(new Date().toISOString(), row.entry, row.revision, row.url, row.kind, row.note, row.contact, row.lang).run();
  return answer(201, { ok: true });
}

// One more from this sender today; false when there have been enough. One statement, so that requests
// that come together are all counted.
async function count(env, day, who, most) {
  const row = await env.DB.prepare('INSERT INTO senders (day, who, n) VALUES (?, ?, 1) ON CONFLICT (day, who) DO UPDATE SET n = n + 1 WHERE n < ? RETURNING n')
    .bind(day, who, most).first();
  return row !== null;
}

// Cloudflare Turnstile, only when TURNSTILE_SECRET is set. The reader's address is not passed on.
async function human(token, env) {
  if (!token) return false;
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token })
  });
  return response.ok && (await response.json()).success === true;
}

// For the editor's agent: the handler behind the bearer token.
function withToken(handler) {
  return async call => await isBearer(call.request.headers.get('Authorization'), call.env.ADMIN_TOKEN) ? handler(call)
    : answer(401, { ok: false, error: 'token' }, { 'WWW-Authenticate': 'Bearer' });
}

async function list({ url, env }) {
  const status = url.searchParams.get('status') || 'new', after = url.searchParams.get('after') || '0';
  if (!STATUSES.includes(status)) return answer(400, { ok: false, error: 'status' });
  if (!/^[0-9]{1,15}$/.test(after)) return answer(400, { ok: false, error: 'after' });
  const { results } = await env.DB.prepare('SELECT id, received_at, entry, revision, url, kind, note, contact, lang, status FROM corrections WHERE status = ? AND id > ? ORDER BY id LIMIT ?')
    .bind(status, Number(after), PAGE + 1).all();
  return answer(200, { ok: true, corrections: results.slice(0, PAGE), more: results.length > PAGE });
}

async function mark({ request, env, params }) {
  const read = await readJson(request);
  if (read.error) return answer(read.status, { ok: false, error: read.error });
  const status = read.body?.status;
  if (!STATUSES.includes(status)) return answer(400, { ok: false, error: 'status' });
  const row = await env.DB.prepare('UPDATE corrections SET status = ? WHERE id = ? RETURNING id, status').bind(status, Number(params.id)).first();
  return row ? answer(200, { ok: true, ...row }) : answer(404, { ok: false, error: 'not found' });
}

// Missed searches ----------------------------------------------------------------------------------------
// Counts, not requests: a row is the words, a day, and how many times. Nothing says who searched, or when
// in the day, or what else the same reader looked for.
async function miss({ request, env, origin }) {
  if (!origin) return answer(403, { ok: false, error: 'origin' });
  const read = await readJson(request);
  if (read.error) return answer(read.status, { ok: false, error: read.error });
  const checked = validateMissed(read.body);
  if (!checked.ok) return answer(400, { ok: false, error: checked.error });
  if (!env.IP_SALT) throw new Error('IP_SALT is not set');
  const day = today();
  // Another mark than the one the same sender's corrections are counted under, so that not even the
  // counts of one day show that the two came from one place.
  const who = await senderMark(request.headers.get('CF-Connecting-IP') || '', `missed ${day}`, env.IP_SALT);
  if (!(await count(env, day, who, MISSED_PER_SENDER)) || !(await count(env, day, 'missed *', MISSED_PER_DAY)))
    return answer(429, { ok: false, error: 'too many' });
  await env.DB.prepare('INSERT INTO missed (day, words, n) VALUES (?, ?, 1) ON CONFLICT (day, words) DO UPDATE SET n = n + 1')
    .bind(day, checked.value).run();
  return answer(201, { ok: true });
}

async function listMissed({ url, env }) {
  const since = url.searchParams.get('since') || '2026-01-01', skip = url.searchParams.get('skip') || '0';
  if (!/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(since)) return answer(400, { ok: false, error: 'since' });
  if (!/^[0-9]{1,9}$/.test(skip)) return answer(400, { ok: false, error: 'skip' });
  const { results } = await env.DB.prepare('SELECT words, sum(n) AS times, min(day) AS first, max(day) AS last FROM missed WHERE day >= ? GROUP BY words ORDER BY times DESC, words LIMIT ? OFFSET ?')
    .bind(since, PAGE + 1, Number(skip)).all();
  return answer(200, { ok: true, missed: results.slice(0, PAGE), more: results.length > PAGE });
}

// The body of POST /v1/missed: { words } and nothing else.
function validateMissed(body) {
  const no = error => ({ ok: false, error });
  if (body === null || typeof body !== 'object' || Array.isArray(body)) return no('body');
  if (Object.keys(body).some(key => key !== 'words')) return no('fields');
  const words = typeof body.words === 'string' && body.words.length <= 200 ? wordsOf(body.words) : '';
  return words ? { ok: true, value: words } : no('words');
}

// The words of a search as they are counted, or '' for what is not a word or a phrase: 2 to 60 characters,
// Latin letters with their marks, spaces, apostrophes, and hyphens, with two letters at least. A digit, an
// @, a dot, or a slash means an address, a number, or something pasted by mistake. The site asks the same
// before it sends (src/missed.js): the function is the same there to the letter, and a test compares them.
function wordsOf(text) {
  const words = text.normalize('NFC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[‐‑‒–—]/g, '-').replace(/\s+/g, ' ').trim().normalize('NFC');
  const length = [...words].length;
  if (length < 2 || length > 60 || !/\p{L}.*\p{L}/u.test(words)) return '';
  return /^(?:(?=\p{L})\p{Script=Latin}[\u0300-\u036f]{0,2}|[ '-])+$/u.test(words) ? words : '';
}

// The rules of a correction: plain functions with nothing of Cloudflare's in them --------------------------
const KINDS = ['wrong', 'unclear', 'missing', 'other'];
const LANGS = ['en', 'la'];
const STATUSES = ['new', 'handled', 'spam'];
const MAX_BODY = 8 * 1024, MAX_NOTE = 2000, MAX_CONTACT = 200, MAX_ENTRY = 120, MAX_URL = 300;

const FIELDS = new Set(['entry', 'revision', 'url', 'kind', 'note', 'contact', 'lang', 'website', 'turnstile']);
// Control characters have no place in a note; a line break and a tab do.
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g;

// The body of POST /v1/corrections, already parsed. Gives { ok: true, value } with the row to store,
// or { ok: false, error } with a short code that says which field was refused.
function validateCorrection(body, origins) {
  const no = error => ({ ok: false, error });
  if (body === null || typeof body !== 'object' || Array.isArray(body)) return no('body');
  if (Object.keys(body).some(key => !FIELDS.has(key))) return no('fields');
  // The honeypot: a field no reader sees. Whatever fills it in is a machine.
  if (body.website !== undefined && body.website !== '') return no('refused');
  const { entry, revision, url, kind, note = '', contact = '', lang, turnstile } = body;
  if (typeof entry !== 'string' || entry.length > MAX_ENTRY || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry)) return no('entry');
  if (typeof revision !== 'string' || !/^[0-9a-f]{8}$/.test(revision)) return no('revision');
  if (!KINDS.includes(kind)) return no('kind');
  if (!LANGS.includes(lang)) return no('lang');
  if (typeof note !== 'string' || note.length > MAX_NOTE) return no('note');
  if (typeof contact !== 'string' || contact.length > MAX_CONTACT) return no('contact');
  if (turnstile !== undefined && (typeof turnstile !== 'string' || turnstile.length > 2048)) return no('turnstile');
  const page = pageOf(url, origins);
  if (!page) return no('url');
  return { ok: true, value: {
    entry, revision, url: page, kind, lang,
    note: note.replace(/\r\n?/g, '\n').replace(CONTROL, '').trim(),
    contact: contact.replace(/\s+/g, ' ').replace(CONTROL, '').trim()
  } };
}

// A page of the site, without its query and fragment (a search is nobody's business), or null.
function pageOf(text, origins) {
  if (typeof text !== 'string' || text.length > MAX_URL) return null;
  let url;
  try { url = new URL(text); } catch { return null; }
  if (!origins.includes(url.origin) || url.username || url.password) return null;
  return url.origin + url.pathname;
}

const originsOf = text => String(text || '').split(',').map(origin => origin.trim()).filter(Boolean);
const isJson = type => /^application\/json\s*(?:;\s*charset=utf-8\s*)?$/i.test(type || '');

// The body as text, read no further than the limit whatever Content-Length says. Null if it is longer.
async function readBody(request, limit = MAX_BODY) {
  if (Number(request.headers.get('Content-Length')) > limit) return null;
  if (!request.body) return '';
  const reader = request.body.getReader(), chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel().catch(() => {}); return null; }
    chunks.push(value);
  }
  const whole = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) { whole.set(chunk, at); at += chunk.byteLength; }
  return new TextDecoder('utf-8', { fatal: true }).decode(whole);
}

// One household has a whole /64 of IPv6 addresses, so the first four groups stand for the sender.
function senderOf(ip) {
  const text = String(ip || '').toLowerCase();
  if (!text.includes(':')) return text || 'unknown';
  if (/^::ffff:\d+\.\d+\.\d+\.\d+$/.test(text)) return text.slice(7);
  const [head, tail] = text.split('::');
  const left = head ? head.split(':') : [], right = tail ? tail.split(':') : [];
  const groups = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return groups.slice(0, 4).map(group => group.replace(/^0+(?=.)/, '')).join(':') + '::/64';
}

const bytes = text => new TextEncoder().encode(text);
const hex = buffer => [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, '0')).join('');

// The mark of a sender for one day: a keyed hash, so that it cannot be turned back into an address
// without the secret, and the same sender has another mark tomorrow.
async function senderMark(ip, day, salt) {
  const key = await crypto.subtle.importKey('raw', bytes(salt), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, bytes(`${day}\n${senderOf(ip)}`)));
}

// Is this the header "Authorization: Bearer <secret>"? Both sides are hashed first, so that neither the
// place of the first difference nor the length shows in the time taken.
async function isBearer(header, secret) {
  if (!secret) return false;
  const given = /^Bearer (\S+)$/i.exec(header || '')?.[1] || '';
  const [a, b] = await Promise.all([given, secret].map(text => crypto.subtle.digest('SHA-256', bytes(text))));
  if (crypto.subtle.timingSafeEqual) return crypto.subtle.timingSafeEqual(a, b);
  const x = new Uint8Array(a), y = new Uint8Array(b);   // under Node
  let difference = 0;
  for (let i = 0; i < x.length; i += 1) difference |= x[i] ^ y[i];
  return difference === 0;
}

export default {
  async fetch(request, env) {
    try {
      return await route(request, env);
    } catch (error) {
      // The message only: never the request, which holds a reader's words and address.
      console.error(JSON.stringify({ at: 'fetch', error: String(error?.message || error) }));
      return answer(500, { ok: false, error: 'server' });
    }
  },
  async scheduled(event, env) {
    await env.DB.prepare('DELETE FROM senders WHERE day < ?').bind(today()).run();
    await env.DB.prepare('DELETE FROM missed WHERE day < ?').bind(daysAgo(MISSED_KEPT)).run();
  },
  rules: { MAX_BODY, isBearer, isJson, readBody, senderMark, senderOf, validateCorrection, validateMissed, wordsOf }
};
