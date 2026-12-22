import { before, beforeEach, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// Verbum deest (29 November 2026). The pages are served over HTTP, as the published site is.
let browser, page, server, base;
const pageUrl = path => base + path;
const GAME = 'verbum-deest.html';
const overflows = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
// The current sentence of the round kept on the device: its record, its form, and its pieces.
const current = () => page.evaluate(() => {
  const round = JSON.parse(localStorage.getItem('lexicon-verbum-round'));
  const item = round.items[round.at], word = window.lexiconVerbumDeest.words.find(w => w.i === item.i);
  const s = word.s.findIndex(x => x[5] === item.k);
  return { id: item.i, k: item.k, s, form: word.s[s][1], pieces: word.s[s][0], count: word.s.length, english: word.e };
});
// A round kept on the device that holds these sentences, given as [record id, key].
const keepRound = items => page.evaluate(items => localStorage.setItem('lexicon-verbum-round',
  JSON.stringify({ items: items.map(([i, k]) => ({ i, k })), at: 0, results: [], step: { state: 'open', typed: '', hints: 0 }, kept: Date.now() })), items);
const bare = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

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
  await page.goto(pageUrl(GAME));
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('lexicon-practice-lang', 'la'); });
  await page.reload();
});
after(async () => { await browser?.close(); server?.kill(); });

test('a round is played right, wrong, and shown, and kept after a reload', async () => {
  await page.locator('#start').click();
  assert.equal(await page.locator('#round').isVisible(), true);
  assert.match(await page.locator('#pos').textContent(), /^1 \/ 10$/);
  // The field takes Latin: no capitals, corrections, or spelling checks; its text is 16px or more.
  const gap = page.locator('#gap');
  for (const [name, value] of [['autocapitalize', 'off'], ['autocorrect', 'off'], ['autocomplete', 'off'], ['spellcheck', 'false'], ['lang', '']]) {
    assert.equal(await gap.getAttribute(name), value, name);
  }
  assert.ok(await gap.evaluate(node => parseFloat(getComputedStyle(node).fontSize)) >= 16);
  // The hint: first the English headword, then the first letter.
  let card = await current();
  await page.locator('#hint-btn').click();
  // Every sign of the headword is matched as any one character: a question mark left as it stood made the
  // letter before it optional, and the test failed whenever the first card was "when (when? (a question))".
  assert.match(await page.locator('#hint').textContent(), new RegExp(card.english.replace(/[^\p{L}\p{N} ]/gu, '.')));
  await page.locator('#hint-btn').click();
  assert.match(await page.locator('#hint').textContent(), /…/);
  // Right, typed without the macrons and in capitals: shown with its macrons, with a tick, in lapis.
  await gap.fill(bare(card.form).toUpperCase());
  await gap.press('Enter');
  const right = page.locator('#latin .word.right');
  assert.equal(await right.count(), card.pieces.length - 1);
  assert.equal((await right.first().textContent()).trim(), card.form);
  assert.equal(await right.first().locator('svg.tick').count(), 1);
  assert.equal(await page.locator('#entry').getAttribute('href'), `c/${card.id}.html?ex=verbum-deest`);
  const record = await page.evaluate(id => JSON.parse(localStorage.getItem('lexicon-verbum')).cards[id], card.id);
  assert.equal(record.b, 3);
  await page.locator('#next').click();
  // Wrong: what was typed stays, struck through, and the right form is shown.
  card = await current();
  await page.locator('#gap').fill('zzzz');
  await page.locator('#check').click();
  assert.equal(await page.locator('#latin .word.wrong .was').textContent(), 'zzzz');
  assert.match(await page.locator('#latin .word.wrong').first().textContent(), new RegExp(card.form + '$'));
  assert.equal(await page.evaluate(id => JSON.parse(localStorage.getItem('lexicon-verbum')).cards[id].b, card.id), 0);
  const missedId = card.id;
  await page.locator('#next').click();
  // Shown: counts as wrong.
  card = await current();
  await page.locator('#show').click();
  assert.equal(await page.locator('#latin .word.shown').count(), card.pieces.length - 1);
  assert.equal(await page.evaluate(id => JSON.parse(localStorage.getItem('lexicon-verbum')).cards[id].b, card.id), 0);
  await page.locator('#next').click();
  // The round is taken up again after a reload, at the same sentence, with what was typed.
  card = await current();
  await page.locator('#gap').fill('abc');
  await page.reload();
  assert.equal(await page.locator('#round').isVisible(), true);
  assert.match(await page.locator('#pos').textContent(), /^4 \/ 10$/);
  assert.equal(await page.locator('#gap').inputValue(), 'abc');
  assert.equal((await current()).id, card.id);
  // To the end: the tally and the words missed, each a link to its entry.
  for (let n = 4; n <= 10; n++) {
    await page.locator('#show').click();
    await page.locator('#next').click();
  }
  assert.equal(await page.locator('#end').isVisible(), true);
  assert.match(await page.locator('#tally').textContent(), /^Rēctē 1 ex 10\.$/);
  assert.equal(await page.locator('#missed a').count(), 9);
  assert.equal(await page.locator(`#missed a[href="c/${missedId}.html?ex=verbum-deest"]`).count(), 1);
});

test('macrons may be required, and then a form without them is tried again', async () => {
  await page.locator('#opt-strict').check();
  await page.reload();
  assert.equal(await page.locator('#opt-strict').isChecked(), true);
  await page.locator('#start').click();
  const card = await current();
  if (bare(card.form) === card.form) return;   // a form with no long vowel cannot show it
  await page.locator('#gap').fill(bare(card.form));
  await page.locator('#check').click();
  assert.equal(await page.locator('#message.apex').count(), 1);
  assert.equal(await page.locator('#gap').isVisible(), true);
  await page.locator('#gap').fill(card.form);
  await page.locator('#check').click();
  assert.equal(await page.locator('#latin .word.right').count() > 0, true);
});

test('a word answered wrong comes back in a later round in another of its sentences', async () => {
  // A deck of one word with several sentences: the first word that has three or more.
  const id = await page.evaluate(() => window.lexiconVerbumDeest.words.find(w => w.s.length >= 3).i);
  await page.evaluate(id => {
    const data = window.lexiconVerbumDeest;
    // Every other word is already known and far from due, so that the round holds this word alone.
    const cards = {};
    data.words.forEach(w => { if (w.i !== id) cards[w.i] = { b: 9, due: Date.now() + 400 * 864e5, t: Date.now(), n: 0 }; });
    localStorage.setItem('lexicon-verbum', JSON.stringify({ cards, at: Date.now() }));
  }, id);
  await page.reload();
  await page.locator('#start').click();
  const first = await current();
  assert.equal(first.id, id);
  await page.locator('#gap').fill('zzzz');
  await page.locator('#check').click();
  await page.locator('#next').click();
  assert.equal(await page.locator('#end').isVisible(), true);
  const record = await page.evaluate(id => JSON.parse(localStorage.getItem('lexicon-verbum')).cards[id], id);
  assert.equal(record.b, 0);
  assert.equal(record.n, (first.s + 1) % first.count);
  // Ten minutes and more later, it is due again, and comes in its next sentence.
  await page.evaluate(id => {
    const progress = JSON.parse(localStorage.getItem('lexicon-verbum'));
    progress.cards[id].due = Date.now() - 1000;
    localStorage.setItem('lexicon-verbum', JSON.stringify(progress));
  }, id);
  await page.locator('#to-lobby').click();
  await page.reload();
  await page.locator('#start').click();
  const second = await current();
  assert.equal(second.id, id);
  assert.notEqual(second.s, first.s);
});

test('the deck: my words by default, authors and categories narrowing each other', async () => {
  // Twenty words or more in the vocabulary practice make "My words" the first deck.
  const ids = await page.evaluate(() => window.lexiconVerbumDeest.words.slice(0, 25).map(w => w.i));
  await page.evaluate(ids => {
    const cards = Object.fromEntries(ids.map(id => [id, { b: 3, due: Date.now(), t: Date.now() }]));
    localStorage.setItem('lexicon-practice', JSON.stringify({ cards, at: Date.now() }));
  }, ids);
  const before = await page.evaluate(() => localStorage.getItem('lexicon-practice'));
  await page.reload();
  assert.equal(await page.locator('#mine .choice').getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('#count').textContent(), /^25 verba/);
  await page.locator('#mine .choice').click();
  assert.equal(await page.locator('#mine .choice').getAttribute('aria-pressed'), 'false');
  const all = await page.evaluate(() => window.lexiconVerbumDeest.words.length);
  assert.match(await page.locator('#count').textContent(), new RegExp('^' + all.toLocaleString('en') + ' verba'));
  // An author narrows; a second adds; a category narrows again; the choice is kept.
  await page.locator('#authors .choice[data-id="cicero"]').click();
  const cicero = parseInt((await page.locator('#count').textContent()).replace(/,/g, ''), 10);
  await page.locator('#authors .choice[data-id="plautus"]').click();
  const both = parseInt((await page.locator('#count').textContent()).replace(/,/g, ''), 10);
  assert.ok(cicero < all && both > cicero);
  await page.locator('#cats .choice').first().click();
  const narrowed = parseInt((await page.locator('#count').textContent()).replace(/,/g, ''), 10);
  assert.ok(narrowed < both);
  await page.reload();
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-verbum-deck')).authors), ['cicero', 'plautus']);
  // A round of the deck: each sentence is from the authors chosen.
  await page.locator('#start').click();
  const authors = await page.evaluate(() => {
    const data = window.lexiconVerbumDeest, round = JSON.parse(localStorage.getItem('lexicon-verbum-round'));
    return round.items.map(item => data.words.find(w => w.i === item.i).s.find(s => s[5] === item.k)[4].map(n => data.authors[n].id));
  });
  assert.ok(authors.every(list => list.includes('cicero') || list.includes('plautus')));
  // The vocabulary practice's progress is read, never written.
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-practice')), before);
});

test('a round keeps heads and sentences apart, and a kept card whose sentence is gone is dropped', async () => {
  // Every word new: rounds of ten drawn from the whole deck, many times over.
  const clash = await page.evaluate(() => {
    const words = window.lexiconVerbumDeest.words, head = l => /^(.+?)(?=\s*(?:,|\(|$))/.exec(l)[1];
    return words.filter(w => words.some(o => o !== w && head(o.l) === head(w.l))).length;
  });
  assert.ok(clash > 10, 'the data has records that share a head');
  for (let n = 0; n < 15; n++) {
    await page.evaluate(() => localStorage.removeItem('lexicon-verbum-round'));
    await page.reload();
    await page.locator('#start').click();
    const { heads, texts } = await page.evaluate(() => {
      const data = window.lexiconVerbumDeest, round = JSON.parse(localStorage.getItem('lexicon-verbum-round'));
      const head = l => /^(.+?)(?=\s*(?:,|\(|$))/.exec(l)[1];
      const picked = round.items.map(item => { const w = data.words.find(x => x.i === item.i); return [head(w.l), w.s.find(s => s[5] === item.k)]; });
      return { heads: picked.map(p => p[0]), texts: picked.map(([, s]) => s[0].join(s[1])) };
    });
    assert.equal(new Set(heads).size, heads.length, heads.join(', '));
    assert.equal(new Set(texts).size, texts.length);
  }
  // A kept round whose second card names a sentence the data no longer has: that card is dropped.
  const [a, b] = await page.evaluate(() => window.lexiconVerbumDeest.words.slice(0, 2).map(w => [w.i, w.s[0][5]]));
  await keepRound([a, [b[0], 'zzzzzz'], b]);
  await page.reload();
  assert.match(await page.locator('#pos').textContent(), /^1 \/ 2$/);
  assert.equal((await current()).k, a[1]);
});

test('another spelling of the same word is right, and the author\u2019s form is named', async () => {
  const item = await page.evaluate(() => {
    for (const w of window.lexiconVerbumDeest.words) for (const s of w.s) if (s[1] === 'ā' && s[6]) return [w.i, s[5]];
  });
  await keepRound([item]);
  await page.reload();
  await page.locator('#gap').fill('ab');
  await page.locator('#check').click();
  assert.equal(await page.locator('#latin .word.right').count() > 0, true);
  assert.equal((await page.locator('#latin .word.right').first().textContent()).trim(), 'ā');
  assert.equal(await page.locator('#wrote').textContent(), 'Auctor scrīpsit «ā».');
  assert.equal(await page.locator('#wrote span').getAttribute('lang'), 'la');
});

test('the Latin of a card agrees with verbum', async () => {
  await page.locator('#start').click();
  assert.equal(await page.locator('#status').textContent(), 'novum');
  await page.locator('#close').click();
  assert.match(await page.locator('#count').textContent(), / nunc repetenda · [\d,]+ nova$/);
  const one = await page.evaluate(() => window.lexiconVerbumDeest.words.slice(0, 2).map(w => w.i));
  await page.evaluate(([due, other]) => {
    const cards = {};
    window.lexiconVerbumDeest.words.forEach(w => { cards[w.i] = { b: 9, due: Date.now() + 400 * 864e5, t: 0, n: 0 }; });
    cards[due] = { b: 3, due: Date.now() - 1000, t: 0, n: 0 };
    delete cards[other];
    localStorage.setItem('lexicon-verbum', JSON.stringify({ cards, at: 0 }));
  }, one);
  await page.evaluate(() => localStorage.removeItem('lexicon-verbum-round'));
  await page.reload();
  assert.match(await page.locator('#count').textContent(), / 1 nunc repetendum · 1 novum$/);
});

test('on a small phone the field and Probā stay above the keyboard, for the longest sentence', async () => {
  await page.setViewportSize({ width: 320, height: 568 });
  // The longest sentence of Latin and English together, and the five with the most Latin after the gap.
  const items = await page.evaluate(() => {
    const all = [];
    for (const w of window.lexiconVerbumDeest.words) for (const s of w.s) all.push({ id: [w.i, s[5]], whole: (s[0].join(s[1]) + s[2]).length, after: s[0].slice(1).join(s[1]).length });
    const longest = all.reduce((a, b) => (b.whole > a.whole ? b : a));
    return [longest.id, ...all.sort((a, b) => b.after - a.after).slice(0, 5).map(x => x.id)];
  });
  for (const item of items) {
    await keepRound([item]);
    await page.reload();
    await page.locator('#gap').focus();
    await page.waitForTimeout(300);
    const check = await page.locator('#check').boundingBox(), field = await page.locator('#gap').boundingBox();
    assert.ok(check.y + check.height <= 300, `${item}: Probā ends at ${check.y + check.height}`);
    assert.ok(field.y >= 52, `${item}: the field is under the bar (${field.y})`);
    assert.equal(await overflows(), false);
  }
});

test('both languages, and the page follows the practice page’s choice', async () => {
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'la');
  assert.equal(await page.locator('#start').textContent(), 'Incipe');
  await page.locator('#lang button[data-lang="en"]').click();
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
  assert.equal(await page.locator('#start').textContent(), 'Start');
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-practice-lang')), 'en');
  await page.reload();
  assert.equal(await page.locator('#start').textContent(), 'Start');
  await page.locator('#start').click();
  assert.equal(await page.locator('#check').textContent(), 'Check');
  assert.equal(await page.locator('#latin').getAttribute('lang'), 'la');
  assert.equal(await page.locator('#english').getAttribute('lang'), 'en');
});

test('on a phone: nothing scrolls sideways, and the controls are tall enough', async () => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto(pageUrl(GAME));
    assert.equal(await overflows(), false, `lobby at ${width}`);
    const small = await page.evaluate(() => [...document.querySelectorAll('button, a, input[type="checkbox"]')]
      .filter(n => n.offsetParent !== null)
      .map(n => { const box = (n.closest('label') || n).getBoundingClientRect(); return [n.id || n.textContent.trim().slice(0, 20), box.height]; })
      .filter(([, h]) => h < 44));
    assert.deepEqual(small, [], `lobby at ${width}`);
    await page.locator('#start').click();
    assert.equal(await overflows(), false, `round at ${width}`);
    for (const id of ['check', 'show', 'hint-btn']) {
      assert.ok((await page.locator('#' + id).boundingBox()).height >= 52, id);
    }
    await page.locator('#show').click();
    assert.equal(await overflows(), false, `answer at ${width}`);
    assert.ok((await page.locator('#next').boundingBox()).height >= 52);
    await page.evaluate(() => localStorage.removeItem('lexicon-verbum-round'));
  }
});

test('the game asks nothing of other sites, and works offline once saved', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const app = await context.newPage();
  const foreign = [];
  context.on('request', request => { if (!request.url().startsWith(base)) foreign.push(request.url()); });
  await app.goto(pageUrl(GAME));
  await app.evaluate(() => navigator.serviceWorker.ready);
  await app.waitForFunction(() => navigator.serviceWorker.controller);
  await app.waitForLoadState('networkidle');
  await context.setOffline(true);
  await app.reload();
  await app.locator('#start').click();
  assert.equal(await app.locator('#gap').isVisible(), true);
  assert.equal(await app.evaluate(() => document.fonts.check('18px "Lexicon Serif"')), true);
  assert.deepEqual(foreign, []);
  await context.close();
});
