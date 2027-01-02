import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// The front page, the navigation, the page of all games, and the language of a first visit (22
// December 2026). Each test has a device of its own, so that nothing is stored on it before.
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
const box = locator => locator.evaluate(node => { const { top, bottom, left, right, width, height } = node.getBoundingClientRect(); return { top, bottom, left, right, width, height }; });
const sideways = page => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
const bar = page => page.locator('.site-nav');
const GAP = 'theodorus.html';
const PAGES = ['index.html', 'topics.html', 'games.html', 'words.html', 'latin.html', 'k/culina.html', 'c/soap.html', 'l/caccabus.html', 'rulings.html', 'review.html', 'loci.html', 'loci/plautus.html',
  'practice.html', 'chartae.html', 'hora.html', GAP, 'verbum-deest.html', 'aenigmata.html', 'praelectio.html', 'vere-an-falso.html'];

test('the first screen of a phone: what it is, the search, four games, the topics, and the bar', async () => {
  for (const [width, height] of PHONES) {
    const { context, page } = await device(width, height);
    const requested = [];
    page.on('request', request => requested.push(request.url()));
    await page.goto(base + 'index.html');
    await page.waitForLoadState('networkidle');
    const at = `${width} by ${height}`, floor = (await box(bar(page))).top;
    assert.equal(await page.locator('.brand-note').textContent(), 'English–Latin dictionary of everyday life');
    assert.equal(await page.locator('h1').textContent(), 'Latīnē dīcitur');
    assert.equal(await page.title(), 'Latīnē dīcitur · Lexicon Latīnitātis Cotīdiānae');
    assert.equal(await page.locator('.brand-sub[lang="la"]').textContent(), 'Lexicon Latīnitātis Cotīdiānae');
    for (const part of ['h1', '.brand-note', '.brand-sub', '#search', '.try', '#play-title', '#contents-title']) {
      const { top, bottom } = await box(page.locator(part));
      assert.ok(top >= 0 && bottom <= floor, `${part} on the first screen at ${at}: ${top} to ${bottom}, the bar at ${floor}`);
    }
    const tiles = await page.locator('.gtile').evaluateAll(nodes => nodes.map(n => { const b = n.getBoundingClientRect(); return [b.top, b.bottom, n.scrollWidth <= n.clientWidth]; }));
    assert.equal(tiles.length, 4);
    assert.ok(tiles.every(([top, bottom, fits]) => top > 0 && bottom <= floor && fits), `the four tiles at ${at}: ${JSON.stringify(tiles)}`);
    assert.deepEqual(await page.locator('.gtile-title').allTextContents(), ['Flash cards', 'Picture cards', 'Tell the time', 'Fill the gap']);
    assert.equal(await sideways(page), false, at);
    assert.deepEqual(requested.filter(address => !address.startsWith(base)), []);
    await context.close();
  }
});

const POOL = JSON.parse(readFileSync(new URL('../data/try.json', import.meta.url), 'utf-8'));

test('the words after "Try:" change from one opening to the next: three English, one Latin, in one line', async () => {
  for (const [width, height] of PHONES) {
    const { context, page } = await device(width, height);
    const seen = new Set(), at = `at ${width}px`;
    await page.goto(base + 'index.html');
    // The height of a line that has one word.
    const tall = await page.locator('.try').evaluate(line => { const kept = [...line.childNodes]; line.textContent = 'Try'; const { height } = line.getBoundingClientRect(); line.replaceChildren(...kept); return height; });
    for (let i = 0; i < 40; i++) {
      await page.reload();
      await page.evaluate(() => document.fonts.ready.then(() => new Promise(done => requestAnimationFrame(done))));
      const line = await page.locator('.try').evaluate(node => ({ text: node.textContent, height: node.getBoundingClientRect().height, wide: node.scrollWidth - node.clientWidth,
        ends: [...node.querySelectorAll('a')].map(a => a.getBoundingClientRect().right), size: getComputedStyle(node).fontSize, words: [...node.querySelectorAll('a')].map(a => [a.textContent, a.lang]) }));
      const words = line.words.map(([word]) => word);
      assert.equal(line.text, 'Try: ' + words.join(' · '), at);
      assert.deepEqual(line.words.map(([, lang]) => lang), ['', '', '', 'la'], `${at}: ${line.text}`);
      assert.ok(words.slice(0, 3).every(word => POOL.english.includes(word)) && POOL.latin.includes(words[3]), `${at}: ${line.text}`);
      assert.equal(new Set(words).size, 4, `${at}: ${line.text}`);
      assert.ok(line.height <= tall && line.wide <= 0 && line.ends.every(end => end <= width - 15), `${at}, one line: ${JSON.stringify(line)}`);
      assert.equal(line.size, '16px');
      seen.add(line.text);
    }
    assert.ok(seen.size > 30, `${at}: ${seen.size} lines in 40 openings`);
    assert.equal(await sideways(page), false);
    await context.close();
  }
});

test('the longest words give way to shorter ones, and a page opened with a search has its line when it is cleared', async () => {
  const { context, page } = await device(320, 568);
  // Every draw begins with the longest words of the pool.
  await page.addInitScript(() => {
    const parse = JSON.parse;
    JSON.parse = text => { const value = parse(text); if (value?.en && value?.la) { value.en.sort((a, b) => b.length - a.length); value.la.sort((a, b) => b.length - a.length); } return value; };
    let n = 0; Math.random = () => (n += 1) / 1e6;
  });
  const longest = words => [...words].sort((a, b) => b.length - a.length);
  await page.goto(base + 'index.html?q=soap');
  assert.equal(await page.locator('.try').isVisible(), false);
  await page.locator('#clear').click();
  await page.waitForFunction(() => { const line = document.querySelector('.try'); return line.clientWidth && line.scrollWidth <= line.clientWidth; });
  const words = await page.locator('.try a').allTextContents();
  assert.equal(new Set(words).size, 4);
  assert.notDeepEqual(words, [...longest(POOL.english).slice(0, 3), longest(POOL.latin)[0]]);
  // Turned on its side the phone has room for the same words, and they stay.
  await page.setViewportSize({ width: 568, height: 320 });
  assert.deepEqual(await page.locator('.try a').allTextContents(), words);
  await context.close();
});

test('every word of the pool finds its own entry first, and a link of the line runs its search', async () => {
  const { context, page } = await device(390, 844);
  await page.goto(base + 'index.html');
  const key = text => text.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^\p{L} ]/gu, '').trim();
  for (const word of [...POOL.english, ...POOL.latin]) {
    await page.locator('#search').fill(word);
    await page.waitForFunction(typed => document.getElementById('search-results').dataset.for === typed, word);
    const found = await page.evaluate(() => {
      const card = document.querySelector('.search-result'), first = card.querySelector('[data-sense-for]')?.dataset.senseFor || card.dataset.resultFor;
      const item = window.lexiconData.items.find(one => one.id === first);
      return { names: [item.en, ...item.al.split('; ')], latin: item.l.find(line => line[0] === 'd')[1], heading: card.querySelector('h3').textContent };
    });
    if (POOL.latin.includes(word)) assert.ok(found.latin.startsWith(word) && found.heading.startsWith(word), `${word}: ${JSON.stringify(found)}`);
    else assert.ok(found.names.map(key).includes(key(word)), `${word}: ${JSON.stringify(found)}`);
  }
  for (const place of [0, 1, 2, 3]) {
    await page.goto(base + 'index.html');
    const link = page.locator('.try a').nth(place), word = await link.textContent();
    await link.click();
    await page.waitForFunction(typed => document.getElementById('search-results').dataset.for === typed, word);
    assert.equal(new URL(page.url()).searchParams.get('q'), word);
    // The link leads there by itself too.
    await page.goto(base + 'index.html');
    await page.goto(await page.locator('.try a').nth(place).evaluate(node => node.href));
    assert.ok([...POOL.english, ...POOL.latin].includes(await page.locator('#search').inputValue()));
  }
  await context.close();
});

test('the bar is on every page of a phone, 48px or more, over nothing; from 700px up it is a row under the header', async () => {
  const { context, page } = await device(390, 844);
  for (const [width, height] of [...PHONES, [1280, 900]]) {
    await page.setViewportSize({ width, height });
    for (const path of PAGES) {
      await page.goto(base + path);
      const at = `${path} at ${width}px`, nav = await box(bar(page));
      const shown = await page.locator('.site-nav a').evaluateAll(nodes => nodes.filter(n => n.getClientRects().length).map(n => [n.textContent, n.getBoundingClientRect().height]));
      assert.equal(await sideways(page), false, at);
      if (width < 700) {
        assert.deepEqual(shown.map(([name]) => name), ['Search', 'Topics', 'Quotations', 'Play', 'About'], at);
        assert.ok(shown.every(([, tall]) => tall >= 48), at);
        // Five buttons side by side, none narrower than 44px, and no word wider than its button.
        const buttons = await page.locator('.site-nav a').evaluateAll(nodes => nodes.filter(n => n.getClientRects().length).map(n => {
          const words = document.createRange(); words.selectNodeContents(n);
          const b = n.getBoundingClientRect(), w = [...n.childNodes].filter(c => c.nodeType === 3).map(c => { words.selectNode(c); return words.getBoundingClientRect(); })[0];
          return { left: b.left, right: b.right, top: b.top, from: w.left, to: w.right };
        }));
        assert.ok(buttons.every((b, i) => b.right - b.left >= 44 && b.top === buttons[0].top && b.from >= b.left + 2 && b.to <= b.right - 2 && (!i || Math.abs(b.left - buttons[i - 1].right) < 1)),
                  `${at}: ${JSON.stringify(buttons)}`);
        assert.ok(Math.abs(nav.bottom - height) < 1 && nav.left === 0 && nav.right === width, at);
        assert.equal(await bar(page).evaluate(n => getComputedStyle(n).position), 'fixed', at);
        // At the end of the page the last line stands above the bar.
        await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
        const last = await page.evaluate(() => Math.max(...[...document.querySelectorAll('main, footer')].map(n => n.getBoundingClientRect().bottom)));
        assert.ok(last <= nav.top + 1, `${at}: the page ends at ${last}, the bar begins at ${nav.top}`);
      } else {
        assert.deepEqual(shown.map(([name]) => name), ['Search', 'Topics', 'A–Z', 'Quotations', 'Play', 'About'], at);
        assert.ok(nav.top < 140 && shown.every(([, tall]) => tall >= 44), at);
      }
    }
  }
  for (const [path, name] of [['index.html', 'Search'], ['topics.html', 'Topics'], ['k/culina.html', 'Topics'], ['words.html', 'A–Z'], ['loci.html', 'Quotations'], ['loci/plautus.html', 'Quotations'], ['games.html', 'Play'], ['hora.html', 'Play']]) {
    await page.goto(base + path);
    assert.deepEqual(await page.locator('.site-nav [aria-current="page"]').allTextContents(), [name], path);
  }
  await context.close();
});

test('the quotations are found from a phone: a button of the bar on every page, and a rubric of their own on the front page', async () => {
  // Jack, 24 December 2026, on his phone: "Haud facile invenītur haec pāgina". Until then a phone had
  // one grey line for them, under the topics and the A–Z lists.
  for (const [width, height] of PHONES) {
    const { context, page } = await device(width, height);
    for (const path of ['index.html', 'c/soap.html', 'hora.html']) {
      await page.goto(base + path);
      await bar(page).locator('[data-nav="quotations"]').click();
      await page.waitForURL(address => address.pathname.endsWith('/loci.html'));
      assert.equal(await page.locator('h1.page-title').textContent(), 'Quotations', `${path} at ${width}px`);
      assert.deepEqual(await page.locator('.site-nav [aria-current="page"]').allTextContents(), ['Quotations']);
    }
    await page.goto(base + 'index.html');
    const rubric = page.locator('#quotations');
    assert.equal(await rubric.locator('h2').textContent(), 'Quotations');
    assert.match(await rubric.locator('a').textContent(), /^All [\d,]+ ›$/);
    const order = await page.evaluate(() => ['#contents-title', '#quotations-title', '.home-lead'].map(part => document.querySelector(part).getBoundingClientRect().top));
    assert.ok(order[0] < order[1] && order[1] < order[2], `the topics, the quotations, then the lead: ${order}`);
    const ways = page.locator('[aria-labelledby="quotations-title"] a');
    assert.deepEqual(await ways.allTextContents(), ['By author', 'By occasion', 'Whole prayers, hymns, and poems']);
    assert.ok((await ways.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().height))).every(tall => tall >= 44));
    for (const [name, anchor] of [['By author', 'by-author'], ['By occasion', 'by-occasion']]) {
      await page.goto(base + 'index.html');
      await ways.filter({ hasText: name }).click();
      await page.waitForURL(address => address.pathname.endsWith('/loci.html') && address.hash === '#' + anchor);
      assert.equal(await page.locator('#' + anchor).count(), 1);
    }
    assert.equal(await sideways(page), false);
    await context.close();
  }
});

test('the bar makes way for the keyboard and for a round', async () => {
  const { context, page } = await device(390, 844);
  for (const [path, field] of [['index.html', '#search'], ['c/soap.html', '#site-search'], ['hora.html', '#answer'], [GAP, '.gap input']]) {
    await page.goto(base + path);
    assert.equal(await bar(page).isVisible(), true, path);
    await page.locator(field).first().focus();
    assert.equal(await bar(page).isVisible(), false, `${path}: a text field has the focus`);
    await page.locator(field).first().blur();
    await bar(page).waitFor({ state: 'visible' });
  }
  for (const path of ['practice.html', 'chartae.html', 'verbum-deest.html']) {
    await page.goto(base + path);
    await page.locator(path === 'verbum-deest.html' ? '#start' : '#p-start').click();
    await bar(page).waitFor({ state: 'hidden' });
    await page.locator(path === 'verbum-deest.html' ? '#close' : '#g-close').click();
    await bar(page).waitFor({ state: 'visible' });
  }
  await context.close();
});

test('Search leads back to the last search with its results; Clear forgets it', async () => {
  const { context, page } = await device(390, 844);
  await page.goto(base + 'index.html?q=soap');
  await page.locator('.search-result h3 a').first().click();
  await page.waitForURL(/\/c\/soap\.html$/);
  await page.locator('[data-nav="topics"]').click();
  await page.waitForURL(/topics\.html$/);
  await page.locator('[data-nav="search"]').click();
  await page.waitForURL(/index\.html\?q=soap$/);
  await page.locator('.search-result').first().waitFor();
  // About and Search on the front page itself, over the results.
  await page.locator('[data-nav="about"]').click();
  await page.locator('#about .about-what').waitFor();
  assert.equal(await page.locator('.site-nav [aria-current]').textContent(), 'About');
  await page.locator('[data-nav="search"]').click();
  assert.equal(await page.locator('.search-result').first().isVisible(), true);
  assert.equal(await page.locator('.site-nav [aria-current]').textContent(), 'Search');
  await page.locator('#clear').click();
  await page.waitForURL(address => !address.search);
  await page.goto(base + 'games.html');
  assert.match(await page.locator('[data-nav="search"]').getAttribute('href'), /index\.html$/);
  // A search within a topic is a search too.
  await page.goto(base + 'k/vestitus.html');
  await page.locator('#search').fill('pyjama');
  await page.waitForURL(/vestitus\.html\?q=pyjama$/);
  await page.goto(base + 'c/soap.html');
  await page.locator('[data-nav="search"]').click();
  await page.waitForURL(/k\/vestitus\.html\?q=pyjama$/);
  await context.close();
});

test('without scripts the navigation, the tiles, and the topics are plain links', async () => {
  const { context, page } = await device(390, 844, { javaScriptEnabled: false });
  await page.goto(base + 'index.html');
  assert.equal(await page.locator('.gtile').count(), 4);
  assert.equal(await page.locator('.try').isVisible(), false, 'the search needs scripts');
  assert.equal(await page.locator('.try').textContent(), 'Try: hiccup · leftovers · take turns · perendiē', 'the page as built has the four words of Jack’s');
  for (const [key, path] of [['topics', 'topics.html'], ['play', 'games.html'], ['search', 'index.html']]) {
    await page.locator(`[data-nav="${key}"]`).click();
    await page.waitForURL(base + path);
  }
  await page.locator('[data-nav="about"]').click();
  assert.match(page.url(), /#about$/);
  await page.goto(base + 'games.html');
  await page.locator('.gtile[href="theodorus.html"]').click();
  await page.waitForURL(/theodorus\.html$/);
  await page.locator('.game-intro a').click();
  await page.waitForURL(/games\.html$/);
  assert.equal(await sideways(page), false);
  await context.close();
});

test('the front page, the topics, and the games open without a connection', async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(base + 'index.html');
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await context.setOffline(true);
  for (const path of ['index.html', 'topics.html', 'games.html', 'hora.html']) {
    await page.goto(base + path);
    assert.ok((await box(bar(page))).height >= 48, path);
    assert.equal(await bar(page).evaluate(n => getComputedStyle(n).position), 'fixed', `${path}: with its styles`);
  }
  await context.close();
});

test('a first visit is in English; Latin, once chosen, stays; a device that has played before without choosing keeps its Latin', async () => {
  const GAMES = ['practice.html', 'chartae.html', 'hora.html', GAP, 'verbum-deest.html', 'aenigmata.html', 'praelectio.html', 'vere-an-falso.html', 'review.html'];
  const languages = async page => {
    const found = [];
    for (const path of GAMES) { await page.goto(base + path); found.push(await page.locator('html').getAttribute('lang')); }
    return [...new Set(found)];
  };
  const stored = page => page.evaluate(() => localStorage.getItem('lexicon-practice-lang'));
  const begin = async kept => {
    const { context, page } = await device(390, 844);
    await page.goto(base + 'sitemap.xml');   // of the site, and without its scripts
    await page.evaluate(entries => entries.forEach(([key, value]) => localStorage.setItem(key, value)), Object.entries(kept));
    return { context, page };
  };
  for (const [kept, language] of [[{}, 'en'], [{ 'lexicon-theme': 'dark' }, 'en'], [{ 'lexicon-practice-lang': 'la' }, 'la'], [{ 'lexicon-practice-lang': 'en', 'lexicon-practice': '{}' }, 'en'],
                                  [{ 'lexicon-practice': '{"cards":{}}' }, 'la'], [{ 'uet-done': '{}' }, 'la'], [{ 'hcu-score': '{}' }, 'la'], [{ 'hcu-score': '{}', 'hcu-lang': '"en"' }, 'en']]) {
    const { context, page } = await begin(kept);
    assert.deepEqual(await languages(page), [language], JSON.stringify(kept));
    assert.equal(await stored(page), language);
    for (const [key, value] of Object.entries(kept)) if (!/score/.test(key)) assert.equal(await page.evaluate(k => localStorage.getItem(k), key) !== null, true, `${key} (${value}) is still there`);
    await context.close();
  }
  // One switch, behind "Aa", on any page: the games follow it, the clock too, and so does the flag.
  const { context, page } = await begin({});
  await page.goto(base + 'c/soap.html');
  assert.equal(await page.locator('.verdict-flag').textContent(), 'Flag');
  await page.locator('.settings > summary').click();
  assert.equal(await page.locator('[data-lang-choice="en"]').getAttribute('aria-pressed'), 'true');
  await page.locator('[data-lang-choice="la"]').click();
  assert.equal(await page.locator('.verdict-flag').textContent(), 'Notā');
  assert.deepEqual(await languages(page), ['la']);
  await page.goto(base + 'practice.html');
  await page.locator('.settings > summary').click();
  await page.locator('[data-lang-choice="en"]').click();
  assert.equal(await page.locator('#p-start').textContent(), 'Start', 'at once, on the page itself');
  assert.equal(await page.locator('#p-lang [data-lang="en"]').getAttribute('aria-pressed'), 'true');
  // The clock's own switch is the same choice.
  await page.goto(base + 'hora.html');
  await page.locator('#openMenu').click();
  await page.locator('.seg button[data-lang="la"]').click();
  assert.deepEqual(await languages(page), ['la']);
  await context.close();
});

test('the picture cards show a picture and Start on the first screen, with its credit, and the filters folded', async () => {
  for (const [width, height] of PHONES) {
    const { context, page } = await device(width, height);
    await page.goto(base + 'chartae.html');
    await page.waitForFunction(() => { const picture = document.getElementById('c-face-picture'); return picture.complete && picture.naturalWidth === 720 && !picture.classList.contains('waiting'); });
    const floor = (await box(bar(page))).top;
    for (const part of ['#c-face-picture', '#p-start']) assert.ok((await box(page.locator(part))).bottom <= floor, `${part} at ${width} by ${height}`);
    // Any card's picture: one in the public domain names its licence without a link.
    assert.match(await page.locator('#c-face-credit').textContent(), /^Picture: .+, .+, from Wikimedia Commons; cropped\.$/);
    assert.ok(await page.locator('#c-face-credit a').count() >= 1, 'the author is linked');
    assert.equal(await page.locator('#c-subjects').isVisible(), false);
    await page.locator('#c-choose > summary').click();
    await page.locator('#c-subjects button[data-subject="plantae"]').click();
    assert.notEqual(await page.locator('#c-now').textContent(), 'All');
    assert.equal(await sideways(page), false);
    await context.close();
  }
});

test('a page that is not there gives the search, the lists, and the navigation, however deep the address', async () => {
  const { context, page } = await device(390, 844);
  // As on GitHub Pages: 404.html for any address without a page. The site stands at the domain's root.
  await context.route(base + '**', async route => {
    const path = new URL(route.request().url()).pathname.slice(1) || 'index.html';
    const response = await context.request.get(base + path);
    if (response.ok()) await route.fulfill({ response });
    else await route.fulfill({ status: 404, contentType: 'text/html; charset=utf-8', body: await (await context.request.get(base + '404.html')).text() });
  });
  const root = base;
  await page.goto(root + 'c/no/such-page.html');
  assert.equal(await page.locator('h1').textContent(), 'Page not found');
  assert.equal(await bar(page).evaluate(n => getComputedStyle(n).position), 'fixed', 'the styles are found');
  assert.equal(await sideways(page), false);
  await page.locator('[data-nav="play"]').click();
  await page.waitForURL(root + 'games.html');
  await page.goto(root + 'c/no/such-page.html');
  await page.locator('#site-search').fill('soap');
  await page.locator('#site-search').press('Enter');
  await page.waitForURL(root + 'index.html?q=soap');
  await context.close();
});
