import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import worker from '../worker/src/index.js';

// The form that sends a correction without an account (23 December 2026). The site is served as it was
// built, with CORRECTIONS_ENDPOINT filled in as the builder would fill it. A second server, another origin as
// api.latinedicitur.com is, answers with the Worker's own code over an SQLite database in memory, so that
// the form, the browser's rules for asking another origin, and the Worker are tried against each other. `answer` can put a failure in its place. With no endpoint, the page is as it was.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const EMPTY = "const ENDPOINT = '';";
let browser, context, page, server, api, base, home, db, env, endpoint, answer, asked, errors, elsewhere;

before(async () => {
  api = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = Buffer.concat(chunks), asks = request.method === 'OPTIONS';
    // The browser's own question, whether it may, is always the Worker's to answer.
    if (!asks) asked.push({ method: request.method, headers: request.headers });
    const made = answer && !asks ? answer() : await worker.fetch(new Request(new URL(request.url, home), { method: request.method, headers: request.headers, ...(body.length ? { body } : {}) }), env);
    if (!made) { request.socket.destroy(); return; }
    response.writeHead(made.status, { ...Object.fromEntries(made.headers), ...(answer && !asks ? { 'Access-Control-Allow-Origin': '*' } : {}) });
    response.end(await made.text());
  });
  await new Promise(done => api.listen(0, '127.0.0.1', done));
  home = `http://127.0.0.1:${api.address().port}/`;
  server = createServer(async (request, response) => {
    const url = new URL(request.url, base);
    const path = decodeURIComponent(url.pathname).replace(/\/$/, '/index.html');
    try {
      let file = await readFile(ROOT + path);
      if (path === '/assets/review.js') {
        assert.ok(String(file).includes(EMPTY), 'the site is built with no endpoint');
        file = String(file).replace(EMPTY, `const ENDPOINT = '${endpoint}';`);
      }
      response.writeHead(200, { 'Content-Type': TYPES[path.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      response.end(file);
    } catch { response.writeHead(404); response.end(); }
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined, args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]') });
});
beforeEach(async () => {
  db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../worker/schema.sql', import.meta.url), 'utf-8'));
  const DB = { prepare: sql => ({ bind: (...values) => {
    const statement = db.prepare(sql);
    return { first: async () => statement.get(...values) ?? null, all: async () => ({ results: statement.all(...values) }), run: async () => statement.run(...values) };
  } }) };
  env = { DB, IP_SALT: 'salt', ADMIN_TOKEN: 'admin', ALLOWED_ORIGINS: base.slice(0, -1) };
  endpoint = `${home}v1/corrections`; answer = null; asked = []; errors = []; elsewhere = [];
  await context?.close();
  context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  page = await context.newPage();
  page.on('pageerror', error => errors.push(String(error)));
  page.on('request', request => { if (/^http/.test(request.url()) && !request.url().startsWith(base)) elsewhere.push(`${request.method()} ${request.url()}`); });
});
after(async () => { await browser?.close(); server?.close(); api?.close(); });

const rows = () => db.prepare('SELECT * FROM corrections').all().map(row => ({ ...row }));
const kept = async () => (await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-review'))))?.verdicts || {};
const open = async (path = 'c/soap.html') => { await page.goto(base + path); await page.locator('.verdict-flag').waitFor(); };
const overflows = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
const small = scope => page.locator(scope).evaluate(box => [...box.querySelectorAll('button, a, input, textarea')]
  .filter(node => !node.closest('.flagbox-trap') && node.getBoundingClientRect().height < 44).map(node => node.className || node.textContent));
const setLanguage = language => page.evaluate(value => localStorage.setItem('lexicon-practice-lang', value), language);

test('with no endpoint the flag is what it was: no form, no request, nothing about sending', async () => {
  endpoint = '';
  await open();
  await page.locator('.verdict-flag').click();
  assert.equal(await page.locator('.flagbox-send, .flagbox textarea, .flagbox-trap').count(), 0);
  assert.equal(await page.locator('.flagbox-chip').count(), 6);
  // The box and what it says afterwards do not suggest that anything is sent.
  assert.equal(await page.locator('.flagbox-save').textContent(), 'Save');
  assert.match(await page.locator('.flagbox-alt').textContent(), /^This is saved on this device only: it is not sent to anyone\. Sending it without an account is not possible yet/);
  await page.locator('.flagbox-save').click();
  assert.match(await page.locator('.verdict-state').textContent(), /Kept on this device only; it has not been sent to anyone: Review\.$/);
  assert.doesNotMatch(await page.locator('.verdict').textContent(), /Sent|Thank/);
  await page.goto(base + 'review.html');
  await page.locator('#review:not([hidden])').waitFor();
  assert.equal(await page.locator('#privacy').count(), 0);
  assert.match(await page.locator('.r-intro').textContent(), /Flags are kept on this device only, and are not sent by themselves\..*sending them without one is not possible yet\.$/);
  assert.deepEqual([asked, elsewhere, errors], [[], [], []]);
});

test('a correction is sent from an entry, without an account, and thanked', async () => {
  await open();
  assert.doesNotMatch(await page.locator('.verdict').textContent(), /only|not possible/);
  assert.deepEqual(asked, [], 'nothing is asked before the reader sends');
  await page.locator('.verdict-flag').click();
  assert.deepEqual(await page.locator('.flagbox-chip').allTextContents(), ['something is wrong', 'unclear', 'something is missing', 'other']);
  assert.equal(await page.locator('.flagbox a[href*="github"]').count(), 0);
  // One kind at a time.
  await page.locator('[data-kind="wrong"]').click();
  await page.locator('[data-kind="missing"]').click();
  assert.deepEqual(await page.locator('.flagbox-chip[aria-pressed="true"]').allTextContents(), ['something is missing']);
  await page.locator('.flagbox textarea').fill('  sāpō?\nsecond line ');
  await page.getByLabel('Your email address, if you want an answer').fill('reader@example.org');
  await page.locator('.flagbox-save').click();
  await page.getByText('Sent. Thank you.').waitFor();
  assert.equal(await page.locator('.flagbox').count(), 0);
  const rev = await page.locator('article.concept').getAttribute('data-rev');
  assert.deepEqual(rows().map(row => ({ ...row, received_at: '' })), [{ id: 1, received_at: '', entry: 'soap', revision: rev, url: `${base}c/soap.html`,
    kind: 'missing', note: 'sāpō?\nsecond line', contact: 'reader@example.org', lang: 'en', status: 'new', handled_at: null, cleared: 0 }]);
  assert.equal(asked.length, 1);
  assert.equal(asked[0].headers.cookie, undefined);
  assert.deepEqual(elsewhere, [`POST ${home}v1/corrections`], 'one request to one other host');
  // On the device it is a flag that has been sent, without the address; a second correction starts empty.
  const { soap } = await kept();
  assert.ok(soap.sent >= soap.t);
  assert.deepEqual({ ...soap, t: 0, sent: 0 }, { v: 'flag', r: [], n: 'sāpō?\nsecond line', t: 0, rev, k: 'missing', sent: 0 });
  await page.reload();
  assert.match(await page.locator('.verdict-state').textContent(), /^You flagged this, \d+ [A-Z][a-z]+: something is missing\. sāpō\?\s+second line Sent\.$/);
  await page.locator('.verdict-flag').click();
  assert.equal(await page.locator('.flagbox textarea').inputValue(), '');
  assert.equal(await page.locator('.flagbox-withdraw').count(), 0, 'what was sent cannot be called back from here');
  assert.deepEqual(errors, []);
});

test('what cannot be sent is kept, said to be kept, and sent at the next try', async () => {
  const failures = [
    ['the server fails', () => Response.json({ ok: false }, { status: 500 })],
    ['too many', () => Response.json({ ok: false }, { status: 429 })],
    ['GitHub answers, the Worker not being there', () => new Response('<!doctype html>', { status: 200, headers: { 'Content-Type': 'text/html' } })],
    ['the connection is cut', () => null]
  ];
  await open();
  for (const [what, fail] of failures) {
    answer = fail;
    await page.evaluate(() => localStorage.removeItem('lexicon-review'));
    await page.reload();
    await page.locator('.verdict-flag').click();
    await page.locator('[data-kind="unclear"]').click();
    await page.locator('.flagbox textarea').fill('a note');
    await page.locator('.flagbox input[id^="flag-contact"]').fill('reader@example.org');
    await page.locator('.flagbox-save').click();
    await page.getByText('It could not be sent. It is kept on this device: tap “Flag” again to send it later.').waitFor();
    const { soap } = await kept();
    assert.deepEqual([soap.k, soap.n, soap.c, soap.sent], ['unclear', 'a note', 'reader@example.org', undefined], what);
  }
  // Offline, after a reload of the page's state: filled in as it was, and sent when the connection is back.
  await page.reload();
  answer = null; asked = [];
  await context.setOffline(true);
  await page.locator('.verdict-flag').click();
  assert.equal(await page.locator('.flagbox textarea').inputValue(), 'a note');
  await page.locator('.flagbox-save').click();
  await page.getByText('It could not be sent.').waitFor();
  assert.deepEqual([asked.length, rows().length, (await kept()).soap.sent], [0, 0, undefined]);
  // It waits on the review page too, for the report as it always was; the address stays out of it.
  await context.setOffline(false);
  await page.goto(base + 'review.html');
  assert.match(await page.locator('.r-intro').textContent(), /flag it on its own page and send it from there/);
  await page.locator('#r-build').click();
  const report = await page.locator('#r-report').inputValue();
  assert.doesNotMatch(report, /reader@example\.org/);
  const [verdict] = JSON.parse(/```json\n([\s\S]*)\n```/.exec(report)[1]).verdicts;
  assert.deepEqual([verdict.id, verdict.reasons, verdict.note], ['soap', ['other'], '[unclear] a note']);
  // Said to be sent on the review page: the flag stays, the address goes.
  const unsent = await page.evaluate(() => localStorage.getItem('lexicon-review'));
  await page.locator('#r-sent').click();
  assert.deepEqual([(await kept()).soap.c, (await kept()).soap.sent > 0], [undefined, true]);
  await page.evaluate(value => localStorage.setItem('lexicon-review', value), unsent);
  await open();
  await page.locator('.verdict-flag').click();
  assert.equal(await page.locator('.flagbox-chip[aria-pressed="true"]').textContent(), 'unclear');
  await page.locator('.flagbox-save').click();
  await page.getByText('Sent. Thank you.').waitFor();
  assert.deepEqual(rows().map(row => [row.kind, row.note, row.contact]), [['unclear', 'a note', 'reader@example.org']]);
  assert.deepEqual(errors, []);
});

test('it is said to be kept only when it is; what can be neither sent nor kept stays in the box', async () => {
  const blocks = [['full', () => { Storage.prototype.setItem = () => { throw new Error('full'); }; }], ['kept nowhere', () => { Storage.prototype.setItem = () => {}; }]];
  for (const [what, block] of blocks) {
    const own = await browser.newContext({ serviceWorkers: 'block' });
    try {
      await own.addInitScript(block);
      page = await own.newPage();
      endpoint = `${home}v1/corrections`; answer = () => Response.json({}, { status: 503 });
      await open();
      await page.locator('.verdict-flag').click();
      await page.locator('.flagbox textarea').fill('a long note');
      await page.locator('.flagbox-save').click();
      await page.getByText('It could not be sent, and this browser could not keep it.').waitFor();
      assert.equal(await page.locator('.flagbox textarea').inputValue(), 'a long note', what);
      assert.doesNotMatch(await page.locator('article').textContent(), /kept on this device/i, what);
      // The connection is back: the same box sends it.
      answer = null;
      await page.locator('.flagbox-save').click();
      await page.getByText('Sent. Thank you.').waitFor();
      // With no endpoint the flag does not say that it is kept either.
      endpoint = '';
      await open();
      await page.locator('.verdict-flag').click();
      await page.locator('.flagbox-save').click();
      assert.match(await page.locator('.verdict-state').textContent(), /This browser could not keep it: it will be lost when you leave this page\.$/, what);
    } finally { await own.close(); }
  }
  assert.equal(rows().length, 1, 'the same note twice within a day is stored once');
});

test('the trap is out of a reader’s way, and what fills it in is refused', async () => {
  await open();
  await page.locator('.verdict-flag').click();
  const trap = page.locator('.flagbox-trap input');
  assert.equal(await trap.evaluate(node => node.tabIndex), -1);
  assert.ok((await trap.boundingBox()).x < 0);
  await trap.evaluate(node => { node.value = 'http://spam.example'; });
  await page.locator('.flagbox-save').click();
  await page.getByText('It could not be sent.').waitFor();
  assert.deepEqual([asked.length, rows().length], [1, 0]);
});

test('from the back of a practice card, in a sheet over the round, which stays as it was', async () => {
  await page.goto(base + 'practice.html');
  await page.locator('#p-start').click();
  await page.locator('#g-show').click();
  const cue = await page.locator('#p-game').getByRole('heading').first().textContent().catch(() => '');
  for (const [fail, said] of [[() => Response.json({}, { status: 503 }), /^It could not be sent\. It is kept/], [null, /^Sent\. Thank you\.$/]]) {
    answer = fail;
    await page.locator('#g-verdict .verdict-flag').click();
    const sheet = page.locator('.flagsheet[open]');
    await sheet.waitFor();
    assert.deepEqual(await small('.flagsheet'), []);
    await sheet.locator('textarea').fill('1 z');   // the round's keys, which are the note's own here
    await sheet.locator('.flagbox-save').click();
    assert.match(await sheet.locator('.flagbox-said').textContent(), said);
    await sheet.getByRole('button', { name: 'Close' }).click();
    assert.equal(await page.locator('.flagsheet').count(), 0);
    assert.equal(await page.locator('#p-game[open]').count(), 1);
    assert.equal(await page.locator('#g-marks').isVisible(), true);
  }
  assert.equal(await page.locator('#p-game').getByRole('heading').first().textContent().catch(() => ''), cue);
  assert.equal(await page.locator('#g-verdict .verdict-flag').getAttribute('aria-pressed'), 'true');
  const [row] = rows();
  assert.deepEqual([row.url, row.kind, row.note], [`${base}practice.html`, 'other', '1 z']);
  assert.ok(row.entry in (await kept()));
  assert.deepEqual(errors, []);
});

test('the form fits a phone in both languages, and says what is stored', async () => {
  await open();
  for (const language of ['la', 'en']) for (const width of [320, 390]) {
    await setLanguage(language);
    await page.setViewportSize({ width, height: 568 });
    await open();
    await page.locator('.verdict-flag').click();
    assert.equal(await overflows(), false, `${language} ${width}`);
    assert.deepEqual(await small('.flagbox'), [], `${language} ${width}`);
    for (const field of await page.locator('.flagbox-note').all()) assert.ok(parseFloat(await field.evaluate(node => getComputedStyle(node).fontSize)) >= 16);
    // Rules, not boxes: a field has its lower rule and nothing else.
    assert.deepEqual(await page.locator('.flagbox textarea').evaluate(node => { const s = getComputedStyle(node); return [s.borderTopWidth, s.borderBottomWidth, s.borderRadius]; }), ['0px', '1px', '0px']);
  }
  // What the form says is sent is what is sent, with what becomes of the address.
  const says = await page.locator('.flagbox-alt').textContent();
  assert.match(says, /the page and its version, the kind of correction, your note, the language you read in, and your address/);
  assert.match(says, /never published, and it is deleted 90 days after/);
  await setLanguage('la');
  await open();
  await page.locator('.verdict-flag').click();
  assert.deepEqual(await page.locator('.flagbox-chip').allTextContents(), ['vitiōsum', 'obscūrum', 'aliquid deest', 'aliud']);
  await page.locator('.flagbox-save').click();
  await page.getByText('Missum est. Grātiās agimus.').waitFor();
  assert.equal(rows()[0].lang, 'la');
  await page.locator('.verdict-flag').click();
  await page.locator('.flagbox-alt a').click();
  await page.locator('#privacy h2').waitFor();
  assert.equal(await page.locator('#privacy h2').textContent(), 'Quid servētur');
  await page.locator('#r-lang [data-lang="en"]').click();
  const privacy = await page.locator('#privacy').textContent();
  for (const said of [/the page and its version, the kind of correction you chose, your note, the language you read in, the day and time, and your email address/,
    /The address is deleted 90 days after we have dealt with the correction, also where you wrote it in the note/, /Your IP address is not stored/, /without any email address in it; your address is never published/]) assert.match(privacy, said);
  assert.equal(await overflows(), false);
  assert.deepEqual(errors, []);
});

test('no page asks another site for anything; only Send asks the lexicon’s own Worker', async () => {
  for (const path of ['index.html', 'review.html', 'practice.html', 'chartae.html', 'hora.html', 'theodorus.html', 'verbum-deest.html', 'aenigmata.html', 'praelectio.html', 'vere-an-falso.html', 'c/soap.html']) {
    await page.goto(base + path);
    await page.waitForLoadState('networkidle');
  }
  // Writing asks nothing either, and leaving the form asks nothing.
  await page.locator('.verdict-flag').click();
  await page.locator('.flagbox textarea').fill('not sent');
  await page.locator('.flagbox-cancel').click();
  assert.deepEqual([elsewhere, asked], [[], []]);
  // The games that stand by themselves have no form at all.
  for (const path of ['hora.html', 'theodorus.html', 'verbum-deest.html', 'aenigmata.html', 'praelectio.html', 'vere-an-falso.html'])
    assert.doesNotMatch(readFileSync(ROOT + path, 'utf-8'), /review\.js|api\.latinedicitur/, path);
});

test('another site’s page cannot send', async () => {
  env.ALLOWED_ORIGINS = 'https://latinedicitur.com';
  await open();
  await page.locator('.verdict-flag').click();
  await page.locator('.flagbox-save').click();
  await page.getByText('It could not be sent.').waitFor();
  assert.deepEqual([asked.length, rows().length], [0, 0], 'the browser does not even send it');
});

test('the service worker lets what goes to the Worker pass, and keeps nothing of it', async () => {
  const own = await browser.newContext();
  try {
    const tab = await own.newPage();
    await tab.goto(base + 'c/soap.html');
    await tab.evaluate(() => navigator.serviceWorker.ready);
    await tab.reload();
    assert.equal(await tab.evaluate(() => !!navigator.serviceWorker.controller), true);
    answer = () => Response.json({ n: asked.length });
    const ask = () => tab.evaluate(address => fetch(address).then(response => response.json()), endpoint);
    assert.deepEqual([await ask(), await ask()], [{ n: 1 }, { n: 2 }]);
    const saved = await tab.evaluate(async () => (await Promise.all((await caches.keys()).map(async key => (await (await caches.open(key)).keys()).map(request => request.url)))).flat());
    assert.deepEqual(saved.filter(url => !url.startsWith(base)), []);
  } finally { await own.close(); }
});
