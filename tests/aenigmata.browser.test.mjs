// Aenigmata (29 November 2026): the riddles of Symphosius. Run after a build:
//   LEXICON_CHROMIUM_EXECUTABLE=/usr/bin/google-chrome node --test tests/aenigmata.browser.test.mjs
import { before, beforeEach, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const DATA = JSON.parse(readFileSync(new URL('../data/aenigmata.json', import.meta.url), 'utf-8'));
const RIDDLES = DATA.riddles;
const head = form => form.split(',')[0].trim();
const bare = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const first = RIDDLES[0];
const withAccept = RIDDLES.find(r => r.accept.length && r.accept[0] !== head(r.answer));
const withMacron = RIDDLES.find(r => bare(head(r.answer)) !== head(r.answer));
const withRecord = RIDDLES.find(r => r.record);

let browser, page, server, base;
const pageUrl = path => base + path;
const overflows = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);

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
  page = await browser.newPage({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
});
beforeEach(async () => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(pageUrl('index.html'));
  await page.evaluate(() => localStorage.clear());
  await page.goto(pageUrl('aenigmata.html'));
});
after(async () => { await browser?.close(); server?.kill(); });

const answer = async text => { await page.locator('#answer').fill(text); await page.locator('#check').click(); };

test('the first riddle opens with its number in Roman numerals, three lines, and no answer or links', async () => {
  assert.match(await page.locator('#eyebrow').textContent(), /^Aenigma [IVXLC]+$/);
  assert.equal(await page.locator('#verse p').count(), 3);
  assert.equal(await page.locator('#verse a').count(), 0, 'no word is linked before the riddle is answered');
  assert.equal(await page.locator('#solution').isVisible(), false);
  assert.equal(page.url().endsWith('#' + first.n), true);
  assert.equal(await page.locator('html').getAttribute('lang'), 'la');
});

test('a riddle answered without macrons is right and is shown with them; its words are then linked', async () => {
  await page.goto(pageUrl('aenigmata.html#' + withMacron.n));
  await page.locator('#answer').fill(bare(head(withMacron.answer)).toUpperCase());
  await page.locator('#answer').press('Enter');
  assert.equal(await page.locator('#answer').inputValue(), head(withMacron.answer));
  assert.match(await page.locator('#answer').getAttribute('class'), /right/);
  assert.equal(await page.locator('#message.good svg').count(), 1);
  assert.equal(await page.locator('#solution').isVisible(), true);
  assert.equal(await page.locator('#sol-form').textContent(), withMacron.answer);
  assert.equal(await page.locator('#sol-tr').textContent(), withMacron.translation);
  assert.ok(await page.locator('#verse a').count() > 0, 'the words of the lines are linked once it is answered');
  assert.match(await page.locator('#verse a').first().getAttribute('href'), /^l\/[^/]+\.html$/);
});

test('a wrong answer is marked wrong, kept, and can be tried again; with macrons required a bare answer is not taken', async () => {
  await answer('quercus');
  assert.match(await page.locator('#answer').getAttribute('class'), /wrong/);
  assert.equal(await page.locator('#answer').inputValue(), 'quercus');
  assert.equal(await page.locator('#message.bad svg').count(), 1);
  assert.equal(await page.locator('#check').isVisible(), true);
  await page.goto(pageUrl('aenigmata.html#' + withMacron.n));
  await page.locator('#opt-strict').check();
  await answer(bare(head(withMacron.answer)));
  assert.match(await page.locator('#answer').getAttribute('class'), /apex/);
  await answer(head(withMacron.answer));
  assert.match(await page.locator('#answer').getAttribute('class'), /right/);
  await page.reload();
  assert.equal(await page.locator('#opt-strict').isChecked(), true);
});

test('an accepted answer counts as right, and the genitive need not be typed but may be', async () => {
  await page.goto(pageUrl('aenigmata.html#' + withAccept.n));
  await answer(bare(withAccept.accept[0]));
  assert.match(await page.locator('#answer').getAttribute('class'), /right/);
  await page.goto(pageUrl('aenigmata.html#' + first.n));
  await answer(bare(first.answer));
  assert.match(await page.locator('#answer').getAttribute('class'), /right/);
});

test('the hint gives the first letter, then the number of letters', async () => {
  const word = head(first.answer);
  await page.locator('#hint').click();
  assert.equal(await page.locator('#pattern').textContent(), word[0].toUpperCase() + '…');
  await page.locator('#hint').click();
  assert.equal(await page.locator('#pattern').textContent(), word[0].toUpperCase() + ' _'.repeat(bare(word).length - 1));
});

test('show keeps what was typed, struck through, and the list and the progress remember it after a reload', async () => {
  await page.locator('#answer').fill('nescio');
  await page.locator('#reveal').click();
  assert.match(await page.locator('#answer').getAttribute('class'), /shown/);
  assert.equal(await page.locator('#answer').inputValue(), head(first.answer));
  assert.equal(await page.locator('#was').textContent(), 'nescio');
  assert.equal(await page.locator('#next').isVisible(), true);
  await page.locator('#next').click();
  assert.equal(page.url().endsWith('#' + RIDDLES[1].n), true);
  await answer(head(RIDDLES[1].answer));
  await page.reload();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('lexicon-aenigmata')));
  assert.deepEqual(stored, { [first.n]: 'h', [RIDDLES[1].n]: 's' });
  await page.locator('#all summary').click();
  const shown = page.locator(`#list button[data-n="${first.n}"]`), solved = page.locator(`#list button[data-n="${RIDDLES[1].n}"]`);
  assert.match(await shown.getAttribute('class'), /shown/);
  assert.equal(await shown.locator('.what').textContent(), '', 'a riddle only shown does not give its answer in the list');
  assert.match(await solved.getAttribute('class'), /solved/);
  assert.equal(await solved.locator('.what').textContent(), RIDDLES[1].title);
  assert.equal(await page.locator(`#list button[data-n="${RIDDLES[2].n}"] .what`).textContent(), '');
  // The page opens on the first riddle neither solved nor shown; the list opens any riddle.
  await page.goto(pageUrl('aenigmata.html'));
  assert.equal(page.url().endsWith('#' + RIDDLES[2].n), true);
  await page.locator('#all summary').click();
  await page.locator(`#list button[data-n="${RIDDLES[1].n}"]`).click();
  assert.equal(page.url().endsWith('#' + RIDDLES[1].n), true);
  assert.equal(await page.locator('#solution').isVisible(), true);
  // Start over takes two presses.
  await page.locator('#restart').click();
  assert.notEqual(await page.evaluate(() => localStorage.getItem('lexicon-aenigmata')), null);
  await page.locator('#restart').click();
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-aenigmata')), null);
  const keys = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('lexicon-aenigmata')));
  assert.deepEqual(keys.filter(k => k !== 'lexicon-aenigmata-strict'), []);
});

test('#16 opens riddle 16, and a link to the entry stands under an answer that has a record', async () => {
  await page.goto(pageUrl('aenigmata.html#16'));
  assert.equal(await page.locator('#eyebrow').textContent(), 'Aenigma XVI');
  await page.goto(pageUrl('aenigmata.html#' + withRecord.n));
  await page.locator('#reveal').click();
  assert.equal(await page.locator('#entry').getAttribute('href'), `c/${withRecord.record}.html`);
  assert.equal(await page.locator('#entry').isVisible(), true);
});

test('both languages: the interface follows the practice page’s switch, the riddle stays Latin', async () => {
  assert.equal(await page.locator('#check').textContent(), 'Probā');
  await page.locator('#lang button[data-lang="en"]').click();
  assert.equal(await page.locator('#check').textContent(), 'Check');
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.locator('#verse').getAttribute('lang'), 'la');
  assert.equal(await page.evaluate(() => localStorage.getItem('lexicon-practice-lang')), 'en');
  await page.reload();
  assert.equal(await page.locator('#hint').textContent(), 'Help');
  await page.locator('#reveal').click();
  assert.equal(await page.locator('#sol-tr').getAttribute('lang'), 'en');
  assert.equal(await page.locator('#sol-title').getAttribute('lang'), 'la');
});

test('on a phone nothing scrolls sideways and every control is tall enough, at 390 and 320 pixels', async () => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await page.evaluate(() => localStorage.clear());
    await page.goto(pageUrl('index.html'));     // a new document, so that nothing of the last width is kept
    for (const r of RIDDLES) {
      await page.goto(pageUrl('aenigmata.html#' + r.n));
      await page.waitForFunction(n => location.hash === '#' + n, r.n);
      assert.equal(await overflows(), false, `riddle ${r.n} at ${width}`);
    }
    await page.locator('#reveal').click();
    await page.locator('#all summary').click();
    assert.equal(await overflows(), false, `the answer and the list at ${width}`);
    const short = await page.evaluate(() => [...document.querySelectorAll('button, summary, input:not([type=checkbox]), .opt, .links a, .entry')]
      .filter(n => n.offsetParent !== null).map(n => [n.id || n.textContent.trim().slice(0, 20), n.getBoundingClientRect().height])
      .filter(([, h]) => h < 44));
    assert.deepEqual(short, [], `controls under 44px at ${width}`);
    const main = await page.evaluate(() => ['next', 'again'].map(id => document.getElementById(id).getBoundingClientRect().height));
    assert.ok(main.every(h => h >= 52), `the main buttons are 52px at ${width}`);
    // A long line wraps with a hanging indent and stays inside the card.
    const fits = await page.evaluate(() => [...document.querySelectorAll('#verse p')].every(p => p.scrollWidth <= p.clientWidth + 1));
    assert.equal(fits, true);
    const font = await page.evaluate(() => parseFloat(getComputedStyle(document.getElementById('answer')).fontSize));
    assert.ok(font >= 16);
  }
  const field = page.locator('#answer');
  for (const [name, value] of [['autocapitalize', 'off'], ['autocorrect', 'off'], ['autocomplete', 'off'], ['spellcheck', 'false']]) {
    assert.equal(await field.getAttribute(name), value);
  }
});

test('the page asks nothing of another site and works with the network cut', async () => {
  const foreign = [];
  page.on('request', request => { if (!request.url().startsWith(base)) foreign.push(request.url()); });
  await page.goto(pageUrl('aenigmata.html'));
  await page.locator('#reveal').click();
  await page.waitForLoadState('networkidle');
  assert.deepEqual(foreign, []);
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const app = await context.newPage();
  await app.goto(pageUrl('aenigmata.html'));
  await app.evaluate(() => navigator.serviceWorker.ready);
  await app.waitForFunction(() => navigator.serviceWorker.controller);
  await context.setOffline(true);
  await app.goto(pageUrl('aenigmata.html#' + withMacron.n));
  assert.equal(await app.locator('#verse p').count(), 3);
  await app.locator('#answer').fill(bare(head(withMacron.answer)));
  await app.locator('#check').click();
  assert.match(await app.locator('#answer').getAttribute('class'), /right/);
  assert.equal(await app.evaluate(() => document.fonts.check('18px "Lexicon Serif"')), true);
  await context.close();
});
