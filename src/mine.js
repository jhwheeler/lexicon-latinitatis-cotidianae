(() => {
  // Recents and favourites (Jack, 24 December 2026: "Recentia et dīlēcta placent: agāmus"). Three
  // things, each only where its place is on the page:
  // - a star on an entry's page and on a Latin word's page, beside "Share", that keeps the page among
  //   the reader's favourites;
  // - on the front page, for a reader who has looked something up, the line "Try:" becomes "Recent:"
  //   with the last few entries and the way to all of them; for a newcomer its words change from one
  //   opening to the next;
  // - mine.html, the favourites and the entries looked up last.
  // Everything stays on the device. `lexicon-favourites` is {address: {t, en, la}}: the page's address
  // without .html (c/hiccup, l/caccabus), when it was starred, and its English and Latin, so that the
  // list can be drawn without the lexicon's data and a word's page, which no card of the practice
  // names, has its name. The recents are `lexicon-seen`, written by src/page.js and read by the flash
  // cards as "Words I looked up": one list, so an entry taken out here is out there. `lexicon-recent`
  // is only a copy of the names of the last few, {id: English}, so that the front page's line does not
  // wait for the search data; whatever is missing from it is filled in from that data once.
  // The design and every string in both languages are Claude's, for Jack to judge; «Recentia» and
  // «dīlēcta» are his words, and «Dēlē» and «Iterum tange» are the flash cards'.
  const FAVOURITES = 'lexicon-favourites', SEEN = 'lexicon-seen', NAMES = 'lexicon-recent';
  const LINE = 6, PAGE = 30;   // the names kept for the front page's line; the recents drawn at a time
  const T = {
    en: {
      star: 'Favourite', unkept: 'Not kept', recent: 'Recent:', favourites: 'Favourites:', all: 'All ›', allLabel: 'All favourites and recents',
      title: 'Favourites and recents', lead: 'The words you have starred, and the entries you looked up last. Both lists are kept on this device only.',
      favouritesHead: 'Favourites', recentHead: 'Recent',
      noFavourites: 'None yet. Open an entry and tap the star above its headword.', noRecent: 'None yet. Every entry you open is listed here.',
      practise: ['To practise them, choose “Favourites” or “Words I looked up” in the deck of the ', 'flash cards', '. An entry removed here is removed there too.'],
      remove: 'Remove', clear: 'Clear the recents', clearAgain: 'Tap again to clear', more: n => `Show ${n} more`
    },
    la: {
      star: 'Dīlēctum', unkept: 'Nōn servātum', recent: 'Recentia:', favourites: 'Dīlēcta:', all: 'Omnia ›', allLabel: 'Omnia dīlēcta et recentia',
      title: 'Dīlēcta et recentia', lead: 'Verba quae stēllā notāvistī, et ea quae nūper quaesīvistī. Uterque index in hōc tantum nāvigātrō servātur.',
      favouritesHead: 'Dīlēcta', recentHead: 'Recentia',
      noFavourites: 'Nūlla adhūc. Aperī verbum et stēllam suprā titulum tange.', noRecent: 'Nūlla adhūc. Quodcumque verbum aperueris, hīc scrībētur.',
      practise: ['Ut ea exerceās, «Dīlēcta» vel «Verba quae quaesīvī» ēlige in fasciculō ', 'exercitātiōnis', '. Quod hīc dēlēveris, ibi quoque dēlēbitur.'],
      remove: 'Dēlē', clear: 'Recentia dēlē', clearAgain: 'Iterum tange: dēlēbuntur', more: n => `Ostende ${n} plūra`
    }
  };
  let lang = 'en';
  try { if (localStorage.getItem('lexicon-practice-lang') === 'la') lang = 'la'; } catch {}
  const t = key => T[lang][key];
  const polish = scope => window.lexiconDisplay?.render(scope);

  function read(key) {
    try { const kept = JSON.parse(localStorage.getItem(key)); return kept && typeof kept === 'object' && !Array.isArray(kept) ? kept : {}; } catch { return {}; }
  }
  // Whether it was kept: storage may be blocked or full.
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  }
  const newestFirst = (a, b) => b.t - a.t;
  function favourites() {
    return Object.entries(read(FAVOURITES))
      .filter(([address, kept]) => /^[cl]\/[a-z0-9-]+$/.test(address) && kept && Number.isFinite(kept.t))
      .map(([address, { t: when, en, la }]) => ({ address, t: when, en: String(en || ''), la: String(la || '') })).sort(newestFirst);
  }
  const recents = () => Object.entries(read(SEEN)).filter(([id, when]) => /^[a-z0-9-]+$/.test(id) && Number.isFinite(when)).map(([id, when]) => ({ id, t: when })).sort(newestFirst);
  function el(tag, className, content, language) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (language) node.lang = language;
    node.append(...[].concat(content === undefined ? [] : content));
    return node;
  }
  function button(className, content, act) {
    const node = el('button', className, content);
    node.type = 'button';
    node.addEventListener('click', act);
    return node;
  }
  // Drawn again when the language changes, when the page comes back from the browser's memory (Back
  // from an entry), and when another window changes the lists.
  function keepDrawn(draw) {
    draw();
    document.addEventListener('lexicon-lang', event => { lang = event.detail === 'la' ? 'la' : 'en'; draw(); });
    addEventListener('pageshow', event => { if (event.persisted) draw(); });
    addEventListener('storage', event => { if (!event.key || [FAVOURITES, SEEN].includes(event.key)) draw(); });
  }

  // The star --------------------------------------------------------------------------------------
  const article = document.querySelector('article.concept, article.word');
  const here = /\/([cl]\/[a-z0-9-]+?)(?:\.html)?$/.exec(location.pathname);
  if (article && here) {
    const address = here[1], line = article.querySelector(':scope > p.kind');
    // The Latin is read from the page's Open Graph tags (scripts/sharing.py), where it stands as the data
    // spells it, without the marks of the notes and untouched by the display options.
    const shared = document.querySelector('meta[property="og:title"]')?.content || '';
    const headword = article.querySelector('.hw')?.firstChild?.textContent.trim() || '';
    const name = address[0] === 'c' ? { en: headword, la: shared.slice(headword.length).replace(/^:? /, '') }
      : { en: (document.querySelector('meta[property="og:description"]')?.content || '').replace(/^[^:]*: |\.$/g, ''), la: shared };
    if (address[0] === 'c' && article.hasAttribute('data-record')) {
      const last = recents().slice(0, LINE).map(entry => entry.id), names = read(NAMES);
      names[address.slice(2)] = headword;
      write(NAMES, Object.fromEntries(Object.entries(names).filter(([id]) => last.includes(id))));
    }
    let storage = false;
    try { localStorage.getItem(FAVOURITES); storage = true; } catch {}
    if (line && storage) {
      const label = el('span', 'star-word');
      const star = button('star', label, () => {
        const kept = read(FAVOURITES);
        if (kept[address]) delete kept[address]; else kept[address] = { t: Date.now(), ...name };
        const done = write(FAVOURITES, kept);
        draw();
        // A full storage: the star says for a moment that nothing was kept.
        if (!done) { label.textContent = t('unkept'); polish(star); setTimeout(draw, 4000); }
      });
      star.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M9 1.9l2.2 4.6 5 .6-3.7 3.5 1 5L9 13.1l-4.5 2.5 1-5L1.8 7.1l5-.6z"/></svg>');
      const draw = () => {
        star.lang = lang;
        label.textContent = t('star');
        star.setAttribute('aria-pressed', String(!!read(FAVOURITES)[address]));
        polish(star);
      };
      // The topics become one piece of running text beside the two controls: an entry can have several.
      const share = line.querySelector('.share'), topics = el('span', 'kind-links', [...line.childNodes].filter(node => node !== share));
      line.classList.add('has-share');
      line.prepend(topics);
      line.insertBefore(star, share);
      keepDrawn(draw);
    }
  }

  // The front page's line ----------------------------------------------------------------------------
  const tried = document.querySelector('.front .try');
  if (tried) {
    // A newcomer's words (Jack, 25 December 2026, that they should not always be "hiccup et cētera"): at
    // each opening three English ones and a Latin one, at random from the pool that the builder checked
    // (data/try.json). A line too long for the screen gives up its longest word for a shorter one, until it
    // fits. Without scripts, or without a pool, the page's own four stay.
    const given = [...tried.childNodes];
    let pool = null, chosen = null;
    try { pool = JSON.parse(tried.dataset.pool); } catch {}
    const shuffled = words => words.map(word => [Math.random(), word]).sort((a, b) => a[0] - b[0]).map(([, word]) => word);
    const tryWords = () => {
      if (!pool) { tried.replaceChildren(...given); return; }
      if (!chosen) {
        pool = { en: shuffled(pool.en), la: shuffled(pool.la) };
        chosen = [...pool.en.slice(0, 3).map(word => ({ word, of: 'en' })), { word: pool.la[0], of: 'la' }];
      }
      tried.classList.add('one-line');
      for (;;) {
        tried.replaceChildren('Try: ', ...chosen.flatMap(({ word, of }, i) => {
          const link = el('a', '', word, of === 'la' ? 'la' : '');
          link.href = 'index.html?q=' + encodeURIComponent(word);
          return i ? [' · ', link] : [link];
        }));
        polish(tried);
        if (tried.scrollWidth <= tried.clientWidth) return;
        // The longest that a shorter one can take the place of; the shorter one is the next in the shuffled pool.
        const swap = [...chosen].sort((a, b) => b.word.length - a.word.length)
          .map(old => [old, pool[old.of].find(word => word.length < old.word.length && !chosen.some(one => one.word === word))]).find(([, word]) => word);
        if (!swap) { tried.classList.remove('one-line'); return; }   // the narrowest screens, the largest type: it wraps
        swap[0].word = swap[1];
      }
    };
    let known = null;   // the names in the search data, once src/search.js has loaded it
    const draw = () => {
      const names = read(NAMES), last = recents().slice(0, LINE), starred = favourites();
      if (known) last.forEach(({ id }) => { if (known.has(id)) names[id] = known.get(id); });
      const found = last.length ? last.filter(({ id }) => typeof names[id] === 'string').map(({ id }) => ['c/' + id, names[id], 'en'])
        : starred.slice(0, LINE).map(({ address, en, la }) => (address[0] === 'c' ? [address, en, 'en'] : [address, la.split(',')[0], 'la']));
      tried.classList.toggle('mine-line', !!found.length);
      if (!found.length) { tryWords(); return; }
      tried.classList.remove('one-line');
      const links = found.map(([address, name, language]) => { const link = el('a', '', name, language); link.href = address + '.html'; return link; });
      const all = el('a', 'mine-all', t('all'), lang), row = el('span', 'mine-names');
      all.href = 'mine.html';
      all.setAttribute('aria-label', t('allLabel'));
      tried.replaceChildren(row, all);
      // One line, whatever the screen: as many names as it has room for, and one at least.
      for (let n = links.length; n > 0; n--) {
        row.replaceChildren(el('span', '', t(last.length ? 'recent' : 'favourites'), lang), ' ', ...links.slice(0, n).flatMap((link, i) => (i ? [' · ', link] : [link])));
        polish(tried);
        if (row.scrollWidth <= row.clientWidth) break;
      }
    };
    keepDrawn(draw);
    // Measured again when the line's width changes, and when it is first seen: a page opened with a search hides it.
    let width = tried.clientWidth;
    new ResizeObserver(() => { if (tried.clientWidth !== width) { width = tried.clientWidth; draw(); } }).observe(tried);
    document.fonts?.ready.then(draw);
    // An entry opened before this script kept names has none: they come with the search data.
    document.addEventListener('load', event => {
      if (known || !(event.target instanceof HTMLScriptElement) || !event.target.src.endsWith('/search-data.js') || !window.lexiconData) return;
      const last = recents().slice(0, LINE).map(entry => entry.id), names = read(NAMES);
      if (last.every(id => typeof names[id] === 'string')) return;
      known = new Map(window.lexiconData.items.filter(item => last.includes(item.id.slice(2))).map(item => [item.id.slice(2), item.en]));
      write(NAMES, Object.fromEntries([...known]));
      draw();
    }, true);
  }

  // The page of both lists ------------------------------------------------------------------------------
  const page = document.getElementById('mine');
  if (page) {
    const cards = new Map((window.lexiconPractice?.cards || []).map(card => [card.i, card]));
    let drawn = PAGE, armed = false;
    const row = (address, en, la, forget) => {
      const word = address[0] === 'l', link = el('a', '', word ? [el('span', 'w-la', la, 'la'), el('span', 'w-en', en, 'en')] : [el('span', 'w-en', en, 'en'), el('span', 'w-la', la, 'la')]);
      link.href = address + '.html';
      const remove = button('mine-remove', '×', () => {
        const list = remove.closest('ul'), at = [...list.children].indexOf(remove.parentElement), which = list.dataset.list;
        forget();
        draw();
        // The keyboard stays in the list, at the row that has taken this one's place.
        const left = page.querySelectorAll(`[data-list="${which}"] .mine-remove`);
        (left[Math.min(at, left.length - 1)] || page.querySelector('h2')).focus();
      });
      remove.lang = lang;
      remove.setAttribute('aria-label', `${t('remove')}: ${word ? la : en}`);
      return el('li', '', [link, remove]);
    };
    const section = (id, head, rows, none, foot = []) => {
      const heading = el('h2', '', head), list = el('ul', 'wlist', rows);
      heading.id = id + '-h'; heading.tabIndex = -1;
      list.dataset.list = id;
      const node = el('section', '', [el('div', 'rubric', heading), rows.length ? list : el('p', 'mine-none', none), ...foot]);
      node.setAttribute('aria-labelledby', heading.id);
      return node;
    };
    const draw = () => {
      const title = document.getElementById('mine-title');
      title.lang = page.lang = lang;
      title.textContent = t('title');
      const starred = favourites().map(({ address, en, la }) => {
        const card = address[0] === 'c' && cards.get(address.slice(2));   // the entry as it stands now
        return row(address, card ? card.e : en, card ? card.l : la, () => { const kept = read(FAVOURITES); delete kept[address]; write(FAVOURITES, kept); });
      });
      const last = recents().filter(({ id }) => cards.has(id)), foot = [];
      if (last.length > drawn) foot.push(button('more-results', t('more')(Math.min(PAGE, last.length - drawn)), () => { const at = drawn; drawn += PAGE; draw(); page.querySelectorAll('[data-list="recent"] a')[at]?.focus(); }));
      if (last.length) foot.push(button('mine-clear', t(armed ? 'clearAgain' : 'clear'), event => {
        // Two taps, not a dialog, as the flash cards delete a list.
        if (!armed) { armed = true; event.target.textContent = t('clearAgain'); polish(event.target); setTimeout(() => { if (armed) { armed = false; event.target.textContent = t('clear'); polish(event.target); } }, 4000); return; }
        armed = false; drawn = PAGE;
        write(SEEN, {}); write(NAMES, {});
        draw();
        document.getElementById('recent-h').focus();
      }));
      const practise = el('a', '', t('practise')[1]);
      practise.href = 'practice.html';
      page.replaceChildren(el('p', 'lead', t('lead')),
        section('favourites', t('favouritesHead'), starred, t('noFavourites')),
        section('recent', t('recentHead'), last.slice(0, drawn).map(({ id }) => row('c/' + id, cards.get(id).e, cards.get(id).l, () => { const kept = read(SEEN); delete kept[id]; write(SEEN, kept); })), t('noRecent'), foot),
        el('p', 'mine-practise', [t('practise')[0], practise, t('practise')[2]]));
      polish(page); polish(title.parentElement);
    };
    page.hidden = false;
    keepDrawn(draw);
  }
})();
