import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import worker from '../worker/src/index.js';

// Missed searches (24 December 2026): the words of a search that found nothing, sent to the lexicon's own
// Worker. The site is served as it was built, with the files that the builder itself makes otherwise
// where there is an endpoint (missed_outputs in scripts/build.py) in the place of its own; a second server,
// another origin as api.latinedicitur.com is, answers with the Worker's own code over an SQLite database.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
const API = 'https://api.latinedicitur.com/v1/missed';
const MAKE = `
import json, sys
from pathlib import Path
sys.path.insert(0, 'scripts')
import build
root = Path('.')
pages = {name: (root / name).read_text(encoding='utf-8') for name in ('index.html', 'review.html')}
print(json.dumps({**build.missed_outputs(root, pages, build.CORRECTIONS_API), 'assets/review.js': build.review_script(root, build.CORRECTIONS_API)}))`;
const LOOKED = Number(/const LOOKED = (\d+);/.exec(readFileSync(`${ROOT}src/search.js`, 'utf-8'))[1]);
let notice = 0;   // how long the first notice stands in a test: NOTICE in src/missed.js
let browser, context, page, server, api, base, home, made, db, env, on, answer, asked, errors, elsewhere;

before(async () => {
  made = JSON.parse(execFileSync('python3', ['-c', MAKE], { cwd: ROOT, maxBuffer: 1 << 26 }));
  api = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = Buffer.concat(chunks), asks = request.method === 'OPTIONS';
    if (!asks) asked.push({ method: request.method, headers: request.headers, body: String(body) });
    const said = answer && !asks ? answer() : await worker.fetch(new Request(new URL(request.url, home), { method: request.method, headers: request.headers, ...(body.length ? { body } : {}) }), env);
    if (!said) { request.socket.destroy(); return; }
    response.writeHead(said.status, { ...Object.fromEntries(said.headers), ...(answer && !asks ? { 'Access-Control-Allow-Origin': '*' } : {}) });
    response.end(await said.text());
  });
  await new Promise(done => api.listen(0, '127.0.0.1', done));
  home = `http://127.0.0.1:${api.address().port}/`;
  assert.ok(made['assets/missed.js'].includes(`'${API}'`));
  made['assets/missed.js'] = made['assets/missed.js'].replace(API, `${home}v1/missed`);
  assert.ok(Number(/const NOTICE = (\d+);/.exec(made['assets/missed.js'])[1]) >= 5000, 'long enough to be read');
  server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, base).pathname).slice(1) || 'index.html';
    try {
      let file = on && made[path] !== undefined ? made[path] : await readFile(ROOT + path);
      if (path === 'assets/missed.js') file = file.replace(/const NOTICE = \d+;/, `const NOTICE = ${notice};`);
      response.writeHead(200, { 'Content-Type': TYPES[path.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      response.end(file);
    } catch { response.writeHead(404); response.end(); }
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined, args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]') });
});
const visit = async init => {
  await context?.close();
  context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  if (init) await context.addInitScript(init);
  page = await context.newPage();
  page.on('pageerror', error => errors.push(String(error)));
  page.on('request', request => { if (/^http/.test(request.url()) && !request.url().startsWith(base)) elsewhere.push(`${request.method()} ${request.url()}`); });
};
beforeEach(async () => {
  db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../worker/schema.sql', import.meta.url), 'utf-8'));
  const DB = { prepare: sql => ({ bind: (...values) => {
    const statement = db.prepare(sql);
    return { first: async () => statement.get(...values) ?? null, all: async () => ({ results: statement.all(...values) }), run: async () => statement.run(...values) };
  } }) };
  env = { DB, IP_SALT: 'salt', ADMIN_TOKEN: 'admin', ALLOWED_ORIGINS: base.slice(0, -1) };
  on = true; notice = 0; answer = null; asked = []; errors = []; elsewhere = [];
  await visit();
});
after(async () => { await browser?.close(); server?.close(); api?.close(); });

const NONE = 'zyzzyx';   // nothing in the lexicon is spelt like it
const words = () => db.prepare('SELECT words, n FROM missed ORDER BY words').all().map(row => [row.words, row.n]);
const kept = () => page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-missed')));
const line = () => page.locator('.missed');
const noted = () => page.getByText('These words were sent and noted as missing from the lexicon. With them only the day and a count are kept, for a year.').waitFor();
// A device whose reader has seen the notice.
const told = () => context.addInitScript(() => { if (!localStorage.getItem('lexicon-missed')) localStorage.setItem('lexicon-missed', JSON.stringify({ off: false, told: true, sent: [] })); });
// The search as it was typed, drawn; `enter` finishes it.
const search = async (query, enter = false) => {
  await page.locator('#search').fill(query);
  if (query) await page.waitForFunction(typed => document.getElementById('search-results').dataset.for === typed, query);
  if (enter) await page.locator('#search').press('Enter');
};
const quiet = () => page.waitForTimeout(LOOKED + 400);
const small = () => line().evaluate(box => [...box.querySelectorAll('button, a')].filter(node => node.getBoundingClientRect().height < 44).map(node => node.textContent));
const overflows = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);

test('as it is built, with no endpoint, there is nothing of this on the site and nothing is sent', async () => {
  on = false;
  assert.equal(existsSync(`${ROOT}assets/missed.js`), false);
  for (const file of ['index.html', 'review.html', 'sw.js', ...readdirSync(`${ROOT}assets`).filter(name => /\.(?:js|css)$/.test(name) && !/-data\.js$/.test(name)).map(name => `assets/${name}`)])
    assert.doesNotMatch(readFileSync(ROOT + file, 'utf-8'), /missed\.js|lexicon-missed|v1\/missed|\{\{missed|about-missed|^\.missed\b/m, file);
  await page.goto(base);
  await search(NONE, true);
  await quiet();
  assert.equal(await page.locator('.missed, #missed-setting').count(), 0);
  assert.deepEqual([await kept(), asked, elsewhere, errors], [null, [], [], []]);
});

test('nothing while typing, however long it pauses; once the search is finished, one request with the words and no more', async () => {
  await told();
  await page.goto(base);
  await page.locator('#search').focus();
  await search('soap');
  for (let end = 1; end <= NONE.length; end += 1) { await page.locator('#search').fill(NONE.slice(0, end)); await page.waitForTimeout(60); }
  // Half a word, or the whole of it, left standing with the reader still in the field: nothing.
  await quiet();
  assert.deepEqual([asked, await line().isVisible()], [[], false]);
  // Leaving the field finishes the search; going on with it before it has stood does not send it.
  await page.locator('#search').blur();
  await page.locator('#search').press('End');
  await page.keyboard.type('q');
  await quiet();
  assert.deepEqual(asked, []);
  await page.keyboard.press('Backspace');
  await page.locator('#search').blur();
  await noted();
  assert.equal(asked.length, 1);
  assert.deepEqual(elsewhere, [`POST ${home}v1/missed`]);
  assert.equal(asked[0].body, JSON.stringify({ words: NONE }));
  assert.deepEqual([asked[0].headers.cookie, asked[0].headers.referer, asked[0].headers.origin], [undefined, undefined, base.slice(0, -1)]);
  assert.deepEqual(words(), [[NONE, 1]]);
  assert.deepEqual(await kept(), { off: false, told: true, sent: [NONE] });
  assert.equal(await page.locator('#empty .missed').count(), 1, 'in the empty result itself');
  // The same words again, on this page or the next, however they are typed: noted already, not sent.
  await search('soap', true);
  assert.equal(await line().isVisible(), false);
  await search(NONE.toUpperCase(), true);
  await noted();
  await page.goto(base);
  await search(NONE, true);
  await noted();
  await search('');
  assert.equal(await line().isVisible(), false);
  assert.deepEqual([asked.length, errors], [1, []]);
});

test('a search that came with the address, or that a script put there, is never sent', async () => {
  await told();
  await page.goto(`${base}?q=${NONE}`);
  await page.locator('#empty').waitFor();
  await page.locator('#search').press('Enter');
  await page.locator('#search').blur();
  await quiet();
  await page.evaluate(typed => { const field = document.getElementById('search'); field.value = typed; field.dispatchEvent(new Event('input', { bubbles: true })); field.form.requestSubmit(); }, `${NONE}s`);
  await page.waitForFunction(typed => document.getElementById('search-results').dataset.for === typed, `${NONE}s`);
  await page.locator('#search').blur();
  await quiet();
  // Back to a search of the address after one that the reader typed.
  await page.goto(`${base}?q=${NONE}`);
  await search('soap', true);
  await page.goBack();
  await page.waitForFunction(typed => document.getElementById('search').value === typed, NONE);
  await page.locator('#search').blur();
  await quiet();
  assert.deepEqual([asked, await line().isVisible(), errors], [[], false, []]);
  // Changed by the reader, it is his own.
  await search(`${NONE}t`, true);
  await noted();
  assert.deepEqual(words(), [[`${NONE}t`, 1]]);
});

test('inside another page nothing is sent, whatever is typed', async () => {
  await told();
  await page.goto(`${base}review.html`);
  await page.evaluate(() => { document.body.innerHTML = '<iframe src="index.html" width="390" height="700"></iframe>'; });
  const frame = page.frameLocator('iframe');
  await frame.locator('#search').fill(NONE);
  await frame.locator('#search').press('Enter');
  await frame.locator('#empty').waitFor();
  await quiet();
  assert.deepEqual([asked, await frame.locator('.missed, #missed-setting').count()], [[], 0]);
});

test('the first time the notice comes first, and stands in view before anything is sent', async () => {
  notice = 1500;
  await page.goto(base);
  await search(NONE, true);
  await page.getByText(/^When a short search finds nothing, its words are sent to us, a name or a sentence too/).waitFor();
  assert.deepEqual([asked, (await kept()).told], [[], false]);
  assert.deepEqual([await small(), await overflows()], [[], false]);
  // Declined: neither these words nor any after them.
  await line().getByRole('button', { name: 'Don’t send any' }).click();
  await page.getByText('Searches that find nothing are not sent from this device.').waitFor();
  await page.waitForTimeout(notice + 500);
  await search(`${NONE}a`, true);
  await quiet(); await page.waitForTimeout(notice);
  assert.deepEqual([asked, (await kept()).off], [[], true]);
  // Another device: typing on takes the notice away and sends nothing; the notice comes again with the next.
  await visit();
  await page.goto(base);
  await search(NONE, true);
  await line().waitFor();
  await page.locator('#search').press('End');
  await page.keyboard.type(' ');
  assert.equal(await line().isVisible(), false);
  await page.waitForTimeout(notice + 500);
  assert.deepEqual([asked, (await kept()).told], [[], false]);
  // Out of view its time stands still.
  await search(`${NONE}b`, true);
  await line().waitFor();
  await page.evaluate(() => { document.querySelector('.missed').style.setProperty('margin-top', '3000px', 'important'); });
  await page.waitForTimeout(notice + 700);
  assert.deepEqual(asked, []);
  await page.evaluate(() => { document.querySelector('.missed').style.removeProperty('margin-top'); });
  await noted();
  assert.deepEqual([words(), await kept()], [[[`${NONE}b`, 1]], { off: false, told: true, sent: [`${NONE}b`] }]);
  // After that the line comes with the sending.
  notice = 1e6;
  await search(`${NONE}c`, true);
  await noted();
  assert.deepEqual([asked.length, errors], [2, []]);
});

test('Enter finishes a search; a question is counted by what it asks about; close spellings are still a miss', async () => {
  await told();
  await page.goto(base);
  await search(`How do I say ${NONE}q in Latin?`, true);
  await noted();
  // A slip of the pen: other entries are shown, and the line stands above them.
  await search('pyjamqs', true);
  await noted();
  assert.match(await page.locator('#results').textContent(), /^No entry for “pyjamqs”/);
  assert.equal(await page.locator('.meta + .missed').count(), 1);
  assert.deepEqual(words(), [['pyjamqs', 1], [`${NONE}q`, 1]]);
  // What the lexicon has is not missed.
  await search('soap', true); await search('sapo', true);
  await quiet();
  assert.equal(asked.length, 2);
});

test('more than five words are not sent', async () => {
  await told();
  await page.goto(base);
  await search(`${NONE} zub zuc zud zuf zug`, true);
  await quiet();
  assert.deepEqual([asked, await line().isVisible()], [[], false]);
  await search(`${NONE} zub zuc zud zuf`, true);
  await noted();
  assert.deepEqual(words(), [[`${NONE} zub zuc zud zuf`, 1]]);
  // The review page says the number, and it is the script's.
  assert.match(readFileSync(`${ROOT}src/missed.js`, 'utf-8'), /const WORDS_MAX = 5;/);
  assert.match(made['assets/review.js'], /plūra quam quīnque verba nōn mittuntur[\s\S]*more than five words are not sent/);
});

test('what is not a word or a phrase never leaves the device', async () => {
  await page.goto(base);
  for (const typed of [`${NONE}1`, `${NONE}@example.org`, 'example.org/zyzzyx', '+359 888 123 456', 'σάπωνzyzzyx', NONE.repeat(11)]) {
    await search(typed, true);
    await quiet();
    assert.equal(await line().isVisible(), false, typed);
  }
  assert.deepEqual([asked, await kept()], [[], null]);
});

test('it can be turned off where it happens, and in the settings, and stays off', async () => {
  await page.goto(base);
  await search(NONE, true);
  await noted();
  const off = () => page.locator('#missed-setting [aria-pressed="true"]').evaluate(node => node.textContent);
  assert.equal(await off(), 'Sent');
  await line().getByRole('button', { name: 'Don’t send any more' }).click();
  await page.getByText('Searches that find nothing are not sent from this device.').waitFor();
  assert.deepEqual([await off(), (await kept()).off], ['Not sent', true]);
  await search(`${NONE}a`, true);
  await quiet();
  assert.equal(await line().isVisible(), false);
  await page.goto(base);
  await search(`${NONE}b`, true);
  await quiet();
  assert.equal(asked.length, 1);
  // Back on, behind "Aa"; and off again there, before what was just typed is sent.
  await page.locator('.settings summary').click();
  await page.locator('#missed-setting button', { hasText: /^Sent$/ }).click();
  await page.locator('.settings summary').click();
  await search(`${NONE}c`, true);
  await page.locator('.settings summary').click();
  await page.locator('#missed-setting button', { hasText: 'Not sent' }).click();
  await quiet();
  assert.equal(asked.length, 1);
  await page.locator('#missed-setting button', { hasText: /^Sent$/ }).click();
  await search(`${NONE}d`, true);
  await noted();
  assert.deepEqual([words().length, errors], [2, []]);
});

test('a browser that asks not to be tracked sends nothing, and one that keeps nothing neither', async () => {
  for (const [what, init] of [
    ['Global Privacy Control', () => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true, configurable: true })],
    ['Do Not Track', () => Object.defineProperty(Navigator.prototype, 'doNotTrack', { get: () => '1', configurable: true })],
    ['no storage', () => { Storage.prototype.setItem = () => { throw new Error('denied'); }; }]
  ]) {
    await visit(init);
    await page.goto(base);
    await search(NONE, true);
    await quiet();
    assert.equal(await page.locator('.missed:visible').count(), 0, what);
    assert.deepEqual([asked, errors], [[], []], what);
  }
});

test('offline nothing is sent or kept; what fails is said to have failed, and is tried at another time', async () => {
  await page.goto(base);
  await search('soap');
  await context.setOffline(true);
  await search(NONE, true);
  await quiet();
  assert.deepEqual([asked.length, await line().isVisible(), await kept()], [0, false, null]);
  await context.setOffline(false);
  await quiet();
  assert.equal(asked.length, 0, 'it was not kept for later');
  for (const [what, fail] of [['the server fails', () => Response.json({ ok: false }, { status: 500 })], ['too many', () => Response.json({ ok: false }, { status: 429 })],
    ['another page answers', () => new Response('<!doctype html>', { status: 200 })], ['the connection is cut', () => null]]) {
    answer = fail;
    await search('soap'); await search(NONE, true);
    await page.getByText('These words could not be noted as missing.').waitFor();
    assert.deepEqual((await kept()).sent, [], what);
  }
  answer = null;
  await search('soap'); await search(NONE, true);
  await noted();
  assert.deepEqual([words(), errors], [[[NONE, 1]], []]);
});

test('a search in one category sends nothing, from its page or from the front page', async () => {
  for (const path of ['k/corpus.html', 'index.html?cat=corpus']) {
    await page.goto(base + path);
    await search(NONE, true);
    await quiet();
    assert.deepEqual([await page.locator('.missed:visible').count(), asked], [0, []], path);
  }
  // Asked of the whole lexicon after that, it is.
  await page.locator('#search-all').click();
  await noted();
  assert.deepEqual(words(), [[NONE, 1]]);
});

test('no other page and no game loads it, and no page sends anything by being opened', async () => {
  const pages = readdirSync(ROOT).filter(name => name.endsWith('.html'));
  assert.ok(pages.includes('hora.html') && pages.includes('games.html'));
  for (const name of [...pages, 'k/corpus.html', 'c/soap.html'])
    assert.equal((made[name] || readFileSync(ROOT + name, 'utf-8')).includes('missed.js'), ['index.html', 'review.html'].includes(name), name);
  for (const name of ['index.html', 'review.html', 'hora.html', 'theodorus.html', 'verbum-deest.html', 'aenigmata.html', 'praelectio.html', 'vere-an-falso.html', 'practice.html', 'chartae.html']) {
    await page.goto(base + name);
    await page.waitForLoadState('networkidle');
  }
  assert.deepEqual([asked, elsewhere, errors], [[], [], []]);
});

test('it fits a phone in both languages, and the review page says what is stored', async () => {
  for (const [language, said, stop, start] of [['en', /^These words were sent/, 'Don’t send any more', 'Allow sending'], ['la', /^Haec verba missa et notāta sunt/, 'Nōlī plūra mittere', 'Sine mittī']]) for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 568 });
    await page.goto(base);
    await page.evaluate(value => { localStorage.setItem('lexicon-practice-lang', value); localStorage.removeItem('lexicon-missed'); }, language);
    await page.reload();
    for (const query of [NONE, 'pyjamqs']) {
      await search(query, true);
      await page.waitForFunction(pattern => { const line = document.querySelector('.missed'); return line && !line.hidden && new RegExp(pattern).test(line.firstChild.textContent); }, said.source);
      assert.equal(await line().getAttribute('lang'), language);
      assert.deepEqual([await overflows(), await small()], [false, []], `${language} ${width} ${query}`);
    }
    await line().getByRole('button', { name: stop }).click();
    await line().getByRole('button', { name: start }).waitFor();
    assert.deepEqual([await overflows(), await small()], [false, []]);
    await page.locator('.settings summary').click();
    assert.equal(await overflows(), false);
    const panel = await page.locator('.settings-panel').boundingBox();
    assert.ok(panel.x >= 0 && panel.x + panel.width <= width);
  }
  await page.goto(`${base}review.html`);
  await page.locator('#privacy').waitFor();
  assert.match(await page.locator('#privacy').textContent(), /quaesīta in lexicō nōn inveniuntur.* etiam nōmen aut sententia.* post annum haec dēlentur/);
  await page.locator('#r-lang [data-lang="en"]').click();
  assert.match(await page.locator('#privacy').textContent(), /a name or a sentence too.* the words, the day, and how many times .* nothing else; these counts are deleted after a year\..* turn this off/);
  assert.equal(await page.locator('#missed-setting').count(), 1);
  // About says the same, with the way to the rest.
  await page.goto(`${base}#about`);
  assert.match(await page.locator('.about-missed').textContent(), /a name or a sentence too.*for a year, and nothing else\. You can turn this off/);
  assert.equal(await page.locator('.about-missed a').getAttribute('href'), 'review.html#privacy');
  assert.deepEqual(errors, []);
});
