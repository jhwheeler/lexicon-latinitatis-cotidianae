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
//                                      (&least=3: only what was sent three times or more; &skip=1000)
//
// It sets no cookie, writes no log, and keeps no IP address. See README.md.
//
// One module with nothing to build: it is uploaded as it stands. A Worker's other named exports would be
// taken for entry points, so the rules reach worker/test/ as `rules` on the default export.

// A day's limits: from one sender (an IPv4 address, or a /64 of IPv6, which one household has), from one
// network (a /48, which one customer of a hosting company can have, with 65,536 of those), and from everyone,
// so that a flood cannot fill the database.
const CORRECTIONS = { name: '', sender: 20, network: 60, everyone: 500 };
const PAGE = 200;        // corrections in one answer
// Missed searches are sent without a button, so there are more of them: a reader who looks up a whole
// text is within the first limit. They have marks and limits of their own, and never use up a correction.
const MISSED = { name: 'missed ', sender: 60, network: 180, everyone: 3000 };
const MISSED_PAGE = 1000;  // missed searches in one answer: each answer reads the whole table
const MISSED_KEPT = 365;   // days that a count of missed searches is kept; the nightly job deletes what is older
// Provisional, until Jack rules on it: days that a reader's address is kept after his correction was marked
// handled. The site says the number (CONTACT_KEPT in src/review.js; a test compares them).
const CONTACT_KEPT = 90;

const HEADERS = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' };
const answer = (status, body, headers = {}) => Response.json(body, { status, headers: { ...HEADERS, ...headers } });
const today = () => new Date().toISOString().slice(0, 10);
const before = days => new Date(Date.now() - days * 86400e3).toISOString();
const daysAgo = n => before(n).slice(0, 10);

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
  if (!(await admit(env, ip, CORRECTIONS))) return answer(429, { ok: false, error: 'too many' });
  const row = checked.value;
  // A reader whose answer was lost on the way sends the same again: within a day it is stored once.
  await env.DB.prepare(`INSERT INTO corrections (received_at, entry, revision, url, kind, note, contact, lang) SELECT ?, ?, ?, ?, ?, ?, ?, ?
    WHERE NOT EXISTS (SELECT 1 FROM corrections WHERE entry = ? AND received_at > ? AND revision = ? AND kind = ? AND note = ? AND contact = ?)`)
    .bind(new Date().toISOString(), row.entry, row.revision, row.url, row.kind, row.note, row.contact, row.lang,
      row.entry, before(1), row.revision, row.kind, row.note, row.contact).run();
  return answer(201, { ok: true });
}

// May this sender send one more today? The counts are read first, and nothing is written for whoever is
// refused: so the table has no more rows than were accepted, whatever comes, and a sender who has had enough
// uses up nothing of his network's or of everyone's. Then each is counted.
async function admit(env, ip, limits) {
  const day = today(), marks = [];
  for (const [groups, most] of [[4, limits.sender], ...(isIPv6(ip) ? [[3, limits.network]] : [])])
    // The kind goes into the hash, so that not even the counts of one day show that a correction and a
    // search came from one place.
    marks.push([await senderMark(senderOf(ip, groups), limits.name + day, env.IP_SALT), most]);
  marks.push([`${limits.name}*`, limits.everyone]);
  const { results } = await env.DB.prepare(`SELECT who, n FROM senders WHERE day = ? AND who IN (${marks.map(() => '?').join(', ')})`)
    .bind(day, ...marks.map(([who]) => who)).all();
  if (results.some(({ who, n }) => n >= marks.find(mark => mark[0] === who)[1])) return false;
  for (const [who, most] of marks) if (!(await count(env, day, who, most))) return false;
  return true;
}

// One more under this mark today; false when there have been enough. One statement, so that requests that
// come together are all counted.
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
  const row = await env.DB.prepare("UPDATE corrections SET status = ?1, handled_at = CASE WHEN ?1 = 'new' THEN NULL ELSE COALESCE(handled_at, ?2) END WHERE id = ?3 RETURNING id, status")
    .bind(status, new Date().toISOString(), Number(params.id)).first();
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
  if (!(await admit(env, request.headers.get('CF-Connecting-IP') || '', MISSED))) return answer(429, { ok: false, error: 'too many' });
  await env.DB.prepare('INSERT INTO missed (day, words, n) VALUES (?, ?, 1) ON CONFLICT (day, words) DO UPDATE SET n = n + 1')
    .bind(today(), checked.value).run();
  return answer(201, { ok: true });
}

async function listMissed({ url, env }) {
  const since = url.searchParams.get('since') || '2026-01-01', skip = url.searchParams.get('skip') || '0', least = url.searchParams.get('least') || '1';
  if (!/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(since)) return answer(400, { ok: false, error: 'since' });
  if (!/^[0-9]{1,9}$/.test(skip)) return answer(400, { ok: false, error: 'skip' });
  if (!/^[1-9][0-9]{0,8}$/.test(least)) return answer(400, { ok: false, error: 'least' });
  const { results } = await env.DB.prepare('SELECT words, sum(n) AS times, min(day) AS first, max(day) AS last FROM missed WHERE day >= ? GROUP BY words HAVING sum(n) >= ? ORDER BY times DESC, words LIMIT ? OFFSET ?')
    .bind(since, Number(least), MISSED_PAGE + 1, Number(skip)).all();
  return answer(200, { ok: true, missed: results.slice(0, MISSED_PAGE), more: results.length > MISSED_PAGE });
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
// Control characters have no place in a note, nor has what nobody can see, in which a text could be hidden
// from whoever reads the note (\p{Cf}: tag characters, zero-width signs, changes of direction; and the second
// set of variation selectors). A line break and a tab have.
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\p{Cf}\u{e0100}-\u{e01ef}]/gu;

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

// The addresses in a note, taken out: the rules of scripts/addresses.py, where they are explained, and a
// test holds both to tests/fixtures/addresses.json. Here they are for the night when a reader's address goes.
const AT = '(?:[@＠﹫]|%40)', OPEN = '\\s{0,3}[\\[({<‹]\\s{0,3}', SHUT = '\\s{0,3}[\\])}>›]\\s{0,3}', PLAIN = '[^\\s.\\[({<‹]+';
const EMAIL = [
  `\\S+\\s+${AT}\\s*[^\\s.]+(?:\\.[^\\s.]+)+`,
  `\\S*${AT}\\s+[^\\s.]+(?:\\.[^\\s.]+)+`,
  `(?=\\S*${AT})\\S\\S+`,
  `\\S*${OPEN}at${SHUT}${PLAIN}(?:(?:\\s{0,3}\\.\\s{0,3}|${OPEN}dot${SHUT}|\\s{1,3}dot\\s{1,3})${PLAIN})*`,
  '\\S+\\s+at\\s+[^\\s.]+(?:\\s+dot\\s+[^\\s.]+)+',
  '\\S+\\s+at\\s+(?:[a-z0-9-]+\\.)+(?!html?\\b)[a-z]{2,}\\b'
].map(rule => new RegExp(`(?<!\\S)${rule}`, 'giu'));
const PHONE = /(?:\+|\b00)\s*(?:[0-9][ ()./-]{0,3}){7,}[0-9]|(?<![0-9])\(?(?:[0-9][ ()./-]{0,3}){8,}[0-9]/gu;
const withoutAddresses = text => EMAIL.reduce((left, rule) => left.replace(rule, '[address]'), text).replace(PHONE, '[number]');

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

// One household has a whole /64 of IPv6 addresses, so the first four groups stand for the sender, and the
// first three for his network.
const isIPv6 = ip => ip.includes(':') && !/^::ffff:\d+\.\d+\.\d+\.\d+$/i.test(ip);
function senderOf(ip, wanted = 4) {
  const text = String(ip || '').toLowerCase();
  if (!isIPv6(text)) return text.replace(/^::ffff:/, '') || 'unknown';
  const [head, tail] = text.split('::');
  const left = head ? head.split(':') : [], right = tail ? tail.split(':') : [];
  const groups = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return `${groups.slice(0, wanted).map(group => group.replace(/^0+(?=.)/, '')).join(':')}::/${wanted * 16}`;
}

const bytes = text => new TextEncoder().encode(text);
const hex = buffer => [...new Uint8Array(buffer)].map(byte => byte.toString(16).padStart(2, '0')).join('');

// The mark of a sender for one day: a keyed hash, so that it cannot be turned back into an address
// without the secret, and the same sender has another mark tomorrow.
async function senderMark(sender, day, salt) {
  const key = await crypto.subtle.importKey('raw', bytes(salt), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, bytes(`${day}\n${sender}`)));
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
    await env.DB.prepare("DELETE FROM corrections WHERE status = 'spam'").bind().run();
    // The reader's address goes, from its own column and from the note. The notes are read once: `cleared`.
    const due = "status = 'handled' AND handled_at < ? AND cleared = 0", since = before(CONTACT_KEPT);
    await env.DB.prepare(`UPDATE corrections SET contact = '' WHERE ${due}`).bind(since).run();
    const { results } = await env.DB.prepare(`SELECT id, note FROM corrections WHERE ${due}`).bind(since).all();
    for (const { id, note } of results) {
      const left = withoutAddresses(note);
      if (left !== note) await env.DB.prepare('UPDATE corrections SET note = ?, cleared = 1 WHERE id = ?').bind(left, id).run();
    }
    await env.DB.prepare(`UPDATE corrections SET cleared = 1 WHERE ${due}`).bind(since).run();
  },
  rules: { CONTACT_KEPT, MAX_BODY, isBearer, isJson, readBody, senderMark, senderOf, validateCorrection, validateMissed, withoutAddresses, wordsOf }
};
