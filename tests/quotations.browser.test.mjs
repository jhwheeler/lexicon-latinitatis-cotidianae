import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// The search across all the quotations (src/quotations.js) on loci.html, the quotations under the front
// page's results, and a Latin word's quotations on its page. The quotations are exported anew from time to
// time, so what is expected is read from the site as it was built.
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

const site = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const device = async (options = {}) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', ...options });
  return { context, page: await context.newPage() };
};
const fold = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/j/g, 'i').replace(/v/g, 'u');
// The lines of the collections' pages: { id, words: the pages its words lead to, latin, note }.
const lines = readdirSync(new URL('../loci/', import.meta.url)).filter(name => !name.startsWith('occasion-')).flatMap(name =>
  [...site('loci/' + name).matchAll(/<li class="lq" id="([^"]+)"( data-child)?><p class="la tap" lang="la">(.*?)<\/p>.*?<\/p>(?:<p class="lq-use">(.*?)<\/p>)?/g)]
    .map(([, id, child, latin, note = '']) => ({ id: `${name.slice(0, -5)}-${id}`, child: Boolean(child), latin, note, words: [...latin.matchAll(/href="\.\.\/l\/([^"]+)\.html"/g)].map(match => match[1]) })));
const having = slug => lines.filter(line => line.words.includes(slug));
const settled = page => page.waitForFunction(() => /^[\d,]+( of [\d,]+)? quotation/.test(document.getElementById('lq-count').textContent));
const total = async page => Number((await page.locator('#lq-count').textContent()).match(/([\d,]+) quotation/)[1].replace(',', ''));
const ids = page => page.locator('#lq-list > .lq').evaluateAll(nodes => nodes.map(node => node.id));
const all = async page => { while (await page.locator('#lq-more').isVisible()) await page.locator('#lq-more').click(); return ids(page); };
const type = async (page, text) => { await page.locator('#lq-q').fill(text); await settled(page); };

test('a Latin word is found in any of its forms in every collection, by the links of the lines', async () => {
  const { context, page } = await device();
  await page.goto(base + 'loci.html');
  assert.equal(await page.locator('#lq-index').isVisible(), true);
  const wanted = having('ambulo').map(line => line.id);
  for (const typed of ['ambulāre', 'ambulare', 'ambulētis', 'AMBULO']) {
    await type(page, typed);
    const found = await all(page);
    assert.ok(wanted.every(id => found.includes(id)), typed);
    assert.equal(await total(page), found.length);
  }
  assert.equal(await page.locator('#lq-index').isVisible(), false);
  // i and j, u and v, and the macrons are one; a macron typed says which word is meant.
  await type(page, 'uideo');
  const loose = await all(page);
  await type(page, 'videō');
  assert.ok(having('video').every(line => loose.includes(line.id)));
  await type(page, 'mālum');
  assert.ok((await page.locator('#lq-list mark').allTextContents()).every(word => /^māl/i.test(word)));
  // Nor does a word with a wrong macron fall back on the lines that have it without: the beginning of a word is read with its macrons too.
  await type(page, 'jam');
  assert.ok(await total(page) > 0);
  await type(page, 'jām');
  assert.equal(await total(page), 0);
  await type(page, 'vidēb');
  assert.ok((await page.locator('#lq-list mark').allTextContents()).every(word => /^vidēb/i.test(word)));
  assert.ok(await total(page) > 0);
  // Every word typed must be in the line.
  await type(page, 'bene ambulatis');
  for (const id of await ids(page)) assert.ok(lines.find(line => line.id === id).words.includes('ambulo'), id);
  // The lines are drawn as their collections have them: the words lead where they lead there.
  await type(page, 'mater');
  const drawn = await page.locator('#lq-list > .lq').evaluateAll(nodes => nodes.map(node => ({ id: node.id, words: [...node.querySelectorAll('.la a')].map(a => a.getAttribute('href').slice(2, -5)),
    cite: node.querySelector('.lq-cite').getAttribute('href'), latin: node.querySelector('.la').textContent })));
  for (const one of drawn) {
    const line = lines.find(({ id }) => id === one.id);
    assert.deepEqual(one.words, line.words, one.id);
    assert.equal(one.cite.replace(/^loci\//, '').replace('.html#', '-'), one.id);
  }
  await page.locator('#lq-list .lq-cite').first().click();
  await page.waitForURL(url => url.pathname.startsWith('/loci/') && url.hash.length > 1);
  await context.close();
});

test('an English word finds the note, thirty at a time, and the address keeps the search', async () => {
  const { context, page } = await device();
  await page.goto(base + 'loci.html?q=wait');
  await settled(page);
  const has = lines.filter(line => /\bwait/i.test(line.note)).map(line => line.id);
  const first = await ids(page);
  assert.ok(has.length > 30 && first.length === 30);
  assert.match(await page.locator('#lq-more').textContent(), /^Show \d+ more · \d+ not shown$/);
  const found = await all(page);
  assert.ok(lines.filter(line => /\bwait(?:ing|ed|s)?\b/i.test(line.note)).every(line => found.includes(line.id)));
  await page.locator('#lq-q').fill('hungry');
  await page.waitForURL(base + 'loci.html?q=hungry');
  await page.reload();
  await settled(page);
  assert.equal(await page.locator('#lq-q').inputValue(), 'hungry');
  assert.ok((await ids(page)).length);
  await page.locator('#lq-q').fill('xyzzy');
  await page.locator('#lq-none').waitFor();
  await page.locator('#lq-clear').click();
  assert.equal(await page.locator('#lq-index').isVisible(), true);
  assert.equal(page.url(), base + 'loci.html');
  await context.close();
});

test('the switch for small children applies to the search, and is one with the collections’', async () => {
  const { context, page } = await device();
  await page.goto(base + 'loci.html');
  assert.equal(await page.locator('#lq-child').isVisible(), false, 'nothing to narrow until something is typed');
  await type(page, 'ambulo');
  const before = await all(page);
  await page.locator('#lq-child').click();
  const child = await all(page);
  assert.deepEqual(child, before.filter(id => lines.find(line => line.id === id).child));
  assert.ok(child.length && child.length < before.length);
  assert.equal(await page.locator('#lq-count').textContent(), `${child.length} of ${before.length} quotations`);
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-loci-child')), '1');
  await context.close();
});

test('the front page shows the best three quotations under the entries, and leads to all', async () => {
  const { context, page } = await device();
  await page.goto(base + 'index.html');
  await page.locator('#search').fill('ambulare');
  const shelf = page.locator('.lq-shelf');
  await shelf.waitFor();
  assert.match(await page.locator('#results').textContent(), /entr(y|ies)$/);
  assert.equal(await shelf.locator('.lq-card').count(), 3);
  assert.equal(await shelf.locator('h2').textContent(), 'Quotations');
  assert.ok(await page.evaluate(() => document.getElementById('search-results').getBoundingClientRect().bottom <= document.querySelector('.lq-shelf').getBoundingClientRect().top));
  for (const box of await shelf.locator('a').evaluateAll(links => links.map(link => link.getBoundingClientRect().height))) assert.ok(box >= 44);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  // No line that a card shows already.
  const words = text => fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(' ');
  const cards = (await page.locator('.ex-la, .search-example h3 a').allTextContents()).map(words);
  for (const latin of await shelf.locator('.la').allTextContents()) assert.ok(!cards.includes(words(latin)), latin);
  // All of them, by the same search.
  const every = shelf.locator('.lq-all a'), number = Number((await every.textContent()).match(/All ([\d,]+) quotations ›/)[1].replace(',', ''));
  await every.click();
  await page.waitForURL(base + 'loci.html?q=ambulare');
  await settled(page);
  assert.equal(await total(page), number);
  await page.goBack();
  assert.equal(await page.locator('#search').inputValue(), 'ambulare');
  // A card opens the line's place in its collection; the shelf goes with the search.
  await shelf.waitFor();
  assert.match(await shelf.locator('.lq-card').first().getAttribute('href'), /^loci\/[a-z-]+\.html#./);
  await page.locator('#clear').click();
  assert.equal(await shelf.isVisible(), false);
  await context.close();
});

test('the quotations do not hold up the search: their data comes after its own, and nothing waits for it', async () => {
  const { context, page } = await device();
  const asked = [];
  let release;
  const held = new Promise(go => { release = go; });
  page.on('request', request => { const name = /assets\/((?:search|quotations)-data)\.js/.exec(request.url()); if (name) asked.push(name[1]); });
  await page.route('**/assets/quotations-data.js', async route => { await held; await route.continue(); });
  await page.goto(base + 'index.html');
  await page.locator('#search').pressSequentially('walk');
  await page.locator('.search-result').first().waitFor();
  await page.locator('#search').fill('mother');
  await page.waitForFunction(() => document.getElementById('search-results').dataset.for === 'mother');
  assert.equal(await page.locator('.lq-shelf').isVisible(), false);
  release();
  await page.locator('.lq-shelf').waitFor();
  assert.deepEqual(asked, ['search-data', 'quotations-data']);
  // Another word: the quotations of the one before are gone at once.
  const stale = await page.evaluate(() => { const field = document.getElementById('search'); field.value = 'walk'; field.dispatchEvent(new Event('input')); return document.querySelector('.lq-shelf').hidden; });
  assert.equal(stale, true);
  await context.close();
});

test('a search without an entry keeps its message and its ways to browse, with the quotations below', async () => {
  const { context, page } = await device();
  await page.goto(base + 'index.html');
  await page.waitForFunction(() => window.lexiconData);
  await page.locator('#search').fill('qwertyx');
  await page.locator('#empty').waitFor();
  await page.waitForTimeout(600);
  assert.equal(await page.locator('.lq-shelf').isVisible(), false);
  assert.ok(await page.evaluate(() => document.getElementById('empty').nextElementSibling.classList.contains('lq-shelf')));
  await context.close();
});

test('a word’s page shows its quotations, five first, and the link beyond finds the same ones', async () => {
  const { context, page } = await device();
  const common = having('ambulo');
  await page.goto(base + 'l/ambulo.html');
  const section = page.locator('.lq-word');
  assert.equal(await section.locator('li:visible').count(), 5);
  await section.locator('summary').click();
  assert.equal(await section.locator('li:visible').count(), 10);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await section.locator('.lq-all a').click();
  await settled(page);
  assert.deepEqual((await all(page)).sort(), common.map(line => line.id).sort());
  // The link asks for the one word; typing makes it a search again.
  assert.match(page.url(), /[?&]w=ambulo$/);
  await page.locator('#lq-q').fill('sum');
  await page.waitForURL(base + 'loci.html?q=sum');
  await context.close();
});

test('without scripts loci.html is as it was, and a word’s folded quotations open', async () => {
  const { context, page } = await device({ javaScriptEnabled: false });
  await page.goto(base + 'loci.html?q=wait');
  assert.equal(await page.locator('#lq-search').isVisible(), false);
  assert.equal(await page.locator('#lq-found').isVisible(), false);
  assert.equal(await page.locator('#lq-index').isVisible(), true);
  await page.goto(base + 'l/ambulo.html');
  await page.locator('.lq-word summary').click();
  assert.equal(await page.locator('.lq-word li:visible').count(), 10);
  await context.close();
});

test('the search works offline once the site has been opened', async () => {
  const { context, page } = await device({ serviceWorkers: 'allow' });
  await page.goto(base + 'loci.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.goto(base + 'loci.html?q=ambulare');
  await settled(page);
  assert.ok((await ids(page)).length > 5);
  await context.close();
});

test('the display options reach the lines found', async () => {
  const { context, page } = await device();
  await page.addInitScript(() => localStorage.setItem('lexicon-macrons', 'off'));
  await page.goto(base + 'loci.html?q=ambulo');
  await settled(page);
  assert.doesNotMatch((await page.locator('#lq-list .la').allTextContents()).join(' '), /[āēīōū]/);
  await context.close();
});
