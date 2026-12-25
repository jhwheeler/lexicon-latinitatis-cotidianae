import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// The quotations by author in the flash cards (practice.html): the choices, a round, the marks and the
// step back, the progress kept apart from the words', the way to a line and back, both languages, export
// and import. The cards are read from the built file, so nothing counts on what the data holds today.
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

const file = readFileSync(new URL('../assets/quotation-cards.js', import.meta.url), 'utf8');
const data = JSON.parse(file.slice(file.indexOf('{'), file.lastIndexOf('}') + 1));
const byId = new Map(data.authors.flatMap(author => author.c.map(card => [`${author.i}:${card.i}`, card])));
const first = author => author.c.filter(card => card.u && !card.g);
const author = data.authors.find(one => first(one).length > 12), other = data.authors.find(one => one !== author && first(one).length);
const LINES = 'lexicon-practice-quotations', DECK = 'lexicon-practice-quotations-deck', WORDS = 'lexicon-practice', ROUND = 'lexicon-practice-round';

const device = async (options = {}, stored = {}) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', ...options });
  const page = await context.newPage();
  page.errors = [];
  page.on('pageerror', error => page.errors.push(error.message));
  await page.goto(base + 'how-practice-works.html');
  await page.evaluate(entries => entries.forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value))), Object.entries(stored));
  await page.goto(base + 'practice.html');
  await page.locator('#practice:not([hidden])').waitFor();
  return { context, page };
};
const kept = (page, key) => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
const button = (page, group, n) => page.locator(`#p-${group} > button`).nth(n);
const count = async page => (await page.locator('#p-count').textContent()).split(' ')[0].replace(/,/g, '');
const at = one => data.authors.indexOf(one);
const current = async page => (await kept(page, ROUND)).current;
const quotations = async (page, ...authors) => {
  if (!await page.locator('#p-deck').evaluate(node => node.open)) await page.locator('#p-deck > summary').click();
  await button(page, 'from', 1).click();
  await page.locator('#p-author > button').first().waitFor();
  for (const one of authors) await button(page, 'author', at(one)).click();
};
const start = async page => { await page.locator('#p-start').click(); await page.locator('#p-game[open]').waitFor(); };

test('the cards are fetched when they are wanted; authors add up, and the deck widens from the usable short lines', async () => {
  const { context, page } = await device();
  const asked = [];
  page.on('request', request => { if (request.url().includes('quotation-cards')) asked.push(request.url()); });
  assert.equal(await page.evaluate(() => 'lexiconQuotationCards' in window), false);
  assert.equal(await page.locator('#p-lines').isHidden(), true);
  const words = await count(page);
  await quotations(page);
  assert.equal(asked.length, 1);
  assert.equal(await page.locator('#p-words').isHidden(), true);
  assert.deepEqual(await page.locator('#p-author .pt-name').allTextContents(), data.authors.map(one => one.n));
  assert.equal(await count(page), String(data.authors.flatMap(first).length), 'no author chosen: all of them');
  await button(page, 'author', at(author)).click();
  assert.equal(await count(page), String(first(author).length));
  await button(page, 'author', at(other)).click();
  assert.equal(await count(page), String(first(author).length + first(other).length));
  assert.equal(await button(page, 'author', at(other)).evaluate(node => node === document.activeElement), true, 'the button keeps the focus');
  await button(page, 'author', at(other)).click();
  await button(page, 'which', 0).click();
  assert.equal(await count(page), String(author.c.filter(card => !card.g).length));
  await button(page, 'which', 1).click();
  assert.equal(await count(page), String(author.c.length));
  await button(page, 'which', 2).click();
  assert.equal(await count(page), String(author.c.filter(card => card.k).length));
  // The choices are kept, and the words have theirs as they were.
  await page.reload();
  await page.waitForFunction(() => /\d/.test(document.getElementById('p-count').textContent));
  assert.equal(await count(page), String(author.c.filter(card => card.k).length));
  assert.deepEqual(await kept(page, DECK), { on: true, authors: [author.i], rare: true, long: true, child: true });
  await page.locator('#p-deck > summary').click();
  await page.locator('#p-clear').click();
  assert.equal(await count(page), String(data.authors.flatMap(first).length));
  await button(page, 'from', 0).click();
  assert.equal(await count(page), words);
  assert.equal(await kept(page, 'lexicon-practice-deck'), null);
  assert.deepEqual(page.errors, []);
  await context.close();
});

test('a round of quotations: English first, the line and its place behind, the marks, and one step back', async () => {
  const word = { cards: { soap: { b: 4, due: 5, t: 5 } }, at: 5 };
  const { context, page } = await device({}, { [WORDS]: word });
  await quotations(page, author);
  await start(page);
  const id = await current(page), card = byId.get(id);
  assert.ok(id.startsWith(author.i + ':'));
  assert.equal(await page.locator('#g-cue').textContent(), `“${card.e}”`);
  assert.equal(await page.locator('#g-more').textContent(), card.a || author.n);
  assert.equal(await page.locator('#g-gloss').textContent(), card.w || '');
  assert.equal(await page.locator('#g-back').isHidden(), true);
  assert.equal(await page.locator('#g-deck').textContent(), author.n);
  await page.locator('#g-show').click();
  assert.equal(await page.locator('#g-la').textContent(), card.l);
  assert.equal(await page.locator('#g-origin').textContent(), card.c);
  for (const hidden of ['#g-also', '#g-ex', '#g-context']) assert.equal(await page.locator(hidden).isHidden(), true, hidden);
  assert.equal(await page.locator('#g-entry').getAttribute('href'), `loci/${author.i}.html#${card.r}`);
  const before = Date.now();
  await page.locator('#g-again').click();
  const missed = (await kept(page, LINES)).cards[id];
  assert.deepEqual(Object.keys(missed).sort(), ['b', 'due', 't']);
  assert.equal(missed.b, 0);
  assert.ok(missed.due - before >= 600e3 && missed.due - before < 660e3);
  await page.locator('#g-undo').click();
  assert.equal(await current(page), id);
  assert.deepEqual((await kept(page, LINES)).cards, {}, 'a new card has no record again');
  await page.locator('#g-got').click();
  const got = (await kept(page, LINES)).cards[id];
  assert.equal(got.b, 3);
  assert.ok(got.due - before > 2 * 864e5 && got.due - before < 5 * 864e5);
  const seen = [id];
  while (await page.locator('#g-show').isVisible()) {
    seen.push(await current(page));
    await page.locator('#g-show').click();
    await page.locator(seen.length === 2 ? '#g-again' : '#g-got').click();
  }
  assert.equal(new Set(seen).size, 12);
  assert.ok((await page.locator('#g-end').textContent()).includes('Got it 11, Again 1.'));
  assert.equal(await page.locator('.pgame-missed span[lang="la"]').textContent().then(text => byId.get(seen[1]).l.startsWith(text.replace(/ …$/, ''))), true);
  await page.locator('#g-exit').click();
  assert.equal(await page.locator('#p-meter-text').textContent(), `11 known · 1 learning · ${first(author).length - 12} new`);
  // The words' progress is as it was, and the words' deck counts none of the quotations'.
  assert.deepEqual(await kept(page, WORDS), word);
  await button(page, 'from', 0).click();
  assert.match(await page.locator('#p-meter-text').textContent(), /^1 known · 0 learning/);
  assert.deepEqual(page.errors, []);
  await context.close();
});

test('a round closed is taken up again, a line leads to its place, and from there back to the round', async () => {
  const { context, page } = await device();
  await quotations(page, author);
  await start(page);
  await page.locator('#g-show').click();
  await page.locator('#g-got').click();
  const id = await current(page), card = byId.get(id);
  await page.locator('#g-close').click();
  assert.equal(await page.locator('#p-start').textContent(), 'Continue');
  await page.reload();
  await page.locator('#p-start', { hasText: 'Continue' }).click();
  assert.equal(await current(page), id);
  await page.locator('#g-show').click();
  await page.locator('#g-entry').click();
  await page.waitForURL(url => url.pathname.endsWith(`/loci/${author.i}.html`));
  const row = page.locator('.lq:target'), back = row.locator('.round-back a');
  assert.equal(await row.getAttribute('id'), card.r);
  await back.waitFor();
  assert.equal(await back.textContent(), '← Back to the round');
  assert.ok((await back.boundingBox()).height >= 44);
  await page.waitForFunction(() => { const box = document.querySelector('.lq:target .round-back a').getBoundingClientRect(); return box.top >= 0 && box.bottom <= innerHeight - 60; });
  assert.equal(await page.locator('.round-back').count(), 2, 'one at the line, one at the top of the page');
  // The app on a phone may come back with nothing of the visit left.
  await page.evaluate(() => sessionStorage.clear());
  await back.click();
  await page.locator('#p-game[open]').waitFor();
  assert.equal(await current(page), id);
  assert.equal(await page.locator('#g-la').textContent(), card.l);
  assert.equal(await page.locator('#g-marks').isVisible(), true);
  // In Latin, and only on the collection of the card, while the round can be taken up.
  await page.evaluate(() => localStorage.setItem('lexicon-practice-lang', 'la'));
  await page.goto(`${base}loci/${author.i}.html`);
  assert.deepEqual(await page.locator('.round-back a').allTextContents(), ['← Redī ad cursum']);
  await page.goto(`${base}loci/${other.i}.html`);
  assert.equal(await page.locator('.round-back').count(), 0);
  await page.evaluate(key => { const round = JSON.parse(localStorage.getItem(key)); round.at -= 13 * 3600e3; localStorage.setItem(key, JSON.stringify(round)); }, ROUND);
  await page.goto(`${base}loci/${author.i}.html`);
  assert.equal(await page.locator('.round-back').count(), 0);
  assert.deepEqual(page.errors, []);
  await context.close();
});

test('in Latin too, and on a narrow phone nothing overflows and every control is for a thumb', async () => {
  for (const width of [390, 320]) {
    const { context, page } = await device({ viewport: { width, height: 568 } });
    for (const language of ['la', 'en']) {
      await page.locator(`#p-lang [data-lang="${language}"]`).click();
      await quotations(page);
      assert.deepEqual(await page.locator('#p-from > button').allTextContents(),
                       language === 'la' ? ['Verba et locūtiōnēs', 'Locī auctōrum'] : ['Words and phrases', 'Quotations by author']);
      assert.ok((await page.locator('#p-lines-help').textContent()).includes(String(data.short)));
      const fits = async what => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth
        || (g => g.scrollWidth > g.clientWidth)(document.getElementById('g-stage'))), false, `${what}, ${width}, ${language}`);
      await fits('the lobby');
      const small = await page.locator('#p-deck button:visible').evaluateAll(nodes => nodes.filter(node => node.getBoundingClientRect().height < 44).map(node => node.textContent));
      assert.deepEqual(small, []);
      // The longest line of all: its Latin is brought into view when the card is turned.
      const longest = [...byId].sort((a, b) => b[1].l.length - a[1].l.length)[0][0];
      await page.evaluate(([key, id]) => localStorage.setItem(key, JSON.stringify({ queue: [], current: id, size: 1, open: true, at: Date.now() })), [ROUND, longest]);
      await page.reload();
      await page.locator('#p-game[open]').waitFor();
      await fits('the front');
      await page.locator('#g-show').click();
      await fits('the back');
      assert.equal(await page.locator('#g-entry').textContent(), language === 'la' ? 'Locum īnspice' : 'Open the quotation');
      assert.equal(await page.evaluate(() => { const box = document.getElementById('g-la').getBoundingClientRect(); return box.top < document.getElementById('g-stage').getBoundingClientRect().bottom - 20; }), true);
      await page.locator('#g-close').click();
    }
    assert.deepEqual(page.errors, []);
    await context.close();
  }
});

test('export and import carry the quotations apart from the words, and an old export still works', async () => {
  const id = `${author.i}:${author.c[0].i}`, mine = { b: 3, due: 20, t: 10 };
  const { context, page } = await device({}, { [LINES]: { cards: { [id]: mine }, at: 10 }, [WORDS]: { cards: { soap: mine }, at: 10 } });
  await page.locator('#p-backup > summary').click();
  await page.locator('#p-export').click();
  const text = await page.locator('#p-export-text').inputValue(), exported = JSON.parse(text);
  assert.deepEqual(exported.cards, { soap: mine }, 'where the hub looks there are only words');
  assert.deepEqual(exported.quotations.cards, { [id]: mine });
  await context.close();

  const next = await device({}, { [LINES]: { cards: { [id]: { b: 5, due: 90, t: 99 } }, at: 99 } });
  await next.page.locator('#p-backup > summary').click();
  const give = async value => { await next.page.locator('#p-import-text').fill(typeof value === 'string' ? value : JSON.stringify(value)); await next.page.locator('#p-import').click(); };
  await give(text);
  assert.equal(await next.page.locator('#p-import-status').textContent(), 'Imported 1 card; 1 left as they were, marked here more recently.');
  assert.equal((await kept(next.page, LINES)).cards[id].b, 5);
  assert.deepEqual((await kept(next.page, WORDS)).cards, { soap: mine });
  await give({ cards: {}, quotations: { cards: { [id]: { b: 6, due: 200, t: 100 }, 'not an id': mine } } });
  assert.equal(await next.page.locator('#p-import-status').textContent(), 'Imported 1 card; 1 not in the lexicon.');
  assert.equal((await kept(next.page, LINES)).cards[id].b, 6);
  await give({ cards: { 'v:soap': { b: 6, due: 200, t: 100 } } });
  assert.equal((await kept(next.page, WORDS)).cards.soap.b, 6);
  assert.equal((await kept(next.page, LINES)).cards[id].b, 6);
  assert.deepEqual(next.page.errors, []);
  await next.context.close();
});

test('a card whose id has moved keeps its progress, in the round that was open and in an old export too', async () => {
  const [one, two, three] = first(author).map(card => `${author.i}:${card.i}`), old = n => `${author.i}:${String(n).repeat(10)}`;
  const mine = { b: 5, due: 90, t: 9 }, later = { b: 2, due: 20, t: 12 }, lost = { b: 1, due: 3, t: 1 };
  const moved = { [old(1)]: one, [old(2)]: two, [old(3)]: three };
  const { context, page } = await device({}, { [LINES]: { cards: { [old(1)]: mine, [old(2)]: lost, [two]: later, [old(4)]: lost }, at: 12 }, [DECK]: { on: true, authors: [author.i] },
    [ROUND]: { queue: [three], current: old(1), size: 2, open: true, at: Date.now() } });
  await page.route('**/quotation-cards.js', route => route.fulfill({ contentType: 'text/javascript', body: `window.lexiconQuotationCards = ${JSON.stringify({ ...data, moved })};` }));
  for (let time = 0; time < 2; time++) {      // twice: the second time there is nothing left to move
    await page.reload();
    await page.locator('#p-game[open]').waitFor();
    assert.equal(await current(page), one, 'the round goes on');
    assert.deepEqual(await kept(page, LINES), { cards: { [one]: mine, [old(2)]: lost, [two]: later, [old(4)]: lost }, at: 12 });
  }
  await page.locator('#g-close').click();
  await page.locator('#p-backup > summary').click();
  await page.locator('#p-import-text').fill(JSON.stringify({ cards: {}, quotations: { cards: { [old(3)]: mine, [old(1)]: { b: 6, due: 95, t: 15 } } } }));
  await page.locator('#p-import').click();
  const { cards } = await kept(page, LINES);
  assert.deepEqual([cards[three], cards[one].b, cards[old(3)], cards[old(1)]], [mine, 6, undefined, undefined]);
  assert.deepEqual(page.errors, []);
  await context.close();
});

test('when the cards cannot be fetched the page says so, keeps the round, and tries again', async () => {
  const id = `${author.i}:${first(author)[0].i}`;
  const { context, page } = await device({}, { [DECK]: { on: true, authors: [author.i] } });
  await page.waitForFunction(() => /\d/.test(document.getElementById('p-count').textContent));
  await page.evaluate(([key, card]) => localStorage.setItem(key, JSON.stringify({ queue: [], current: card, size: 1, open: true, at: Date.now() })), [ROUND, id]);
  await page.route('**/quotation-cards.js', route => route.abort());
  await page.reload();
  const again = page.locator('#p-start', { hasText: 'Try again' });
  await again.waitFor();
  assert.equal(await page.locator('#p-state').textContent(), 'The quotations could not be loaded. Check the connection.');
  assert.equal(await current(page), id);
  await page.unroute('**/quotation-cards.js');
  await again.click();
  await page.locator('#p-game[open]').waitFor();      // the round that was open opens again
  assert.equal(await page.locator('#g-cue').textContent(), `“${byId.get(id).e}”`);
  await context.close();
});
