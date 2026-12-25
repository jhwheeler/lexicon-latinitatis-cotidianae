// The missed searches, in the manner of corrections.test.mjs: npm run test:worker.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from '../src/index.js';

const { validateMissed, wordsOf } = worker.rules;
const SITE = 'https://latinedicitur.com', API = 'https://api.latinedicitur.com';
const today = () => new Date().toISOString().slice(0, 10);

function setUp(more = {}) {
  const db = new DatabaseSync(':memory:');
  // Twice: the database may be there already.
  for (let i = 0; i < 2; i += 1) db.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf-8'));
  const DB = { prepare: sql => ({ bind: (...values) => {
    const statement = db.prepare(sql);
    return { first: async () => statement.get(...values) ?? null, all: async () => ({ results: statement.all(...values) }), run: async () => statement.run(...values) };
  } }) };
  const env = { DB, ADMIN_TOKEN: 'admin', IP_SALT: 'salt', ALLOWED_ORIGINS: SITE, ...more };
  const call = (path, options = {}) => worker.fetch(new Request(API + path, options), env);
  const post = (body, headers = {}, path = '/v1/missed') => call(path, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', Origin: SITE, 'CF-Connecting-IP': '203.0.113.9', ...headers } });
  const read = async (query = '') => (await call(`/v1/missed${query}`, { headers: { Authorization: 'Bearer admin' } })).json();
  const rows = table => db.prepare(`SELECT * FROM ${table}`).all().map(row => ({ ...row }));
  return { db, env, call, post, read, rows };
}

test('a word or a phrase is taken, in one spelling', () => {
  for (const [typed, kept] of [['Pyjamas', 'pyjamas'], ['  hot-water   bottle ', 'hot-water bottle'], ['Cat’s cradle', "cat's cradle"], ['perendiē', 'perendiē'],
    ['perendie\u0304', 'perendiē'], ['ox', 'ox'], ["'tis", "'tis"], ['y\u0304\u0306x', 'ȳ\u0306x'], ['x'.repeat(60), 'x'.repeat(60)]]) assert.equal(wordsOf(typed), kept, typed);
});

test('what is not a word or a phrase is refused', () => {
  for (const typed of ['', ' ', 'a', '--', "a'", '- -', 'x'.repeat(61), 'a1', '2026', 'me@example', 'example.com', 'and/or', 'c:\\x', 'a_b', '<b>', 'a\u0000b', 'a\u202eb',
    'сапун', 'σάπων', '石鹸', 'soap🙂', 'a\u0300\u0301\u0302\u0303b', 'what?']) assert.equal(wordsOf(typed), '', JSON.stringify(typed));
  for (const [body, error] of [[null, 'body'], ['soap', 'body'], [['soap'], 'body'], [{}, 'words'], [{ words: 5 }, 'words'], [{ words: ['soap'] }, 'words'], [{ words: null }, 'words'],
    [{ words: `${' '.repeat(300)}soap` }, 'words'], [{ words: 'soap', lang: 'en' }, 'fields']]) assert.equal(validateMissed(body).error, error, JSON.stringify(body));
});

test('the site asks the same before it sends: one function, in two files', () => {
  const body = path => /^ *function wordsOf[\s\S]*?^ *return \/.*\n *\}/m.exec(readFileSync(new URL(path, import.meta.url), 'utf-8'))[0].replace(/^ +/gm, '');
  assert.equal(body('../../src/missed.js'), body('../src/index.js'));
});

test('counts are kept, not requests: words, day, number', async () => {
  const { post, rows } = setUp();
  const response = await post({ words: 'Hiccup cure' });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { ok: true });
  assert.deepEqual(['Set-Cookie', 'Cache-Control', 'Access-Control-Allow-Origin'].map(name => response.headers.get(name)), [null, 'no-store', SITE]);
  await post({ words: 'hiccup  cure' }, { 'CF-Connecting-IP': '203.0.113.10' });
  assert.deepEqual(rows('missed'), [{ day: today(), words: 'hiccup cure', n: 2 }]);
  // The marks of the senders name neither the words nor an address.
  const marks = rows('senders');
  assert.deepEqual(marks.map(row => row.n).sort(), [1, 1, 2]);
  assert.doesNotMatch(JSON.stringify(marks), /203\.0|hiccup/);
});

test('one sender has sixty a day, apart from the corrections, and the marks go the next day', async () => {
  const { db, env, post, rows } = setUp();
  const correction = { entry: 'soap', revision: 'b5539a9e', url: `${SITE}/c/soap.html`, kind: 'wrong', lang: 'en' };
  for (let i = 0; i < 60; i += 1) assert.equal((await post({ words: 'soap' })).status, 201);
  assert.equal((await post({ words: 'soap' })).status, 429);
  assert.equal(rows('missed')[0].n, 60);
  assert.equal((await post(correction, {}, '/v1/corrections')).status, 201, 'a correction can still be sent');
  // The same sender has two marks, so that the two cannot be put together.
  assert.equal(rows('senders').length, 4);
  assert.equal((await post({ words: 'soap' }, { 'CF-Connecting-IP': '203.0.113.10' })).status, 201);
  db.prepare("UPDATE senders SET n = 3000 WHERE who = 'missed *'").run();
  assert.equal((await post({ words: 'soap' }, { 'CF-Connecting-IP': '203.0.113.11' })).status, 429, 'everyone together');
  db.prepare("UPDATE senders SET day = '2026-01-01'").run();
  await worker.scheduled({}, env);
  assert.deepEqual([rows('senders').length, rows('missed').length], [0, 1]);
});

test('a network of IPv6 has one hundred and eighty a day, and who is refused leaves no row', async () => {
  const { post, rows } = setUp();
  let taken = 0;
  for (let i = 0; i < 250; i += 1) taken += (await post({ words: 'soap' }, { 'CF-Connecting-IP': `2001:db8:1:${i.toString(16)}::1` })).status === 201;
  assert.deepEqual([taken, rows('missed')[0].n, rows('senders').length], [180, 180, 182]);
  assert.equal((await post({ words: 'soap' }, { 'CF-Connecting-IP': '2001:db8:2::1' })).status, 201);
});

test('the counts are deleted after a year, by the nightly job', async () => {
  const { db, env, rows } = setUp();
  const ago = days => new Date(Date.now() - days * 86400e3).toISOString().slice(0, 10);
  for (const days of [0, 364, 365, 366, 800]) db.prepare('INSERT INTO missed (day, words, n) VALUES (?, ?, 3)').run(ago(days), `soap ${'x'.repeat(days % 7 + 1)}`);
  await worker.scheduled({}, env);
  assert.deepEqual(rows('missed').map(row => row.day).sort(), [ago(365), ago(364), ago(0)]);
});

test('what is refused is not counted', async t => {
  const { post, call, rows } = setUp();
  for (const [status, response] of [[403, await post({ words: 'soap' }, { Origin: 'https://evil.example' })], [403, await post({ words: 'soap' }, { Origin: 'null' })],
    [403, await call('/v1/missed', { method: 'POST', body: '{"words":"soap"}', headers: { 'Content-Type': 'application/json' } })],
    [415, await post({ words: 'soap' }, { 'Content-Type': 'text/plain' })], [413, await post({ words: 'x'.repeat(9000) })], [400, await post('{')],
    [400, await post({ words: 'me@example.org' })], [400, await post({ words: 'soap', who: 'me' })], [405, await call('/v1/missed', { method: 'DELETE' })]]) {
    assert.equal(response.status, status);
    assert.equal((await response.json()).ok, false);
  }
  assert.deepEqual([rows('missed'), rows('senders')], [[], []]);
  t.mock.method(console, 'error', () => {});
  const bare = setUp({ IP_SALT: undefined });
  assert.equal((await bare.post({ words: 'soap' })).status, 500, 'without the salt nothing is stored');
  assert.deepEqual(bare.rows('missed'), []);
});

test('the browser is told that the site’s pages, and no others, may send', async () => {
  const { call } = setUp();
  const ask = origin => call('/v1/missed', { method: 'OPTIONS', headers: { Origin: origin } });
  const said = await ask(SITE);
  assert.deepEqual([said.status, said.headers.get('Access-Control-Allow-Origin'), said.headers.get('Access-Control-Allow-Methods')], [204, SITE, 'POST']);
  assert.equal((await ask('https://evil.example')).status, 403);
});

test('only the token reads the counts, the most wanted first, since a day', async () => {
  const { db, call, read } = setUp();
  const put = db.prepare('INSERT INTO missed (day, words, n) VALUES (?, ?, ?)');
  put.run('2026-12-20', 'old', 9); put.run('2026-12-24', 'old', 1); put.run('2026-12-24', 'zebra crossing', 2); put.run('2026-12-25', 'zebra crossing', 3); put.run('2026-12-25', 'abacus', 1);
  for (const headers of [{}, { Authorization: 'Bearer wrong' }]) assert.equal((await call('/v1/missed', { headers })).status, 401);
  assert.deepEqual(await read(), { ok: true, more: false, missed: [{ words: 'old', times: 10, first: '2026-12-20', last: '2026-12-24' },
    { words: 'zebra crossing', times: 5, first: '2026-12-24', last: '2026-12-25' }, { words: 'abacus', times: 1, first: '2026-12-25', last: '2026-12-25' }] });
  assert.deepEqual((await read('?since=2026-12-24')).missed.map(row => [row.words, row.times]), [['zebra crossing', 5], ['abacus', 1], ['old', 1]]);
  assert.deepEqual((await read('?skip=2')).missed.map(row => row.words), ['abacus']);
  assert.deepEqual([(await read("?since=2026'")).error, (await read('?skip=-1')).error], ['since', 'skip']);
  assert.deepEqual((await read('?least=5')).missed.map(row => row.words), ['old', 'zebra crossing']);
  for (const least of ['0', '-1', 'x']) assert.equal((await read(`?least=${least}`)).error, 'least');
  for (let i = 0; i < 1000; i += 1) put.run('2026-12-26', 'x'.repeat(2 + i), 1);
  const page = await read();
  assert.deepEqual([page.missed.length, page.more], [1000, true]);
});
