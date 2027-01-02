// Vērē an falsō? (2 January 2027): is an ancient author right about where a word comes from? Run after a build:
//   LEXICON_CHROMIUM_EXECUTABLE=/usr/bin/google-chrome node --test tests/vere-an-falso.browser.test.mjs
import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const QUESTIONS = JSON.parse(readFileSync(new URL('../assets/vere-an-falso-data.js', import.meta.url), 'utf-8').split('window.lexiconVere = ')[1].trim().slice(0, -1)).questions;
let browser, page, server, base;
const pageUrl = path => base + path;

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
after(async () => { await browser?.close(); server?.kill(); });

test('every kind of answer is judged by the data, with its reason and the origin', async () => {
  for (const answer of ['right', 'partly', 'wrong']) {
    const q = QUESTIONS.find(item => item.answer === answer);
    await page.goto(pageUrl('index.html'));
    await page.evaluate(() => localStorage.clear());
    await page.goto(pageUrl('vere-an-falso.html#' + q.id));
    assert.equal(await page.locator('#word').textContent(), q.word);
    assert.equal(await page.locator('#quote').textContent(), q.latin);
    assert.equal(await page.locator('#solution').isVisible(), false);
    await page.locator(`[data-answer="${answer}"]`).click();
    assert.match(await page.locator('#message').getAttribute('class'), /good/);
    assert.equal(await page.locator('#reason').innerHTML(), q.reason);
    assert.equal(await page.evaluate(id => JSON.parse(localStorage.getItem('lexicon-vere'))[id], q.id), 'r');
    assert.equal(await page.locator('#tally').textContent(), `Right: 1 of ${QUESTIONS.length}`);
  }
});

test('a wrong answer shows the right one, and the question comes back when the others are done', async () => {
  const q = QUESTIONS.find(item => item.answer === 'wrong');
  await page.evaluate(ids => localStorage.setItem('lexicon-vere', JSON.stringify(Object.fromEntries(ids.map(id => [id, 'r'])))), QUESTIONS.map(x => x.id));
  await page.goto(pageUrl('index.html'));
  await page.goto(pageUrl('vere-an-falso.html#' + q.id));
  await page.locator('[data-answer="right"]').click();
  assert.equal(await page.locator('[data-answer="right"]').getAttribute('class'), 'wrong');
  assert.equal(await page.locator('[data-answer="wrong"]').getAttribute('class'), 'right');
  await page.locator('#next').click();
  assert.notEqual(await page.locator('#word').textContent(), q.word);
  await page.locator('[data-answer="right"]').click();
  await page.evaluate(ids => localStorage.setItem('lexicon-vere', JSON.stringify(Object.fromEntries(ids.map((id, i) => [id, i ? 'r' : 'w'])))), QUESTIONS.map(x => x.id));
  await page.goto(pageUrl('index.html'));
  await page.goto(pageUrl('vere-an-falso.html'));
  assert.equal(await page.locator('#word').textContent(), QUESTIONS[0].word);
});

test('the word page it opens has the same etymology and a way back', async () => {
  const q = QUESTIONS[0];
  await page.goto(pageUrl('vere-an-falso.html#' + q.id));
  await page.locator(`[data-answer="${q.answer}"]`).click();
  const shown = await page.locator('#origin').textContent();
  await page.locator('#entry').click();
  await page.waitForURL(url => url.pathname.endsWith(`/l/${q.slug}.html`));
  assert.ok((await page.locator('.ety-origin').first().textContent()).includes(shown));
  assert.equal(await page.locator('.round-back a').getAttribute('href'), '../vere-an-falso.html#' + q.id);
});

test('on a phone nothing scrolls sideways, in either language, and the buttons are tall enough', async () => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 700 });
    for (const lang of ['la', 'en']) {
      for (const q of QUESTIONS) {
        await page.goto(pageUrl('vere-an-falso.html#' + q.id));
        if (q === QUESTIONS[0]) await page.locator(`#lang [data-lang="${lang}"]`).click();
        await page.locator('[data-answer="partly"]').click();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${q.id} at ${width}`);
      }
      for (const button of await page.locator('#answers button, #next').all()) assert.ok((await button.boundingBox()).height >= 52);
    }
  }
});
