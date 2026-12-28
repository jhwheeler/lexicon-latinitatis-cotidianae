import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// The quotations (loci.html, loci/): the filter, the switch for small children and that it is kept, the
// phone's layout, and the pages without scripts. What is looked for is taken from the data, which is
// exported anew from time to time.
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

const data = new URL('../data/loci/', import.meta.url);
const index = JSON.parse(readFileSync(new URL('index.json', data)));
const slugs = index.groups.flatMap(group => group.collections.map(collection => collection.slug));
const rowsOf = slug => JSON.parse(readFileSync(new URL(`${slug}.json`, data))).blocks.filter(block => block.type === 'loci')
  .flatMap(block => block.rows.map(row => ({ id: row.id, latin: row.cells[block.roles.latin], use: block.roles.use === null ? '' : row.cells[block.roles.use],
    child: block.roles.child !== null && row.cells[block.roles.child].startsWith('✓') })));
const PLAUTUS = 'loci/plautus.html', rows = rowsOf('plautus');
const pages = readdirSync(new URL('../loci/', import.meta.url)).map(name => `loci/${name}`);
const occasions = pages.filter(path => path.includes('occasion-'));

const device = async (width = 390, height = 844, options = {}) => {
  const context = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block', ...options });
  return { context, page: await context.newPage() };
};
const shown = page => page.locator('.lq:not([hidden])').evaluateAll(nodes => nodes.map(node => node.id));

test('the filter keeps the lines with every word typed, in Latin or English, macrons, j, and v aside', async () => {
  const { context, page } = await device();
  await page.goto(base + PLAUTUS);
  assert.equal((await shown(page)).length, rows.length);
  const fold = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/j/g, 'i').replace(/v/g, 'u');
  const wanted = typed => rows.filter(row => fold(typed).split(' ').every(word => fold(` ${row.latin} ${row.use.replace(/\*/g, '')}`).split(/[^\p{L}\p{N}]+/u).some(own => own.startsWith(word)))).map(row => row.id);
  for (const typed of ['jam', 'iam', 'JAM', 'uae', 'vae', 'cena', 'cēna', 'wait', 'mane wait']) {
    await page.locator('#lq-q').fill(typed);
    const found = await shown(page);
    assert.deepEqual(found, wanted(typed), typed);
    assert.ok(found.length > 0 && found.length < rows.length, typed);
    assert.equal(await page.locator('#lq-count').textContent(), `${found.length} of ${rows.length} quotations`);
  }
  assert.equal(await page.locator('.lq-prose:visible').count(), 0, 'the notes stand aside while the page is narrowed');
  await page.locator('#lq-q').fill('xyzzy');
  assert.equal(await page.locator('#lq-none').isVisible(), true);
  assert.equal(await page.locator('.lq-sec:visible').count(), 0);
  await page.locator('#lq-clear').click();
  assert.equal((await shown(page)).length, rows.length);
  assert.equal(await page.locator('#lq-none').isVisible(), false);
  await context.close();
});

test('the switch for small children is kept on the device, on every page, and a link still finds its line', async () => {
  const { context, page } = await device();
  await page.goto(base + PLAUTUS);
  const child = rows.filter(row => row.child).map(row => row.id), other = rows.find(row => !row.child).id;
  assert.equal(await page.locator('#lq-child').getAttribute('aria-pressed'), 'false');
  await page.locator('#lq-child').click();
  assert.deepEqual(await shown(page), child);
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-loci-child')), '1');
  await page.goto(base + occasions[0]);
  assert.equal(await page.locator('#lq-child').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.lq:not([data-child]):visible').count(), 0);
  // An entry leads to a line that is not for children: it is there, and in view.
  await page.goto(base + PLAUTUS + '#' + other);
  assert.equal(await page.locator('#' + other).isVisible(), true);
  await page.waitForFunction(id => { const { top, bottom } = document.getElementById(id).getBoundingClientRect(); return bottom > 0 && top < innerHeight; }, other);
  assert.equal((await shown(page)).length, child.length + 1);
  // A section put away by the switch or the field comes back when it is asked for.
  await page.locator('#lq-q').fill('xyzzy');
  await page.evaluate(() => { location.hash = document.querySelector('.lq-sec > [id]').id; });
  await page.locator('.lq-sec').first().waitFor({ state: 'visible' });
  await page.goto(base + 'loci/cato.html');
  await page.locator('#lq-child').click();
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-loci-child')), null);
  await page.reload();
  assert.equal(await page.locator('.lq[hidden]').count(), 0);
  await context.close();
});

test('on a phone nothing scrolls sideways, the controls are 44px, and the first quotation is on the first screen', async () => {
  const { context, page } = await device();
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ['loci.html', ...pages]) {
      await page.goto(base + path);
      const at = `${path} at ${width}px`;
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, at);
      const small = await page.evaluate(() => [...document.querySelectorAll('.lq-switch, .lq-fold > summary, .lq-contents a, .lq-cite, #lq-q, #lq-clear, .toc a, .page-contents a, .kind a')]
        .filter(node => node.getClientRects().length).map(node => [node.textContent.slice(0, 20), node.getBoundingClientRect().height]).filter(([, height]) => height < 44));
      assert.deepEqual(small, [], at);
      if (path === 'loci.html') continue;
      assert.ok(await page.locator('.lq').first().evaluate(node => node.getBoundingClientRect().top) < 844 - 59, `${at}: the first quotation is not on the first screen`);
      assert.ok(await page.locator('#lq-q').evaluate(node => parseFloat(getComputedStyle(node).fontSize)) >= 16, at);
    }
    // Opened, the sections and the notes do not run over either.
    for (const slug of slugs) {
      await page.goto(base + `loci/${slug}.html`);
      await page.evaluate(() => document.querySelectorAll('details').forEach(node => { node.open = true; }));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${slug}, opened, at ${width}px`);
    }
  }
  await context.close();
});

test('without scripts every quotation and every note is there, and no control that does nothing', async () => {
  const { context, page } = await device(390, 844, { javaScriptEnabled: false });
  await page.goto(base + PLAUTUS);
  assert.equal(await page.locator('.lq:visible').count(), rows.length);
  assert.equal(await page.locator('.lq-tools').isVisible(), false);
  assert.equal(await page.locator('.lq-about p').first().isVisible(), true);
  await page.goto(base + 'loci.html');
  assert.equal(await page.locator('.toc a:visible').count(), pages.length);
  await context.close();
});

test('the display options change the Latin of a quotation and not its note', async () => {
  const { context, page } = await device();
  await page.goto(base + PLAUTUS);
  const row = rows.find(({ latin, use }) => /j/.test(latin) && /[āēīōū]/.test(latin) && use && !use.includes('*'));
  const latin = page.locator(`#${row.id} .la`), note = page.locator(`#${row.id} .lq-use`), before = await note.textContent();
  await page.locator('.settings > summary').click();
  await page.locator('[data-display="macrons"][data-value="off"]').click();
  await page.locator('[data-display="j"][data-value="i"]').click();
  assert.doesNotMatch(await latin.textContent(), /[āēīōūj]/);
  assert.equal(await note.textContent(), before);
  await context.close();
});

test('a page once read is there offline', async () => {
  const { context, page } = await device(390, 844, { serviceWorkers: 'allow' });
  await page.goto(base + 'loci.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.goto(base + PLAUTUS);
  await page.waitForFunction(async path => Boolean(await (await caches.open('lexicon-pages')).match('/' + path)), PLAUTUS);
  await context.setOffline(true);
  await page.goto(base + PLAUTUS);
  assert.equal(await page.locator('.lq').count(), rows.length);
  await page.goto(base + 'loci.html');
  assert.equal(await page.locator('h1.page-title').textContent(), 'Quotations');
  await context.close();
});

test('a line leads to its whole text, from an entry and from the quotations, and the page fits a phone', async () => {
  const { context, page } = await device();
  await page.goto(base + 'c/heaven.html');
  const link = page.locator('a.lq-from', { hasText: 'Pater noster' });
  assert.equal(await link.getAttribute('href'), '../texts/pater-noster.html');
  await link.click();
  await page.waitForURL(/texts\/pater-noster\.html$/);
  assert.equal(await page.locator('h1').textContent(), 'Pater noster');
  assert.equal(await page.locator('.tx-lines li').count(), await page.locator('.tx-v').count());
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ['texts.html', 'texts/pater-noster.html', 'texts/tityre-tu-patulae.html', 'texts/psalmus-103.html', 'day.html', 'day/bedtime.html', 'day/washing-and-dressing.html']) {
    await page.goto(base + path);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, path);
  }
  await context.close();
});
