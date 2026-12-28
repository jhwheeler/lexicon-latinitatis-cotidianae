// Read a Latin text (reader.html): the words of a pasted text open at a tap, with their forms, and nothing is sent.
import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

let browser, server, base;
before(async () => {
  server = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1', '--directory', fileURLToPath(new URL('..', import.meta.url))],
                 { stdio: ['ignore', 'pipe', 'pipe'] });
  base = await new Promise((resolve, reject) => {
    const read = chunk => { const port = /port (\d+)/.exec(String(chunk)); if (port) resolve(`http://127.0.0.1:${port[1]}/`); };
    server.stdout.on('data', read);
    server.stderr.on('data', read);
    server.on('exit', code => reject(new Error(`The test server stopped (${code})`)));
  });
  browser = await chromium.launch({ headless: true, executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined, args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]') });
});
after(async () => { await browser?.close(); server?.kill(); });

test('a pasted text: each word opens with its meaning and its form, and the text goes nowhere', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const page = await context.newPage(), asked = [];
  page.on('request', request => asked.push(request));
  await page.goto(base + 'reader.html');
  await page.locator('#rd-in').fill('Servum in hortum misit amicisque dedit xyzabc. Lexicō ūtor.');
  await page.locator('.rd-go').click();
  await page.locator('#rd-text a').first().waitFor();
  assert.match(await page.locator('#rd-text').textContent(), /xyzabc\. Lexicō ūtor\.$/);
  assert.equal(await page.locator('#rd-text a', { hasText: 'xyzabc' }).count(), 0);
  const card = page.locator('#rd-card');
  const look = async (word, wanted) => {
    await page.locator(`#rd-text a[data-word="${word}"]`).click();
    await page.waitForFunction(text => document.getElementById('rd-card').textContent.includes(text), wanted);
    assert.equal(await card.locator('li').first().evaluate((node, text) => node.textContent.includes(text), wanted), true, word);
  };
  await look('Servum', 'servum: accusative singular');
  await look('misit', 'mīsit: third person singular, perfect active indicative');
  await look('amicisque', 'amīcīs: dative plural; or ablative plural');
  assert.match(await card.textContent(), /With -que, “and”\./);
  await look('Lexicō', 'lexicō: dative singular; or ablative singular');
  assert.equal(await card.locator('li a').first().getAttribute('href'), 'l/lexicon.html');
  await page.keyboard.press('Escape');
  assert.equal(await card.isVisible(), false);
  // Only the lexicon's own files were asked for, with nothing of the text in an address or a body
  assert.equal(asked.every(request => request.url().startsWith(base) && request.method() === 'GET' && !/xyzabc|misit/i.test(request.url())), true);
  // The text is there at the next visit; the page fits a small phone
  await page.setViewportSize({ width: 320, height: 568 });
  await page.reload();
  assert.match(await page.locator('#rd-in').inputValue(), /xyzabc/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.equal(await page.locator('.rd-row button:visible').evaluateAll(nodes => nodes.every(node => node.getBoundingClientRect().height >= 44)), true);
  await context.close();
});
