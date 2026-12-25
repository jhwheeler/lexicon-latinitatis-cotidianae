(() => {
  // The whole lexicon saved on the device (Jack, 24 December 2026: «Tōtum lexicon sine rētī valdē placet,
  // immō mihi necesse est: saepe sine rētī sum nec tōtō lexicō ūtī possum»). The service worker keeps the
  // pages that have been read; a reader who asks for it here keeps every entry, every Latin word, and the
  // quotations. The builder packs those pages into bundles (scripts/offline.py); this script fetches the ones
  // the device lacks and keeps them packed, and src/sw.js unpacks the one a page is in when it is opened.
  //
  // src/page.js loads this file when the settings are opened, and on every page once the reader has chosen
  // to keep the lexicon: each link opens a new page and ends the script, so the saving is taken up again
  // on the next one. What is on the device is written after each bundle (held.json, in the same cache), so
  // being stopped at any moment, by a link or by the phone, loses at most the bundle on its way. The
  // games that stand by themselves do not load it: there the saving waits.
  //
  // The control, its words in both languages, and the numbers below are Claude's, for Jack to judge.
  const place = document.getElementById('whole-lexicon');
  const root = new URL('../', document.currentScript.src);
  const CACHE = 'lexicon-whole', KEY = 'lexicon-whole';       // src/sw.js reads the cache by this name
  const RETRY_FIRST = 5e3, RETRY_MOST = 5 * 60e3;             // the pause after a failure, doubled each time, as the picture cards' is
  const LOOK_AGAIN = 20 * 3600e3;                             // how old the last look at the manifest may be before it is read again
  const at = path => new URL('offline/' + path, root);
  const WORDS = {
    en: {
      title: 'The whole lexicon offline',
      offer: mb => `Save every entry, word, and quotation on this device, to read without a connection: ${mb} MB.`,
      noOffer: 'Save every entry, word, and quotation on this device, to read without a connection. You need a connection to begin.',
      save: 'Save the whole lexicon', stop: 'Stop', goOn: 'Go on', remove: 'Remove', removeAgain: 'Tap again to remove',
      saving: (got, of) => `Saving: ${got} of ${of} MB. You can go on reading.`,
      waiting: (got, of) => `No connection: ${got} of ${of} MB saved. The rest follows when it is back.`,
      missing: (got, of) => `${failed.size > 1 ? 'Some parts' : 'One part'} could not be fetched: ${got} of ${of} MB saved. The saving goes on and tries again.`,
      stopped: (got, of) => `Stopped: ${got} of ${of} MB saved.`,
      full: (got, of) => `This device has no room for the rest: ${got} of ${of} MB saved.`,
      saved: day => `The whole lexicon is saved on this device. Last brought up to date: ${day}.`,
      updating: 'A newer version is being saved now.',
      cannot: 'This browser cannot save the whole lexicon. A newer one is needed (on an iPhone, iOS 16.4 or later).',
      preparing: 'Getting ready. This takes a moment on a first visit.',
      unready: 'The lexicon is not ready to be saved yet. Close this page and open it again.',
    },
    la: {
      title: 'Tōtum lexicon sine rēte',
      offer: mb => `Omnēs pāginās verbōrum locōrumque in hōc apparātū servā, ut sine rēte quoque legās: ${mb} MB.`,
      noOffer: 'Omnēs pāginās verbōrum locōrumque in hōc apparātū servā, ut sine rēte quoque legās. Incipī nōn potest, dum rēte deest.',
      save: 'Tōtum lexicon servā', stop: 'Siste', goOn: 'Perge', remove: 'Dēlē', removeAgain: 'Iterum tange: dēlēbitur',
      saving: (got, of) => `Servātur: ${got} ex ${of} MB. Interim legere licet.`,
      waiting: (got, of) => `Rēte deest: ${got} ex ${of} MB servāta sunt. Cētera servābuntur, cum redierit.`,
      missing: (got, of) => `${failed.size > 1 ? 'Quaedam partēs servārī nōn potuērunt' : 'Ūna pars servārī nōn potuit'}: ${got} ex ${of} MB servāta sunt. Iterum temptābitur.`,
      stopped: (got, of) => `Intermissum est: ${got} ex ${of} MB servāta sunt.`,
      full: (got, of) => `In hōc apparātū cēterīs locus deest: ${got} ex ${of} MB servāta sunt.`,
      saved: day => `Tōtum lexicon in hōc apparātū servātum est. Novissimē renovātum: ${day}.`,
      updating: 'Nunc fōrma recentior servātur.',
      cannot: 'Hoc nāvigātrum tōtum lexicon servāre nōn potest: recentiōre opus est (in iPhone, iOS 16.4 vel posteriōre).',
      preparing: 'Lexicon parātur. Prīmō aditū paulisper exspectandum est.',
      unready: 'Lexicon nōndum parātum est: hanc pāginam claude et iterum aperī.',
    },
  };

  // What the reader chose and how far it has got: {got, of: bytes; at: when the copy was last whole and up
  // to date; seen: when the manifest was last read to the end, or an update found no room; stopped, full}. Nothing stored: not chosen.
  const read = () => { try { const kept = JSON.parse(localStorage.getItem(KEY)); return kept && typeof kept === 'object' ? kept : null; } catch { return null; } };
  const write = state => { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } };
  const change = part => { const state = read(); if (state) write({ ...state, ...part }); draw(); };

  let running = false, waiting = false, wanted = true, offer = null, able = null, sure = false;
  const failed = new Set();                                   // the bundles that could not be fetched, the longest ago first
  let looks = 0, drawn = '', wake = () => {}, halt = new AbortController();

  // Drawing ------------------------------------------------------------------------------
  const mb = bytes => (bytes / 1e6).toFixed(1);
  const make = (tag, name, text) => { const node = document.createElement(tag); if (name) node.className = name; if (text) node.textContent = text; return node; };
  function draw() {
    if (!place) return;
    let latin = false;
    try { latin = localStorage.getItem('lexicon-practice-lang') === 'la'; } catch {}
    const say = WORDS[latin ? 'la' : 'en'], state = read(), parts = [];
    const button = (key, act) => { const node = make('button', 'whole-' + key, say[key]); node.type = 'button'; node.addEventListener('click', act); return node; };
    let mode, line, buttons = [], width = '';
    if (!state) {
      if (able === null) { place.hidden = true; drawn = ''; return; }       // being asked: a moment
      mode = able === true ? 'offer' : able;
      line = able !== true ? say[able] : offer ? say.offer(mb(offer.size)) : say.noOffer;
      if (able === true && offer) buttons = [button('save', choose)];
    } else {
      const numbers = [mb(state.got || 0), mb(state.of || 0)];
      const remove = button(sure ? 'removeAgain' : 'remove', () => { if (sure) { sure = false; forget(); } else { sure = true; draw(); } });
      mode = state.full ? 'full' : state.stopped ? 'stopped' : state.at ? 'saved' : waiting || 'saving';
      if (mode === 'saved') {
        const day = new Date(state.at);
        line = say.saved(latin ? `${day.getDate()}.${day.getMonth() + 1}.${day.getFullYear()}` : day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
        if (running && state.got < state.of) line += ' ' + say.updating;
        buttons = [remove];
      } else {
        line = say[mode](...numbers);
        const bar = make('p', 'whole-bar'), done = make('span');
        width = done.style.width = (state.of ? Math.min(100, 100 * state.got / state.of) : 0) + '%';
        bar.setAttribute('aria-hidden', 'true');
        bar.append(done);
        parts.push(bar);
        buttons = ['saving', 'waiting', 'missing'].includes(mode) ? [button('stop', stop)] : [button('goOn', goOn), remove];
      }
    }
    // While it saves only the line and the bar change: a button put anew under a finger loses the tap.
    const same = [latin, mode, ...buttons.map(node => node.className)].join(' ');
    if (same === drawn) {
      place.querySelector('.whole-line').textContent = line;
      if (width) place.querySelector('.whole-bar span').style.width = width;
      window.lexiconDisplay?.render(place);
      return;
    }
    drawn = same;
    const row = make('p', 'whole-row');
    row.append(...buttons);
    const focused = place.contains(document.activeElement);
    place.replaceChildren(make('p', 'whole-title', say.title), make('p', 'whole-line', line), ...parts, ...(buttons.length ? [row] : []));
    place.dataset.state = mode;
    place.lang = latin ? 'la' : 'en';
    place.hidden = false;
    if (focused) row.querySelector('button')?.focus();
    window.lexiconDisplay?.render(place);
  }

  // The device ----------------------------------------------------------------------------
  // The page checks the bundles and the worker opens them, so both must be able to unpack: the worker is
  // asked to unpack a line of its own and to say whether it could. true, 'cannot', 'preparing' (the worker is
  // being installed, as on a first visit), or 'unready' (there is none, or it does not answer).
  async function canSave() {
    if (!('serviceWorker' in navigator) || !('caches' in window) || !('locks' in navigator) || typeof DecompressionStream !== 'function' || !window.crypto?.subtle) return 'cannot';
    const late = ms => new Promise(resolve => setTimeout(resolve, ms, 'unready'));
    const registration = await Promise.race([navigator.serviceWorker.ready, late(10e3)]);
    // The page asks for the worker once it has loaded; one whose installing failed is no longer registered.
    if (registration === 'unready') return document.readyState !== 'complete' || await navigator.serviceWorker.getRegistration() ? 'preparing' : 'unready';
    const { port1, port2 } = new MessageChannel();
    const answer = new Promise(resolve => { port1.onmessage = event => resolve(event.data === true ? true : 'cannot'); });
    registration.active.postMessage('lexicon-can-unpack', [port2]);
    return Promise.race([answer, late(10e3)]);
  }
  const manifest = async () => {
    const response = await fetch(at('manifest.json'), { cache: 'no-store', signal: halt.signal });
    if (!response.ok) throw new Error('No manifest');
    return response.json();
  };
  const heldIn = async cache => { try { return (await (await cache.match(at('held.json').pathname)).json()).bundles; } catch { return {}; } };
  const through = (bytes, stream) => new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();

  // One bundle: fetched, unpacked, compared with the manifest's hash, and kept packed. Some hosts name a
  // .gz file's packing as its encoding, and the browser hands it over unpacked: the first two bytes tell.
  // With it goes the time it was published, which the worker compares with a page's own. A failure for want
  // of an answer is marked: it is the connection's, any other is the bundle's own.
  const noAnswer = error => { throw Object.assign(new Error('No answer'), { noAnswer: true, cause: error }); };
  async function bring(cache, name, hash) {
    const response = await fetch(at(`${name}.json.gz?v=${hash}`), { cache: 'no-store', signal: halt.signal }).catch(noAnswer);
    if (!response.ok) throw new Error('No bundle');
    let packed = await response.arrayBuffer().catch(noAnswer);
    const first = new Uint8Array(packed, 0, Math.min(2, packed.byteLength));
    const isPacked = first[0] === 0x1f && first[1] === 0x8b;
    const text = isPacked ? await through(packed, new DecompressionStream('gzip')) : packed;
    const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256', text))].map(byte => byte.toString(16).padStart(2, '0')).join('');
    if (!digest.startsWith(hash)) throw new Error('Another version of the bundle');
    if (!isPacked) packed = await through(text, new CompressionStream('gzip'));
    await cache.put(at(`${name}.json.gz`).pathname, new Response(packed, { headers: { 'Content-Type': 'application/gzip' } }));
    return { hash, at: Date.parse(response.headers.get('Last-Modified') || response.headers.get('Date')) || 0 };
  }

  // The pause after a failure ends early when the connection is back, or when the reader stops the saving.
  const nap = ms => new Promise(resolve => { const timer = setTimeout(resolve, ms); wake = () => { clearTimeout(timer); resolve(); }; });
  addEventListener('online', () => wake());

  async function save() {
    const cache = await caches.open(CACHE);
    const keepList = bundles => cache.put(at('held.json').pathname, new Response(JSON.stringify({ bundles }), { headers: { 'Content-Type': 'application/json' } }));
    // `wanted` too: "Go on" may be tapped while the run that was stopped still writes its last bundle.
    const going = () => { const state = read(); return wanted && !!state && !state.stopped && !state.full; };
    let failures = 0;
    failed.clear();
    while (going()) {
      let name = null;                                        // the bundle on its way
      try {
        const list = await manifest();
        const held = await heldIn(cache), lacking = [], older = [];
        let got = 0;
        for (const [each, [hash, size]] of Object.entries(list.bundles)) {
          if (!held[each] || !await cache.match(at(`${each}.json.gz`).pathname)) lacking.push(each);
          else if (held[each].hash === hash) got += size; else older.push(each);
        }
        // What the device lacks altogether comes before what it has in an older version, and a bundle that
        // failed comes after all the others, so that it never keeps them back.
        const last = [...failed], todo = [...lacking, ...older].sort((a, b) => last.indexOf(a) - last.indexOf(b));
        waiting = false;
        change({ got, of: list.size });
        for (name of todo) {
          if (!going()) return;
          const [hash, size] = list.bundles[name];
          held[name] = await bring(cache, name, hash);
          await keepList(held);
          failed.delete(name);
          got += size; failures = 0; waiting = false;
          change({ got });
        }
        name = null;
        if (!going()) return;
        // Whole: the bundles this version no longer has are cleared away.
        const gone = Object.keys(held).filter(each => !list.bundles[each]);
        if (gone.length) {
          gone.forEach(each => { delete held[each]; });
          await keepList(held);
          await Promise.all(gone.map(each => cache.delete(at(`${each}.json.gz`).pathname)));
        }
        change({ at: Date.now(), seen: Date.now() });
        return;
      } catch (error) {
        if (!going()) return;
        if (error.name === 'QuotaExceededError') { change({ full: true, seen: Date.now() }); return; }
        // Anything else is tried again, from a manifest read afresh: a bundle that does not agree with
        // it was published after it.
        if (name) { failed.delete(name); failed.add(name); }
        waiting = name && !error.noAnswer ? 'missing' : 'waiting';
        draw();
        await nap(Math.min(RETRY_MOST, RETRY_FIRST * 2 ** failures++));
      }
    }
  }
  // One page saves at a time: a second one open waits, and finds the work done.
  async function start() {
    if (running) return;
    running = true; wanted = true; halt = new AbortController();
    draw();
    await navigator.locks.request(CACHE, () => (wanted ? save() : undefined)).catch(() => {});
    running = waiting = false;
    draw();
  }
  function quit() { wanted = false; halt.abort(); wake(); }

  // The control ---------------------------------------------------------------------------
  function choose() {
    if (!write({ got: 0, of: offer.size, at: 0, seen: 0 })) return;
    navigator.storage?.persist?.().catch(() => {});       // the browser is asked not to clear it away when room runs short
    start();
  }
  function stop() { quit(); change({ stopped: true }); }
  async function goOn() {
    change({ stopped: false, full: false });
    while (running) await new Promise(resolve => setTimeout(resolve, 50));
    start();
  }
  async function forget() {
    try { localStorage.removeItem(KEY); } catch {}
    quit();
    await navigator.locks.request(CACHE, () => caches.delete(CACHE)).catch(() => {});
    look();
  }
  // What can be offered: asked only while nothing is chosen.
  async function look() {
    draw();
    if (read()) return;
    if (halt.signal.aborted) halt = new AbortController();     // after "Remove", here or on another page
    const look = ++looks;
    do {                                                       // while the worker is being installed, asked again
      able = await canSave().catch(() => 'unready');
      offer = able === true ? await manifest().catch(() => null) : null;
      draw();
    } while (able === 'preparing' && look === looks && !read());
  }

  document.addEventListener('lexicon-lang', draw);
  addEventListener('storage', event => {
    if (event.key !== KEY) return;
    const state = read();
    if (!state || state.stopped) quit();                 // stopped or removed on another page
    if (!state && able === null) look(); else draw();
  });
  addEventListener('online', () => { if (!read()) look(); });
  look();

  // Taken up again, or brought up to date quietly, only for a reader who chose to keep the lexicon: a copy
  // that is whole looks at the manifest about once a day, and not where the reader asks to save data. An
  // update that found no room is tried again at the next of these looks; a first saving waits for "Go on".
  async function takeUp() {
    let state = read();
    if (!state || state.stopped || (state.full && !state.at)) return;
    const gone = !(await caches.has(CACHE));             // cleared by the browser: begun again
    if (gone && state.at) change({ at: 0, got: 0 });
    else if (state.at && !state.full) {                  // a bundle thrown away by the worker: no longer whole, and completed
      const got = await gotWithout();
      if (got !== null) { change({ at: 0, got }); state = read(); if (!state) return; }
    }
    if (state.at && !gone && (Date.now() - state.seen < LOOK_AGAIN || navigator.connection?.saveData)) return;
    if (await canSave() !== true) return;
    if (state.full) change({ full: false });
    start();
  }
  // Where a bundle of the list is not on the device, the bytes that are; null where all are there.
  async function gotWithout() {
    const cache = await caches.open(CACHE), there = new Set((await cache.keys()).map(key => new URL(key.url).pathname));
    const names = Object.keys(await heldIn(cache)).map(name => at(`${name}.json.gz`).pathname);
    if (names.length && names.every(name => there.has(name))) return null;
    let got = 0;
    for (const name of names) got += there.has(name) ? (await (await cache.match(name)).blob()).size : 0;
    return got;
  }
  const soon = () => setTimeout(() => takeUp().catch(() => {}), 1000);     // the page the reader opened comes first
  if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
})();
