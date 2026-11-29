import { before, beforeEach, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// Praelēctiō (29 November 2026): the words of a short classical passage as cards, then the passage.
// The page is served over HTTP, as the published site is; run after a build.
let browser, page, server, base;
const at = path => base + path;

before(async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  server = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1', '--directory', root],
                 { stdio: ['ignore', 'pipe', 'pipe'] });
  base = await new Promise((resolve, reject) => {
    const read = chunk => { const port = /port (\d+)/.exec(String(chunk)); if (port) resolve(`http://127.0.0.1:${port[1]}/`); };
    server.stdout.on('data', read);
    server.stderr.on('data', read);
    server.on('exit', code => reject(new Error(`The test server stopped (${code})`)));
  });
  browser = await chromium.launch({
    executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined,
    args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]')
  });
  page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
});
beforeEach(async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(at('praelectio.html'));
  await page.evaluate(() => localStorage.clear());
  await page.goto(at('praelectio.html'));
});
after(async () => { await browser?.close(); server?.kill(); });

const passages = () => page.evaluate(() => window.lexiconPraelectio.passages);
const cue = () => page.locator('#g-cue').textContent();
const learn = id => page.locator(`[data-passage="${id}"] [data-act="learn"]`).click();
async function markAll(got = true) {
  while (await page.locator('#game[open]').count()) {
    await page.locator('#g-show').click();
    await page.locator(got ? '#g-got' : '#g-again').click();
  }
}

test('the lobby lists the passages, in Latin by default and in English when chosen', async () => {
  const data = await passages();
  assert.ok(data.length >= 6);
  assert.equal(await page.locator('.pitem').count(), data.length);
  assert.equal(await page.locator('html').getAttribute('lang'), 'la');
  assert.match(await page.locator('.pitem').first().textContent(), /verba · novus/);
  assert.equal(await page.locator('.pitem .ptitle').first().getAttribute('lang'), 'la');
  await page.locator('#lang button[data-lang="en"]').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.match(await page.locator('.pitem').first().textContent(), /words · new/);
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-practice-lang')), 'en');
  await page.reload();
  assert.match(await page.locator('#lobby').textContent(), /Ask the words I already hold too/);
  await page.locator('#lang button[data-lang="la"]').click();
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-practice-lang')), null);
});

test('the cards: Iterum brings a word round again, Redī undoes a mark, and the passage opens after them', async () => {
  const data = await passages();
  const passage = data.find(p => p.id === 'ad-terentiam');
  await learn('ad-terentiam');
  assert.ok(await page.locator('#game[open]').count());
  const first = passage.words[0][0];
  assert.equal(await cue(), first);
  assert.equal(await page.locator('#g-back').isHidden(), true);
  await page.locator('#g-card').click();                     // a tap on the card shows the back
  assert.equal(await page.locator('#g-en').textContent(), passage.words[0][1]);
  assert.match(await page.locator('#g-clause b').textContent(), /^s$/);
  // Again: the next word comes; Redī brings the first back, its back shown, to be marked again.
  await page.locator('#g-again').click();
  assert.equal(await cue(), passage.words[1][0]);
  await page.locator('#g-undo').click();
  assert.equal(await cue(), first);
  assert.equal(await page.locator('#g-back').isVisible(), true);
  assert.equal(await page.locator('#g-undo').isDisabled(), true);
  // Again for good, then every other word held: the first comes round at the end.
  await page.locator('#g-again').click();
  for (let i = 1; i < passage.words.length; i++) {
    assert.equal(await cue(), passage.words[i][0]);
    await page.locator('#g-show').click();
    await page.locator('#g-got').click();
  }
  assert.equal(await cue(), first, 'the word marked Iterum comes round again');
  await page.locator('#g-show').click();
  await page.locator('#g-got').click();
  // The passage opens straight away, with the word marked quietly and listed at the foot.
  assert.equal(await page.locator('#game[open]').count(), 0);
  assert.equal(await page.locator('#reading').isVisible(), true);
  assert.equal(await page.locator('#r-title').textContent(), passage.title);
  assert.equal(await page.locator('#r-text .w.missed').count(), 1);
  assert.equal(await page.locator('#r-missed-list li').first().textContent(), `${first} ${passage.words[0][1]}`);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio')));
  assert.deepEqual(stored.p['ad-terentiam'].missed, [0]);
  assert.equal(stored.p['ad-terentiam'].learned, true);
});

test('a word held in the vocabulary practice is left out, and the switch brings it back', async () => {
  const data = await passages();
  const passage = data.find(p => p.id === 'cenabis-bene');
  const record = passage.words[0][2];
  assert.equal(record, 'dine');
  await page.evaluate(id => localStorage.setItem('lexicon-practice', JSON.stringify({ cards: { [id]: { b: 3, due: Date.now() + 864e5, t: Date.now() } }, at: Date.now() })), record);
  await page.reload();
  const item = page.locator('[data-passage="cenabis-bene"]');
  assert.match(await item.textContent(), new RegExp(`${passage.words.length - 1} verba \\(1 omissa`));
  await learn('cenabis-bene');
  assert.equal(await cue(), passage.words[1][0]);
  assert.match(await page.locator('#g-pos').textContent(), new RegExp(`/ ${passage.words.length - 1}$`));
  await page.locator('#g-close').click();
  await page.locator('#opt-all').check();
  assert.match(await item.textContent(), new RegExp(`${passage.words.length} verba · `));
  await learn('cenabis-bene');
  assert.equal(await cue(), passage.words[0][0]);
  // The practice's progress is read, never written.
  await page.locator('#g-show').click();
  await page.locator('#g-again').click();
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-practice')));
  assert.deepEqual(Object.keys(kept.cards), ['dine']);
  assert.equal(kept.cards.dine.b, 3);
});

test('the reading: a tapped word shows its gloss inside the screen at 320 pixels, and the English is hidden until asked', async () => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(at('praelectio.html#dies-in-tuscis'));
  assert.equal(await page.locator('#reading').isVisible(), true);
  assert.equal(await page.locator('#r-text .en:visible').count(), 0);
  assert.equal(await page.locator('#r-text .w.on').count(), 0);
  const spans = page.locator('#r-text .w');
  for (const index of [0, 5, await spans.count() - 1]) {
    const word = spans.nth(index);
    await page.keyboard.press('Escape');               // the gloss before closes (a tap elsewhere does the same)
    await word.scrollIntoViewIfNeeded();
    await word.click();
    assert.equal(await page.locator('#gloss').isVisible(), true);
    const g = await page.locator('#gloss').boundingBox(), w = await word.boundingBox();
    assert.ok(g.x >= 0 && g.x + g.width <= 320, `the gloss stays on the screen (${g.x}, ${g.width})`);
    assert.ok(g.y >= w.y + w.height || g.y + g.height <= w.y, 'the gloss does not cover the word');
  }
  // A glossed word gives its dictionary form, its English here, and the entry.
  const glossed = page.locator('#r-text .w[data-g]').nth(1);
  await page.keyboard.press('Escape');
  await glossed.click();
  const word = (await passages()).find(p => p.id === 'dies-in-tuscis').words[Number(await glossed.getAttribute('data-g'))];
  assert.equal(await page.locator('#gloss .gl').textContent(), word[0]);
  assert.equal(await page.locator('#gloss .ge').textContent(), word[1]);
  assert.match(await page.locator('#gloss a').getAttribute('href'), /^c\/[a-z0-9-]+\.html$/);
  await page.locator('#r-title').click();
  assert.equal(await page.locator('#gloss').isHidden(), true);
  await page.locator('#r-en').click();
  assert.equal(await page.locator('#r-text .en:visible').count(), await page.locator('#r-text .vl').count());
  assert.equal(await page.locator('#r-text .en').first().getAttribute('lang'), 'en');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
});

test('progress is kept after a reload: the round, the place in a passage, and what was read', async () => {
  const data = await passages();
  const passage = data.find(p => p.id === 'vitam-beatiorem');
  await learn('vitam-beatiorem');
  await page.locator('#g-show').click();
  await page.locator('#g-got').click();
  await page.locator('#g-show').click();
  await page.reload();
  assert.ok(await page.locator('#game[open]').count(), 'the round opens again');
  assert.equal(await cue(), passage.words[1][0]);
  assert.equal(await page.locator('#g-back').isVisible(), true);
  assert.equal(await page.locator('#g-pos').textContent(), `1 / ${passage.words.length}`);
  await page.locator('#g-skip').click();
  assert.equal(await page.locator('#reading').isVisible(), true);
  await page.locator('#r-read').click();
  assert.equal(await page.locator('#r-read').getAttribute('aria-pressed'), 'true');
  await page.locator('#r-lobby').click();
  assert.equal(await page.locator('[data-passage="vitam-beatiorem"] .state').getAttribute('data-state'), 'read');
  // The place in a passage: the line at the top of the screen.
  await page.setViewportSize({ width: 390, height: 500 });
  await page.locator('[data-passage="mensa-baucidis"] [data-act="read"]').click();
  await page.locator('#r-text .vl').nth(10).evaluate(node => node.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(400);
  await page.reload();
  assert.equal(await page.locator('#reading').isVisible(), true);
  assert.equal(await page.locator('#game[open]').count(), 0);
  const line = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio')).p['mensa-baucidis'].line);
  assert.ok(line >= 9 && line <= 11, `the place is kept (line ${line})`);
  const top = await page.locator(`#r-text .vl[data-line="${line}"]`).evaluate(node => node.getBoundingClientRect().top);
  assert.ok(top > 40 && top < 160, `the passage opens at its place (${top})`);
});

test('the missed words go into the reader’s lists only on a tap, keeping every other list', async () => {
  await page.evaluate(() => localStorage.setItem('lexicon-lists', JSON.stringify([{ id: 'l1', name: 'Mine', items: ['brush-teeth', 'towel'] }])));
  await page.reload();
  await learn('cenabis-bene');
  await page.locator('#g-show').click();
  await page.locator('#g-again').click();
  await page.locator('#g-skip').click();
  assert.equal(JSON.parse(await page.evaluate(() => localStorage.getItem('lexicon-lists'))).length, 1);
  await page.locator('#r-list').click();
  assert.match(await page.locator('#r-status').textContent(), /Praelēctiō · Cēnābis bene/);
  const lists = JSON.parse(await page.evaluate(() => localStorage.getItem('lexicon-lists')));
  assert.deepEqual(lists[0], { id: 'l1', name: 'Mine', items: ['brush-teeth', 'towel'] });
  assert.deepEqual(lists[1].items, ['dine']);
  await page.locator('#r-list').click();             // a second tap adds nothing twice
  assert.equal(JSON.parse(await page.evaluate(() => localStorage.getItem('lexicon-lists'))).length, 2);
  // A store that cannot be read is never overwritten.
  await page.evaluate(() => localStorage.setItem('lexicon-lists', '{"not": "a list"}'));
  await page.reload();
  assert.equal(await page.locator('#r-list').isHidden(), true);
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-lists')), '{"not": "a list"}');
});

test('the phone: no sideways scroll, controls tall enough, at 390 and 320 pixels', async () => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(at('praelectio.html'));
    const check = async where => {
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${where} at ${width}`);
      const short = await page.evaluate(() => [...document.querySelectorAll('button, a, label.opt')]
        .filter(node => node.offsetParent !== null || node.closest('dialog[open]'))
        .filter(node => { const r = node.getBoundingClientRect(); return r.width > 0 && r.height < 44; })
        .map(node => node.id || node.textContent.trim()));
      assert.deepEqual(short, [], `${where} at ${width}`);
    };
    await check('lobby');
    await learn('o-fortunatos');
    await page.locator('#g-show').click();
    await check('round');
    const heights = await page.locator('#g-marks .pbtn').evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().height));
    assert.ok(heights.every(h => h >= 52), 'the round’s buttons are 52 pixels or more');
    await page.locator('#g-skip').click();
    await check('reading');
  }
});

test('the page asks nothing of another site, and works with the network cut', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const app = await context.newPage();
  const foreign = [];
  app.on('request', request => { if (!request.url().startsWith(base) && !request.url().startsWith('data:')) foreign.push(request.url()); });
  await app.goto(at('praelectio.html'));
  await app.evaluate(() => navigator.serviceWorker.ready);
  await app.waitForFunction(() => navigator.serviceWorker.controller);
  await app.locator('[data-passage="o-rus"] [data-act="read"]').click();
  await app.locator('#r-text .w').first().click();
  assert.deepEqual(foreign, []);
  await context.setOffline(true);
  await app.reload();
  assert.equal(await app.locator('#r-title').textContent(), 'Ō rūs, quandō ego tē adspiciam');
  await app.goto(at('praelectio.html'));
  assert.ok(await app.locator('.pitem').count() >= 6);
  await context.close();
});
