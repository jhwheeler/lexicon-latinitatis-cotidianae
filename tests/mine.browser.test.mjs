import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// Recents and favourites (src/mine.js; 24 December 2026): the star, the front page's line, the page of
// both lists, and the flash cards' choice and backup. Each test has a device of its own.
let browser, server, base;
before(async () => {
  server = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1', '--directory', fileURLToPath(new URL('..', import.meta.url))],
                 { stdio: ['ignore', 'pipe', 'pipe'] });
  base = await new Promise((resolve, reject) => {
    const read = chunk => { const port = /port (\d+)/.exec(String(chunk)); if (port) resolve(`http://127.0.0.1:${port[1]}/`); };
    server.stdout.on('data', read); server.stderr.on('data', read);
    server.on('exit', code => reject(new Error(`The test server stopped (${code})`)));
  });
  browser = await chromium.launch({ executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined,
    args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]') });
});
after(async () => { await browser?.close(); server?.kill(); });

const PHONES = [[390, 844], [320, 568]];
const device = async (width, height, options = {}) => {
  const context = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', ...options });
  const page = await context.newPage();
  return { context, page };
};
const kept = (page, key) => page.evaluate(name => JSON.parse(localStorage.getItem(name)), key);
const sideways = page => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
const rows = (page, list) => page.locator(`[data-list="${list}"] li > a`);

test('the star on an entry and on a Latin word keeps the page and lets it go', async () => {
  for (const [width, height] of [...PHONES, [1100, 800]]) {
    const { context, page } = await device(width, height);
    for (const [path, address, en, la] of [['c/hiccup.html', 'c/hiccup', 'hiccup', 'singultus, singultūs m.'], ['l/caccabus.html', 'l/caccabus', 'cooking pot', 'caccabus (cacabus), caccabī m.']]) {
      await page.goto(base + path);
      const star = page.getByRole('button', { name: 'Favourite' }), at = `${path} at ${width}px`;
      const { width: wide, height: tall } = await star.boundingBox();
      assert.ok(wide >= 44 && tall >= 44, at);
      assert.equal(await star.getAttribute('aria-pressed'), 'false');
      await star.click();
      assert.equal(await star.getAttribute('aria-pressed'), 'true');
      const { t, ...names } = (await kept(page, 'lexicon-favourites'))[address];
      assert.ok(Math.abs(Date.now() - t) < 60e3);
      assert.deepEqual(names, { en, la });
      await page.reload();
      assert.equal(await star.getAttribute('aria-pressed'), 'true', 'kept for the next visit');
      await star.click();
      assert.equal((await kept(page, 'lexicon-favourites'))[address], undefined);
      assert.equal(await sideways(page), false, at);
    }
    // An entry of several topics: they, the star, and Share stand side by side, and nothing is cut off.
    await page.goto(base + 'c/in-the-morning.html');
    assert.ok(await page.locator('.kind-links a').count() > 1);
    const edges = await page.locator('p.kind > *').evaluateAll(nodes => nodes.map(n => { const b = n.getBoundingClientRect(); return [b.left, b.right]; }));
    assert.equal(edges.length, 3);
    assert.ok(edges.every(([left, right], i) => right <= width - 15 && (!i || left >= edges[i - 1][1])), JSON.stringify(edges));
    await context.close();
  }
  // In Latin when Latin was chosen; hidden without scripts.
  const { context, page } = await device(1100, 800);
  await page.addInitScript(() => localStorage.setItem('lexicon-practice-lang', 'la'));
  await page.goto(base + 'c/hiccup.html');
  assert.equal(await page.locator('.star[lang="la"] .star-word').textContent(), 'Dīlēctum');
  await context.close();
  const bare = await device(390, 844, { javaScriptEnabled: false });
  await bare.page.goto(base + 'c/hiccup.html');
  assert.equal(await bare.page.locator('.star').count(), 0);
  await bare.page.goto(base + 'mine.html');
  assert.match(await bare.page.locator('.noscript-note').innerText(), /kept on your own device.* need JavaScript/);
  await bare.context.close();
});

test('a full storage: the star says that nothing was kept; a list of lookups that cannot be read begins again', async () => {
  const { context, page } = await device(320, 568);
  await page.goto(base + 'c/hiccup.html');
  await page.evaluate(() => localStorage.setItem('lexicon-seen', '{"soap":17'));
  await page.goto(base + 'c/soap.html');
  assert.deepEqual(Object.keys(await kept(page, 'lexicon-seen')), ['soap']);
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('full'); }; });
  await page.locator('.star').click();
  assert.equal(await page.locator('.star-word').textContent(), 'Not kept');
  assert.equal(await page.locator('.star').getAttribute('aria-pressed'), 'false');
  assert.equal(await sideways(page), false);
  await page.getByRole('button', { name: 'Favourite' }).waitFor();
  await context.close();
});

test('where nothing can be stored there is no star, and the pages still work', async () => {
  const { context, page } = await device(390, 844);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }));
  for (const path of ['c/hiccup.html', 'mine.html', 'index.html']) {
    await page.goto(base + path);
    assert.equal(await page.locator('.star').count(), 0);
  }
  assert.match(await page.locator('.try').textContent(), /^Try: /);
  assert.deepEqual(errors, []);
  await context.close();
});

test('the front page: Try for a newcomer; the last lookups, in one line, for a reader with a history', async () => {
  for (const [width, height] of PHONES) {
    const { context, page } = await device(width, height);
    const at = `${width} by ${height}`;
    await page.goto(base + 'index.html');
    assert.match(await page.locator('.try').textContent(), /^Try: /);
    const newcomer = await page.locator('.try').boundingBox();
    for (const id of ['leftovers', 'soap', 'how-are-you', 'hiccup']) await page.goto(base + `c/${id}.html`);
    await page.goto(base + 'index.html');
    await page.waitForLoadState('networkidle');
    const line = page.locator('.try'), links = line.locator('.mine-names a');
    assert.match(await line.textContent(), /^Recent: hiccup/, at);
    assert.equal(await links.first().getAttribute('href'), 'c/hiccup.html');
    assert.equal(await line.locator('.mine-all').getAttribute('href'), 'mine.html');
    const box = await line.boundingBox();
    assert.ok(box.height <= newcomer.height, `${at}: one line, no taller than Try`);
    for (const link of await line.locator('a').all()) assert.ok((await link.boundingBox()).height >= 44, at);
    // The first screen still holds the four tiles and the rubric of the topics above the bar.
    const floor = (await page.locator('.site-nav').boundingBox()).y;
    for (const part of [...await page.locator('.gtile').all(), page.locator('#contents-title')]) {
      const { y, height: tall } = await part.boundingBox();
      assert.ok(y + tall <= floor, at);
    }
    assert.equal(await sideways(page), false, at);
    // One long name takes what there is, and the way to the page stays.
    await page.evaluate(() => { localStorage.setItem('lexicon-seen', JSON.stringify({ hiccup: Date.now() })); localStorage.setItem('lexicon-recent', JSON.stringify({ hiccup: 'he who says what he likes will hear what he does not like' })); });
    await page.reload();
    const all = await line.locator('.mine-all').boundingBox();
    assert.ok(all.x + all.width <= width - 15 && (await line.boundingBox()).height <= newcomer.height, at);
    assert.equal(await sideways(page), false, at);
    await context.close();
  }
});

test('the front page names the entries of an old history from the search data, and a reader with only favourites sees those', async () => {
  const { context, page } = await device(390, 844);
  await page.goto(base + 'mine.html');
  // A device whose history is older than the names kept for the line.
  await page.evaluate(() => localStorage.setItem('lexicon-seen', JSON.stringify({ hiccup: 2, soap: 3, 'no-such-entry': 4 })));
  await page.goto(base + 'index.html');
  await page.locator('.try.mine-line').waitFor();
  assert.match(await page.locator('.mine-names').textContent(), /^Recent: soap · hiccup$/);
  assert.deepEqual(Object.keys(await kept(page, 'lexicon-recent')).sort(), ['hiccup', 'soap']);
  await page.evaluate(() => { localStorage.removeItem('lexicon-seen'); localStorage.setItem('lexicon-favourites', JSON.stringify({ 'l/caccabus': { t: 1, en: 'cooking pot', la: 'caccabus (cacabus), caccabī m.' } })); });
  await page.reload();
  assert.match(await page.locator('.mine-names').textContent(), /^Favourites: caccabus/);
  await context.close();
});

test('coming back to the front page from an entry finds it in the line', async () => {
  const { context, page } = await device(390, 844);
  await page.goto(base + 'index.html');
  await page.goto(base + 'c/soap.html');
  await page.goBack();
  await page.waitForFunction(() => /^Recent: soap/.test(document.querySelector('.try').textContent));
  await context.close();
});

test('the page of both lists: in order, with their Latin, one taken out, the recents cleared in two taps', async () => {
  for (const [width, height] of PHONES) {
    const { context, page } = await device(width, height);
    await page.goto(base + 'mine.html');
    assert.equal(await page.locator('#mine ul').count(), 0);
    assert.match(await page.locator('#mine').textContent(), /tap the star above its headword/);
    await page.evaluate(() => localStorage.setItem('lexicon-seen', JSON.stringify({ 'no-such-entry': 1 })));
    for (const path of ['c/soap.html', 'l/caccabus.html', 'c/hiccup.html']) { await page.goto(base + path); await page.locator('.star').click(); }
    await page.goto(base + 'c/leftovers.html');
    await page.goto(base + 'mine.html');
    assert.deepEqual(await rows(page, 'favourites').evaluateAll(nodes => nodes.map(n => n.getAttribute('href'))), ['c/hiccup.html', 'l/caccabus.html', 'c/soap.html']);
    assert.deepEqual(await rows(page, 'recent').evaluateAll(nodes => nodes.map(n => n.getAttribute('href'))), ['c/leftovers.html', 'c/hiccup.html', 'c/soap.html']);
    assert.equal(await rows(page, 'favourites').first().locator('[lang="la"]').textContent(), 'singultus, singultūs m.');
    assert.equal(await sideways(page), false);
    for (const control of await page.locator('#mine :is(button, .wlist a)').all()) { const b = await control.boundingBox(); assert.ok(b.height >= 44 && b.width >= 44); }
    await page.getByRole('button', { name: 'Remove: caccabus (cacabus), caccabī m.' }).click();
    assert.deepEqual(Object.keys(await kept(page, 'lexicon-favourites')), ['c/soap', 'c/hiccup']);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Remove: soap');
    await page.locator('[data-list="recent"] .mine-remove').first().click();
    assert.equal('leftovers' in await kept(page, 'lexicon-seen'), false);
    const clear = page.locator('.mine-clear');
    await clear.click();
    assert.equal(await rows(page, 'recent').count(), 2, 'one tap asks');
    assert.equal(await clear.textContent(), 'Tap again to clear');
    await clear.click();
    assert.deepEqual(await kept(page, 'lexicon-seen'), {});
    assert.equal(await rows(page, 'favourites').count(), 2, 'the favourites stay');
    await context.close();
  }
});

test('the page of both lists draws thirty recents at a time, and in Latin when Latin is chosen', async () => {
  const { context, page } = await device(390, 844);
  await page.goto(base + 'mine.html');
  const total = await page.evaluate(() => {
    const seen = Object.fromEntries(window.lexiconPractice.cards.slice(0, 45).map((card, n) => [card.i, 1000 + n]));
    localStorage.setItem('lexicon-seen', JSON.stringify(seen));
    return Object.keys(seen).length;
  });
  assert.equal(total, 45);
  await page.reload();
  assert.equal(await rows(page, 'recent').count(), 30);
  await page.getByRole('button', { name: 'Show 15 more' }).click();
  assert.equal(await rows(page, 'recent').count(), 45);
  await page.locator('.settings summary').click();
  await page.locator('[data-lang-choice="la"]').click();
  assert.equal(await page.locator('h1').textContent(), 'Dīlēcta et recentia');
  assert.equal(await page.locator('h1').getAttribute('lang'), 'la');
  await context.close();
});

test('the flash cards can be narrowed to the favourites, and the backup carries them', async () => {
  const { context, page } = await device(390, 844);
  for (const path of ['c/soap.html', 'l/caccabus.html', 'c/hiccup.html']) { await page.goto(base + path); await page.locator('.star').click(); }
  await page.goto(base + 'practice.html');
  await page.locator('#p-deck > summary').click();
  const choice = page.locator('button[data-group="mine"][data-id="favourites"]');
  await page.evaluate(() => { for (let n = document.querySelector('[data-id="favourites"]'); n; n = n.parentElement) if (n.tagName === 'DETAILS') n.open = true; });
  assert.match(await choice.textContent(), /^Favourites\D*2$/, 'the entries only');
  await choice.click();
  assert.deepEqual((await kept(page, 'lexicon-practice-deck')).mine, ['favourites']);
  assert.match(await page.locator('#practice').textContent(), /2 cards/);
  const text = await page.evaluate(() => { document.getElementById('p-export').click(); return document.getElementById('p-export-text').value; });
  assert.deepEqual(Object.keys(JSON.parse(text).favourites).sort(), ['c/hiccup', 'c/soap', 'l/caccabus']);
  await context.close();
  // Another device, with a favourite of its own: both are kept, and what is not a page is left out.
  const other = await device(390, 844);
  await other.page.goto(base + 'c/soap.html');
  await other.page.locator('.star').click();
  const own = (await kept(other.page, 'lexicon-favourites'))['c/soap'].t;
  await other.page.goto(base + 'practice.html');
  const said = await other.page.evaluate(value => {
    const incoming = JSON.parse(value);
    incoming.favourites['javascript:alert(1)'] = { t: 1, en: 'x', la: 'x' };
    document.getElementById('p-import-text').value = JSON.stringify(incoming);
    document.getElementById('p-import').click();
    return document.getElementById('p-import-status').textContent;
  }, text);
  assert.match(said, /; 2 favourites added\.$/);
  const after = await kept(other.page, 'lexicon-favourites');
  assert.deepEqual(Object.keys(after).sort(), ['c/hiccup', 'c/soap', 'l/caccabus']);
  assert.equal(after['c/soap'].t, own);
  await other.context.close();
});

test('the page of both lists opens without a connection', async () => {
  const { context, page } = await device(390, 844, { serviceWorkers: 'allow' });
  await page.goto(base + 'c/hiccup.html');
  await page.locator('.star').click();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.goto(base + 'mine.html');
  assert.equal(await rows(page, 'favourites').first().locator('.w-en').textContent(), 'hiccup');
  await context.close();
});
