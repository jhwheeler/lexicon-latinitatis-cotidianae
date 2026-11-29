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
  // The sorting step (the coordinating session's design, 29 November 2026, for Jack to judge: a
  // first round of 19 to 81 cards was the dullness the game is meant to end). Choosing a passage
  // shows its words on one screen, dictionary forms only, in the order of the text; the reader taps
  // those he does not know, and only those become cards, in sets of at most SET words in the order of
  // the text, each set finished before the next. A word not tapped counts as known and is remembered
  // across passages (`known`, by record id or, without one, by dictionary form), so that another
  // passage does not list it; the switch that asks the held words asks these too. A word tapped as
  // unknown joins the known words when the passage is marked read, unless it was marked Iterum or its
  // gloss was tapped in the reading. A gloss tapped in the reading for a word that was not tapped as
  // unknown puts it among the passage's words to go over and takes it out of the known words.
  //
  // Storage, on the device only, each read and write inside try/catch:
  //   lexicon-praelectio        {all: ask the held and known words too, known: {record id or
  //                             'la:' + dictionary form: 1}, p: {passage id: {sorted, unknown: [indices
  //                             of the words tapped as unknown], learned, read, missed: [indices of
  //                             words], line: the line read last}}}
  //   lexicon-praelectio-round  the round of cards in progress, with the time it was kept
  //   lexicon-practice          read only: the vocabulary practice's progress, {cards: {record id: {b, due, t}}}
  //   lexicon-lists             written only on the reader's tap, to add one named list (see addToLists)
  //   lexicon-practice-lang     the language, shared with the practice page
  const DATA = (window.lexiconPraelectio || { passages: [] }).passages;
  const KEY = { own: 'lexicon-praelectio', round: 'lexicon-praelectio-round', practice: 'lexicon-practice',
    lists: 'lexicon-lists', lang: 'lexicon-practice-lang' };
  const HELD = 3;                 // box 3 or more in the vocabulary practice: three days or more, "known" in its meter
  const ROUND_KEEP = 12 * 3600e3; // a round left in the middle is taken up for 12 hours, as the practice's is
  const SET = 15;                 // at most so many cards in one sitting (Claude's number, for Jack to judge)

  // The words of the interface. Latin is the default, English the other choice, following the practice
  // page's switch. Iterum, Teneō, Redī, and Respōnsum ostende are the practice's strings, which Jack
  // knows; In lexicō aperī is his, approved on his own page; Lingua and Vocābulōrum exercitātiō are the
  // clock's. Every other Latin string here is Claude's wording (29 November 2026), awaiting Jack's
  // review: not his, and not approved.
  const T = {
    la: {
      lead: 'Prīmum verba locī discenda, deinde locus ipse legendus.',
      passages: 'Locī', all: 'Etiam verba quae jam teneō aut nōvī rogā',
      sortAsk: 'Quae verba nescīs? Tange.', marked: n => `${n} ut ignōta notāta`,
      sortGo: n => `Verba disce (${n})`, readNow: 'Statim lege', sorted: 'verba nōndum didicistī',
      setDone: (i, n) => `Pars ${i} ex ${n} perfecta.`, nextSet: 'Pars proxima', setOf: (i, n) => `pars ${i} ex ${n}`,
      resume: (i, n) => `Perge: pars ${i} ex ${n}`, sortAgain: 'Verba dēnuō dīge',
      words: n => `${n} ${n === 1 ? 'verbum' : 'verba'}`,
      left: n => `${n} omissa, quia jam tenēs aut nōvistī`,
      fresh: 'novus', learned: 'verba didicistī', read: 'lēctus',
      learn: 'Verba', learnAgain: 'Verba iterum', toRead: 'Lege',
      show: 'Respōnsum ostende', again: 'Iterum', got: 'Teneō', undo: 'Redī', close: 'Exī',
      skip: 'Ad locum ipsum', pos: (i, n) => `${i} / ${n}`,
      status: (i, n) => `Verbum ${i} ex ${n}`, none: 'Nūllum verbum rogandum.',
      open: 'In lexicō aperī', enShow: 'Anglicē ostende', enHide: 'Anglicē cēlā',
      markRead: 'Lēctum notā', isRead: 'Lēctus', missedH: 'Verba repetenda',
      noMissed: 'Nūllum verbum iterum rogātum est.',
      addList: 'Haec verba indicibus meīs adde', added: name => `Verba addita sunt indicī «${name}».`,
      notAdded: 'Indicēs servārī nōn potuērunt.', lobby: 'Ad omnēs locōs',
      langH: 'Lingua', practice: 'Vocābulōrum exercitātiō', back: 'Ad exercitātiōnem', name: 'Nōmen'
    },
    en: {
      lead: 'First the words of the passage, then the passage itself, to read.',
      passages: 'Passages', all: 'Ask the words I already hold or know too',
      sortAsk: 'Which words don’t you know? Tap them.', marked: n => `${n} marked as unknown`,
      sortGo: n => `Learn the words (${n})`, readNow: 'Read it now', sorted: 'words not yet learned',
      setDone: (i, n) => `Set ${i} of ${n} done.`, nextSet: 'Next set', setOf: (i, n) => `set ${i} of ${n}`,
      resume: (i, n) => `Go on: set ${i} of ${n}`, sortAgain: 'Sort the words again',
      words: n => `${n} ${n === 1 ? 'word' : 'words'}`,
      left: n => `${n} left out because you hold or know them`,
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
  const own = (() => {
    const kept = read(KEY.own, {});
    const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    return { all: !!kept.all, known: obj(kept.known), p: obj(kept.p) };
  })();
  const state = id => {
    const s = own.p[id] && typeof own.p[id] === 'object' ? own.p[id] : {};
    const ints = v => (Array.isArray(v) ? v.filter(Number.isInteger) : []);
    const words = (byId.get(id) || { words: [] }).words;
    const fine = list => Array.isArray(list) && list.length && list.every(i => Number.isInteger(i) && words[i]);
    const p = s.progress;
    const progress = p && Array.isArray(p.sets) && p.sets.every(fine) && Number.isInteger(p.set) && p.sets[p.set] ? { sets: p.sets, set: p.set, missed: ints(p.missed) } : null;
    return own.p[id] = { sorted: !!s.sorted, unknown: ints(s.unknown), learned: !!s.learned, read: !!s.read, missed: ints(s.missed), line: Number.isInteger(s.line) ? s.line : 0, progress };
  };
  const save = () => write(KEY.own, own);
  const byId = new Map(DATA.map(p => [p.id, p]));

  // The vocabulary practice's progress, read only: a word whose record stands at box HELD or more there
  // is left out of the cards unless the reader asks for every word.
  const practice = (() => { const kept = read(KEY.practice, {}); return kept && typeof kept.cards === 'object' && kept.cards ? kept.cards : {}; })();
  const held = word => !!word[2] && practice[word[2]] && Number.isFinite(practice[word[2]].b) && practice[word[2]].b >= HELD;
  // A word's key among the known words: its record, or its dictionary form where it has none.
  const wordKey = word => word[2] || 'la:' + word[0];
  const known = word => !!own.known[wordKey(word)];
  const asked = passage => passage.words.map((w, i) => i).filter(i => own.all || !(held(passage.words[i]) || known(passage.words[i])));
  // Words are counted by their headwords, as the sorting step lists them (a word that stands twice in two
  // senses is one): the lobby and the sorting step then give the same numbers (the pages checker, 29 November 2026).
  const heads = words => new Set(words.map(w => w[0].split(/[\s,(]/)[0])).size;
  const leftOut = passage => own.all ? 0 : heads(passage.words.filter(w => held(w) || known(w)));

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
      const s = state(passage.id), n = heads(asked(passage).map(i => passage.words[i])), out = leftOut(passage);
      const item = el('li', 'pitem');
      item.dataset.passage = passage.id;
      item.append(el('p', 'ptitle', passage.title, 'la'));
      const meta = el('p', 'pmeta');
      meta.append(el('span', '', `${passage.author} · ${passage.citation}`, 'en'), ' · ', t('words', n));
      if (out) meta.append(' (', el('span', 'left', t('left', out)), ')');
      const st = el('span', 'state' + (s.read ? ' read' : ''));
      const where = s.read ? 'read' : s.learned ? 'learned' : s.sorted ? 'sorted' : 'new';
      st.dataset.state = where;
      if (s.read) st.innerHTML = TICK;
      st.append(t({ read: 'read', learned: 'learned', sorted: 'sorted', new: 'fresh' }[where]));
      meta.append(' · ', st);
      item.append(meta);
      const acts = el('div', 'pacts');
      const resuming = s.progress && !s.learned;
      const learn = el('button', 'ubtn' + (s.learned ? '' : ' main'),
        resuming ? t('resume', s.progress.set + 1, s.progress.sets.length) : t(s.learned ? 'learnAgain' : 'learn'));
      learn.type = 'button'; learn.dataset.act = resuming ? 'resume' : 'learn';
      learn.addEventListener('click', () => (resuming ? resumeRound(passage.id) : startSorting(passage.id)));
      if (resuming) {
        const again = el('button', 'ubtn', t('sortAgain'));
        again.type = 'button'; again.dataset.act = 'learn';
        again.addEventListener('click', () => startSorting(passage.id));
        acts.append(again);
      }
      const go = el('button', 'ubtn' + (s.learned ? ' main' : ''), t('toRead'));
      go.type = 'button'; go.dataset.act = 'read';
      go.addEventListener('click', () => openPassage(passage.id));
      acts.prepend(learn);
      acts.append(go);
      item.append(acts);
      list.append(item);
    });
    q('opt-all').checked = own.all;
  }
  q('opt-all').addEventListener('change', () => { own.all = q('opt-all').checked; save(); drawLobby(); });

  // The sorting step and the round of cards ---------------------------------------------------------------
  // {id, phase: 'sort' | 'cards' | 'between', marked: indices tapped as unknown (sorting), sets: lists of
  //  indices, set: the set in hand, queue: its words still to show (the current one first), shown,
  //  held: indices held in this set, missed: indices marked Iterum at least once in the round, undo, at}
  let round = null;
  const dialog = q('game');
  function keepRound() { if (round) write(KEY.round, Object.assign({}, round, { at: Date.now() })); else { try { localStorage.removeItem(KEY.round); } catch (e) {} } }
  function startSorting(id) {
    round = { id, phase: 'sort', marked: [], sets: [], set: 0, queue: [], shown: false, held: [], missed: [], undo: null };
    keepRound();
    openRound();
  }
  function openRound() {
    document.documentElement.classList.add('pgame-open');
    if (!dialog.open) { try { dialog.showModal(); } catch (e) { dialog.setAttribute('open', ''); } }
    draw();
  }
  // Cards stopped partway (closed, or straight to the passage): the sets and the set in hand are kept with
  // the passage, so that the cards go on from that set; the sets finished stay finished.
  function closeRound(keep) {
    if (!keep && round && (round.phase === 'cards' || round.phase === 'between')) {
      state(round.id).progress = { sets: round.sets, set: round.set, missed: round.missed.slice() };
      save();
    }
    if (dialog.open) { try { dialog.close(); } catch (e) { dialog.removeAttribute('open'); } }
    document.documentElement.classList.remove('pgame-open');
    if (!keep) { round = null; keepRound(); if (!current) drawLobby(); }
  }
  function show(phase) {
    q('g-sort').hidden = phase !== 'sort';
    q('g-sort-acts').hidden = phase !== 'sort';
    q('g-card').hidden = phase === 'sort';
    q('g-front').hidden = phase !== 'cards' || round.shown;
    q('g-marks').hidden = phase !== 'cards' || !round.shown;
    q('g-done').hidden = phase !== 'between';
    q('g-skip').hidden = phase !== 'cards';
    q('g-undo').disabled = phase === 'sort' || !round.undo;
    dialog.dataset.phase = phase;
  }
  function draw() {
    const passage = byId.get(round.id);
    q('g-deck').textContent = passage.title;
    show(round.phase);
    if (round.phase === 'sort') drawSorting(passage);
    else if (round.phase === 'between') drawBetween();
    else drawCard();
  }
  // The words to sort: one button for each headword, a word that stands twice in the passage in two
  // senses (mēnsa in Ovid, varius in Vergil) listed once and marked for both.
  // The headword alone, the first word of the dictionary form (the card's front keeps the whole form).
  const headword = latin => latin.split(/[\s,(]/)[0];
  const sortList = passage => { const seen = new Set(); return asked(passage).filter(i => { const k = headword(passage.words[i][0]); return !seen.has(k) && seen.add(k); }); };
  const sameWord = (passage, i) => asked(passage).filter(j => headword(passage.words[j][0]) === headword(passage.words[i][0]));
  const sortCount = passage => `${t('words', sortList(passage).length)} · ${t('marked', sortList(passage).filter(i => round.marked.includes(i)).length)}`
    + (leftOut(passage) ? ` · ${t('left', leftOut(passage))}` : '');
  function drawSorting(passage) {
    const list = q('g-words');
    const marked = new Set(round.marked);
    const words = sortList(passage);
    list.replaceChildren(...words.map(i => {
      const b = el('button', 'sw', headword(passage.words[i][0]), 'la');
      b.type = 'button';
      b.dataset.word = i;
      b.setAttribute('aria-pressed', String(marked.has(i)));
      return b;
    }));
    q('g-sort-count').textContent = sortCount(passage);
    q('g-pos').textContent = '';
    q('g-bar').style.width = '0';
    q('g-learn').hidden = !marked.size;
    q('g-learn').textContent = t('sortGo', marked.size);
    q('g-read-now').hidden = !!marked.size;
  }
  q('g-words').addEventListener('click', event => {
    const b = event.target.closest('.sw');
    if (!b || !round) return;
    const i = Number(b.dataset.word), passage = byId.get(round.id), group = sameWord(passage, i);
    round.marked = round.marked.includes(i) ? round.marked.filter(x => !group.includes(x)) : [...new Set(round.marked.concat(group))].sort((x, y) => x - y);
    keepRound();
    b.setAttribute('aria-pressed', String(round.marked.includes(i)));
    q('g-sort-count').textContent = sortCount(passage);
    q('g-learn').hidden = !round.marked.length;
    q('g-learn').textContent = t('sortGo', round.marked.length);
    q('g-read-now').hidden = !!round.marked.length;
  });
  // The sorting is done: the words not tapped are known from now on; the tapped ones become cards.
  function sortingDone() {
    const passage = byId.get(round.id), s = state(round.id);
    const marked = new Set(round.marked);
    asked(passage).forEach(i => { if (!marked.has(i)) own.known[wordKey(passage.words[i])] = 1; });
    s.sorted = true;
    s.progress = null;
    s.unknown = round.marked.slice();
    s.learned = !marked.size;
    s.missed = [];
    save();
    if (!marked.size) { const id = round.id; closeRound(false); openPassage(id, true); return; }
    const order = round.marked.slice();
    round.sets = [];
    for (let i = 0; i < order.length; i += SET) round.sets.push(order.slice(i, i + SET));
    round.set = 0;
    beginSet();
  }
  function beginSet() {
    round.phase = 'cards';
    round.queue = round.sets[round.set].slice();
    round.held = [];
    round.shown = false;
    round.undo = null;
    keepRound();
    draw();
  }
  q('g-learn').addEventListener('click', sortingDone);
  q('g-read-now').addEventListener('click', sortingDone);
  function drawCard() {
    const passage = byId.get(round.id);
    const index = round.queue[0];
    const word = passage.words[index];
    const total = round.sets[round.set].length, done = round.held.length;
    if (round.sets.length > 1) q('g-deck').textContent = `${passage.title} · ${t('setOf', round.set + 1, round.sets.length)}`;
    q('g-pos').textContent = t('pos', done, total);
    q('g-bar').style.width = `${total ? 100 * done / total : 0}%`;
    q('g-status').textContent = t('status', Math.min(done + 1, total), total);
    q('g-status').hidden = false;
    q('g-cue').hidden = false;
    q('g-end').hidden = true;
    q('g-cue').textContent = word[0];
    q('g-en').textContent = word[1];
    const line = q('g-clause');
    line.replaceChildren(...clause(passage, index).map(([text, mark]) => mark ? el('b', '', text) : document.createTextNode(text)));
    const entry = q('g-entry');
    entry.hidden = !word[2];
    if (word[2]) entry.href = `c/${word[2]}.html?ex=praelectio&ad=${passage.id}`;
    const card = q('g-card');
    card.classList.toggle('front', !round.shown);
    card.dataset.word = index;
    q('g-back').hidden = !round.shown;
  }
  function drawBetween() {
    const passage = byId.get(round.id);
    q('g-deck').textContent = passage.title;
    q('g-pos').textContent = '';
    q('g-bar').style.width = '100%';
    q('g-status').hidden = true;
    q('g-cue').hidden = true;
    q('g-back').hidden = true;
    q('g-card').classList.remove('front');
    const end = q('g-end');
    end.hidden = false;
    end.textContent = t('setDone', round.set, round.sets.length);
  }
  function reveal() { if (!round || round.phase !== 'cards' || round.shown) return; round.shown = true; keepRound(); draw(); q('g-got').focus({ preventScroll: true }); }
  function mark(got) {
    if (!round || round.phase !== 'cards' || !round.shown) return;
    const before = JSON.parse(JSON.stringify(Object.assign({}, round, { undo: null })));
    const index = round.queue.shift();
    if (got) round.held.push(index);
    else {
      if (!round.missed.includes(index)) round.missed.push(index);
      round.queue.push(index);           // it comes round again in this set until it is held once
    }
    round.shown = false;
    round.undo = before;
    if (!round.queue.length) {
      state(round.id).missed = round.missed.slice();
      save();
      if (round.set + 1 >= round.sets.length) { const { id, missed } = round; closeRound(false); finishRound(id, missed); return; }
      round.set += 1;
      round.phase = 'between';
    }
    keepRound();
    draw();
  }
  function undo() {
    if (!round || !round.undo || round.phase === 'sort') return;
    round = round.undo;
    round.undo = null;
    keepRound();
    draw();
  }
  function resumeRound(id) {
    const p = state(id).progress;
    if (!p) { startSorting(id); return; }
    round = { id, phase: 'cards', marked: [], sets: p.sets, set: p.set, queue: p.sets[p.set].slice(), shown: false, held: [], missed: p.missed.slice(), undo: null };
    keepRound();
    openRound();
  }
  function finishRound(id, missed) {
    const s = state(id);
    s.learned = true;
    s.progress = null;
    s.missed = missed.slice();
    save();
    openPassage(id, true);
  }
  q('g-card').addEventListener('click', event => { if (!event.target.closest('a')) reveal(); });
  q('g-show').addEventListener('click', reveal);
  q('g-again').addEventListener('click', () => mark(false));
  q('g-got').addEventListener('click', () => mark(true));
  q('g-undo').addEventListener('click', undo);
  q('g-next-set').addEventListener('click', () => { if (round && round.phase === 'between') beginSet(); });
  q('g-close').addEventListener('click', () => closeRound(false));
  // Straight to the passage, after any set or in the middle of one: the words marked Iterum so far are
  // kept as the passage's words to go over.
  function toPassage() {
    const id = round && round.id;
    if (id && round.missed.length) { state(id).missed = round.missed.slice(); save(); }
    closeRound(false);
    if (id) openPassage(id);
  }
  q('g-skip').addEventListener('click', toPassage);
  q('g-to-passage').addEventListener('click', toPassage);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeRound(false); });
  dialog.addEventListener('keydown', event => {
    if (!round || round.phase !== 'cards' || event.target.closest('a')) return;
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
    q('r-cards').textContent = s.progress && !s.learned ? t('resume', s.progress.set + 1, s.progress.sets.length) : t(s.learned ? 'learnAgain' : 'learn');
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
    drawMissed(passage);
    q('r-status').textContent = '';
  }
  function drawMissed(passage) {
    const s = state(passage.id);
    const list = q('r-missed-list');
    list.replaceChildren();
    s.missed.filter(i => passage.words[i]).forEach(i => {
      const word = passage.words[i];
      const li = el('li');
      if (word[2]) { const a = el('a', '', word[0]); a.href = `c/${word[2]}.html?ex=praelectio&ad=${passage.id}`; li.append(a); }
      else li.append(el('span', '', word[0]));
      li.append(' ', el('span', 'note', word[1], 'en'));
      list.append(li);
    });
    if (!s.missed.length) list.append(el('li', 'note', t('noMissed'), lang));
    q('r-list').hidden = !listable(passage).length || !listsSafe();
  }
  q('r-cards').addEventListener('click', () => {
    if (!current) return;
    const s = state(current.id);
    if (s.progress && !s.learned) resumeRound(current.id); else startSorting(current.id);
  });
  q('r-en').addEventListener('click', () => {
    showEnglish = !showEnglish;
    document.querySelectorAll('#r-text .en').forEach(p => { p.hidden = !showEnglish; });
    q('r-en').textContent = t(showEnglish ? 'enHide' : 'enShow');
    q('r-en').setAttribute('aria-pressed', String(showEnglish));
  });
  // Marked read: the words tapped as unknown and held in the cards become known, unless they were marked
  // Iterum or their gloss was tapped (both put them among the words to go over).
  q('r-read').addEventListener('click', () => {
    const s = state(current.id);
    s.read = !s.read;
    if (s.read) s.unknown.filter(i => !s.missed.includes(i) && current.words[i]).forEach(i => { own.known[wordKey(current.words[i])] = 1; });
    save();
    drawPassage();
  });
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
      const index = Number(span.dataset.g), word = passage.words[index];
      noteLookedUp(passage, index, span);
      gloss.append(el('p', 'gl', word[0], 'la'), el('p', 'ge', word[1], 'en'));
      if (word[2]) { const a = el('a', '', t('open'), lang); a.href = `c/${word[2]}.html?ex=praelectio&ad=${passage.id}`; gloss.append(el('p', '', null)); gloss.lastChild.append(a); }
    } else if (span.dataset.slug !== undefined) {
      gloss.append(el('p', 'gl', span.textContent, 'la'));
      const a = el('a', '', t('open'), lang); a.href = `l/${span.dataset.slug}.html?ex=praelectio&ad=${passage.id}`;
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
  // A word looked up in the reading that was not tapped as unknown: he did not know it after all. It joins
  // the passage's words to go over and leaves the known words.
  function noteLookedUp(passage, index) {
    const s = state(passage.id);
    if (s.unknown.includes(index) || s.missed.includes(index)) return;
    s.missed.push(index);
    s.missed.sort((x, y) => x - y);
    delete own.known[wordKey(passage.words[index])];
    save();
    document.querySelectorAll(`#r-text .w[data-g="${index}"]`).forEach(w => w.classList.add('missed'));
    drawMissed(passage);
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
    if (round && dialog.open) draw();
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
  if (kept && byId.has(kept.id) && Date.now() - (kept.at || 0) < ROUND_KEEP && ['sort', 'cards', 'between'].includes(kept.phase)) {
    const words = byId.get(kept.id).words;
    const okay = list => Array.isArray(list) && list.every(i => Number.isInteger(i) && words[i]);
    const sets = Array.isArray(kept.sets) && kept.sets.every(okay) ? kept.sets : null;
    const fine = okay(kept.marked || []) && okay(kept.queue || []) && okay(kept.held || []) && okay(kept.missed || [])
      && (kept.phase === 'sort' || (sets && Number.isInteger(kept.set) && sets[kept.set] && (kept.phase === 'between' || (kept.queue || []).length)));
    if (fine) {
      round = { id: kept.id, phase: kept.phase, marked: kept.marked || [], sets: sets || [], set: kept.set || 0,
        queue: kept.queue || [], shown: !!kept.shown, held: kept.held || [], missed: kept.missed || [], undo: null };
      openRound();
    }
  }
})();
