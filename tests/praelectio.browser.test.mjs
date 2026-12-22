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
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('lexicon-practice-lang', 'la'); });
  await page.goto(at('praelectio.html'));
});
after(async () => { await browser?.close(); server?.kill(); });

const passages = () => page.evaluate(() => window.lexiconPraelectio.passages);
const cue = () => page.locator('#g-cue').textContent();
const learn = id => page.locator(`[data-passage="${id}"] [data-act="learn"]`).click();
// The sorting step: tap the words given (indices of the passage's words, or 'all'), then on to the cards.
async function sortAndLearn(id, indices) {
  await learn(id);
  await page.locator('#g-sort').waitFor();
  if (indices === 'all') {
    const buttons = page.locator('#g-words .sw');
    for (let i = 0, n = await buttons.count(); i < n; i++) await buttons.nth(i).click();
  } else for (const i of indices) await page.locator(`#g-words .sw[data-word="${i}"]`).click();
  await page.locator('#g-learn').click();
}
const hold = async () => { await page.locator('#g-show').click(); await page.locator('#g-got').click(); };
// The sorting step shows each word's headword alone, once (the first word of its dictionary form).
const headword = latin => latin.split(/[\s,(]/)[0];
const headwords = passage => [...new Set(passage.words.map(w => headword(w[0])))];
const sortWords = () => page.locator('#g-words .sw').evaluateAll(nodes => nodes.map(n => n.textContent));

test('the lobby lists the passages, in Latin and in English, as chosen', async () => {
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
  assert.match(await page.locator('#lobby').textContent(), /Ask the words I already hold or know too/);
  await page.locator('#lang button[data-lang="la"]').click();
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-practice-lang')), 'la');
});

test('the cards: Iterum brings a word round again, Redī undoes a mark, and the passage opens after them', async () => {
  const data = await passages();
  const passage = data.find(p => p.id === 'ad-terentiam');
  const MARKED = 6;
  await sortAndLearn('ad-terentiam', [0, 1, 2, 3, 4, 5]);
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
  for (let i = 1; i < MARKED; i++) {
    assert.equal(await cue(), passage.words[i][0]);
    await hold();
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
  assert.equal(await page.locator('#g-words .sw').count(), passage.words.length - 1);
  assert.ok(!(await sortWords()).includes(headword(passage.words[0][0])));
  assert.match(await page.locator('#g-sort-count').textContent(), /1 omissa/);
  await page.locator('#g-close').click();
  await page.locator('#opt-all').check();
  assert.match(await item.textContent(), new RegExp(`${passage.words.length} verba · `));
  await sortAndLearn('cenabis-bene', [0]);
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
  assert.match(await page.locator('#gloss a').getAttribute('href'), /^c\/[a-z0-9-]+\.html\?ex=praelectio&ad=[a-z0-9-]+$/);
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
  // In the middle of the sorting: the words tapped are still tapped.
  await learn('vitam-beatiorem');
  await page.locator('#g-words .sw[data-word="1"]').click();
  await page.locator('#g-words .sw[data-word="4"]').click();
  await page.reload();
  assert.equal(await page.locator('#g-sort').isVisible(), true);
  assert.deepEqual(await page.locator('#g-words .sw[aria-pressed="true"]').evaluateAll(n => n.map(b => Number(b.dataset.word))), [1, 4]);
  await page.locator('#g-words .sw[data-word="0"]').click();
  await page.locator('#g-learn').click();
  await hold();
  await page.locator('#g-show').click();
  await page.reload();
  assert.ok(await page.locator('#game[open]').count(), 'the round opens again');
  assert.equal(await cue(), passage.words[1][0]);
  assert.equal(await page.locator('#g-back').isVisible(), true);
  assert.equal(await page.locator('#g-pos').textContent(), '1 / 3');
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
  await sortAndLearn('cenabis-bene', [0, 1]);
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

test('the sorting step: a tap marks a word, a second unmarks it, the counts follow, and only marked words become cards', async () => {
  const passage = (await passages()).find(p => p.id === 'dies-in-tuscis');
  await learn('dies-in-tuscis');
  assert.equal(await page.locator('#g-sort .sort-ask').textContent(), 'Quae verba nescīs? Tange.');
  assert.deepEqual(await sortWords(), headwords(passage), 'every word, by its headword, in the order of the text');
  assert.equal(await page.locator('#g-words .sw[aria-pressed="true"]').count(), 0, 'nothing marked at first');
  assert.equal(await page.locator('#g-read-now').isVisible(), true);
  assert.equal(await page.locator('#g-learn').isHidden(), true);
  const word = i => page.locator(`#g-words .sw[data-word="${i}"]`);
  await word(2).click(); await word(5).click(); await word(9).click();
  assert.equal(await word(5).getAttribute('aria-pressed'), 'true');
  assert.equal(await word(5).evaluate(n => getComputedStyle(n).fontWeight), '700', 'marked by weight, not colour alone');
  await word(9).click();
  assert.equal(await word(9).getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('#g-learn').textContent(), 'Verba disce (2)');
  assert.match(await page.locator('#g-sort-count').textContent(), new RegExp(`${headwords(passage).length} verba · 2 ut ignōta notāta`));
  assert.equal(await page.locator('#g-read-now').isHidden(), true);
  await page.locator('#g-learn').click();
  assert.equal(await cue(), passage.words[2][0]);
  await hold();
  assert.equal(await cue(), passage.words[5][0]);
  await hold();
  assert.equal(await page.locator('#reading').isVisible(), true);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio')));
  assert.deepEqual(stored.p['dies-in-tuscis'].unknown, [2, 5]);
  // The words passed over are known now; the two tapped become known when the passage is marked read.
  assert.equal(stored.known[passage.words[0][2]], 1);
  assert.equal(stored.known[passage.words[2][2]], undefined);
  await page.locator('#r-read').click();
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio')));
  assert.equal(after.known[passage.words[2][2]], 1);
});

test('more than 15 words marked come in sets of 15, each finished before the next, kept across a reload', async () => {
  // Twenty words of Mēnsa Baucidis, one of them (mēnsa) standing twice in the passage in two senses:
  // marked once, both senses become cards, so the second set has the six others.
  const passage = (await passages()).find(p => p.id === 'mensa-baucidis');
  await sortAndLearn('mensa-baucidis', [...Array(20).keys()]);
  const sets = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio-round')).sets);
  assert.equal(sets[0].length, 15);
  assert.ok(sets[1].length >= 5 && sets[1].length <= 15);
  assert.deepEqual(sets.flat(), [...sets.flat()].sort((a, b) => a - b), 'in the order of the text');
  assert.equal(await page.locator('#g-pos').textContent(), '0 / 15');
  assert.match(await page.locator('#g-deck').textContent(), /pars 1 ex 2/);
  for (const i of sets[0]) { assert.equal(await cue(), passage.words[i][0]); await hold(); }
  assert.equal(await page.locator('#g-end').textContent(), 'Pars 1 ex 2 perfecta.');
  assert.equal(await page.locator('#g-to-passage').isVisible(), true);
  await page.locator('#g-next-set').click();
  assert.equal(await page.locator('#g-pos').textContent(), `0 / ${sets[1].length}`);
  await hold(); await hold();
  await page.reload();                                  // in the middle of a set
  assert.equal(await cue(), passage.words[sets[1][2]][0]);
  assert.equal(await page.locator('#g-pos').textContent(), `2 / ${sets[1].length}`);
  for (let i = 2; i < sets[1].length; i++) await hold();
  assert.equal(await page.locator('#reading').isVisible(), true);
  await page.locator('#r-lobby').click();
  assert.equal(await page.locator('[data-passage="mensa-baucidis"] .state').getAttribute('data-state'), 'learned');
});

test('cards stopped after a set go on from the next set, and the words can still be sorted again', async () => {
  const passage = (await passages()).find(p => p.id === 'o-fortunatos');
  await sortAndLearn('o-fortunatos', [...Array(20).keys()]);
  const sets = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio-round')).sets);
  assert.equal(sets.length, 2);
  // The first word marked Iterum comes round once more at the end of the set: fifteen holds in all.
  await page.locator('#g-show').click();
  await page.locator('#g-again').click();
  for (let i = 0; i < sets[0].length; i++) await hold();
  assert.equal(await page.locator('#g-end').textContent(), 'Pars 1 ex 2 perfecta.');
  await page.locator('#g-to-passage').click();
  assert.equal(await page.locator('#reading').isVisible(), true);
  assert.equal(await page.locator('#r-cards').textContent(), 'Perge: pars 2 ex 2');
  await page.locator('#r-lobby').click();
  const item = page.locator('[data-passage="o-fortunatos"]');
  assert.equal(await item.locator('[data-act="resume"]').textContent(), 'Perge: pars 2 ex 2');
  assert.equal(await item.locator('.state').getAttribute('data-state'), 'sorted');
  await page.reload();
  await item.locator('[data-act="resume"]').click();
  assert.equal(await cue(), passage.words[sets[1][0]][0], 'the next set, not the sorting step');
  assert.equal(await page.locator('#g-pos').textContent(), `0 / ${sets[1].length}`);
  for (let i = 0; i < sets[1].length; i++) await hold();
  assert.equal(await page.locator('#reading').isVisible(), true);
  assert.deepEqual((await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio')))).p['o-fortunatos'].missed, [sets[0][0]]);
  await page.locator('#r-lobby').click();
  assert.equal(await item.locator('.state').getAttribute('data-state'), 'learned');
  assert.equal(await item.locator('[data-act="resume"]').count(), 0);
  // The sorting step can still be opened on purpose: the button that sorts again.
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('lexicon-praelectio')); s.p['o-fortunatos'].learned = false; s.p['o-fortunatos'].progress = { sets: [[0, 1]], set: 0, missed: [] }; localStorage.setItem('lexicon-praelectio', JSON.stringify(s)); });
  await page.reload();
  await item.locator('button[data-act="learn"]').click();
  assert.equal(await page.locator('#g-sort').isVisible(), true);
});

test('a word passed over is not listed in another passage, the switch brings it back, and a tapped gloss undoes it', async () => {
  const data = await passages();
  const first = data.find(p => p.id === 'cenabis-bene'), second = data.find(p => p.id === 'vulpes-et-ciconia');
  const dinner = second.words.findIndex(w => w[2] === 'dinner');
  assert.ok(first.words.some(w => w[2] === 'dinner') && dinner >= 0);
  await learn('cenabis-bene');
  await page.locator('#g-read-now').click();                  // nothing marked: all known, straight to the passage
  assert.equal(await page.locator('#reading').isVisible(), true);
  await page.locator('#r-lobby').click();
  assert.equal(await page.locator('[data-passage="cenabis-bene"] .state').getAttribute('data-state'), 'learned');
  const item = page.locator('[data-passage="vulpes-et-ciconia"]');
  assert.match(await item.textContent(), /omissa/);
  await learn('vulpes-et-ciconia');
  assert.ok(!(await sortWords()).includes('cēna'), 'cēna is not listed again');
  assert.match(await page.locator('#g-sort-count').textContent(), /omissa, quia jam tenēs aut nōvistī/);
  await page.locator('#g-close').click();
  await page.locator('#opt-all').check();
  await learn('vulpes-et-ciconia');
  assert.ok((await sortWords()).includes('cēna'), 'the switch brings it back');
  await page.locator('#g-close').click();
  await page.locator('#opt-all').uncheck();
  // In the reading of the first passage a tapped gloss of cēnam: not known after all.
  await page.locator('[data-passage="cenabis-bene"] [data-act="read"]').click();
  const index = first.words.findIndex(w => w[2] === 'dinner');
  await page.locator(`#r-text .w[data-g="${index}"]`).first().click();
  assert.equal(await page.locator(`#r-text .w[data-g="${index}"].missed`).count(), 1);
  assert.match(await page.locator('#r-missed-list').textContent(), /cēna, cēnae f\./);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-praelectio')));
  assert.deepEqual(stored.p['cenabis-bene'].missed, [index]);
  assert.equal(stored.known.dinner, undefined);
  await page.locator('#r-lobby').click();
  await learn('vulpes-et-ciconia');
  assert.ok((await sortWords()).includes('cēna'), 'listed again once looked up');
});

test('the phone: no sideways scroll, controls tall enough, at 390 by 844 and 320 by 568, the longest list included', async () => {
  for (const [width, height] of [[390, 844], [320, 568]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => { localStorage.clear(); localStorage.setItem('lexicon-practice-lang', 'la'); });       // the words sorted at 390 are not known at 320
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
    await learn('mensa-baucidis');                     // the longest list (mēnsa stands twice, listed once)
    const longest = (await passages()).find(p => p.id === 'mensa-baucidis');
    assert.equal(await page.locator('#g-words .sw').count(), headwords(longest).length);
    assert.ok(headwords(longest).length >= 80);
    await check('sorting');
    await page.locator('#g-words .sw').nth(40).click();
    const button = await page.locator('#g-learn').boundingBox();
    assert.ok(button.y + button.height <= height && button.y > height / 2, 'the controls stay at the foot, in reach');
    await page.locator('#g-learn').click();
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

// What the independent checker of the pages found on 29 November 2026 ------------------------------------

test('the lobby is drawn again when the cards are closed, and it counts headwords as the sorting step does', async () => {
  const twice = (await passages()).find(p => headwords(p).length < p.words.length);
  assert.ok(twice, 'a passage with a headword that stands twice');
  const item = page.locator(`[data-passage="${twice.id}"]`);
  assert.match(await item.textContent(), new RegExp(`\\b${headwords(twice).length} verba · novus`));
  await learn(twice.id);
  await page.locator('#g-sort').waitFor();
  assert.match(await page.locator('#g-sort-count').textContent(), new RegExp(`^${headwords(twice).length} verba`));
  for (const i of [0, 1, 2]) await page.locator('#g-words .sw').nth(i).click();
  await page.locator('#g-learn').click();
  await hold();
  await page.locator('#g-close').click();
  // Without a reload, the lobby shows that this passage's cards are in progress.
  assert.doesNotMatch(await item.textContent(), /novus/);
});

test('an entry opened from a gloss has a link back to the passage', async () => {
  const passage = (await passages())[0];
  await page.locator(`[data-passage="${passage.id}"] [data-act="read"]`).click();
  const index = passage.words.findIndex(w => w[2]);
  await page.locator(`[data-g="${index}"]`).first().click();
  await page.locator('#gloss a').click();
  await page.waitForURL(url => url.pathname.endsWith(`/c/${passage.words[index][2]}.html`));
  const back = page.locator('.round-back a');
  assert.equal(await back.getAttribute('href'), `../praelectio.html#${passage.id}`);
  await back.click();
  await page.waitForURL(url => url.pathname.endsWith('/praelectio.html'));
});
