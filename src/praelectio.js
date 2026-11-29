(() => {
  // Praelēctiō (29 November 2026): the reader picks a short classical passage; first the words of it
  // that he may not know come as cards (Latin to English, as reading needs), then, straight away, the
  // passage itself, to read, each word glossed at a tap. The reading is the reward and the repetition.
  // The passages and their words are data/praelectio/*.json, validated by praelectio_data in
  // scripts/build.py and written to assets/praelectio-data.js (window.lexiconPraelectio).
  //
  // The design is the coordinating session's and Claude's, for Jack to judge: Quintilian's word for
  // the name; the cards in the passage's order; a word marked Iterum coming round again in the same
  // sitting until it is held once; no dated spaced repetition here (the reading is the repetition);
  // words already held in the vocabulary practice (box HELD or higher) left out unless asked for.
  //
  // Storage, on the device only, each read and write inside try/catch:
  //   lexicon-praelectio        {all: ask the held words too, p: {passage id: {learned, read, missed:
  //                             [indices of words], line: the line read last}}}
  //   lexicon-praelectio-round  the round of cards in progress, with the time it was kept
  //   lexicon-practice          read only: the vocabulary practice's progress, {cards: {record id: {b, due, t}}}
  //   lexicon-lists             written only on the reader's tap, to add one named list (see addToLists)
  //   lexicon-practice-lang     the language, shared with the practice page
  const DATA = (window.lexiconPraelectio || { passages: [] }).passages;
  const KEY = { own: 'lexicon-praelectio', round: 'lexicon-praelectio-round', practice: 'lexicon-practice',
    lists: 'lexicon-lists', lang: 'lexicon-practice-lang' };
  const HELD = 3;                 // box 3 or more in the vocabulary practice: three days or more, "known" in its meter
  const ROUND_KEEP = 12 * 3600e3; // a round left in the middle is taken up for 12 hours, as the practice's is

  // The words of the interface. Latin is the default, English the other choice, following the practice
  // page's switch. Iterum, Teneō, Redī, and Respōnsum ostende are the practice's strings, which Jack
  // knows; In lexicō aperī is his, approved on his own page; Lingua and Vocābulōrum exercitātiō are the
  // clock's. Every other Latin string here is Claude's wording (29 November 2026), awaiting Jack's
  // review: not his, and not approved.
  const T = {
    la: {
      lead: 'Prīmum verba locī, deinde locus ipse legendus.',
      passages: 'Locī', all: 'Etiam verba quae jam teneō rogā',
      words: n => `${n} ${n === 1 ? 'verbum' : 'verba'}`,
      left: n => `${n} omissa, quia jam tenēs`,
      fresh: 'novus', learned: 'verba didicistī', read: 'lēctus',
      learn: 'Verba', learnAgain: 'Verba iterum', toRead: 'Lege',
      show: 'Respōnsum ostende', again: 'Iterum', got: 'Teneō', undo: 'Redī', close: 'Exī',
      skip: 'Ad locum ipsum', pos: (i, n) => `${i} / ${n}`,
      status: (i, n) => `Verbum ${i} ex ${n}`, none: 'Nūllum verbum rogandum.',
      open: 'In lexicō aperī', enShow: 'Anglicē ostende', enHide: 'Anglicē cēlā',
      markRead: 'Lēctum notā', isRead: 'Lēctum', missedH: 'Verba repetenda',
      noMissed: 'Nūllum verbum iterum rogātum est.',
      addList: 'Haec verba indicibus meīs adde', added: name => `Additum indicibus tuīs: «${name}».`,
      notAdded: 'Indicēs servārī nōn potuērunt.', lobby: 'Ad omnēs locōs',
      langH: 'Lingua', practice: 'Vocābulōrum exercitātiō', back: 'Ad exercitātiōnem', name: 'Nōmen'
    },
    en: {
      lead: 'First the words of the passage, then the passage itself, to read.',
      passages: 'Passages', all: 'Ask the words I already hold too',
      words: n => `${n} ${n === 1 ? 'word' : 'words'}`,
      left: n => `${n} left out because you hold them`,
      fresh: 'new', learned: 'words learned', read: 'read',
      learn: 'Words', learnAgain: 'Words again', toRead: 'Read',
      show: 'Show the meaning', again: 'Again', got: 'Got it', undo: 'Undo', close: 'Close',
      skip: 'Straight to the passage', pos: (i, n) => `${i} / ${n}`,
      status: (i, n) => `Word ${i} of ${n}`, none: 'No words to ask.',
      open: 'Open in the lexicon', enShow: 'Show the English', enHide: 'Hide the English',
      markRead: 'Mark as read', isRead: 'Read', missedH: 'Words to go over',
      noMissed: 'No word was marked Again.',
      addList: 'Add these words to my lists', added: name => `Added to your lists: “${name}”.`,
      notAdded: 'Your lists could not be saved.', lobby: 'All passages',
      langH: 'Language', practice: 'Vocabulary practice', back: 'Back to the practice', name: 'Name'
    }
  };
  const q = id => document.getElementById(id);
  const read = (key, fallback) => { try { const v = JSON.parse(localStorage.getItem(key)); return v === null || v === undefined ? fallback : v; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } };
  let lang = 'la';
  try { if (localStorage.getItem(KEY.lang) === 'en') lang = 'en'; } catch (e) {}
  const t = (k, ...args) => { const v = T[lang][k]; return typeof v === 'function' ? v(...args) : v; };
  const el = (tag, cls, text, language) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    if (language !== undefined) node.lang = language;
    return node;
  };
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // What the reader has done, per passage -------------------------------------------------------------
  const own = (() => { const kept = read(KEY.own, {}); return { all: !!kept.all, p: kept.p && typeof kept.p === 'object' ? kept.p : {} }; })();
  const state = id => {
    const s = own.p[id] && typeof own.p[id] === 'object' ? own.p[id] : {};
    return own.p[id] = { learned: !!s.learned, read: !!s.read, missed: Array.isArray(s.missed) ? s.missed.filter(Number.isInteger) : [], line: Number.isInteger(s.line) ? s.line : 0 };
  };
  const save = () => write(KEY.own, own);
  const byId = new Map(DATA.map(p => [p.id, p]));

  // The vocabulary practice's progress, read only: a word whose record stands at box HELD or more there
  // is left out of the cards unless the reader asks for every word.
  const practice = (() => { const kept = read(KEY.practice, {}); return kept && typeof kept.cards === 'object' && kept.cards ? kept.cards : {}; })();
  const held = word => !!word[2] && practice[word[2]] && Number.isFinite(practice[word[2]].b) && practice[word[2]].b >= HELD;
  const asked = passage => passage.words.map((w, i) => i).filter(i => own.all || !held(passage.words[i]));
  const leftOut = passage => own.all ? 0 : passage.words.filter(held).length;

  // The clause a word stands in, for the back of its card: in verse its line, in prose its sentence,
  // cut at commas when the sentence is long. Pieces: [text, is the word].
  function clause(passage, index) {
    for (const line of passage.lines) {
      const at = line.findIndex(p => Array.isArray(p) && p[1] === index);
      if (at < 0) continue;
      let from = 0, to = line.length;
      if (passage.kind === 'prose') {
        const cut = re => {
          for (let i = at - 1; i >= from; i--) if (typeof line[i] === 'string' && re.test(line[i])) { from = i + 1; break; }
          for (let i = at + 1; i < to; i++) if (typeof line[i] === 'string' && re.test(line[i])) { to = i; break; }
        };
        cut(/[.;:!?]/);
        if (line.slice(from, to).filter(Array.isArray).length > 14) cut(/[,()—–]/);
      }
      const pieces = line.slice(from, to).map((p, i) => [typeof p === 'string' ? p : p[0], from + i === at]);
      if (pieces.length && !pieces[0][1]) pieces[0][0] = pieces[0][0].replace(/^[\s,;:.)—–]+/, '');
      if (pieces.length) { const last = pieces[pieces.length - 1]; if (!last[1]) last[0] = last[0].replace(/[\s,;:(—–]+$/, ''); }
      return pieces;
    }
    return [];
  }

  // The lobby -------------------------------------------------------------------------------------------
  function drawLobby() {
    const list = q('plist');
    list.replaceChildren();
    DATA.forEach(passage => {
      const s = state(passage.id), n = asked(passage).length, out = leftOut(passage);
      const item = el('li', 'pitem');
      item.dataset.passage = passage.id;
      item.append(el('p', 'ptitle', passage.title, 'la'));
      const meta = el('p', 'pmeta');
      meta.append(el('span', '', `${passage.author} · ${passage.citation}`, 'en'), ' · ', t('words', n));
      if (out) meta.append(' (', el('span', 'left', t('left', out)), ')');
      const st = el('span', 'state' + (s.read ? ' read' : ''));
      st.dataset.state = s.read ? 'read' : s.learned ? 'learned' : 'new';
      if (s.read) st.innerHTML = TICK;
      st.append(t(s.read ? 'read' : s.learned ? 'learned' : 'fresh'));
      meta.append(' · ', st);
      item.append(meta);
      const acts = el('div', 'pacts');
      const learn = el('button', 'ubtn' + (s.learned ? '' : ' main'), t(s.learned ? 'learnAgain' : 'learn'));
      learn.type = 'button'; learn.dataset.act = 'learn';
      learn.addEventListener('click', () => startRound(passage.id));
      const go = el('button', 'ubtn' + (s.learned ? ' main' : ''), t('toRead'));
      go.type = 'button'; go.dataset.act = 'read';
      go.addEventListener('click', () => openPassage(passage.id));
      acts.append(learn, go);
      item.append(acts);
      list.append(item);
    });
    q('opt-all').checked = own.all;
  }
  q('opt-all').addEventListener('change', () => { own.all = q('opt-all').checked; save(); drawLobby(); });

  // The round of cards ------------------------------------------------------------------------------------
  // {id, queue: word indices still to show (the current one first), shown, total, held: the indices held,
  //  missed: the indices marked Iterum at least once, undo: the round as it was before the last mark, at}
  let round = null;
  const dialog = q('game');
  function keepRound() { if (round) write(KEY.round, Object.assign({}, round, { at: Date.now() })); else { try { localStorage.removeItem(KEY.round); } catch (e) {} } }
  function startRound(id) {
    const passage = byId.get(id);
    const queue = asked(passage);
    if (!queue.length) { finishRound(id, []); return; }
    round = { id, queue, shown: false, total: queue.length, held: [], missed: [], undo: null };
    keepRound();
    openRound();
  }
  function openRound() {
    document.documentElement.classList.add('pgame-open');
    if (!dialog.open) { try { dialog.showModal(); } catch (e) { dialog.setAttribute('open', ''); } }
    drawCard();
  }
  function closeRound(keep) {
    if (dialog.open) { try { dialog.close(); } catch (e) { dialog.removeAttribute('open'); } }
    document.documentElement.classList.remove('pgame-open');
    if (!keep) { round = null; keepRound(); }
  }
  function drawCard() {
    const passage = byId.get(round.id);
    const index = round.queue[0];
    const word = passage.words[index];
    q('g-deck').textContent = passage.title;
    const done = round.held.length;
    q('g-pos').textContent = t('pos', done, round.total);
    q('g-bar').style.width = `${round.total ? 100 * done / round.total : 0}%`;
    q('g-status').textContent = t('status', Math.min(done + 1, round.total), round.total);
    q('g-cue').textContent = word[0];
    q('g-en').textContent = word[1];
    const line = q('g-clause');
    line.replaceChildren(...clause(passage, index).map(([text, mark]) => mark ? el('b', '', text) : document.createTextNode(text)));
    const entry = q('g-entry');
    entry.hidden = !word[2];
    if (word[2]) entry.href = `c/${word[2]}.html`;
    const card = q('g-card');
    card.classList.toggle('front', !round.shown);
    card.dataset.word = index;
    q('g-back').hidden = !round.shown;
    q('g-front').hidden = round.shown;
    q('g-marks').hidden = !round.shown;
    q('g-undo').disabled = !round.undo;
  }
  function reveal() { if (!round || round.shown) return; round.shown = true; keepRound(); drawCard(); q('g-got').focus({ preventScroll: true }); }
  function mark(got) {
    if (!round || !round.shown) return;
    const before = JSON.parse(JSON.stringify(Object.assign({}, round, { undo: null })));
    const index = round.queue.shift();
    if (got) round.held.push(index);
    else {
      if (!round.missed.includes(index)) round.missed.push(index);
      round.queue.push(index);           // it comes round again in this sitting until it is held once
    }
    round.shown = false;
    round.undo = before;
    if (!round.queue.length) { const { id, missed } = round; closeRound(false); finishRound(id, missed); return; }
    keepRound();
    drawCard();
  }
  function undo() {
    if (!round || !round.undo) return;
    round = round.undo;
    round.undo = null;
    keepRound();
    drawCard();
  }
  function finishRound(id, missed) {
    const s = state(id);
    s.learned = true;
    s.missed = missed.slice();
    save();
    openPassage(id, true);
  }
  q('g-card').addEventListener('click', event => { if (!event.target.closest('a')) reveal(); });
  q('g-show').addEventListener('click', reveal);
  q('g-again').addEventListener('click', () => mark(false));
  q('g-got').addEventListener('click', () => mark(true));
  q('g-undo').addEventListener('click', undo);
  q('g-close').addEventListener('click', () => closeRound(false));
  // Straight to the passage: the words marked Iterum so far are kept as the passage's words to go over.
  q('g-skip').addEventListener('click', () => {
    const id = round && round.id;
    if (id && round.missed.length) { state(id).missed = round.missed.slice(); save(); }
    closeRound(false);
    if (id) openPassage(id);
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeRound(false); });
  dialog.addEventListener('keydown', event => {
    if (event.target.closest('a')) return;
    if ((event.key === ' ' || event.key === 'Enter') && !round.shown) { event.preventDefault(); reveal(); }
    else if (event.key === '1') mark(false);
    else if (event.key === '2') mark(true);
    else if (event.key === 'z' || event.key === 'Backspace') undo();
  });

  // The reading ----------------------------------------------------------------------------------------------
  let current = null, showEnglish = false;
  function openPassage(id, top) {
    const passage = byId.get(id);
    if (!passage) return;
    current = passage;
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    q('lobby').hidden = true;
    q('reading').hidden = false;
    drawPassage();
    const s = state(id);
    const target = !top && s.line ? document.querySelector(`#r-text [data-line="${s.line}"]`) : null;
    if (target) target.scrollIntoView({ block: 'start' });
    else scrollTo(0, 0);
  }
  function drawPassage() {
    const passage = current, s = state(passage.id), missed = new Set(s.missed);
    q('r-title').textContent = passage.title;
    q('r-by').textContent = `${passage.author}, ${passage.work}`;
    q('r-cards').textContent = t(s.learned ? 'learnAgain' : 'learn');
    q('r-en').textContent = t(showEnglish ? 'enHide' : 'enShow');
    q('r-en').setAttribute('aria-pressed', String(showEnglish));
    const text = q('r-text');
    text.className = 'text ' + passage.kind;
    text.replaceChildren();
    passage.lines.forEach((line, n) => {
      const p = el('p', 'vl');
      p.dataset.line = n;
      line.forEach(piece => {
        if (typeof piece === 'string') { p.append(piece); return; }
        const [word, gloss, name] = piece;
        if (piece.length === 1) { p.append(word); return; }
        const span = el('span', 'w', word);
        span.tabIndex = 0;
        span.setAttribute('role', 'button');
        if (Number.isInteger(gloss)) { span.dataset.g = gloss; if (missed.has(gloss)) span.classList.add('missed'); }
        else if (typeof gloss === 'string') span.dataset.slug = gloss;
        else span.dataset.n = name;
        p.append(span);
      });
      text.append(p);
      const en = el('p', 'en', passage.english[n], 'en');
      en.hidden = !showEnglish;
      text.append(en);
    });
    q('r-cite').textContent = passage.citation;
    q('r-note').textContent = passage.note || '';
    q('r-note').hidden = !passage.note;
    const readBtn = q('r-read');
    readBtn.setAttribute('aria-pressed', String(s.read));
    readBtn.classList.toggle('done', s.read);
    readBtn.innerHTML = s.read ? TICK : '';
    readBtn.append(t(s.read ? 'isRead' : 'markRead'));
    const list = q('r-missed-list');
    list.replaceChildren();
    s.missed.filter(i => passage.words[i]).forEach(i => {
      const word = passage.words[i];
      const li = el('li');
      if (word[2]) { const a = el('a', '', word[0]); a.href = `c/${word[2]}.html`; li.append(a); }
      else li.append(el('span', '', word[0]));
      li.append(' ', el('span', 'note', word[1], 'en'));
      list.append(li);
    });
    if (!s.missed.length) list.append(el('li', 'note', t('noMissed'), lang));
    q('r-list').hidden = !listable(passage).length || !listsSafe();
    q('r-status').textContent = '';
  }
  q('r-cards').addEventListener('click', () => current && startRound(current.id));
  q('r-en').addEventListener('click', () => {
    showEnglish = !showEnglish;
    document.querySelectorAll('#r-text .en').forEach(p => { p.hidden = !showEnglish; });
    q('r-en').textContent = t(showEnglish ? 'enHide' : 'enShow');
    q('r-en').setAttribute('aria-pressed', String(showEnglish));
  });
  q('r-read').addEventListener('click', () => { const s = state(current.id); s.read = !s.read; save(); drawPassage(); });
  q('r-lobby').addEventListener('click', () => showLobby());
  function showLobby() {
    closeGloss();
    current = null;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    q('reading').hidden = true;
    q('lobby').hidden = false;
    drawLobby();
    scrollTo(0, 0);
  }
  // Where the reader is: the first line at the top of the screen, kept as he scrolls.
  let scrollTimer = 0;
  addEventListener('scroll', () => {
    if (!current) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const lines = [...document.querySelectorAll('#r-text .vl')];
      const first = lines.find(p => p.getBoundingClientRect().bottom > 60);
      if (!first) return;
      const s = state(current.id);
      s.line = Number(first.dataset.line);
      save();
    }, 150);
  }, { passive: true });

  // The gloss by a tapped word: never over the word, never off the screen ------------------------------------
  const gloss = q('gloss');
  let glossed = null;
  function closeGloss() {
    gloss.hidden = true;
    if (glossed) glossed.classList.remove('on');
    glossed = null;
  }
  function openGloss(span) {
    closeGloss();
    const passage = current;
    gloss.replaceChildren();
    if (span.dataset.g !== undefined) {
      const word = passage.words[Number(span.dataset.g)];
      gloss.append(el('p', 'gl', word[0], 'la'), el('p', 'ge', word[1], 'en'));
      if (word[2]) { const a = el('a', '', t('open'), lang); a.href = `c/${word[2]}.html`; gloss.append(el('p', '', null)); gloss.lastChild.append(a); }
    } else if (span.dataset.slug !== undefined) {
      gloss.append(el('p', 'gl', span.textContent, 'la'));
      const a = el('a', '', t('open'), lang); a.href = `l/${span.dataset.slug}.html`;
      gloss.append(el('p', '', null)); gloss.lastChild.append(a);
    } else {
      const name = passage.names[Number(span.dataset.n)];
      gloss.append(el('p', 'gl', name[0], 'la'), el('p', 'ge', name[1], 'en'));
    }
    glossed = span;
    span.classList.add('on');
    gloss.hidden = false;
    const r = span.getBoundingClientRect(), w = gloss.offsetWidth, h = gloss.offsetHeight;
    const width = document.documentElement.clientWidth;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, width - w - 8));
    const below = r.bottom + 6 + h <= innerHeight - 8 || r.top - 6 - h < 8;
    const top = below ? r.bottom + 6 : r.top - 6 - h;
    gloss.style.left = `${left + scrollX}px`;
    gloss.style.top = `${top + scrollY}px`;
  }
  q('r-text').addEventListener('click', event => {
    const span = event.target.closest('.w');
    if (!span) { closeGloss(); return; }
    event.stopPropagation();
    if (span === glossed) closeGloss(); else openGloss(span);
  });
  q('r-text').addEventListener('keydown', event => {
    const span = event.target.closest('.w');
    if (span && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openGloss(span); }
  });
  document.addEventListener('click', event => { if (!gloss.hidden && !gloss.contains(event.target) && !event.target.closest('.w')) closeGloss(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeGloss(); });
  addEventListener('resize', closeGloss);

  // Add the words missed to the reader's lists -----------------------------------------------------------
  // lexicon-lists is the vocabulary practice's: an array of {id, name, items}, the items being what was
  // pasted; a record's id finds its record there (matchItem in src/practice.js). One named list is added,
  // or, if a list of that very name is already there, the words are added to it; every other list is
  // kept as it was read. Nothing is written unless what is stored is an array that can be read.
  const listName = passage => `Praelēctiō · ${passage.title}`;
  const listable = passage => [...new Set(state(passage.id).missed.map(i => passage.words[i]).filter(w => w && w[2]).map(w => w[2]))];
  function listsSafe() {
    try {
      const raw = localStorage.getItem(KEY.lists);
      if (raw === null) return true;
      return Array.isArray(JSON.parse(raw));
    } catch (e) { return false; }
  }
  function addToLists(passage) {
    const items = listable(passage);
    if (!items.length) return false;
    try {
      const raw = localStorage.getItem(KEY.lists);
      const lists = raw === null ? [] : JSON.parse(raw);
      if (!Array.isArray(lists)) return false;
      const name = listName(passage);
      const same = lists.find(list => list && typeof list === 'object' && list.name === name && Array.isArray(list.items));
      if (same) items.forEach(item => { if (!same.items.includes(item)) same.items.push(item); });
      else lists.push({ id: 'l' + Date.now().toString(36), name, items });
      localStorage.setItem(KEY.lists, JSON.stringify(lists));
      return name;
    } catch (e) { return false; }
  }
  q('r-list').addEventListener('click', () => {
    const name = addToLists(current);
    q('r-status').textContent = name ? t('added', name) : t('notAdded');
  });

  // The language --------------------------------------------------------------------------------------------
  function drawLanguage() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); node.lang = lang; });
    q('back').setAttribute('aria-label', t('back'));
    q('g-close').setAttribute('aria-label', t('close'));
    document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }
  q('lang').addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b) return;
    lang = b.dataset.lang;
    try { if (lang === 'en') localStorage.setItem(KEY.lang, 'en'); else localStorage.removeItem(KEY.lang); } catch (e) {}
    drawLanguage();
    drawLobby();
    if (current) drawPassage();
    if (round && dialog.open) drawCard();
  });

  // Start: the passage the address names, and a round left in the middle ---------------------------------------
  try { history.scrollRestoration = 'manual'; } catch (e) {}     // the place is the page's own, kept by line
  drawLanguage();
  drawLobby();
  const hashed = decodeURIComponent(location.hash.slice(1));
  if (byId.has(hashed)) openPassage(hashed);
  addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (byId.has(id)) { if (!current || current.id !== id) openPassage(id); }
    else if (current) showLobby();
  });
  const kept = read(KEY.round, null);
  if (kept && byId.has(kept.id) && Array.isArray(kept.queue) && kept.queue.length && Date.now() - (kept.at || 0) < ROUND_KEEP) {
    const words = byId.get(kept.id).words;
    const okay = list => Array.isArray(list) && list.every(i => Number.isInteger(i) && words[i]);
    if (okay(kept.queue) && okay(kept.held || []) && okay(kept.missed || [])) {
      round = { id: kept.id, queue: kept.queue, shown: !!kept.shown, total: kept.total || kept.queue.length,
        held: kept.held || [], missed: kept.missed || [], undo: null };
      openRound();
    }
  }
})();
