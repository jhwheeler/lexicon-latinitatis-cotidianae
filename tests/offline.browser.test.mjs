import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { chromium } from 'playwright';

// The whole lexicon saved on the device (24 December 2026): src/offline.js, src/sw.js, and the bundles of
// scripts/offline.py. The tests have a server of their own, which can answer a path with other content
// (`site.other`), fail it (`site.fail`), keep it waiting (`site.hold`, a promise), and tell what was asked for (`site.asked`). All but the first
// test use a short manifest of a few bundles, so that a saving takes a moment and not half a minute.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', gz: 'application/gzip', webmanifest: 'application/json', png: 'image/png', woff2: 'font/woff2' };
const site = { other: new Map(), fail: new Set(), hold: new Map(), asked: [], slow: 0 };
let browser, server, base, full;

const SHARES = { c: 128, l: 128, loci: 64, texts: 8 };
const bundleOf = path => {
  const kind = path.split('/')[0], count = SHARES[kind];
  return `${kind}-${count}-${String(createHash('sha256').update(path).digest().readUInt32BE(0) % count).padStart(3, '0')}`;
};
const PAGES = ['c/soap.html', 'l/caccabus.html', 'loci/plautus.html'];

before(async () => {
  server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://x').pathname).slice(1) || 'index.html';
    site.asked.push(path);
    await site.hold.get(path);
    if (site.fail.has(path)) { response.writeHead(503).end(); return; }
    if (site.slow && path.endsWith('.gz')) await new Promise(resolve => setTimeout(resolve, site.slow));
    try {
      const other = site.other.get(path);
      const body = other ? other.body : await readFile(ROOT + path);
      const when = other?.when || (await stat(ROOT + path)).mtime;
      response.writeHead(200, { 'Content-Type': TYPES[path.split('.').pop()] || 'application/octet-stream', 'Last-Modified': when.toUTCString(), 'Cache-Control': 'no-cache', ...other?.headers }).end(body);
    } catch { response.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}/`;
  full = JSON.parse(await readFile(ROOT + 'offline/manifest.json', 'utf8'));
  browser = await chromium.launch({ executablePath: process.env.LEXICON_CHROMIUM_EXECUTABLE || undefined,
    args: JSON.parse(process.env.LEXICON_CHROMIUM_ARGS || '[]') });
});
after(async () => { await browser?.close(); server?.closeAllConnections(); server?.close(); });

// A manifest of the bundles named, some of them with other pages in place of their own.
function publish(names, changed = {}, when = new Date()) {
  site.other.clear(); site.fail.clear(); site.slow = 0;
  const bundles = {};
  for (const name of names) {
    bundles[name] = full.bundles[name];
    if (!changed[name]) continue;
    const text = JSON.stringify(changed[name]), body = gzipSync(text);
    bundles[name] = [createHash('sha256').update(text).digest('hex').slice(0, 16), body.length, text.length, Object.keys(changed[name]).length];
    site.other.set(`offline/${name}.json.gz`, { body, when });
  }
  const rows = Object.values(bundles);
  site.other.set('offline/manifest.json', { when, body: JSON.stringify({ version: createHash('sha256').update(JSON.stringify(bundles)).digest('hex').slice(0, 16),
    pages: rows.reduce((sum, row) => sum + row[3], 0), size: rows.reduce((sum, row) => sum + row[1], 0), bundles }) });
}
const FEW = PAGES.map(bundleOf);
const html = (title, body = '') => `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><h1>${title}</h1>${body}`;

async function device(options = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, ...options });
  const page = await context.newPage();
  await page.goto(base + 'topics.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  return { context, page };
}
const control = page => page.locator('#whole-lexicon');
const state = (page, name) => page.locator(`#whole-lexicon[data-state="${name}"]`).waitFor({ timeout: 45000 });
const settings = page => page.locator('.settings > summary').click();
const button = (page, name) => control(page).getByRole('button', { name, exact: true });
const heading = async (page, path) => { await page.goto(base + path); return page.locator('h1').textContent(); };
const bundlesAsked = () => site.asked.filter(path => path.endsWith('.gz'));
async function saveAll(page) {
  await settings(page);
  await state(page, 'offer');
  await button(page, 'Save the whole lexicon').click();
  await state(page, 'saved');
}

test('every page: chosen in the settings, saved with its progress shown, and there offline', { timeout: 240000 }, async () => {
  site.other.clear(); site.asked = [];
  const { context, page } = await device();
  assert.equal(site.asked.some(path => path.startsWith('offline/')), false, 'nothing of it is fetched before it is asked for');
  await settings(page);
  await state(page, 'offer');
  const size = (full.size / 1e6).toFixed(1);
  assert.match(await control(page).textContent(), new RegExp(`Save every entry, word, and quotation on this device, to read without a connection: ${size} MB\\.`));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'nothing scrolls sideways');
  assert.ok((await button(page, 'Save the whole lexicon').boundingBox()).height >= 44);
  await button(page, 'Save the whole lexicon').click();
  await state(page, 'saving');
  assert.match(await control(page).textContent(), new RegExp(`Saving: [\\d.]+ of ${size} MB`));
  await state(page, 'saved');
  assert.match(await control(page).textContent(), /The whole lexicon is saved on this device\. Last brought up to date: \d+ \w+ 20\d\d\./);
  // Each bundle once, and none of them among the pages that were read.
  assert.deepEqual(bundlesAsked().sort(), Object.keys(full.bundles).map(name => `offline/${name}.json.gz`).sort());
  assert.equal(await page.evaluate(async () => (await (await caches.open('lexicon-pages')).keys()).some(key => key.url.includes('/offline/'))), false);
  await context.setOffline(true);
  for (const path of [...PAGES, 'c/hiccup.html', 'l/sapo.html', 'l/volo.html', 'loci/occasion-mane.html']) {
    await page.goto(base + path);
    const written = await readFile(ROOT + path, 'utf8');
    assert.equal(await page.evaluate(async () => (await fetch(location.href)).text()), written, `${path} as the builder wrote it`);
    assert.equal(await page.locator('.site-nav').isVisible(), true, path);
  }
  await context.close();
});

test('a failure in the middle: the saving goes on, and across pages, and no bundle is fetched twice', async () => {
  publish(FEW);
  const { context, page } = await device();
  const second = `offline/${FEW[1]}.json.gz`;
  site.fail.add(second);
  site.asked = [];
  await settings(page);
  await button(page, 'Save the whole lexicon').click();
  // The one that fails keeps none back, and there is a connection, so its want is not given as the reason.
  await page.waitForFunction(async names => {
    const held = await caches.match('/offline/held.json', { cacheName: 'lexicon-whole' });
    return held && Object.keys((await held.json()).bundles).sort().join() === names;
  }, [FEW[0], FEW[2]].sort().join(), { timeout: 20000 });
  await state(page, 'missing');
  assert.match(await control(page).textContent(), /One part could not be fetched: [\d.]+ of [\d.]+ MB saved/);
  assert.doesNotMatch(await control(page).textContent(), /No connection/);
  assert.equal(await button(page, 'Stop').isVisible(), true);
  // Another page, with the bundle to be had again: it goes on by itself, without the settings.
  await page.goto(base + 'games.html');
  site.fail.clear();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole')).at > 0, null, { timeout: 30000 });
  const asked = bundlesAsked();
  assert.deepEqual([...new Set(asked)].sort(), FEW.map(name => `offline/${name}.json.gz`).sort());
  for (const name of [FEW[0], FEW[2]]) assert.equal(asked.filter(path => path.includes(name)).length, 1, name);
  await context.close();
});

test('stopped, taken up again, and removed', async () => {
  const some = [...FEW, ...Object.keys(full.bundles).filter(name => !FEW.includes(name)).slice(0, 5)];
  publish(some);
  const { context, page } = await device();
  site.slow = 1000;
  await settings(page);
  await button(page, 'Save the whole lexicon').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole') || '{}').got > 0);
  await button(page, 'Stop').click();
  await state(page, 'stopped');
  // Stopped is stopped, on the next page too.
  await page.goto(base + 'games.html');
  site.asked = [];
  await page.waitForTimeout(2000);
  assert.deepEqual(site.asked.filter(path => path.startsWith('offline/')), []);
  await settings(page);
  await state(page, 'stopped');
  site.slow = 0;
  await button(page, 'Go on').click();
  await state(page, 'saved');
  assert.ok(bundlesAsked().length < some.length, 'what was saved is not fetched again');
  // Removed, after a second tap.
  await button(page, 'Remove').click();
  await button(page, 'Tap again to remove').click();
  await state(page, 'offer');
  assert.deepEqual(await page.evaluate(async () => [await caches.has('lexicon-whole'), localStorage.getItem('lexicon-whole')]), [false, null]);
  // On the same page, with a connection, it can be saved again (until 25 December 2026 the button was gone).
  await button(page, 'Save the whole lexicon').click();
  await state(page, 'saved');
  await button(page, 'Remove').click();
  await button(page, 'Tap again to remove').click();
  await button(page, 'Save the whole lexicon').waitFor();
  await context.setOffline(true);
  assert.match(await heading(page, PAGES[0]), /not saved on this device/);
  // The message leads to the control, which says that a connection is needed.
  await page.getByRole('link', { name: 'save the whole lexicon on this device' }).click();
  await state(page, 'offer');
  assert.match(await control(page).textContent(), /You need a connection to begin/);
  assert.equal(await button(page, 'Save the whole lexicon').count(), 0);
  await context.close();
});

test('a new version brings only the bundles that changed, quietly, for a reader who keeps the lexicon', async () => {
  const [soap, word] = FEW;
  publish(FEW);
  const { context, page } = await device();
  await saveAll(page);
  publish(FEW, { [soap]: { [PAGES[0]]: html('soap, a newer page') } }, new Date(Date.now() + 5000));
  site.asked = [];
  // Within the day the manifest is not read again.
  await page.goto(base + 'games.html');
  await page.waitForTimeout(1800);
  assert.deepEqual(site.asked.filter(path => path.startsWith('offline/')), []);
  await page.evaluate(() => localStorage.setItem('lexicon-whole', JSON.stringify({ ...JSON.parse(localStorage.getItem('lexicon-whole')), seen: 0 })));
  await page.goto(base + 'games.html');
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole')).seen > 0);
  assert.deepEqual(site.asked.filter(path => path.startsWith('offline/')), ['offline/manifest.json', `offline/${soap}.json.gz`]);
  // A bundle that is gone from the manifest is cleared away.
  publish([soap, FEW[2]], { [soap]: { [PAGES[0]]: html('soap, a newer page') } });
  await page.evaluate(() => localStorage.setItem('lexicon-whole', JSON.stringify({ ...JSON.parse(localStorage.getItem('lexicon-whole')), seen: 0 })));
  await page.goto(base + 'games.html');
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole')).seen > 0);
  assert.equal(await page.evaluate(name => caches.match(`/offline/${name}.json.gz`, { cacheName: 'lexicon-whole' }).then(Boolean), word), false);
  await context.setOffline(true);
  assert.equal(await heading(page, PAGES[0]), 'soap, a newer page');
  await context.close();
});

test('a page that is twice on the device: the one published later answers', async () => {
  const [soap] = FEW, path = PAGES[0], day = 86400e3, now = Date.now();
  const bundle = (title, when) => publish(FEW, { [soap]: { [path]: html(title) } }, new Date(when));
  const read = async (page, title, when) => {
    site.other.set(path, { body: html(title), when: new Date(when) });
    await page.goto(base + path);
    await page.evaluate(async title => {
      const saved = async () => (await (await caches.match(location.pathname, { cacheName: 'lexicon-pages' }))?.text())?.includes(title);
      for (let n = 0; n < 100 && !await saved(); n++) await new Promise(resolve => setTimeout(resolve, 50));
      if (!await saved()) throw new Error(`${title}: not saved`);
    }, title);
  };
  // Read before the bundle was published: the bundle answers.
  bundle('from the bundle', now - 2 * day);
  const first = await device();
  await read(first.page, 'as it was read', now - 3 * day);
  await first.page.goto(base + 'topics.html');
  await saveAll(first.page);
  await first.context.setOffline(true);
  assert.equal(await heading(first.page, path), 'from the bundle');
  // Read again after a later publication: the page as it was read answers.
  await first.context.setOffline(false);
  await read(first.page, 'read again, newer', now - day);
  await first.context.setOffline(true);
  assert.equal(await heading(first.page, path), 'read again, newer');
  await first.context.close();
});

test('a bundle that is broken never gives a broken page, and is fetched again', async () => {
  const [soap] = FEW;
  publish(FEW);
  const { context, page } = await device();
  await saveAll(page);
  await page.evaluate(async name => {
    const cache = await caches.open('lexicon-whole');
    await cache.put(`/offline/${name}.json.gz`, new Response(new Uint8Array([0x1f, 0x8b, 8, 0, 1, 2, 3])));
  }, soap);
  const there = () => page.evaluate(name => caches.match(`/offline/${name}.json.gz`, { cacheName: 'lexicon-whole' }).then(Boolean), soap);
  await context.setOffline(true);
  assert.match(await heading(page, PAGES[0]), /not saved on this device/);
  assert.match(await page.locator('body').textContent(), /the copy of the lexicon on this device does not have this page/);
  assert.equal(await there(), true, 'offline nothing is thrown away: no other could be fetched');
  await context.setOffline(false);
  assert.match(await heading(page, PAGES[0]), /^soap/);
  await page.waitForFunction(name => caches.match(`/offline/${name}.json.gz`, { cacheName: 'lexicon-whole' }).then(found => !found), soap);
  // The broken one was thrown away: the control no longer says that all is saved, and it is fetched again,
  // that one alone, though the last look at the manifest was a moment ago.
  await context.setOffline(true);
  await page.goto(base + 'topics.html');
  await settings(page);
  await state(page, 'waiting');
  assert.doesNotMatch(await control(page).textContent(), /is saved on this device/);
  await context.setOffline(false);
  site.asked = [];
  await page.goto(base + 'topics.html');
  await settings(page);
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole')).at > 0, null, { timeout: 20000 });
  // The page that was open may have begun to fetch it when the connection came back, before it was left.
  assert.deepEqual([...new Set(bundlesAsked())], [`offline/${soap}.json.gz`]);
  assert.equal(await there(), true);
  await context.close();
});

test('a page newer than the saved copy: the message says so, and does not offer to save what is saved', async () => {
  publish(FEW, { [FEW[1]]: { 'l/nemo.html': html('another word') } });
  const { context, page } = await device();
  await saveAll(page);
  await context.setOffline(true);
  assert.equal(await heading(page, PAGES[1]), 'This page is newer than your saved copy');
  const said = await page.locator('body').textContent();
  assert.match(said, /published after that copy was made\. It will come with the copy’s next update/);
  assert.doesNotMatch(said, /save the whole lexicon/);
  await context.close();
});

test('a failure to unpack that passes: the page is given all the same, and the bundle stays', async () => {
  publish(FEW);
  // A worker whose unpacking fails as many times as it is told to.
  site.other.set('sw.js', { body: `let failures = 0; const Unpacking = self.DecompressionStream;
    self.DecompressionStream = class { constructor(kind) { if (failures) { failures--; throw new RangeError('Out of memory'); } return new Unpacking(kind); } };
    self.addEventListener('message', event => { if (event.data?.failures) { failures = event.data.failures; event.ports[0].postMessage(true); } });
    ` + await readFile(ROOT + 'sw.js', 'utf8') });
  const { context, page } = await device();
  await saveAll(page);
  await context.setOffline(true);
  const fail = failures => page.evaluate(failures => new Promise(resolve => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = resolve;
    navigator.serviceWorker.controller.postMessage({ failures }, [port2]);
  }).then(() => {}), failures);
  await fail(1);
  assert.match(await heading(page, PAGES[0]), /^soap/, 'the second try');
  await page.goto(base + 'topics.html');
  await fail(2);
  assert.match(await heading(page, PAGES[1]), /not saved on this device/);
  assert.notEqual(await heading(page, PAGES[1]), 'This page is not saved on this device', 'the next time it opens');
  await context.close();
});

test('no connection in the middle of a saving is said to be that', async () => {
  publish(FEW);
  const { context, page } = await device();
  site.slow = 1000;
  await settings(page);
  await button(page, 'Save the whole lexicon').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole') || '{}').got > 0);
  await context.setOffline(true);
  await state(page, 'waiting');
  assert.match(await control(page).textContent(), /No connection: .* The rest follows when it is back/);
  site.slow = 0;
  await context.setOffline(false);
  await state(page, 'saved');
  await context.close();
});

test('what the device lacks altogether is fetched before what it has in an older version', async () => {
  const names = FEW.toSorted();
  publish(names.slice(0, 2));
  const { context, page } = await device();
  await saveAll(page);
  // The first two are published anew, and the last comes to them.
  publish(names, { [names[0]]: { 'c/a.html': html('a') }, [names[1]]: { 'l/b.html': html('b') } });
  await page.evaluate(() => localStorage.setItem('lexicon-whole', JSON.stringify({ ...JSON.parse(localStorage.getItem('lexicon-whole')), seen: 0 })));
  site.asked = [];
  await page.goto(base + 'games.html');
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole')).seen > 0);
  assert.deepEqual(bundlesAsked(), [names[2], names[0], names[1]].map(name => `offline/${name}.json.gz`));
  await context.close();
});

test('“Go on” tapped while the last bundle is still being written: the saving goes on', async () => {
  publish(FEW);
  const { context, page } = await device();
  await page.addInitScript(() => {
    const put = Cache.prototype.put;
    Cache.prototype.put = async function (key, ...rest) {
      if (String(key).endsWith('.gz')) { window.writing = true; await new Promise(resolve => setTimeout(resolve, 1000)); }
      return put.call(this, key, ...rest);
    };
  });
  await page.goto(base + 'topics.html');
  await settings(page);
  await button(page, 'Save the whole lexicon').click();
  await page.waitForFunction(() => window.writing);
  await page.evaluate(() => { document.querySelector('.whole-stop').click(); document.querySelector('.whole-goOn').click(); });
  await state(page, 'saved');
  await context.close();
});

test('an update that finds no room is tried again at the next daily look, not before', async () => {
  const [soap] = FEW;
  publish(FEW);
  const { context, page } = await device();
  await saveAll(page);
  publish(FEW, { [soap]: { [PAGES[0]]: html('soap, a newer page') } }, new Date(Date.now() + 5000));
  await page.addInitScript(name => {
    const put = Cache.prototype.put;
    Cache.prototype.put = function (key, ...rest) {
      return String(key).includes(name) && !localStorage.getItem('room') ? Promise.reject(new DOMException('No room', 'QuotaExceededError')) : put.call(this, key, ...rest);
    };
  }, soap);
  const later = () => page.evaluate(() => localStorage.setItem('lexicon-whole', JSON.stringify({ ...JSON.parse(localStorage.getItem('lexicon-whole')), seen: 0 })));
  await later();
  await page.goto(base + 'games.html');
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('lexicon-whole')).full);
  site.asked = [];
  await page.evaluate(() => localStorage.setItem('room', 'yes'));
  await page.goto(base + 'games.html');
  await page.waitForTimeout(1800);
  assert.deepEqual(site.asked.filter(path => path.startsWith('offline/')), [], 'within the day it is not tried again');
  await later();
  await page.goto(base + 'games.html');
  await page.waitForFunction(() => { const state = JSON.parse(localStorage.getItem('lexicon-whole')); return !state.full && state.seen > 0; });
  await context.setOffline(true);
  assert.equal(await heading(page, PAGES[0]), 'soap, a newer page');
  await context.close();
});

test('on a first visit the control waits for the worker, and offers the saving when it is ready', { timeout: 90000 }, async () => {
  publish(FEW);
  let release;
  site.hold.set('assets/search-data.js', new Promise(resolve => { release = resolve; }));
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), page = await context.newPage();
  try {
    await page.goto(base + 'topics.html');
    await settings(page);
    await state(page, 'preparing');
    assert.match(await control(page).textContent(), /Getting ready\./);
    assert.doesNotMatch(await control(page).textContent(), /Close this page/);
  } finally { site.hold.clear(); release(); }
  await button(page, 'Save the whole lexicon').waitFor({ timeout: 20000 });
  await context.close();
  // Where the worker could not be installed, only another visit helps, and that is said.
  site.fail.add('assets/search-data.js');
  const without = await browser.newContext({ viewport: { width: 390, height: 844 } }), other = await without.newPage();
  await other.goto(base + 'topics.html');
  await settings(other);
  await state(other, 'unready');
  assert.match(await control(other).textContent(), /Close this page and open it again/);
  site.fail.clear();
  await without.close();
});

test('a host that names the packing as an encoding is understood, and the bundle is kept packed', async () => {
  publish(FEW, { [FEW[0]]: { [PAGES[0]]: html('unpacked on the way') } });
  site.other.get(`offline/${FEW[0]}.json.gz`).headers = { 'Content-Encoding': 'gzip' };
  const { context, page } = await device();
  await saveAll(page);
  await context.setOffline(true);
  assert.equal(await heading(page, PAGES[0]), 'unpacked on the way');
  assert.deepEqual(await page.evaluate(async name => [...new Uint8Array(await (await caches.match(`/offline/${name}.json.gz`, { cacheName: 'lexicon-whole' })).arrayBuffer())].slice(0, 2), FEW[0]), [0x1f, 0x8b]);
  await context.close();
});

test('offline a quotation opens in its place from a flash card, the search, and a word’s page, never read before', async () => {
  const word = 'l/ambulo.html';
  publish([bundleOf(word), ...Object.keys(full.bundles).filter(name => name.startsWith('loci-'))]);
  const { context, page } = await device();
  await saveAll(page);
  await context.setOffline(true);
  assert.equal(await page.evaluate(async () => (await (await caches.open('lexicon-pages')).keys()).some(key => /\/(loci|l)\//.test(key.url))), false, 'none was read before');
  const inPlace = async () => {
    await page.waitForURL(url => url.pathname.startsWith('/loci/') && url.hash.length > 1);
    assert.equal(await page.locator('.lq:target').isVisible(), true, page.url());
  };
  // A word's page, itself out of its bundle.
  await page.goto(base + word);
  await page.locator('.lq-word .lq-cite').first().click();
  await inPlace();
  // The search of all the quotations.
  await page.goto(base + 'loci.html?q=ambulare');
  await page.locator('#lq-list .lq-cite').first().click();
  await inPlace();
  // The back of a flash card.
  await page.goto(base + 'practice.html');
  await page.locator('#practice:not([hidden])').waitFor();
  await page.locator('#p-deck > summary').click();
  await page.locator('#p-from button').nth(1).click();
  await page.locator('#p-author button').first().waitFor();
  await page.locator('#p-start').click();
  await page.locator('#g-show').click();
  await page.locator('#g-entry').click();
  await inPlace();
  await context.close();
});

test('what the device cannot do is said plainly: no unpacking in the page or in the worker, no room', async () => {
  publish(FEW);
  // The page's own.
  const old = await device();
  await old.page.addInitScript(() => { delete window.DecompressionStream; });
  await old.page.goto(base + 'topics.html');
  await settings(old.page);
  await state(old.page, 'cannot');
  assert.equal(await control(old.page).locator('button').count(), 0);
  await old.context.close();
  // The worker's: the same worker without it.
  site.other.set('sw.js', { body: 'delete self.DecompressionStream;\n' + await readFile(ROOT + 'sw.js', 'utf8') });
  const worker = await device();
  site.asked = [];
  await settings(worker.page);
  await state(worker.page, 'cannot');
  assert.equal(await control(worker.page).locator('button').count(), 0);
  assert.deepEqual(site.asked.filter(path => path.startsWith('offline/')), []);
  await worker.context.close();
  // No room: it stops, says so, and what is there stays.
  publish(FEW);
  const small = await device();
  await small.page.addInitScript(name => {
    const put = Cache.prototype.put;
    Cache.prototype.put = function (key, ...rest) {
      return String(key).includes(name) ? Promise.reject(new DOMException('No room', 'QuotaExceededError')) : put.call(this, key, ...rest);
    };
  }, FEW[1]);
  await small.page.goto(base + 'topics.html');
  await settings(small.page);
  await button(small.page, 'Save the whole lexicon').click();
  await state(small.page, 'full');
  assert.match(await control(small.page).textContent(), /This device has no room for the rest/);
  assert.equal(await button(small.page, 'Go on').isVisible(), true);
  await small.context.setOffline(true);
  assert.match(await heading(small.page, PAGES[0]), /^soap/);
  await small.context.close();
});

test('the control is in Latin by choice, and About leads to it', async () => {
  publish(FEW);
  const { context, page } = await device({ viewport: { width: 320, height: 568 } });
  await page.goto(base + 'index.html');
  await page.locator('.about-offline a').click();
  await state(page, 'offer');
  assert.equal(await control(page).isVisible(), true);
  await page.locator('.settings-panel [data-lang-choice="la"]').click();
  assert.equal(await control(page).getAttribute('lang'), 'la');
  assert.equal(await button(page, 'Tōtum lexicon servā').isVisible(), true);
  await page.locator('.settings-panel [data-display="macrons"][data-value="off"]').click();
  assert.equal(await button(page, 'Totum lexicon serva').isVisible(), true);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await context.close();
});
