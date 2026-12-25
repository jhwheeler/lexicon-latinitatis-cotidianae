// The Worker under Node's own test runner, without Cloudflare: npm run test:worker. The rules are
// plain functions; the routes run against the schema in an SQLite database in memory, behind the few
// methods of D1 that the Worker uses.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from '../src/index.js';

const { CONTACT_KEPT, MAX_BODY, isBearer, isJson, readBody, senderMark, senderOf, validateCorrection, withoutAddresses } = worker.rules;

const SITE = 'https://latinedicitur.com', API = 'https://api.latinedicitur.com';
const good = { entry: 'soap', revision: 'b5539a9e', url: `${SITE}/c/soap.html`, kind: 'wrong', note: 'sāpō', contact: '', lang: 'en', website: '' };
const check = more => validateCorrection({ ...good, ...more }, [SITE]);

test('a correction is taken, cleaned, and stripped of what is not stored', () => {
  assert.deepEqual(check({}), { ok: true, value: { entry: 'soap', revision: 'b5539a9e', url: `${SITE}/c/soap.html`, kind: 'wrong', note: 'sāpō', contact: '', lang: 'en' } });
  const { value } = check({ note: '  one\r\ntwo\u0000\u202e  ', contact: ' a@b.example \n', url: `${SITE}/practice.html?q=x#y` });
  assert.deepEqual([value.note, value.contact, value.url], ['one\ntwo', 'a@b.example', `${SITE}/practice.html`]);
  // What nobody can see goes too: tag characters (here a hidden "hi"), zero-width signs, variation selectors.
  assert.equal(check({ note: 'so\u{e0068}\u{e0069}a\u200bp\u{e0101}\ufeff\u00ad' }).value.note, 'soap');
  const { note, contact, website, ...bare } = good;
  assert.equal(validateCorrection(bare, [SITE]).ok, true, 'the note, the contact, and the honeypot may be left out');
  assert.equal(check({ note: 'x'.repeat(2000), contact: 'x'.repeat(200) }).ok, true);
});

test('everything else is refused, and the answer names the field', () => {
  for (const body of [null, 'text', 7, []]) assert.equal(validateCorrection(body, [SITE]).error, 'body');
  const wrong = {
    entry: [undefined, 1, '', 'Soap', '../etc', 'a--b', '-a', 'a\n', 'x'.repeat(121)],
    revision: [undefined, 'latest', 'B5539A9E', 'b5539a9', 'b5539a9e\n'],
    kind: [undefined, 'ok', 'constructor', ['wrong']],
    lang: [undefined, 'fr'],
    note: [null, 5, 'x'.repeat(2001)],
    contact: [null, {}, 'x'.repeat(201)],
    url: [undefined, 'soap.html', 'javascript:alert(1)', 'http://latinedicitur.com/', 'https://latinedicitur.com.evil.example/', 'https://me:pw@latinedicitur.com/', `${SITE}/${'x'.repeat(300)}`],
    turnstile: [5, 'x'.repeat(2049)]
  };
  for (const [field, values] of Object.entries(wrong))
    for (const value of values) assert.equal(check({ [field]: value }).error, field, `${field}: ${JSON.stringify(value)}`);
  assert.equal(check({ status: 'handled' }).error, 'fields');
  for (const website of ['http://spam.example', 1, null]) assert.equal(check({ website }).error, 'refused');
});

test('the content type and the size of the body', async () => {
  assert.deepEqual(['application/json', 'application/json; charset=utf-8', 'text/plain', 'application/jsonp', '', null].map(isJson), [true, true, false, false, false, false]);
  const request = body => new Request(SITE, { method: 'POST', body, duplex: 'half' });
  assert.equal((await readBody(request('x'.repeat(MAX_BODY)))).length, MAX_BODY);
  assert.equal(await readBody(request('x'.repeat(MAX_BODY + 1))), null);
  // A stream without a length is stopped at the limit too.
  let sent = 0;
  const endless = new ReadableStream({ pull(controller) { sent += 1; controller.enqueue(new Uint8Array(1024)); } });
  assert.equal(await readBody(request(endless)), null);
  assert.ok(sent < 20);
});

test('a sender is a keyed mark for one day, never an address', async () => {
  assert.equal(senderOf('203.0.113.9'), '203.0.113.9');
  assert.equal(senderOf('::ffff:203.0.113.9'), '203.0.113.9');
  assert.equal(senderOf('2001:0DB8:1:2:3:4:5:6'), '2001:db8:1:2::/64');
  assert.equal(senderOf('2001:db8:1:2::9'), '2001:db8:1:2::/64');
  assert.equal(senderOf('2001:db8::1'), '2001:db8:0:0::/64');
  assert.equal(senderOf('2001:0DB8:1:2:3:4:5:6', 3), '2001:db8:1::/48');
  assert.equal(senderOf('2001:db8::1', 3), '2001:db8:0::/48');
  assert.equal(senderOf(''), 'unknown');
  const mark = await senderMark('203.0.113.9', '2026-12-23', 'salt');
  assert.match(mark, /^[0-9a-f]{64}$/);
  assert.equal(await senderMark('203.0.113.9', '2026-12-23', 'salt'), mark);
  for (const other of [['203.0.113.8', '2026-12-23', 'salt'], ['203.0.113.9', '2026-12-24', 'salt'], ['203.0.113.9', '2026-12-23', 'pepper']])
    assert.notEqual(await senderMark(...other), mark);
});

test('the bearer token', async () => {
  assert.equal(await isBearer('Bearer secret', 'secret'), true);
  for (const header of [null, '', 'secret', 'Basic secret', 'Bearer', 'Bearer secre', 'Bearer secret2', 'Bearer Secret']) assert.equal(await isBearer(header, 'secret'), false);
  // A Worker without its secret lets nobody in.
  for (const secret of [undefined, '']) assert.equal(await isBearer('Bearer ', secret), false);
});

// The routes ---------------------------------------------------------------------------------------------
function setUp(more = {}) {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf-8'));
  const DB = { prepare: sql => ({ bind: (...values) => {
    const statement = db.prepare(sql);
    return { first: async () => statement.get(...values) ?? null, all: async () => ({ results: statement.all(...values) }), run: async () => statement.run(...values) };
  } }) };
  const env = { DB, ADMIN_TOKEN: 'admin', IP_SALT: 'salt', ALLOWED_ORIGINS: `${SITE},https://www.latinedicitur.com`, ...more };
  const call = (path, options = {}) => worker.fetch(new Request(API + path, options), env);
  const post = (body, headers = {}) => call('/v1/corrections', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', Origin: SITE, 'CF-Connecting-IP': '203.0.113.9', ...headers } });
  const admin = (path, options = {}) => call(path, { ...options, headers: { Authorization: 'Bearer admin', 'Content-Type': 'application/json' } });
  return { db, env, call, post, admin };
}

test('a correction is stored as text, with no address anywhere and no cookie', async () => {
  const { db, post } = setUp();
  const note = "'); DROP TABLE corrections; --";
  const response = await post({ ...good, note, contact: 'a@b.example' });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(response.headers.get('Set-Cookie'), null);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), SITE);
  const [row] = db.prepare('SELECT * FROM corrections').all();
  assert.match(row.received_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/);
  assert.deepEqual({ ...row, received_at: '' }, { id: 1, received_at: '', entry: 'soap', revision: 'b5539a9e', url: `${SITE}/c/soap.html`, kind: 'wrong', note, contact: 'a@b.example', lang: 'en', status: 'new', handled_at: null, cleared: 0 });
  assert.doesNotMatch(JSON.stringify([row, db.prepare('SELECT * FROM senders').all()]), /203\.0\.113/);
});

test('what is refused is not stored', async () => {
  const { db, post, call } = setUp();
  const refused = [
    [403, await post(good, { Origin: 'https://evil.example' })], [403, await post(good, { Origin: 'null' })],
    [403, await call('/v1/corrections', { method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json' } })],
    [415, await post(good, { 'Content-Type': 'text/plain' })], [413, await post({ ...good, note: 'x'.repeat(9000) })],
    [400, await post('{')], [400, await post({ ...good, website: 'x' })], [400, await post({ ...good, kind: 'ok' })],
    [405, await call('/v1/corrections', { method: 'DELETE' })], [404, await call('/v2')], [404, await call('/v1/entries/soap')], [404, await call('/corrections')], [404, await call('/v1/corrections/0/status', { method: 'POST' })]
  ];
  for (const [status, response] of refused) { assert.equal(response.status, status); assert.equal((await response.json()).ok, false); }
  assert.equal(db.prepare('SELECT count(*) AS n FROM corrections').get().n, 0);
  assert.equal(db.prepare('SELECT count(*) AS n FROM senders').get().n, 0);
});

test('the browser is told that the site’s pages, and no others, may send', async () => {
  const { call, post } = setUp();
  for (const origin of [SITE, 'https://www.latinedicitur.com']) {
    const asked = await call('/v1/corrections', { method: 'OPTIONS', headers: { Origin: origin } });
    assert.equal(asked.status, 204);
    const said = name => asked.headers.get(`Access-Control-Allow-${name}`);
    assert.deepEqual([said('Origin'), said('Methods'), said('Headers'), said('Credentials'), asked.headers.get('Vary')], [origin, 'POST', 'Content-Type', null, 'Origin']);
    for (const body of [good, {}]) assert.equal((await post(body, { Origin: origin })).headers.get('Access-Control-Allow-Origin'), origin);
  }
  for (const origin of ['https://latinedicitur.com.evil.example', 'http://latinedicitur.com', 'https://api.latinedicitur.com'])
    assert.equal((await post(good, { Origin: origin })).headers.get('Access-Control-Allow-Origin'), null);
  assert.equal((await call('/v1/corrections', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } })).status, 403);
});

test('the API says what it is, and answers in JSON', async () => {
  const { call } = setUp();
  for (const path of ['/', '/v1']) {
    const response = await call(path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('Content-Type'), /^application\/json/);
    assert.deepEqual(await response.json(), { name: 'Latīnē dīcitur API', version: 'v1',
      routes: ['GET /', 'GET /v1', 'POST /v1/corrections', 'GET /v1/corrections', 'POST /v1/corrections/:id/status', 'POST /v1/missed', 'GET /v1/missed'] });
  }
  const refused = await call('/v1/corrections', { method: 'DELETE' });
  assert.deepEqual([refused.status, refused.headers.get('Allow')], [405, 'POST, GET']);
  // Only the routes that take something from a reader may be asked from another origin.
  for (const path of ['/', '/v1', '/v1/corrections/1/status']) assert.equal((await call(path, { method: 'OPTIONS', headers: { Origin: SITE } })).status, 403);
});

test('a sender may send twenty a day, another sender still can, and the day after the marks go', async () => {
  const { db, env, post } = setUp();
  for (let i = 0; i < 20; i += 1) assert.equal((await post({ ...good, note: `note ${i}` })).status, 201);
  assert.equal((await post(good)).status, 429);
  assert.equal((await post(good, { 'CF-Connecting-IP': '203.0.113.10' })).status, 201);
  assert.equal(db.prepare('SELECT count(*) AS n FROM corrections').get().n, 21);
  db.prepare("UPDATE senders SET n = 500 WHERE who = '*'").run();
  assert.equal((await post(good, { 'CF-Connecting-IP': '203.0.113.11' })).status, 429, 'everyone together');
  db.prepare("UPDATE senders SET day = '2026-01-01'").run();
  await worker.scheduled({}, env);
  assert.equal(db.prepare('SELECT count(*) AS n FROM senders').get().n, 0);
});

const fromAddress = (post, ip, note) => post({ ...good, note }, { 'CF-Connecting-IP': ip });
const marks = db => db.prepare('SELECT count(*) AS n FROM senders').get().n;

test('one IPv6 household is one sender, and a whole network cannot use up everyone’s day', async () => {
  const { db, post } = setUp();
  for (let i = 0; i < 20; i += 1) assert.equal((await fromAddress(post, `2001:db8:1:1::${i + 1}`, `a ${i}`)).status, 201);
  // Refused, and nothing is written: neither a row nor a count of the network's.
  for (let i = 0; i < 5; i += 1) assert.equal((await fromAddress(post, `2001:db8:1:1::${i + 1}`, `b ${i}`)).status, 429);
  assert.deepEqual(db.prepare('SELECT n FROM senders').all().map(row => row.n), [20, 20, 20]);
  let taken = 0;
  for (let i = 0; i < 100; i += 1) taken += (await fromAddress(post, `2001:db8:1:${(i + 2).toString(16)}::1`, `c ${i}`)).status === 201;
  assert.equal(taken, 40, 'sixty a day from one /48');
  assert.equal(marks(db), 1 + 40 + 2, 'no row for whoever was refused');
  assert.equal((await fromAddress(post, '2001:db8:2:1::1', 'd')).status, 201, 'another network still can');
  assert.equal((await fromAddress(post, '203.0.113.9', 'e')).status, 201);
});

test('once the day is full, the table of the senders grows no more', async () => {
  const { db, post } = setUp();
  await post(good);
  db.prepare("UPDATE senders SET n = 500 WHERE who = '*'").run();
  const full = marks(db);
  for (let i = 0; i < 50; i += 1) assert.equal((await fromAddress(post, `2001:db8:${i + 1}:1::1`, 'x')).status, 429);
  assert.equal(marks(db), full);
});

test('the same correction sent twice within a day is stored once', async () => {
  const { db, post } = setUp();
  const stored = () => db.prepare('SELECT count(*) AS n FROM corrections').get().n;
  for (let i = 0; i < 2; i += 1) assert.deepEqual(await (await post(good)).json(), { ok: true });
  assert.equal(stored(), 1);
  await post({ ...good, note: 'something else' }); await post({ ...good, contact: 'a@b.example' });
  assert.equal(stored(), 3);
  db.prepare("UPDATE corrections SET received_at = '2026-01-01T00:00:00.000Z'").run();
  await post(good);
  assert.equal(stored(), 4);
});

test('the addresses in a note: the rules of scripts/addresses.py', () => {
  for (const [text, left] of JSON.parse(readFileSync(new URL('../../tests/fixtures/addresses.json', import.meta.url), 'utf-8'))) assert.equal(withoutAddresses(text), left);
  const start = Date.now();
  for (const part of ['a', 'a ', 'a.', '@', '1 ', 'a at ', '(at)', 'a dot ', '%40', '(', ' ']) withoutAddresses(part.repeat(2000).slice(0, 2000));
  assert.ok(Date.now() - start < 5000);
});

test('a reader’s address goes ninety days after the correction was handled, and spam the next night', async () => {
  const { db, env, post, admin } = setUp();
  for (const [i, note] of ['old, from maria@example.org', 'plain', 'recent, from maria@example.org', 'not handled, from maria@example.org', 'spam'].entries())
    await post({ ...good, note, contact: `r${i}@example.org` });
  const mark = (id, status) => admin(`/v1/corrections/${id}/status`, { method: 'POST', body: JSON.stringify({ status }) });
  for (const id of [1, 2, 3]) await mark(id, 'handled');
  await mark(5, 'spam');
  const ago = days => new Date(Date.now() - days * 86400e3).toISOString();
  const set = db.prepare('UPDATE corrections SET handled_at = ? WHERE id = ?');
  set.run(ago(CONTACT_KEPT + 0.01), 1); set.run(ago(CONTACT_KEPT + 30), 2); set.run(ago(CONTACT_KEPT - 0.01), 3);
  db.prepare('UPDATE corrections SET received_at = ? WHERE id = 4').run(ago(400));
  // Marked again, it is not kept for longer.
  await mark(1, 'handled');
  for (let night = 0; night < 2; night += 1) {
    await worker.scheduled({}, env);
    assert.deepEqual(db.prepare('SELECT id, note, contact, cleared FROM corrections ORDER BY id').all().map(row => Object.values(row)), [
      [1, 'old, from [address]', '', 1], [2, 'plain', '', 1], [3, 'recent, from maria@example.org', 'r2@example.org', 0], [4, 'not handled, from maria@example.org', 'r3@example.org', 0]]);
  }
  await mark(3, 'new');
  assert.equal(db.prepare('SELECT handled_at FROM corrections WHERE id = 3').get().handled_at, null);
});

test('the site says as many days as the Worker keeps an address', () => {
  assert.equal(Number(/const CONTACT_KEPT = \{ days: (\d+),/.exec(readFileSync(new URL('../../src/review.js', import.meta.url), 'utf-8'))[1]), CONTACT_KEPT);
});

test('without the salt nothing is stored, and the answer tells nothing', async t => {
  t.mock.method(console, 'error', () => {});
  const { db, post } = setUp({ IP_SALT: undefined });
  const response = await post(good);
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { ok: false, error: 'server' });
  assert.equal(db.prepare('SELECT count(*) AS n FROM corrections').get().n, 0);
});

test('Turnstile is asked only when its secret is set', async t => {
  let asked = 0;
  t.mock.method(globalThis, 'fetch', async (url, options) => { asked += 1; return Response.json({ success: JSON.parse(options.body).response === 'yes' }); });
  assert.equal((await setUp().post(good)).status, 201);
  assert.equal(asked, 0);
  const { post } = setUp({ TURNSTILE_SECRET: 's' });
  assert.equal((await post(good)).status, 403);
  assert.equal(asked, 0);
  assert.equal((await post({ ...good, turnstile: 'no' })).status, 403);
  assert.equal((await post({ ...good, turnstile: 'yes' })).status, 201);
});

test('only the token reads the corrections and marks them', async () => {
  const { post, call, admin } = setUp();
  await post(good); await post({ ...good, entry: 'train' });
  for (const headers of [{}, { Authorization: 'Bearer wrong' }]) {
    assert.equal((await call('/v1/corrections?status=new', { headers })).status, 401);
    assert.equal((await call('/v1/corrections/1/status', { method: 'POST', body: '{"status":"handled"}', headers: { ...headers, 'Content-Type': 'application/json' } })).status, 401);
  }
  const list = async query => (await admin(`/v1/corrections${query}`)).json();
  let answer = await list('?status=new');
  assert.deepEqual([answer.corrections.map(row => row.entry), answer.more], [['soap', 'train'], false]);
  assert.deepEqual((await list('?after=1')).corrections.map(row => row.id), [2]);
  assert.equal((await admin('/v1/corrections?status=all')).status, 400);
  assert.equal((await admin("/v1/corrections?after=1'")).status, 400);
  const mark = (id, status) => admin(`/v1/corrections/${id}/status`, { method: 'POST', body: JSON.stringify({ status }) });
  assert.deepEqual(await (await mark(1, 'handled')).json(), { ok: true, id: 1, status: 'handled' });
  assert.equal((await mark(1, 'gone')).status, 400);
  assert.equal((await mark(99, 'handled')).status, 404);
  assert.deepEqual((await list('?status=new')).corrections.map(row => row.id), [2]);
  assert.deepEqual((await list('?status=handled')).corrections.map(row => row.id), [1]);
});
