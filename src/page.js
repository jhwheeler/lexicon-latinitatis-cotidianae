(() => {
  // The service worker (sw.js, at the root of the site) keeps the lexicon on the device: it opens
  // at once, searches without the network and works offline. Pages opened from disk go without it.
  const script = document.currentScript;
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && script) {
    addEventListener('load', () => { navigator.serviceWorker.register(new URL("../sw.js", script.src)).catch(() => {}); });
  }

  // Words looked up (Jack, 13 November 2026): opening an entry's page records it on the device, with
  // the time, so that the practice page can offer "Words I looked up". Only the 500 most recent are
  // kept. The record's id is the last part of the page's address (c/<id>.html).
  if (document.querySelector('article.concept[data-record]')) {
    const entry = /\/c\/([a-z0-9-]+?)(?:\.html)?$/.exec(location.pathname);
    if (entry) {
      try {
        let kept = null;
        try { kept = JSON.parse(localStorage.getItem('lexicon-seen')); } catch {}   // what cannot be read begins again
        const seen = kept && typeof kept === 'object' && !Array.isArray(kept) ? kept : {};
        seen[entry[1]] = Date.now();
        const recent = Object.entries(seen).filter(([, when]) => Number.isFinite(when)).sort((a, b) => b[1] - a[1]).slice(0, 500);
        localStorage.setItem('lexicon-seen', JSON.stringify(Object.fromEntries(recent)));
      } catch {}
    }
  }

  // Back to the round (Jack, 15 November 2026). An entry opened from a card of the practice game
  // was left by going back; but on an iPhone a link from the entry to another site opens a sheet
  // over the app, and after it there is nothing to go back to. So while a round is in progress
  // whose current card is this entry (practice.js keeps the round in localStorage, with its time,
  // for 12 hours), the entry has one quiet link above it, back to the round. The words follow the
  // practice page's language; "Redī ad cursum" is Claude's wording, approved by Jack on 16
  // November 2026 ("bene habet"; the round is "cursus" in the game: Novus cursus, Cursus
  // cōnfectus).
  const article = document.querySelector('article.concept[data-record]');
  const here = /\/c\/([a-z0-9-]+?)(?:\.html)?$/.exec(location.pathname);
  if (article && here) {
    try {
      const kept = JSON.parse(localStorage.getItem('lexicon-practice-round'));
      const age = kept && typeof kept === 'object' ? Date.now() - kept.at : -1;
      if (kept.current === here[1] && age >= 0 && age <= 12 * 3600e3) {
        const latin = localStorage.getItem('lexicon-practice-lang') === 'la';
        const line = document.createElement('p'), link = document.createElement('a');
        line.className = 'round-back';
        link.href = '../practice.html';
        link.lang = latin ? 'la' : 'en';
        link.textContent = latin ? '← Redī ad cursum' : '← Back to the round';
        line.append(link);
        article.before(line);
      }
    } catch {}
  }

  // The same from a quotation opened from its card (24 December 2026). Its page is a whole collection, and
  // the reader lands at the line, far down it: so the link stands at the line, and at the top of the page.
  const collection = document.querySelector('.quotations'), slug = /\/loci\/([a-z0-9-]+?)(?:\.html)?$/.exec(location.pathname);
  if (collection && slug) {
    try {
      const kept = JSON.parse(localStorage.getItem('lexicon-practice-round')), age = kept ? Date.now() - kept.at : -1;
      if (String(kept.current).startsWith(slug[1] + ':') && age >= 0 && age <= 12 * 3600e3) {
        const latin = localStorage.getItem('lexicon-practice-lang') === 'la';
        const row = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        [collection, row && row.closest('.lq')].filter(Boolean).forEach(place => {
          const line = document.createElement('p'), link = document.createElement('a');
          line.className = 'round-back';
          link.href = '../practice.html';
          link.lang = latin ? 'la' : 'en';
          link.textContent = latin ? '← Redī ad cursum' : '← Back to the round';
          line.append(link);
          place.prepend(line);
        });
      }
    } catch {}
  }

  // Back to a game (29 November 2026). The three games of that day (Verbum deest, Aenigmata,
  // Praelēctiō) open entries and word pages from an answer, a riddle's words, or a gloss. In a
  // browser the Back button returns; opened from the home screen of an iPhone the lexicon has no
  // Back button (the reason for the link back to the round, above), so a page opened from one of
  // these games has the same quiet link above it, back to the game. The game says so in the
  // link's address (?ex=aenigmata&ad=16: the game, and where in it), which is read here and
  // changes nothing else; each game keeps its own place and takes it up again. The link, and its
  // wording ("Redī ad lūdum", after "Redī ad cursum"), are the coordinating session's, for Jack
  // to judge; an independent checker raised the missing way back the day the games were built.
  const GAMES = ['verbum-deest', 'aenigmata', 'praelectio', 'vere-an-falso'];
  const opened = document.querySelector('article.concept, article.word');
  if (opened && !document.querySelector('.round-back')) {
    try {
      const query = new URLSearchParams(location.search);
      const game = query.get('ex'), at = query.get('ad') || '';
      if (GAMES.includes(game)) {
        const latin = localStorage.getItem('lexicon-practice-lang') === 'la';
        const line = document.createElement('p'), link = document.createElement('a');
        line.className = 'round-back';
        link.href = '../' + game + '.html' + (/^[a-z0-9-]+$/.test(at) ? '#' + at : '');
        link.lang = latin ? 'la' : 'en';
        link.textContent = latin ? '← Redī ad lūdum' : '← Back to the game';
        line.append(link);
        opened.before(line);
      }
    } catch {}
  }

  // Theme (light is the default; the choice is kept where storage allows), chosen in the settings.
  const root = document.documentElement;
  const color = document.querySelector('meta[name="theme-color"]');
  const choices = [...document.querySelectorAll('[data-theme-choice]')];
  function sync() {
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === root.dataset.theme)));
    if (color) color.content = root.dataset.theme === 'dark' ? '#1c1b19' : '#ffffff';
  }
  function choose(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('lexicon-theme', theme); } catch {}
    sync();
  }
  choices.forEach(button => button.addEventListener('click', () => choose(button.dataset.themeChoice)));
  sync();

  // The language of the games, the practice, and the flag (22 December 2026): English until Latin
  // is chosen, one choice for all of them, kept under the practice page's key. The pages that are open
  // hear of a change by the event, whichever switch it was made with.
  const languages = [...document.querySelectorAll('[data-lang-choice]')];
  let language = 'en';
  try { if (localStorage.getItem('lexicon-practice-lang') === 'la') language = 'la'; } catch {}
  const syncLanguage = () => languages.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.langChoice === language)));
  languages.forEach(button => button.addEventListener('click', () => {
    try { localStorage.setItem('lexicon-practice-lang', button.dataset.langChoice); } catch {}
    document.dispatchEvent(new CustomEvent('lexicon-lang', { detail: button.dataset.langChoice }));
  }));
  document.addEventListener('lexicon-lang', event => { language = event.detail; syncLanguage(); });
  syncLanguage();

  // Share (Jack, 24 December 2026: opened from the home screen of his iPhone, the lexicon has no
  // browser bar, and so no way to send a page to someone: "nōn possum commūnicāre pāginam ipsam").
  // An entry's page and a Latin word's page have one quiet control in the line above the headword.
  // Where the device has a share sheet it opens that, with the page's public address (its canonical
  // link, so nothing a game added to the address goes along); elsewhere it copies the address and
  // says so. Without scripts, or where neither can be done, there is no control. The control, its
  // place, and its words in both languages are Claude's, for Jack to judge.
  const shareLine = document.querySelector('article.concept > p.kind, article.word > p.kind');
  const canShare = typeof navigator.share === 'function', canCopy = !!(navigator.clipboard && navigator.clipboard.writeText);
  if (shareLine && (canShare || canCopy)) {
    const SHARE = { en: { share: 'Share', copied: 'Link copied' }, la: { share: 'Commūnicā', copied: 'Vinculum exscrīptum' } };
    const address = document.querySelector('link[rel="canonical"]')?.href || location.origin + location.pathname;
    const button = document.createElement('button'), label = document.createElement('span');
    let said = 0;
    button.type = 'button';
    button.className = 'share';
    button.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11.5V2.5M5.8 5.4 9 2.2l3.2 3.2M5.5 8H4.2v7.3h9.6V8h-1.3"/></svg>';
    button.append(label);
    // After the first drawing the display options are asked to write the new words their way.
    const word = key => { button.lang = language; label.textContent = SHARE[language][key]; window.lexiconDisplay?.render(button); };
    button.addEventListener('click', () => {
      if (canShare) { navigator.share({ title: document.title, url: address }).catch(() => {}); return; }
      navigator.clipboard.writeText(address).then(() => {
        word('copied');
        button.setAttribute('aria-live', 'polite');
        clearTimeout(said);
        said = setTimeout(() => word('share'), 2400);
      }).catch(() => {});
    });
    document.addEventListener('lexicon-lang', () => word('share'));
    word('share');
    shareLine.classList.add('has-share');
    shareLine.append(button);
  }

  // The settings close with Escape, or with a tap outside them.
  const settingsMenu = document.querySelector('details.settings');
  if (settingsMenu) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && settingsMenu.open) { settingsMenu.open = false; settingsMenu.querySelector('summary').focus(); }
    });
    // The path, not the target: a button of src/offline.js is replaced as it is pressed, and is then inside nothing.
    document.addEventListener('click', event => { if (settingsMenu.open && !event.composedPath().includes(settingsMenu)) settingsMenu.open = false; });
  }

  // The whole lexicon saved on the device (Jack, 24 December 2026): the control stands at the foot of the
  // settings, and all of it is in assets/offline.js, which is loaded only when the settings are opened,
  // or once a reader has chosen to keep the lexicon. A link to #whole-lexicon opens the settings there.
  const whole = document.getElementById('whole-lexicon');
  if (whole && settingsMenu && script && /^https?:$/.test(location.protocol)) {
    let asked = false;
    const load = () => {
      if (asked) return;
      asked = true;
      const file = document.createElement('script');
      file.src = new URL('offline.js', script.src);
      document.head.append(file);
    };
    const show = () => { settingsMenu.open = true; load(); settingsMenu.scrollIntoView({ block: 'nearest' }); };
    settingsMenu.addEventListener('toggle', () => { if (settingsMenu.open) load(); });
    try { if (localStorage.getItem('lexicon-whole')) load(); } catch {}
    if (location.hash === '#whole-lexicon') show();
    // After the listener above, which closes the settings at a tap outside them.
    document.addEventListener('click', event => {
      if (!event.target.closest?.('a[href="#whole-lexicon"]')) return;
      event.preventDefault();
      show();
    });
  }

  // "/" goes to the search: the page's own where it searches in place, else the header's.
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    const target = event.target;
    if (target.closest && target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) return;
    const field = [document.getElementById('search'), document.getElementById('site-search')]
      .find(el => el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
    if (!field) return;
    event.preventDefault();
    field.focus();
    field.select();
  });

  // Display options: macrons shown or hidden, consonantal i written j or i, consonantal u written
  // v or u (Jack, 11 November 2026: lower case only, so Venus and Vt keep their capital V). They
  // change only what is shown (search ignores all three anyway); each text node under lang="la"
  // keeps its original, so switching back restores it exactly. A node's language is that of the
  // nearest element that names one, so English inside Latin (a gloss after a term, the cue of a
  // practice card on a page whose interface is Latin) is left alone.
  const original = new WeakMap();
  const settings = { macrons: 'on', j: 'j', v: 'v' };
  const keys = { macrons: 'lexicon-macrons', j: 'lexicon-j', v: 'lexicon-v' };
  try {
    if (localStorage.getItem('lexicon-macrons') === 'off') settings.macrons = 'off';
    if (localStorage.getItem('lexicon-j') === 'i') settings.j = 'i';
    if (localStorage.getItem('lexicon-v') === 'u') settings.v = 'u';
  } catch {}
  function shown(text) {
    if (settings.macrons === 'off') text = text.normalize('NFD').replace(/\u0304/g, '').normalize('NFC');
    if (settings.j === 'i') text = text.replace(/j/g, 'i').replace(/J/g, 'I');
    if (settings.v === 'u') text = text.replace(/v/g, 'u');
    return text;
  }
  function render(scope = document) {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.parentElement?.closest('[lang]')?.getAttribute('lang') === 'la' && !node.parentElement.closest('script, style')
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    for (let node; (node = walker.nextNode());) {
      if (!original.has(node)) original.set(node, node.data);
      const text = shown(original.get(node));
      if (node.data !== text) node.data = text;
    }
  }
  const options = [...document.querySelectorAll('[data-display]')];
  function syncDisplay() {
    options.forEach(button => button.setAttribute('aria-pressed', String(settings[button.dataset.display] === button.dataset.value)));
    root.dataset.macrons = settings.macrons; root.dataset.consonantalI = settings.j; root.dataset.consonantalU = settings.v;
  }
  options.forEach(button => button.addEventListener('click', () => {
    settings[button.dataset.display] = button.dataset.value;
    try {
      localStorage.setItem(keys[button.dataset.display], button.dataset.value);
    } catch {}
    syncDisplay(); render();
    document.dispatchEvent(new CustomEvent('lexicon-display'));
  }));
  syncDisplay();
  if (settings.macrons === 'off' || settings.j === 'i' || settings.v === 'u') render();
  window.lexiconDisplay = { render };

  // Words or phrases: in a category's list and in the English A–Z, keep only the words or only the
  // phrases. The choice is kept, so it holds from one list to the next; a letter left with nothing
  // to show is hidden with its link.
  document.querySelectorAll('[data-kind-filter]').forEach(group => {
    const buttons = [...group.querySelectorAll('button[data-kind]')], count = group.querySelector('.kind-count');
    const items = [...document.querySelectorAll('.wlist > li[data-kind]')];
    const letters = [...document.querySelectorAll('.az-letter')];
    function apply(kind) {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
      let shown = 0;
      items.forEach(item => { item.hidden = kind !== 'all' && item.dataset.kind !== kind; if (!item.hidden) shown++; });
      letters.forEach(letter => {
        letter.hidden = !letter.querySelector('li[data-kind]:not([hidden])');
        const link = document.querySelector(`.az-nav a[href="#${letter.id}"]`);
        if (link) link.hidden = letter.hidden;
      });
      count.textContent = kind === 'all' ? '' : `${shown.toLocaleString('en')} ${kind === 'word' ? 'words' : 'phrases'}`;
    }
    buttons.forEach(button => button.addEventListener('click', () => {
      try { localStorage.setItem('lexicon-kind', button.dataset.kind); } catch {}
      apply(button.dataset.kind);
    }));
    let kept = 'all';
    try { if (['word', 'phrase'].includes(localStorage.getItem('lexicon-kind'))) kept = localStorage.getItem('lexicon-kind'); } catch {}
    // A list with no phrases (or no words) offers no choice.
    const kinds = new Set(items.map(item => item.dataset.kind));
    if (kinds.size < 2) return;
    group.hidden = false;
    if (kept !== 'all') apply(kept);
  });

  // The table of a word's forms is folded. A link that leads to it (the word "declension" or
  // "conjugation", here or in an entry) opens it; without scripts the reader opens it himself.
  const openForms = () => {
    const table = /^#forms(-\d+)?$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (table) { table.open = true; table.scrollIntoView({ block: 'start' }); }
  };
  addEventListener('hashchange', openForms);
  document.querySelectorAll('a.wikt[href^="#forms"]').forEach(link => link.addEventListener('click', () => setTimeout(openForms)));
  openForms();

  // Other senses (Jack, 1 December 2026): on a Latin word's page the senses its table leaves out
  // are folded to a few lines, fading into the page, with "Show more" under them. Without scripts
  // they are all there; a list no taller than the fold is left as it is.
  document.querySelectorAll('[data-clamp]').forEach(list => {
    list.classList.add('clamped');
    if (list.scrollHeight <= list.clientHeight + 4) { list.classList.remove('clamped'); return; }
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'clamp-toggle';
    button.setAttribute('aria-controls', list.id); button.setAttribute('aria-expanded', 'false');
    button.textContent = 'Show more';
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Show less' : 'Show more';
      list.classList.toggle('open', open);
      // The height is given in pixels so that it can move; once open it is let go, so that a
      // narrower window does not cut the list.
      list.style.maxHeight = list.scrollHeight + 'px';
      if (open) {
        const free = () => { if (list.classList.contains('open')) list.style.maxHeight = 'none'; };
        list.addEventListener('transitionend', free, { once: true });
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) free();
      } else {
        list.offsetHeight;   // from the full height, so that it moves, back to the fold
        list.style.maxHeight = '';
      }
    });
    list.after(button);
  });

  // Example filters: all examples show without JavaScript; with it, a reader can keep
  // only the quotations from authors or only the sentences we composed.
  document.querySelectorAll('[data-example-filter]').forEach(group => {
    const list = document.getElementById(group.dataset.exampleFilter);
    const buttons = [...group.querySelectorAll('button[data-show]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const show = button.dataset.show;
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      list.querySelectorAll(':scope > li[data-source]').forEach(item => {
        item.hidden = show !== 'all' && item.dataset.source !== show;
      });
    }));
    group.hidden = false;
  });
})();
