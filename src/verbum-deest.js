(() => {
  // Verbum deest (29 November 2026): a sentence cited from an author, with the record's own word taken
  // out; the reader types the form the sentence needs. It is the vocabulary practice turned round: a
  // real sentence instead of a bare English cue. Nothing is composed for it: every sentence is an
  // example of the lexicon's records, chosen by the builder (verbum_deest_data in scripts/build.py),
  // which also decides which word of it is the gap. The game, its rules, and every Latin string below
  // are Claude's (the coordinating session's design), for Jack to judge; none is his.
  //
  // Spacing is by word, not by sentence: one progress record per lexicon record ({b, due, t}, as the
  // vocabulary practice keeps it, with n, the sentence that comes next), moved by the practice's own
  // boxes and waits. When a word comes back it comes back in another of its sentences, where it has
  // more than one: that is the point of the game. "Right" is the practice's "Got it"; "wrong" and
  // "Show" are its "Again". A hint (first the English headword, then the first letter) does not count
  // against the answer: Claude's choice.
  const data = window.lexiconVerbumDeest;
  const q = id => document.getElementById(id);
  if (!data || !q('lobby')) return;

  // The spacing: the constants and the functions dayStart, dueFrom, and boxAfter are copies of those in
  // src/practice.js (as src/chartae.js has them); a test compares them. Change a rule in all three
  // scripts and on How the practice works in the same commit.
  const ROUND = 12, ROUND_DUE = 6, KNOWN = 3, TOP = 9, HOUR = 3600e3, DAY = 24 * HOUR;
  const ROUND_DUE_MORE = [[72, 10], [36, 8]];   // with more than so many cards waiting, so many of a round
  const AGAIN_WAIT = HOUR / 6, RELEARNT = 2, NEW_KNOWN = 3, DAY_STARTS = 4;
  const WAIT_DAYS = [null, null, [1, 1], [3, 4], [6, 8], [14, 18], [30, 40], [70, 90], [150, 210], [300, 420]];   // by box: [fewest, most] days; boxes 0 and 1 wait less than a day
  // A round here is ten sentences, not the practice's twelve (a sentence takes longer than a card),
  // and the share of repetitions is the practice's scaled to it: Claude's choice.
  const SIZE = 10, share = n => Math.round(n * SIZE / ROUND);
  const MINE_MIN = 20;   // "My words" is the first deck when the vocabulary practice has so many words with sentences
  const KEY = { progress: 'lexicon-verbum', deck: 'lexicon-verbum-deck', round: 'lexicon-verbum-round', strict: 'lexicon-verbum-strict',
    practice: 'lexicon-practice', lang: 'lexicon-practice-lang' };
  const ROUND_KEPT = 12 * HOUR;

  function dayStart(moment, n) {
    const date = new Date(moment);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() - (date.getHours() < DAY_STARTS ? 1 : 0) + n, DAY_STARTS).getTime();
  }
  function dueFrom(now, b) {
    if (!WAIT_DAYS[b]) return now + AGAIN_WAIT;
    const [fewest, most] = WAIT_DAYS[b];
    return dayStart(now, fewest + Math.min(most - fewest, Math.floor(Math.random() * (most - fewest + 1))));
  }
  function boxAfter(record, got) {
    if (!got) return 0;
    if (!record) return NEW_KNOWN;
    return record.b < RELEARNT ? RELEARNT : Math.min(TOP, record.b + 1);
  }

  // The words of the interface. Claude's wording (29 November 2026), for Jack's review, except what is
  // reused: Fasciculus, Mea, Rērum genera, Incipe, Perge, Novus cursus, Repete tamen nunc, Exī,
  // In lexicō īnspice, and the line on progress (src/practice.js); the practice's nova / repetenda /
  // ēlāpsa, said of a charta, are neuter here, said of a verbum (novum, repetendum, ēlāpsum); Probā,
  // Ostende, Apicēs exigere, Optiōnēs, Lingua, Vocābulōrum exercitātiō, and the message on missing
  // macrons (src/lacunae.html); Anglicē (src/chartae.js).
  const number = n => n.toLocaleString('en');
  const T = {
    la: {
      eyebrow: 'Ex auctōribus', sub: 'Sententiae auctōris verbum deest: scrībe id eā fōrmā quam sententia postulat.',
      deck: 'Fasciculus', mine: 'Mea', authors: 'Auctōrēs', cats: 'Rērum genera', myWords: 'Verba mea',
      mineHelp: n => `Verba quae in exercitātiōne vocābulōrum jam tractās (${number(n)} cum sententiīs).`,
      mineNone: 'Verba quae in exercitātiōne vocābulōrum tractāveris hīc appārēbunt.',
      deckHelp: 'Quae in eōdem ōrdine ēligis, adduntur; ōrdō ōrdinem coartat; ōrdō in quō nihil ēlēgistī nihil coartat.',
      clear: 'Ēlēcta tolle',
      count: (w, s, d, f) => `${number(w)} ${w === 1 ? 'verbum' : 'verba'}, ${number(s)} ${s === 1 ? 'sententia' : 'sententiae'} · ${number(d)} nunc ${d === 1 ? 'repetendum' : 'repetenda'} · ${number(f)} ${f === 1 ? 'novum' : 'nova'}`,
      start: 'Incipe', resume: 'Perge', early: 'Repete tamen nunc',
      nothing: when => `Nihil hīc repetendum. Proximum verbum redībit ${when}.`, none: 'Nūlla hīc verba.',
      wait: (hours, days) => (hours < 1 ? 'intrā hōram' : hours < 24 ? (hours === 1 ? 'post hōram' : `post ${hours} hōrās`) : days === 1 ? 'post diem' : `post ${days} diēs`),
      status: { new: 'novum', due: 'repetendum', lapsed: 'ēlāpsum' },
      check: 'Probā', show: 'Ostende', hintBtn: 'Indicium', next: 'Perge', close: 'Exī', back: 'Omnēs lūdī',
      gap: 'Verbum quod deest', right: 'Rēctē.', wrong: 'Nōn rēctē.', shown: 'Ecce verbum.', apex: 'Fōrma rēcta est, apicēs dēsunt.',
      hintHead: 'Anglicē', hintLetter: 'Prīma littera', entry: 'In lexicō īnspice', wrote: ['Auctor scrīpsit «', '».'],
      endH: 'Cursus cōnfectus', tally: (n, m) => `Rēctē ${number(n)} ex ${number(m)}.`, missed: 'Quae nōn tenuistī:',
      another: 'Novus cursus', toLobby: 'Ad fasciculum',
      optH: 'Optiōnēs', strict: 'Apicēs exigere', langH: 'Lingua', keys: 'Vōcālēs apice notātae',
      saved: 'Prōgressus in hōc nāvigātrō servātur.', notSaved: 'Prōgressus in hōc nāvigātrō servārī nōn potest: pāginā clausā perībit.',
      practice: 'Vocābulōrum exercitātiō', links: 'Ad lexicon'
    },
    en: {
      eyebrow: 'From the authors', sub: 'A word is missing from an author’s sentence: type it in the form the sentence needs.',
      deck: 'Deck', mine: 'Mine', authors: 'Authors', cats: 'Category', myWords: 'My words',
      mineHelp: n => `The words you are practising in the vocabulary practice (${number(n)} with sentences).`,
      mineNone: 'The words you practise in the vocabulary practice will be read here.',
      deckHelp: 'Within a group the choices add up; between groups they narrow. A group with nothing chosen does not narrow.',
      clear: 'Clear the choices',
      count: (w, s, d, f) => `${number(w)} ${w === 1 ? 'word' : 'words'}, ${number(s)} ${s === 1 ? 'sentence' : 'sentences'} · ${number(d)} due now · ${number(f)} new`,
      start: 'Start', resume: 'Continue', early: 'Practise early',
      nothing: when => `Nothing is due. The next word comes back ${when}.`, none: 'No words here: the choices leave none.',
      wait: (hours, days) => (hours < 1 ? 'within the hour' : hours < 24 ? (hours === 1 ? 'in an hour' : `in ${hours} hours`) : days === 1 ? 'in a day' : `in ${days} days`),
      status: { new: 'new', due: 'due', lapsed: 'lapsed' },
      check: 'Check', show: 'Show', hintBtn: 'Hint', next: 'Next', close: 'Close', back: 'All games',
      gap: 'The missing word', right: 'Right.', wrong: 'Not right.', shown: 'Here is the word.', apex: 'The form is right; the macrons are missing.',
      hintHead: 'English', hintLetter: 'First letter', entry: 'Open the entry', wrote: ['The author wrote ', '.'],
      endH: 'Round done', tally: (n, m) => `${number(n)} of ${number(m)} right.`, missed: 'Words missed:',
      another: 'Another round', toLobby: 'Back to the deck',
      optH: 'Options', strict: 'Require macrons', langH: 'Language', keys: 'Letters with macrons',
      saved: 'Progress is kept in this browser.', notSaved: 'Progress cannot be saved in this browser: it will last only until the page is closed.',
      practice: 'Flash cards', links: 'To the lexicon'
    }
  };
  let lang = 'en';   // on a first visit; Latin is a remembered choice (22 December 2026)
  try { if (localStorage.getItem(KEY.lang) === 'la') lang = 'la'; } catch {}
  const t = key => T[lang][key];

  // Storage: every read and write inside try/catch; the page works for the visit if storage is blocked.
  let saving = true;
  function read(key, fallback) {
    try { const value = JSON.parse(localStorage.getItem(key)); return value === null || value === undefined ? fallback : value; } catch { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { saving = false; }
    q('saved').textContent = saving ? t('saved') : t('notSaved');
  }
  const forget = key => { try { localStorage.removeItem(key); } catch {} };

  // A piece of text with its language: la for Latin, en for English, "" for what the reader typed.
  function el(tag, className, content, language) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (language !== undefined) node.lang = language;
    node.append(...[].concat(content === undefined ? [] : content));
    return node;
  }
  const MARK = { good: 'M5 12.5l4.5 4.5L19 7.5', bad: 'M6 6l12 12M18 6L6 18', apex: 'M5 12h14' };
  function mark(kind, className) {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    if (className) svg.setAttribute('class', className);
    path.setAttribute('d', MARK[kind]); path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2.6'); path.setAttribute('stroke-linecap', 'round'); path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
    return svg;
  }

  // How a typed form is judged: the gap games' rule (src/lacunae.html). Capitals and small letters,
  // j and i, and u and v are read alike; a form typed without its macrons is right, and is shown with
  // them, unless macrons are required; what the reader typed is never silently replaced.
  const norm = s => String(s).normalize('NFC').toLowerCase().replace(/\s+/g, '').replace(/j/g, 'i').replace(/v/g, 'u');
  const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  // A gap may have other right spellings of the same word (ab for ā, nīl for nihil: the builder's
  // VERBUM_VARIANTS); the first form is the author's. Returns {state, other}: other is true when the
  // reader wrote one of the other spellings.
  function judge(forms, value, strict) {
    const v = norm(value);
    if (!v) return { state: 'empty' };
    const exact = forms.findIndex(f => norm(f) === v);
    if (exact >= 0) return { state: 'right', other: exact > 0 };
    const loose = forms.findIndex(f => strip(norm(f)) === strip(v));
    if (loose >= 0) return strict ? { state: 'apex' } : { state: 'right', other: loose > 0 };
    return { state: 'wrong' };
  }

  // The words ---------------------------------------------------------------------------------------
  const words = data.words, byId = new Map(words.map(word => [word.i, word]));
  const sentences = words.reduce((n, word) => n + word.s.length, 0);

  // Progress: {cards: {id: {b, due, t, n}}, at}.
  function sane(record) {
    if (!record || typeof record !== 'object' || !Number.isFinite(record.b) || !Number.isFinite(record.due)) return null;
    return { b: Math.max(-1, Math.min(TOP, Math.round(record.b))), due: Math.max(0, record.due), t: Number.isFinite(record.t) ? record.t : 0,
      n: Number.isFinite(record.n) ? Math.max(0, Math.round(record.n)) : 0 };
  }
  const progress = { cards: {}, at: 0 };
  {
    const kept = read(KEY.progress, {});
    Object.entries(kept && kept.cards && typeof kept.cards === 'object' ? kept.cards : {}).forEach(([id, record]) => {
      if (sane(record)) progress.cards[id] = sane(record);
    });
  }
  const rec = id => { const record = progress.cards[id]; return record && record.b >= 0 ? record : null; };
  const save = () => { progress.at = Date.now(); write(KEY.progress, progress); };

  // "My words": the records that have a progress record in the vocabulary practice, read and never written.
  const practised = new Set();
  {
    const kept = read(KEY.practice, {});
    Object.keys(kept && kept.cards && typeof kept.cards === 'object' ? kept.cards : {}).forEach(id => { if (byId.has(id)) practised.add(id); });
  }

  // The deck: {mine: ['mine'] or [], authors: [ids], cats: [ids]}.
  const deck = { mine: [], authors: [], cats: [] };
  {
    const kept = read(KEY.deck, null);
    if (kept && typeof kept === 'object') {
      Object.keys(deck).forEach(group => { if (Array.isArray(kept[group])) deck[group] = kept[group].filter(id => typeof id === 'string'); });
    } else if (practised.size >= MINE_MIN) deck.mine = ['mine'];
    const known = { mine: ['mine'], authors: data.authors.map(a => a.id), cats: data.categories.map(c => c[0]) };
    Object.keys(deck).forEach(group => { deck[group] = deck[group].filter(id => known[group].includes(id)); });
  }
  const authorNumber = new Map(data.authors.map((a, n) => [a.id, n]));
  const chosenAuthors = () => new Set(deck.authors.map(id => authorNumber.get(id)));
  // The sentences of a word the deck allows: all, or those of the authors chosen.
  function allowed(word) {
    if (!deck.authors.length) return word.s.map((_, n) => n);
    const chosen = chosenAuthors();
    return word.s.map((s, n) => (s[4].some(a => chosen.has(a)) ? n : -1)).filter(n => n >= 0);
  }
  const tests = {
    mine: word => !deck.mine.length || practised.has(word.i),
    authors: word => !deck.authors.length || allowed(word).length > 0,
    cats: word => !deck.cats.length || deck.cats.includes(data.categories[word.k][0])
  };
  const GROUPS = Object.keys(tests);
  let pool = [];

  // The deck's choices, each with how many words it would give with the other groups as they are.
  let choices = [];
  function choice(group, id, label) {
    const n = el('span', 'n');
    const button = el('button', 'choice', [label, n]);
    button.type = 'button';
    button.dataset.group = group; button.dataset.id = id;
    button.addEventListener('click', () => {
      const at = deck[group].indexOf(id);
      if (at < 0) deck[group].push(id); else deck[group].splice(at, 1);
      write(KEY.deck, deck);
      drawDeck(); drawLobby();
    });
    choices.push({ group, id, button, n });
    return button;
  }
  function drawChoices() {
    choices = [];
    q('mine').replaceChildren(choice('mine', 'mine', t('myWords')));
    q('authors').replaceChildren(...data.authors.map(a => choice('authors', a.id, el('span', '', a.name, 'en'))));
    q('cats').replaceChildren(...data.categories.filter(c => words.some(w => data.categories[w.k][0] === c[0]))
      .map(([id, latin, english]) => choice('cats', id, lang === 'en' ? el('span', '', [el('span', '', english, 'en'), ' · ', el('span', '', latin, 'la')]) : el('span', '', latin, 'la'))));
    const mineWords = words.filter(w => practised.has(w.i)).length;
    q('mine-help').textContent = mineWords ? t('mineHelp')(mineWords) : t('mineNone');
  }
  function drawDeck() {
    const tally = { mine: new Map(), authors: new Map(), cats: new Map() };
    const keys = {
      mine: word => (practised.has(word.i) ? ['mine'] : []),
      authors: word => [...new Set(word.s.flatMap(s => s[4]))].map(n => data.authors[n].id),
      cats: word => [data.categories[word.k][0]]
    };
    pool = [];
    words.forEach(word => {
      const failed = GROUPS.filter(group => !tests[group](word));
      if (!failed.length) pool.push(word);
      if (failed.length > 1) return;
      (failed.length ? failed : GROUPS).forEach(group => keys[group](word).forEach(key => tally[group].set(key, (tally[group].get(key) || 0) + 1)));
    });
    choices.forEach(({ group, id, button, n }) => {
      const count = tally[group].get(id) || 0, pressed = deck[group].includes(id);
      button.setAttribute('aria-pressed', String(pressed));
      n.textContent = number(count);
      button.classList.toggle('none', !count && !pressed);
    });
    q('clear').hidden = !(deck.mine.length || deck.authors.length || deck.cats.length);
  }
  q('clear').addEventListener('click', () => {
    deck.mine = []; deck.authors = []; deck.cats = [];
    write(KEY.deck, deck); drawDeck(); drawLobby();
  });

  // The lobby -----------------------------------------------------------------------------------------
  function when(due, now) {
    const ms = due - now, hours = ms < HOUR ? 0 : Math.round(ms / HOUR);
    return t('wait')(hours, Math.max(1, Math.round((dayStart(due, 0) - dayStart(now, 0)) / DAY)));
  }
  function standing() {
    const now = Date.now(), due = pool.filter(w => rec(w.i) && rec(w.i).due <= now).length, fresh = pool.filter(w => !rec(w.i)).length;
    const met = pool.filter(w => rec(w.i));
    if (due || fresh) return { more: true, early: false, due, fresh, text: '' };
    if (!met.length) return { more: false, early: false, due, fresh, text: t('none') };
    return { more: false, early: true, due, fresh, text: t('nothing')(when(Math.min(...met.map(w => rec(w.i).due)), now)) };
  }
  function drawLobby() {
    const state = standing(), going = !!round;
    const held = pool.reduce((n, word) => n + allowed(word).length, 0);
    q('count').textContent = t('count')(pool.length, held, state.due, state.fresh);
    q('state').textContent = going || state.more ? '' : state.text;
    q('state').hidden = going || state.more;
    const start = q('start');
    start.textContent = going ? t('resume') : state.more ? t('start') : t('early');
    start.hidden = !(going || state.more || state.early);
    q('saved').textContent = saving ? t('saved') : t('notSaved');
  }

  // Rounds ------------------------------------------------------------------------------------------
  // Made up as the practice makes a round: due words first (missed ones, then the longest overdue),
  // at most the practice's share of the round while there are new words, mixed among the new ones. An
  // early round, with nothing due and nothing new, takes the words due soonest. Each word brings the
  // sentence that comes next for it (its record's n), among those the deck allows. The round is kept
  // (lexicon-verbum-round) with the time it was kept, and taken up again after a reload for 12 hours.
  // A round holds one record per Latin head, as the practice's does (ut has four records, ratiō eight),
  // and no sentence twice, compared by its text (155 sentences serve several records): otherwise one
  // card would show, filled in, the word the next asks for. Each item names its sentence by the key
  // the builder gives it, not by its place, so a rebuild that reorders or removes examples never
  // points a kept round at another sentence: an item whose key is gone is dropped.
  let round = null;   // {items: [{i, k}], at: position, results: [{state, typed}], step: {state, typed, hints, other}}
  const headOf = latin => /^(.+?)(?=\s*(?:,|\(|$))/.exec(latin)[1];
  const textOf = s => s[1] && s[0].join(s[1]);
  // The sentence an item names: {word, n (its place now), s}, or null when the key is no longer there.
  function sentenceOf(item) {
    const word = byId.get(item.i), n = word ? word.s.findIndex(s => s[5] === item.k) : -1;
    return n < 0 ? null : { word, n, s: word.s[n] };
  }
  function shuffled(list) {
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }
  // The sentences a word may bring, the one that comes next for it first (its record's n, taken modulo
  // the count), among those the deck allows.
  function sentencesFor(word) {
    const record = rec(word.i), ok = allowed(word);
    const from = record ? record.n % word.s.length : Math.floor(Math.random() * word.s.length);
    const order = [];
    for (let k = 0; k < word.s.length; k++) { const n = (from + k) % word.s.length; if (ok.includes(n)) order.push(n); }
    return order;
  }
  function newRound(early) {
    const now = Date.now(), heads = new Set(), texts = new Set();
    // Up to so many words of a list, in its order, none with a head the round has, each with a sentence it has not.
    const take = (list, most) => {
      const taken = [];
      for (const word of list) {
        if (taken.length >= most) break;
        const head = headOf(word.l);
        if (heads.has(head)) continue;
        const n = sentencesFor(word).find(n => !texts.has(textOf(word.s[n])));
        if (n === undefined) continue;
        heads.add(head); texts.add(textOf(word.s[n]));
        taken.push({ i: word.i, k: word.s[n][5] });
      }
      return taken;
    };
    let queue;
    if (early) queue = take(pool.filter(w => rec(w.i)).sort((a, b) => rec(a.i).due - rec(b.i).due), SIZE);
    else {
      const fresh = shuffled(pool.filter(w => !rec(w.i)));
      const order = new Map();
      pool.forEach(w => { const r = rec(w.i); if (r && r.due <= now) order.set(w, [r.b === 0 ? 0 : 1, dayStart(r.due, 0)]); });
      const due = shuffled([...order.keys()]).sort((a, b) => order.get(a)[0] - order.get(b)[0] || order.get(a)[1] - order.get(b)[1]);
      const most = share((ROUND_DUE_MORE.find(([waiting]) => due.length > waiting) || [0, ROUND_DUE])[1]);
      const again = take(due, fresh.length ? most : SIZE), novel = take(fresh, SIZE - again.length);
      queue = shuffled(again.concat(novel, take(due, SIZE - again.length - novel.length)));
    }
    if (!queue.length) return false;
    round = { items: queue, at: 0, results: [], step: fresh() };
    keep();
    return true;
  }
  const fresh = () => ({ state: 'open', typed: '', hints: 0 });
  function keep() {
    if (!round) { forget(KEY.round); return; }
    write(KEY.round, { ...round, kept: Date.now() });
  }
  function restore() {
    const kept = read(KEY.round, null);
    if (!kept || typeof kept !== 'object' || !Array.isArray(kept.items) || !Array.isArray(kept.results)) return;
    const age = Date.now() - kept.kept;
    if (!(age >= 0 && age <= ROUND_KEPT)) { forget(KEY.round); return; }
    const at = Math.max(0, Math.min(kept.items.length, Number(kept.at) || 0));
    const here = kept.items.map(item => !!(item && typeof item.k === 'string' && sentenceOf(item)));
    const items = kept.items.filter((_, n) => here[n]).map(item => ({ i: item.i, k: item.k }));
    if (!items.length) { forget(KEY.round); return; }
    const results = kept.results.slice(0, at).filter((_, n) => here[n])
      .map(r => (r && typeof r === 'object' ? { state: String(r.state), typed: String(r.typed || '') } : { state: 'shown', typed: '' }));
    const step = here[at] && kept.step && typeof kept.step === 'object' ? kept.step : fresh();
    round = { items, at: here.slice(0, at).filter(Boolean).length, results,
      step: { state: ['open', 'right', 'wrong', 'shown'].includes(step.state) ? step.state : 'open', typed: String(step.typed || ''),
        hints: Math.min(2, Number(step.hints) || 0), other: !!step.other } };
  }

  // Marks the word of the current sentence: right is "Got it", wrong or shown "Again". The next
  // sentence of the word is the one after this.
  function score(got) {
    const item = round.items[round.at], { word, n } = sentenceOf(item), now = Date.now(), record = rec(item.i);
    const b = boxAfter(record, got);
    progress.cards[item.i] = { b, due: dueFrom(now, b), t: now, n: (n + 1) % word.s.length };
    save();
  }

  // The round's card -----------------------------------------------------------------------------------
  let input = null, lastPos = 0;
  const show = section => {
    ['lobby', 'deck', 'round', 'end'].forEach(id => { q(id).hidden = !section.includes(id); });
    document.body.classList.toggle('playing', section.includes('round'));
  };
  function inputWidth(form) {
    // Wide enough for the answer, not its exact length: steps of four letters, at least six.
    return Math.max(6, Math.ceil((form.length + 2) / 4) * 4) * 0.62 + 'em';
  }
  // When the field takes the focus, the sentence goes to the top of the screen, under the bar, so that
  // the field and Probā stay above a phone's keyboard; on a small screen with a long sentence, no lower
  // than will bring Probā within the top LOW pixels, as long as the field stays in view.
  const LOW = 296;
  function lift() {
    if (!input) return;
    const bar = q('top').getBoundingClientRect().bottom, gap = 4;
    let y = scrollY + q('latin').getBoundingClientRect().top - bar - gap;
    const check = scrollY + q('check').getBoundingClientRect().bottom, field = scrollY + input.getBoundingClientRect().top - bar - gap;
    if (check - y > LOW) y = Math.min(check - LOW, field);
    window.scrollTo({ top: Math.max(0, y) });
  }
  function drawRound() {
    if (!round) return;
    if (round.at >= round.items.length) { drawEnd(); return; }
    show(['round']);
    q('close').hidden = false;
    const item = round.items[round.at], { word, s } = sentenceOf(item), [pieces, form, english, cite] = s, step = round.step;
    const record = rec(item.i);
    q('pos').textContent = `${round.at + 1} / ${round.items.length}`;
    q('bar').style.width = (100 * round.at / round.items.length) + '%';
    q('status').textContent = t('status')[!record ? 'new' : record.b === 0 ? 'lapsed' : 'due'];
    q('status').hidden = step.state !== 'open';
    const latin = q('latin');
    latin.replaceChildren();
    input = null;
    pieces.forEach((piece, n) => {
      if (n) {
        if (step.state === 'open') {
          if (n === 1) {
            input = el('input');
            input.type = 'text'; input.id = 'gap'; input.lang = '';
            input.autocomplete = 'off'; input.spellcheck = false;
            input.setAttribute('autocapitalize', 'off'); input.setAttribute('autocorrect', 'off');
            input.enterKeyHint = 'done';
            input.setAttribute('aria-label', t('gap'));
            input.style.width = inputWidth(form);
            input.value = step.typed;
            input.addEventListener('input', () => { round.step.typed = input.value; keep(); input.classList.remove('apex'); });
            input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
            input.addEventListener('focus', () => setTimeout(lift, 0));
            input.addEventListener('blur', () => { lastPos = input.selectionStart ?? input.value.length; });
            latin.append(el('span', 'gap-in', input));
          } else latin.append(el('span', 'echo', '…'));
        } else {
          const wordNode = el('span', 'word ' + step.state, [], 'la');
          if (n === 1 && step.state === 'wrong' && step.typed) wordNode.append(el('span', 'was', [mark('bad', 'cross'), step.typed], ''));
          wordNode.append(form);
          if (step.state === 'right') wordNode.append(mark('good', 'tick'));
          latin.append(wordNode);
        }
      }
      if (piece) latin.append(piece);
    });
    q('english').textContent = english;
    q('cite').textContent = cite;
    // The hint: the English headword, then the first letter.
    const hint = q('hint');
    hint.replaceChildren();
    if (step.hints >= 1 && step.state === 'open') hint.append(el('b', '', t('hintHead')), el('span', '', word.e, 'en'));
    if (step.hints >= 2 && step.state === 'open') hint.append(' · ', el('b', '', t('hintLetter')), el('span', '', form.slice(0, 1).toLowerCase() + '…', 'la'));
    hint.hidden = !(step.hints && step.state === 'open');
    q('hint-btn').disabled = step.hints >= 2;
    const message = q('message');
    message.className = 'message'; message.replaceChildren();
    const say = (kind, key) => { message.className = 'message ' + kind; message.append(mark(kind), t(key)); };
    if (step.state === 'right') say('good', 'right');
    else if (step.state === 'wrong') say('bad', 'wrong');
    else if (step.state === 'shown') message.append(t('shown'));
    else if (step.apex) say('apex', 'apex');
    // Another spelling of the word was typed (ab for ā): right, and the author's form is named.
    const wrote = q('wrote');
    wrote.replaceChildren(...(step.state === 'right' && step.other ? [t('wrote')[0], el('span', '', form, 'la'), t('wrote')[1]] : []));
    wrote.hidden = !(step.state === 'right' && step.other);
    const answered = step.state !== 'open';
    q('answer').hidden = !answered;
    if (answered) {
      q('dict').textContent = word.l;
      q('head').textContent = word.e;
      q('entry').href = 'c/' + word.i + '.html?ex=verbum-deest';
      q('entry').textContent = t('entry');
    }
    q('asking').hidden = answered; q('keys').hidden = answered; q('going').hidden = !answered;
  }
  const formsOf = s => [s[1]].concat(s[6] || []);
  function settle(state, other) {
    round.step.state = state;
    round.step.apex = false;
    round.step.other = !!other;
    round.results[round.at] = { state, typed: round.step.typed };
    score(state === 'right');
    keep();
    drawRound();
    q('next').focus({ preventScroll: true });
  }
  function check() {
    if (!round || round.step.state !== 'open' || !input) return;
    const verdict = judge(formsOf(sentenceOf(round.items[round.at]).s), input.value, q('opt-strict').checked);
    round.step.typed = input.value;
    if (verdict.state === 'empty') { input.focus(); return; }
    if (verdict.state === 'apex') { round.step.apex = true; keep(); drawRound(); input.classList.add('apex'); input.focus(); return; }
    settle(verdict.state, verdict.other);
  }
  q('check').addEventListener('click', check);
  // "Ostende" judges what was typed first: a right form stays the reader's own; anything else counts as
  // wrong, what was typed kept struck through beside the form.
  q('show').addEventListener('click', () => {
    if (!round || round.step.state !== 'open') return;
    const typed = input ? input.value : '';
    round.step.typed = typed;
    if (!typed.trim()) { settle('shown'); return; }
    const verdict = judge(formsOf(sentenceOf(round.items[round.at]).s), typed, q('opt-strict').checked);
    settle(verdict.state === 'right' ? 'right' : 'wrong', verdict.other);
  });
  q('hint-btn').addEventListener('click', () => {
    if (!round || round.step.state !== 'open') return;
    round.step.hints = Math.min(2, round.step.hints + 1);
    keep(); drawRound();
    if (input) input.focus({ preventScroll: true });
  });
  q('next').addEventListener('click', () => {
    round.at++; round.step = fresh(); keep(); drawRound();
    if (input) input.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  // The macron keys write into the field without taking the focus from it, so a phone's keyboard stays open.
  q('keys').addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });
  q('keys').addEventListener('click', e => {
    const ch = e.target.dataset && e.target.dataset.ch;
    if (!ch || !input) return;
    const pos = document.activeElement === input ? (input.selectionStart ?? input.value.length) : Math.min(lastPos, input.value.length);
    input.value = input.value.slice(0, pos) + ch + input.value.slice(pos);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
    lastPos = pos + ch.length;
    input.setSelectionRange(lastPos, lastPos);
  });

  function drawEnd() {
    show(['end']);
    q('close').hidden = false;
    const right = round.results.filter(r => r && r.state === 'right').length;
    q('tally').textContent = t('tally')(right, round.items.length);
    const missed = round.items.filter((_, n) => round.results[n] && round.results[n].state !== 'right').map(item => byId.get(item.i));
    q('missed-h').hidden = !missed.length;
    q('missed').replaceChildren(...missed.map(word => {
      const link = el('a', '', [el('span', 'la', word.l.split(/,|\s\(/)[0], 'la'), el('span', 'en', word.e, 'en')]);
      link.href = 'c/' + word.i + '.html?ex=verbum-deest';
      return el('li', '', link);
    }));
  }
  function toLobby() {
    if (round && round.at >= round.items.length) { round = null; keep(); }
    show(['lobby', 'deck']);
    q('close').hidden = true;
    drawDeck(); drawLobby();
  }
  q('close').addEventListener('click', toLobby);
  q('to-lobby').addEventListener('click', toLobby);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !q('round').hidden) toLobby(); });
  function begin() {
    if (round && round.at < round.items.length) { drawRound(); if (input) input.focus({ preventScroll: true }); return; }
    const state = standing();
    if (newRound(!state.more)) { drawRound(); if (input) input.focus({ preventScroll: true }); }
    else drawLobby();
  }
  q('start').addEventListener('click', begin);
  q('again-round').addEventListener('click', () => { round = null; drawDeck(); begin(); });

  // Options and language ---------------------------------------------------------------------------------
  q('opt-strict').checked = read(KEY.strict, false) === true;
  q('opt-strict').addEventListener('change', () => write(KEY.strict, q('opt-strict').checked));
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(node => { node.textContent = t(node.dataset.t); });
    q('back').setAttribute('aria-label', t('back')); q('back').title = t('back');
    q('close').setAttribute('aria-label', t('close')); q('close').title = t('close');
    q('keys').setAttribute('aria-label', t('keys'));
    q('links').setAttribute('aria-label', t('links'));
    q('lang').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    drawChoices(); drawDeck(); drawLobby();
    if (!q('round').hidden) drawRound();
    if (!q('end').hidden) drawEnd();
  }
  q('lang').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(KEY.lang, lang); } catch {}
    applyLang();
  }));

  restore();
  applyLang();
  if (round && round.at < round.items.length) drawRound();
  else { if (round) { round = null; forget(KEY.round); } show(['lobby', 'deck']); }
})();
