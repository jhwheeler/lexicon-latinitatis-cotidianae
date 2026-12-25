// The search across all the quotations (Jack, 24 December 2026: "velim quoque ut locī in apparātū quaerendī
// appāreant"), in two places: on loci.html, a field over every collection, whose address keeps the query
// (?q=); and on the front page, under the entries that src/search.js finds, the best three lines, with a link
// to all of them. A Latin word is found in any of its forms, by the builder's own linking of the quotations'
// words (search_script in scripts/loci.py), and an English one in the notes. The data is fetched when the page
// is idle, on the front page after the search's own, and read a little at a time, so that typing is never held
// up. Without scripts the field is hidden. The design and the wording are Claude's, for Jack to judge.
(() => {
  'use strict';
  const page = document.getElementById('lq-search'), front = document.getElementById('search-results');
  if (!page && !front) return;

  // As the lexicon's search folds: no macrons or other marks, j as i, v as u.
  const folded = new Map();
  const fold = text => {
    if (!folded.has(text)) folded.set(text, text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i').replace(/v/g, 'u').replace(/[’'-]/g, ''));
    return folded.get(text);
  };
  // The same with the long vowels kept: a word typed with a macron is Latin, and is that word (mālum, not malum).
  const marked = text => text.normalize('NFC').toLowerCase().replace(/j/g, 'i').replace(/v/g, 'u').replace(/[’'-]/g, '');
  const MACRON = /[āēīōūȳ]/i;
  const LATIN = /\p{L}+(?:-\p{L}+)*['’]?/gu, WORD = /[\p{L}\p{M}\p{N}]+(?:['’]\p{L}+)*/gu;
  // An English word without its regular ending, so that wait finds waiting, and waiting wait.
  const stem = word => {
    if (word === 'euening' || word === 'news') return word;      // not of even, nor of new; folded, v is u
    let s = word.replace(/ies$|ied$/, 'y');
    if (s === word) s = word.replace(/(?:ing|ed|es|(?<![isu])s)$/, '');
    if (!/[aeiouy]/.test(s) || s.length < 3) return word;
    return s.replace(/([b-df-hkmnpqrt])\1$/, '$1').replace(/e$/, '').replace(/y$/, 'i');
  };
  const put = (map, key, value) => { const there = map.get(key); if (!there) map.set(key, [value]); else if (there[there.length - 1] !== value) there.push(value); };

  // The data --------------------------------------------------------------------------------------
  let rows = null, loading = null;
  const words = new Map(), forms = new Map(), stems = new Map(), endings = [];     // a head: its page; a form as written: its head
  const belongs = new Map();       // a form as it is compared: the words it is linked to
  const heads = new Map(), spelt = new Map(), alike = new Map(), noted = new Map(), kin = new Map();   // where each word stands, by row
  const unpack = html => html.replace(/\{/g, '<em lang="la">').replace(/\}/g, '</em>');
  const text = html => html.replace(/[{}]|<[^>]*>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const headOf = form => forms.get(form) || forms.get(form.replace(/['’]$/, ''));
  // The reading gives way to the reader every few milliseconds.
  let since = 0;
  const breath = async () => {
    if (performance.now() - since < 8) return;
    await new Promise(go => { if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 100 }); else setTimeout(go); });
    since = performance.now();
  };

  function load() {
    return loading ||= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/quotations-data.js';
      script.onload = resolve; script.onerror = reject;
      document.head.append(script);
    }).then(read).catch(error => { loading = null; throw error; });
  }
  async function read() {
    const data = window.quotationsData;
    since = performance.now();
    for (const line of data.words.split('\n')) {
      await breath();
      const [head, slug, some, pairs] = line.split('|');
      words.set(head, slug || head.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
      put(alike, fold(head.replace(/[.!?]+$/, '')), head);
      // The head's own spelling is one of its forms unless the list says "-" (vīs, which the linker leaves alone).
      const listed = some.split(' ').filter(Boolean);
      if (!listed.includes('-')) forms.set(head.replace(/[.!?]+$/, ''), head);
      for (const form of listed) if (form !== '-') forms.set(form, head);
      const parts = pairs.split(' ');
      for (let i = 0; i + 1 < parts.length; i += 2) put(stems, parts[i] + '|' + parts[i + 1], head);
    }
    for (const [cls, list] of Object.entries(data.endings)) endings.push([cls, list.split(' ')]);
    // The rows' words, a slice at a time.
    const [ids, cites, latin, notes] = ['ids', 'cites', 'latin', 'notes'].map(column => data[column].split('\n'));
    const idFrom = cite => cite.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const all = [];
    for (const [slug, author, count] of data.collections) for (let i = 0; i < count; i++) {
      const n = all.length, whole = cites[n].startsWith('='), cite = whole ? cites[n].slice(1) : `${author} ${cites[n]}`, mark = Number(data.marks[n]);
      all.push({ slug, cite, id: ids[n] === '+' ? idFrom(cite) : ids[n] || idFrom(whole ? cite : cites[n]), latin: latin[n], note: notes[n],
        child: mark > 3, rate: mark % 4, size: text(latin[n]).length, order: n });
      await breath();
    }
    // The most usable first, then the shorter, as on a word's page (_usable in scripts/loci.py).
    all.sort((a, b) => b.rate - a.rate || a.size - b.size || a.order - b.order);
    for (let n = 0; n < all.length; n++) {
      await breath();
      for (const word of text(all[n].latin).match(LATIN) || []) {
        put(spelt, marked(word), n);
        const head = headOf(word);
        if (head) put(heads, head, n);
      }
      for (const word of text(all[n].note).match(WORD) || []) { put(noted, fold(word), n); put(kin, stem(fold(word)), n); }
    }
    for (const key of spelt.keys()) { put(alike, fold(key), key); await breath(); }
    for (const [form, head] of forms) { put(belongs, marked(form), head); await breath(); }
    rows = all;
    delete window.quotationsData;
  }

  // The search ------------------------------------------------------------------------------------
  // The words a typed form belongs to when it stands in no quotation: each ending its class allows is taken off.
  function headsOf(word) {
    const found = new Set();
    if (word.length < 3) return found;
    for (const [cls, list] of endings) for (const ending of list) {
      if (word.endsWith(ending)) for (const head of stems.get(cls + '|' + word.slice(0, word.length - ending.length)) || []) found.add(head);
    }
    return found;
  }
  // The words looked up already: while a line is typed, or a pasted one mended, only the word that changes is new.
  const known = new Map();
  const lookup = typed => {
    if (known.size > 200) known.clear();
    if (!known.has(typed)) known.set(typed, lookUp(typed));
    return known.get(typed);
  };
  // Where one typed word stands, and which words of a line it is: { at, heads, keys, notes }.
  function lookUp(typed) {
    const word = fold(typed), long = MACRON.test(typed.normalize('NFC')), wanted = marked(typed);
    const hit = { at: new Set(), heads: new Set(), keys: new Set(), notes: new Set(), latin: false };
    const add = list => { for (const n of list || []) hit.at.add(n); };
    // alike holds heads and spellings under what they fold to.
    for (const one of alike.get(word) || []) {
      if (long && marked(one.replace(/[.!?]+$/, '')) !== wanted) continue;
      if (words.has(one)) hit.heads.add(one);
      if (spelt.has(one)) { hit.keys.add(one); (belongs.get(one) || []).forEach(head => hit.heads.add(head)); }
    }
    hit.latin = hit.heads.size + hit.keys.size > 0;
    if (!hit.latin && (long || !kin.has(stem(word)))) hit.heads = headsOf(word);
    hit.heads.forEach(head => add(heads.get(head)));
    hit.keys.forEach(key => add(spelt.get(key)));
    if (!long) {
      for (const [map, key] of [[noted, word], [kin, stem(word)]]) if (map.has(key)) { add(map.get(key)); hit.notes.add(key); }
    }
    // Nothing has the word whole: the words that begin so, as it is being typed, with its macrons if it has any (jām is not jam).
    if (!hit.at.size) {
      hit.begins = long ? form => marked(form).startsWith(wanted) : form => fold(form).startsWith(word);
      for (const [key, list] of spelt) if (hit.begins(key)) add(list);
      if (!long) {
        hit.start = word;
        for (const [key, list] of noted) if (key.startsWith(word)) add(list);
      }
    }
    hit.latin ||= hit.heads.size > 0;
    return hit;
  }
  // The rows that have every word typed, the most usable first (as they were sorted), or, for one word
  // (its page's slug, from the link on that page), the rows that lead to that page.
  function find(typed, slug) {
    if (slug) {
      const head = [...words].find(([, own]) => own === slug)?.[0];
      if (head) return { found: heads.get(head).map(n => rows[n]), hits: [{ heads: new Set([head]), keys: new Set(), notes: new Set() }] };
    }
    let hits = (typed.match(WORD) || []).filter(word => fold(word)).map(word => ({ word: fold(word), ...lookup(word) }));
    // The article and the "to" of an English phrase (take a break) are passed over.
    const english = hits.some(hit => !hit.latin);
    const telling = hits.filter(hit => !/^(?:the|to)$/.test(hit.word) && !(english && /^an?$/.test(hit.word)));
    if (telling.length) hits = telling;
    if (!hits.length) return { found: [], hits };
    return { found: [...hits[0].at].filter(n => hits.every(hit => hit.at.has(n))).sort((a, b) => a - b).map(n => rows[n]), hits };
  }

  // Drawing ---------------------------------------------------------------------------------------
  const make = (tag, name, content, lang) => {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (content) node.textContent = content;
    if (lang) node.lang = lang;
    return node;
  };
  // Every word of a node's text that `draw` gives a node for is replaced by it.
  function rewrite(root, pattern, draw) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parts = [];
      let at = 0;
      for (const match of node.data.matchAll(pattern)) {
        const drawn = draw(match[0]);
        if (!drawn) continue;
        parts.push(node.data.slice(at, match.index), drawn);
        at = match.index + match[0].length;
      }
      if (at) node.replaceWith(...parts, node.data.slice(at));
    }
  }
  function latinNode(tag, name, row, hits, linked) {
    const node = make(tag, name, '', 'la');
    node.innerHTML = unpack(row.latin);
    rewrite(node, LATIN, word => {
      const head = headOf(word), key = marked(word);
      const found = hits.some(hit => (head && hit.heads.has(head)) || hit.keys.has(key) || hit.begins?.(word));
      const link = linked && head ? make('a') : null;
      if (link) link.href = `l/${words.get(head)}.html`;
      if (!found) { if (link) link.textContent = word; return link; }
      const mark = make('mark', '', word);
      if (link) link.append(mark);
      return link || mark;
    });
    return node;
  }
  const place = row => `loci/${row.slug}.html#${row.id}`;
  // A quotation as its collection's page has it, with its author named before its place.
  function block(row, hits) {
    const item = make('li', 'lq'), source = make('p', 'lq-src'), cite = make('a', 'lq-cite', row.cite, MACRON.test(row.cite) ? 'la' : '');
    item.id = `${row.slug}-${row.id}`;
    cite.href = place(row); cite.title = 'This line in its collection';
    source.append(cite);
    if (row.child) {
      const mark = make('span', 'lq-child', '✓ for small children');
      mark.title = 'Natural to say to or with a small child';
      source.append(mark);
    }
    item.append(latinNode('p', 'la tap', row, hits, true), source);
    if (row.note) {
      const note = make('p', 'lq-use');
      note.innerHTML = unpack(row.note);
      rewrite(note, WORD, word => hits.some(hit => hit.notes.has(fold(word)) || hit.notes.has(stem(fold(word))) || (hit.start && fold(word).startsWith(hit.start))) && make('mark', '', word));
      item.append(note);
    }
    return item;
  }
  const number = (n, all) => `${n.toLocaleString('en')} ${all}${n === 1 ? '' : 's'}`;

  // loci.html -------------------------------------------------------------------------------------
  if (page) {
    const PAGE = 30, KEY = 'lexicon-loci-child';     // the switch is one with the collections' pages (src/loci.js)
    const by = id => document.getElementById(id);
    const field = by('lq-q'), line = by('lq-row'), switched = by('lq-child'), count = by('lq-count');
    const results = by('lq-found'), list = by('lq-list'), none = by('lq-none'), more = by('lq-more'), index = by('lq-index');
    const address = new URLSearchParams(location.search);
    let child = false, only = address.get('w') || '', current = null, drawn = 0, timer;
    try { child = localStorage.getItem(KEY) === '1'; } catch {}

    function draw() {
      const next = current.shown.slice(drawn, drawn + PAGE).map(row => block(row, current.hits));
      list.append(...next);
      drawn += next.length;
      const left = current.shown.length - drawn;
      more.hidden = !left;
      more.textContent = left ? `Show ${Math.min(PAGE, left)} more · ${left.toLocaleString('en')} not shown` : '';
      window.lexiconDisplay?.render(list);
    }
    function apply() {
      const typed = field.value.trim();
      results.hidden = line.hidden = !typed; index.hidden = Boolean(typed);
      switched.setAttribute('aria-pressed', String(child));
      if (!typed) return;
      if (!rows) {
        results.hidden = true;
        count.textContent = 'Loading the quotations…';
        load().then(apply, () => { count.textContent = 'The quotations could not load. Check the connection and try again.'; });
        return;
      }
      const { found, hits } = find(typed, only);
      current = { hits, shown: child ? found.filter(row => row.child) : found };
      drawn = 0;
      list.replaceChildren();
      draw();
      none.hidden = current.shown.length > 0;
      count.textContent = current.shown.length === found.length ? number(found.length, 'quotation')
        : `${current.shown.length.toLocaleString('en')} of ${number(found.length, 'quotation')}`;
    }
    const write = () => {
      clearTimeout(timer);
      const next = new URLSearchParams(), typed = field.value.trim();
      if (typed) next.set('q', typed);
      if (typed && only) next.set('w', only);
      history.replaceState(null, '', location.pathname + (typed ? '?' + next : '') + (typed ? '' : location.hash));
    };
    field.addEventListener('input', () => { only = ''; apply(); clearTimeout(timer); timer = setTimeout(write, 250); });
    page.addEventListener('submit', event => { event.preventDefault(); write(); field.blur(); });
    by('lq-clear').addEventListener('click', () => { field.value = only = ''; apply(); write(); field.focus(); });
    results.addEventListener('click', write, true);
    more.addEventListener('click', draw);
    switched.addEventListener('click', () => {
      child = !child;
      try { if (child) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch {}
      apply();
    });
    if (address.get('q')) field.value = address.get('q');
    if (field.value) apply();
  }

  // The front page --------------------------------------------------------------------------------
  // Under the results, and under the ways to browse where no entry was found: a rubric, three lines, and
  // the link to all. It is drawn a moment after the entries, when the typing pauses.
  if (front) {
    const BEST = 3, PAUSE = 150;
    const shelf = make('section', 'lq-shelf'), title = make('h2', '', 'Quotations'), rubric = make('div', 'rubric');
    shelf.hidden = true; shelf.setAttribute('aria-labelledby', title.id = 'lq-shelf-title');
    rubric.append(title);
    (document.getElementById('empty') || front).after(shelf);
    let wanted = '', timer;
    // A line that a card shows already, as its example or its heading, is not shown again.
    const letters = text => ` ${(text.match(WORD) || []).map(fold).join(' ')} `;
    const shown = () => [...front.querySelectorAll('.ex-la, .search-example h3 a')].map(node => letters(node.textContent));
    // One line, or four words or more of it.
    const same = (one, other) => one === other || [[one, other], [other, one]].some(([part, whole]) => whole.includes(part) && part.trim().split(' ').length > 3);
    function draw() {
      const { found, hits } = find(wanted), there = shown(), best = [];
      let seen = 0;
      for (; seen < found.length && best.length < BEST; seen++) {
        const own = letters(text(found[seen].latin));
        if (!there.some(line => same(line, own))) best.push(found[seen]);
      }
      shelf.hidden = !best.length;
      if (!best.length) return;
      const list = make('ul');
      best.forEach(row => {
        const item = make('li'), link = make('a', 'lq-card');
        link.href = place(row);
        link.append(latinNode('span', 'la', row, hits, false), ' ', make('span', 'lq-cite', row.cite, MACRON.test(row.cite) ? 'la' : 'en'));
        item.append(link); list.append(item);
      });
      shelf.replaceChildren(rubric, list);
      if (found.length > seen) {
        const line = make('p', 'lq-all'), all = make('a', '', `All ${number(found.length, 'quotation')} ›`);
        all.href = 'loci.html?q=' + encodeURIComponent(wanted);
        line.append(all); shelf.append(line);
      }
      window.lexiconDisplay?.render(shelf);
    }
    document.addEventListener('lexicon-results', event => {
      clearTimeout(timer);
      if (event.detail !== wanted) shelf.hidden = true;
      wanted = event.detail;
      if (fold(wanted).length > 1) timer = setTimeout(() => load().then(() => { if (wanted === event.detail) draw(); }, () => {}), PAUSE);
    });
  }

  // Fetched when the page is idle, unless the reader has asked the browser to save data.
  if (!navigator.connection?.saveData) {
    const warm = () => { load().catch(() => {}); };
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 600));
    if (page) { if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true }); }
    else if (window.lexiconData) idle();
    else document.addEventListener('lexicon-data', idle, { once: true });
  }
})();
