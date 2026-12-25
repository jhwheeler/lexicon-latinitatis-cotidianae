(() => {
  // Live search over the lexicon (assets/search-data.js). The data is fetched once the page has
  // loaded and is idle, so that it is ready before the first letter is typed; the service worker
  // (sw.js) keeps it on the device. Only the first results are drawn, and more on request: drawing
  // thousands of cards for a single letter is what used to make typing slow. It runs on the front
  // page, over every category or the one named by ?cat=, and on each category's page, over that
  // category. The address keeps the query (?q=pyjama), so a search can be linked to. Without
  // scripts the search bar is hidden and the pages' own lists remain. A Latin word is found from
  // any of its forms (piscinam finds piscīna), and an English one from its (went finds go, apples finds
  // apple); a question is read for the words it asks about (how do I say good morning); and when
  // nothing matches, the entries nearest to it are offered, or the ways to browse. i and j are read
  // alike, and u and v (uideo finds videō); so are straight and curly quotes, and hyphens and spaces.
  const search = document.getElementById('search');
  if (!search) return;
  const form = search.form, clear = document.getElementById('clear');
  const count = document.getElementById('results'), empty = document.getElementById('empty');
  const emptyMessage = document.getElementById('empty-message'), searchAll = document.getElementById('search-all');
  const results = document.getElementById('search-results'), list = document.getElementById('search-result-list');
  const page = document.querySelector('[data-category]');
  const view = document.getElementById('contents') || document.getElementById('category-view');
  const up = page ? '../' : '';
  const params = new URLSearchParams(location.search);
  let scope = page ? page.dataset.category : (params.get('cat') || '');
  const resting = count.textContent;
  let data = null, loading = null, rendered = null;
  // How many results are drawn at a time; the count line always gives the full number.
  const PAGE = 30;
  // Where a word typed without macrons is an English headword and a Latin one too (jam and jam, plane and
  // plānē), the language of the interface decides which comes first (Jack, 25 December 2026): the English
  // word in English, the Latin word in Latin. It is the one choice behind "Aa" (src/page.js).
  let latinFirst = false;
  const readLanguage = () => { try { latinFirst = localStorage.getItem('lexicon-practice-lang') === 'la'; } catch {} };
  readLanguage();
  let current = null, drawn = 0;
  const more = document.createElement('button');
  more.type = 'button'; more.id = 'more-results'; more.className = 'more-results'; more.hidden = true;
  results.append(more);
  // One sign for each kind of quote, and a space for a hyphen or a dash, one character for one, so
  // that a match can be traced back to the letters as printed.
  const SIGNS = { '“': '"', '”': '"', '„': '"', '«': '"', '»': '"', 'æ': 'ae', 'œ': 'oe' };
  for (const sign of "‘’ʼ′`´") SIGNS[sign] = "'";
  for (const sign of '-‐‑‒–—−') SIGNS[sign] = ' ';
  const SIGN = new RegExp('[' + Object.keys(SIGNS).map(sign => sign === '-' ? '\\-' : sign).join('') + ']', 'g');
  // The same without reading j as i or v as u: tv is not tū, though the search finds both.
  const strict = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]+/g, '').replace(SIGN, sign => SIGNS[sign]);
  const fold = s => strict(s).replace(/j/g, 'i').replace(/v/g, 'u');
  const squeeze = s => s.replace(/\s+/g, ' ').trim();
  const escaped = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stems = new Map();

  // English ------------------------------------------------------------------------------------
  // An English name as it is compared: without what stands in brackets, punctuation, or apostrophes
  // (I'm hungry, im hungry), and without the "to" or the article it opens with. The "it's" of "it's my
  // turn" goes too, where a possessive follows (so that it is none itself): that is "my turn".
  const plainWords = s => /^[a-z]+(?: [a-z]+)*$/.test(s) ? s : squeeze(strict(s).replace(/\([^)]*\)/g, ' ').replace(/'/g, '').replace(/[^a-z0-9]+/g, ' '));
  const nameKey = s => { const key = plainWords(s); return key.replace(/^(?:to|the|a|an|its(?= (?:my|your|his|her|our|their) )) (?=.)/, ''); };
  // More loosely still, without any article or possessive: brush my teeth, brush one’s teeth.
  const LOOSE = /(?:^| )(?:the|a|an|some|my|your|his|her|its|our|their|ones|someones|somebodys)(?= |$)/g;
  const looseKey = key => key.replace(LOOSE, '').trim() || key;
  const names = new Map();    // key: [{ item, own, loosely }]: own, the entry's headword; loosely, its looseKey
  const irregular = new Map();   // went: [go]
  const heads = new Map();    // a Latin headword, folded: the entries that have it as a term
  // Words that say nothing of what is looked for; a question is searched for the rest.
  const SMALL = new Set(('a an the i im you he she it we they me him her us them my your his its our their this that these those there here '
    + 'to of in on at for with from by and or but if so as is are am was were be been being do does did done dont doesnt didnt can could will would '
    + 'shall should may might must have has had having not no some any please what whats where wheres when who whos whom which how why '
    + 'want need say said get got just very really too also ones').split(' '));
  // A question about a word rather than the word: how do I say …, what is … in Latin, the Latin for ….
  const ASKING = [
    /^(?:please )?(?:(?:can|could|would) you )?(?:tell me |show me )?how (?:(?:do|would|can|could|should|does|might) (?:i|you|we|one|they|someone) |to )(?:say|write|translate|express|ask for|ask)(?: for)? (.+?)(?: in latin)?$/,
    /^(?:please )?(?:(?:can|could|would) you )?(?:tell me |i want to know |i need |give me )?(?:whats|what is|what are|what was)?(?: ?the)? ?latin (?:word |words |name |term |phrase |translation )?(?:for|of) (.+)$/,
    /^(?:whats|what is|what are) (?:the )?(?:word|words|name|term|phrase) for (.+?)(?: in latin)?$/,
    /^(?:whats|what is|what are|what does|translate|say) (.+?)(?: mean)?(?: (?:in|into|to) latin)$/,
    /^(?:what does|whats|what is) (.+?) mean$/, /^(?:the )?(?:meaning|definition|translation) of (.+)$/,
    /^(?:please )?translate (.+)$/, /^(.+?) (?:in|into) latin$/ ];
  function asked(typed) {
    const words = plainWords(typed);
    for (const form of ASKING) {
      const match = form.exec(words);
      // What was asked about, with its apostrophes and marks as typed where it can be found in it.
      if (match) return squeeze(match[1].replace(/^(?:the )?(?:word|words|phrase) /, ''));
    }
    return '';
  }

  // What a word of the query may be a form of. The irregular forms come from the search data; the
  // endings are few and simple, and a guess counts only if the lexicon has a name spelt so, of the
  // right part of speech: apples is apple, news is not new, nor evening even.
  const word = '(?=.*[aeiouy])[a-z]{2,}';
  const RULES = [
    ['noun|verb', /ies$/, 'y'], ['noun|verb', /ves$/, 'f'], ['noun|verb', /ves$/, 'fe'], ['noun|verb', /(?<=s|x|z|ch|sh|o)es$/, ''], ['noun|verb', /(?<![su])s$/, ''],
    ['verb', /ied$/, 'y'], ['verb', /([b-df-hj-np-tv-z])\1(?:ed|ing)$/, '$1'], ['verb', /(?:ed|ing)$/, ''], ['verb', /(?:ed|ing)$/, 'e'], ['verb', /ying$/, 'ie'],
    ['adjective|adverb', /i(?:er|est)$/, 'y'], ['adjective|adverb', /([b-df-hj-np-tv-z])\1(?:er|est)$/, '$1'], ['adjective|adverb', /(?:er|est)$/, ''], ['adjective|adverb', /(?:er|est)$/, 'e'] ];
  const wordShaped = new RegExp('^' + word + '$');
  function basesOf(token) {
    const found = (irregular.get(token) || []).map(base => ({ base, kind: '' }));
    for (const [kind, ending, instead] of RULES) {
      if (!ending.test(token)) continue;
      const base = token.replace(ending, instead);
      if (base.length < 2 || !wordShaped.test(base) || (base.length < 3 && !/^(?:go|do)$/.test(base))) continue;
      if (kind.startsWith('adjective') && names.has(token)) continue;   // number is not a kind of numb
      if (!found.some(one => one.base === base)) found.push({ base, kind });
    }
    return found;
  }
  // The entries that have the words as a name, whole: { item: { tier, base } }. Tier 0 is the headword,
  // 0.5 one of the entry's other words; a name reached from another form of the words adds 0.6 to it
  // (went: go), so that a name typed as it stands comes first (kids: children, then the young goat),
  // and base is that name.
  function namedBy(text) {
    const found = new Map(), key = nameKey(text);
    if (!key) return found;
    const take = (name, more, kind) => {
      for (const { item, own, loosely } of names.get(name) || []) {
        if (kind && !new RegExp(kind).test(item.pos)) continue;
        const tier = (own ? 0 : 0.5) + more + (loosely ? 0.03 : 0);   // left before to the left
        if (!found.has(item) || found.get(item).tier > tier) found.set(item, { tier, own, base: name === key || !more ? '' : name });
      }
    };
    take(key, 0);
    const loose = looseKey(key);
    if (loose !== key) take(loose, 0.05);
    const tokens = key.split(' ');
    if (tokens.length === 1) basesOf(key).forEach(({ base, kind }) => take(base, 0.6, kind));
    else if (tokens.length <= 8) {
      let ways = [[]];
      for (const token of tokens) {
        const each = [token, ...basesOf(token).map(one => one.base)].slice(0, 4);
        ways = ways.flatMap(way => each.map(one => [...way, one])).slice(0, 256);
      }
      ways.slice(1).forEach(way => { const name = way.join(' '); take(name, 0.6); if (looseKey(name) !== name) take(looseKey(name), 0.65); });
    }
    return found;
  }

  function load() {
    if (!loading) loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = up + 'assets/search-data.js';
      script.onload = () => {
        data = window.lexiconData;
        // go:goes went gone;child:children, as one string: small to send, quick to read.
        (data.english || '').split(';').filter(Boolean).forEach(entry => {
          const [base, forms] = entry.split(':');
          forms.split(' ').forEach(form => irregular.set(form, [...(irregular.get(form) || []), base]));
        });
        data.items.forEach((item, order) => {
          item.order = order;
          item.heading = fold(item.en);
          // The names it answers to, each as a whole: its headword, and its other English words (TV, telly),
          // so that a query that is one of them ranks with the headword (Jack, 16 November 2026: "tv"
          // found television far down the list).
          const others = String(item.al || '').split(';').map(name => name.trim()).filter(Boolean);
          item.head = nameKey(item.en);
          const answers = (key, own, loosely) => {
            if (!key) return;
            const there = names.get(key);
            if (!there) names.set(key, [{ item, own, loosely }]);
            else if (there[there.length - 1].item !== item && !there.some(hit => hit.item === item)) there.push({ item, own, loosely });
          };
          const learn = (key, own) => { const loose = looseKey(key); answers(key, own); if (loose !== key) answers(loose, own, true); };
          learn(item.head, true);
          others.forEach(name => learn(nameKey(name), false));
          item.others = others;
          // Each line keeps, beside its whole text, a term's own words (its Latin and its gloss, without
          // its grammar and evidence) and its headword alone (mons, of mōns, montis m.): the ranking
          // tells a word that is the term from a word quoted in its evidence.
          item.lines = item.l.map(line => ({ line, text: fold(line.slice(1).join(' ')),
            own: line[0] === 'd' ? fold(line[1] + ' ' + line[2]) : '',
            head: line[0] === 'd' ? strict(line[1]).split(/[,(]/)[0].replace(/[.!?…]+$/, '').trim() : '' }));
          item.text = [item.heading, fold(item.la), fold(item.al)].join(' ') + ' ' + item.lines.map(l => l.text).join(' ');
          // The names a misspelling is measured against: the headword, its other English words, its Latin terms.
          item.names = [item.heading.replace(/\s*\(.*\)$/, ''), ...String(item.al || '').split(';').map(fold),
            ...item.lines.filter(l => l.line[0] === 'd').map(l => fold(l.line[1]).split(/[,(]/)[0])].map(n => n.trim()).filter(Boolean);
          item.lines.forEach(({ head }) => {
            if (!head) return;
            const key = fold(head);
            if (!heads.has(key)) heads.set(key, []);
            if (!heads.get(key).includes(item)) heads.get(key).push(item);
          });
          // Each term's stems, by the class of endings they take: [head, class, stem, class, stem…]
          (item.f || []).forEach(([head, ...pairs]) => {
            for (let i = 0; i < pairs.length; i += 2) {
              const key = pairs[i] + '|' + pairs[i + 1];
              if (!stems.has(key)) stems.set(key, []);
              stems.get(key).push({ item, head });
            }
          });
        });
        resolve(data);
        document.dispatchEvent(new Event('lexicon-data'));     // src/quotations.js loads its own after it
      };
      script.onerror = reject;
      document.head.append(script);
    });
    return loading;
  }

  // The terms a typed Latin word is a form of (piscinam → piscīna, dixit → dīcō): take each ending
  // its class allows off the word, and look up what is left among the terms' stems.
  function formsOf(query) {
    const found = new Map();
    if (!/^[a-z]{3,}$/.test(query)) return found;
    for (const [cls, endings] of Object.entries(data.endings)) {
      for (const ending of endings) {
        if (!query.endsWith(ending)) continue;
        for (const hit of stems.get(cls + '|' + query.slice(0, query.length - ending.length)) || []) {
          if (!found.has(hit.item)) found.set(hit.item, hit.head);
        }
      }
    }
    return found;
  }

  // Letters apart, counting a swap of two neighbours as one (optimal string alignment); stops past max.
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let before = null, prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      let least = i;
      for (let j = 1; j <= b.length; j++) {
        let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (before && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, before[j - 2] + 1);
        row.push(d); least = Math.min(least, d);
      }
      if (least > max) return max + 1;
      before = prev; prev = row;
    }
    return prev[b.length];
  }

  // When nothing matches: the entries whose names are one letter off (two in a long word).
  function closeTo(query) {
    if (query.length < 4) return [];
    const max = query.length >= 8 ? 2 : 1;
    return data.items.filter(inScope)
      .map(item => [Math.min(...item.names.map(name => distance(name, query, max))), item])
      .filter(([d]) => d <= max)
      .sort((a, b) => a[0] - b[0] || distance(a[1].names[0], query, max) - distance(b[1].names[0], query, max) || a[1].order - b[1].order)
      .map(([, item]) => item);
  }

  // Map normalized matches back to original Unicode characters across inline markup.
  function highlight(root, queries) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    let text = '', node, normalized = '', offset = 0;
    while ((node = walker.nextNode())) { nodes.push({node, start: text.length}); text += node.data; }
    const starts = [], ends = [];
    for (const ch of text) {
      const f = fold(ch);
      for (let i = 0; i < f.length; i++) { starts.push(offset); ends.push(offset + ch.length); }
      if (!f && ends.length) ends[ends.length - 1] = offset + ch.length;
      normalized += f; offset += ch.length;
    }
    const ranges = [];
    for (const query of [].concat(queries)) {
      if (!query) continue;
      for (let at = normalized.indexOf(query); at !== -1; at = normalized.indexOf(query, at + query.length)) {
        const range = [starts[at], ends[at + query.length - 1]];
        if (!ranges.some(([from, to]) => range[0] < to && range[1] > from)) ranges.push(range);
      }
    }
    ranges.sort((a, b) => a[0] - b[0]);
    nodes.forEach(({node: n, start}) => {
      const fragment = document.createDocumentFragment();
      let cursor = 0;
      for (const [from, to] of ranges) {
        const a = Math.max(0, from - start), b = Math.min(n.length, to - start);
        if (a >= b) continue;
        fragment.append(document.createTextNode(n.data.slice(cursor, a)));
        const mark = document.createElement('mark'); mark.textContent = n.data.slice(a, b); fragment.append(mark);
        cursor = b;
      }
      if (cursor) { fragment.append(document.createTextNode(n.data.slice(cursor))); n.replaceWith(fragment); }
    });
  }

  // The cards -----------------------------------------------------------------------------------
  // A card is the answer and nothing else (22 December 2026): the English headword with its sense,
  // the Latin with its forms, and one short example. Periods, citations, and notes are on the
  // entry's page; the asterisk of our own formations stays. The heading of a card that answers an
  // English word opens the entry, and so does a tap anywhere on it; the Latin word's page has a
  // link of its own, "Latin word". The heading of a card that answers a Latin word opens the
  // word's page. The layout and the wording are Claude's, for Jack to judge.
  const make = (tag, name, text, lang) => {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text) node.textContent = text;
    if (lang) node.lang = lang;
    return node;
  };
  const entryHref = item => up + item.u;
  const leadOf = item => { const best = item.matches[0]; return best && best.line[0] === 'd' ? best : item.lines.find(line => line.line[0] === 'd'); };
  const placeOf = (item, line) => line ? item.l.indexOf(line.line) : -1;
  const wordHref = (item, line) => { const at = placeOf(item, line); return item.w && at > -1 && item.w[at] ? up + 'l/' + item.w[at] + '.html' : ''; };

  // One key for one Latin word: its page, and on a page that several words share (volō, velle and
  // volō, volāre) which of them it is, as the builder tells them apart. A use that the builder
  // could not give to one of them is a word by itself; a phrase, which has no page, is its text.
  function latinKey(item, line) {
    const at = placeOf(item, line);
    if (at < 0) return '';
    if (!item.w || !item.w[at]) return 'p|' + squeeze(line.line[1].toLowerCase());
    const which = item.h ? item.h[at] : 0;
    return 'w|' + item.w[at] + '|' + (which < 0 ? item.id : which);
  }
  // The sentence an entry's card leads with, when the search found the entry by one of its
  // examples: the Latin, by its first six words, since one entry may quote more of it than another.
  // Empty for the rest.
  function exampleKey(item) {
    const best = item.matches[0];
    return best && best.line[0] === 'e' && best.line[1] ? 'e|' + plainWords(best.line[1]).split(' ').slice(0, 6).join(' ') : '';
  }

  // An entry's name: the headword, and its sense, which stands in brackets, more lightly.
  function nameNodes(parent, item, more) {
    const [, name, sense] = /^(.*?)(\s*\(.*\))?$/.exec(item.en);
    parent.append(make('span', 'en-word', name || item.en));
    if (sense) parent.append(make('span', 'en-sense', sense));
    if (more && item.pos) parent.append(' ', make('span', 'pos', item.pos));
  }
  // The Latin of a term, as the dictionary gives it, with the asterisk if it is ours.
  function latinNode(item, line, text) {
    const node = make('span', 'la-word');
    if (item.o && item.o.includes(placeOf(item, line))) {
      const mark = make('span', 'ours', '*'); mark.title = 'Our own formation: no source has this word or phrase';
      node.append(mark, make('span', 'vh', ' (our own formation) '));
    }
    node.append(make('span', '', text || line.line[1], 'la'));
    return node;
  }
  function wordLink(item, line) {
    const href = wordHref(item, line);
    if (!href) return '';
    const link = make('a', 'word-link', 'Latin word'); link.href = href;
    const head = make('span', 'vh', ': '); head.append(make('span', '', line.line[1].split(/[,(]/)[0].trim(), 'la'));
    link.append(head);
    return link;
  }

  // One short example of the answer: a sentence that has the word in it, the shortest first.
  function exampleOf(item, line) {
    const head = line && line.head;
    if (!head || head.includes(' ')) return null;
    const own = (item.f || []).find(([name]) => strict(name) === head);
    const roots = own ? own.slice(1).filter((_, i) => i % 2).filter(stem => stem.length > 2) : [];
    const has = new RegExp('(?:^|[^a-z])(?:' + [fold(head) + '(?![a-z])', ...roots.map(escaped)].join('|') + ')');
    return item.lines.filter(one => one.line[0] === 'e' && one.line[1] && one.line[1].length + one.line[2].length <= 110 && has.test(fold(one.line[1])))
      .sort((a, b) => (a.line[1].length + a.line[2].length) - (b.line[1].length + b.line[2].length))[0] || null;
  }
  function exampleNode(line) {
    const p = make('p', 'r-ex');
    p.append(make('span', 'ex-la', line.line[1], 'la'));
    if (line.line[2]) p.append(' ' + line.line[2]);
    return p;
  }
  // The words around a match in a note or in a term's evidence, when that is all that was found.
  function noteNode(line, queries) {
    const text = line.line[0] === 'n' ? line.line[1] : line.line[3], folded = fold(text);
    const at = Math.max(0, ...queries.map(query => folded.indexOf(query)).filter(i => i > -1));
    const from = at > 50 ? text.lastIndexOf(' ', at - 30) + 1 : 0;
    return make('p', 'r-note', 'In the notes: ' + (from ? '… ' : '') + text.slice(from, from + 150) + (text.length > from + 150 ? ' …' : ''));
  }

  function opens(card, href) {
    card.addEventListener('click', event => {
      if (event.target.closest('a, summary') || String(getSelection())) return;
      location.href = href;
    });
  }
  const formNote = (item, typed) => {
    const note = make('p', 'form-of');
    note.append(`“${typed}” is a form of `, make('span', '', item.form, 'la'), '.');
    return note;
  };

  // The entries of a shared card, a line to each, every line a link to its entry. After the first
  // ones the rest are folded away.
  const LINES = 5;
  function linesOf(items, line) {
    const list = make('ul', 'search-senses'), nodes = items.map(line);
    list.append(...nodes.slice(0, nodes.length > LINES + 1 ? LINES : nodes.length));
    if (nodes.length <= LINES + 1) return [list];
    const more = make('details', 'more-senses'), rest = make('ul', 'search-senses');
    more.append(make('summary', '', `${nodes.length - LINES} more`), rest);
    rest.append(...nodes.slice(LINES));
    return [list, more];
  }
  function senseLine(item) {
    const li = document.createElement('li'); li.dataset.senseFor = item.id;
    const link = make('a', 'sense-link'); link.href = entryHref(item);
    li.append(link);
    return [li, link];
  }
  // What the word means in an entry, where that says more than the entry's name.
  const glossOf = (item, line) => line && line.line[2] && nameKey(line.line[2]) !== item.head ? line.line[2] : '';

  // An entry that answers an English word.
  function entryCard(item) {
    const card = make('article', 'search-result'); card.dataset.resultFor = item.id;
    const line = leadOf(item), best = item.matches[0];
    const title = document.createElement('h3'), link = document.createElement('a');
    link.href = entryHref(item); nameNodes(link, item); title.append(link);
    if (item.pos) title.append(' ', make('span', 'pos', item.pos));
    card.append(title);
    if (item.also) card.append(make('p', 'r-also', 'also ' + item.also));
    if (line) {
      const row = make('div', 'r-line'), p = make('p', 'r-la');
      p.append(latinNode(item, line));
      if (item.glossed && glossOf(item, line)) p.append(make('span', 'r-gloss', ' ' + glossOf(item, line)));
      row.append(p, wordLink(item, line)); card.append(row);
    }
    if (best && (best.line[0] === 'n' || item.cited)) card.append(noteNode(best, current.marks));
    else {
      const example = exampleOf(item, line);
      if (example) card.append(exampleNode(example));
    }
    opens(card, entryHref(item));
    return card;
  }

  // Several entries for one English word (light: lūx, levis, accendō), or for one Latin word found by
  // its English: the English once, then a line to each entry, with the Latin once where neighbours
  // share it (receive a guest, receive a letter: accipiō). An entry with another English name says so.
  function headwordCard(items) {
    const first = items[0], card = make('article', 'search-result search-headword'); card.dataset.resultFor = first.id;
    const name = /^(.*?)(\s*\(.*\))?$/.exec(first.en)[1] || first.en, title = document.createElement('h3');
    title.append(make('span', 'en-word', name)); card.append(title);
    if (first.also) card.append(make('p', 'r-also', 'also ' + first.also));
    const byWord = new Map();
    items.forEach(item => {
      const key = latinKey(item, leadOf(item)) || item.id;
      if (!byWord.has(key)) byWord.set(key, []);
      byWord.get(key).push(item);
    });
    const ordered = [...byWord.values()].flat();
    let before = null;
    card.append(...linesOf(ordered, item => {
      const [li, link] = senseLine(item), line = leadOf(item), key = latinKey(item, line);
      if (line && key !== before) {
        const full = byWord.get(key).map(one => leadOf(one).line[1]).reduce((a, b) => b.length > a.length ? b : a);
        link.append(latinNode(item, line, full));
      }
      const says = make('span', 'sense-says');
      const sense = /^(.*?)(?:\s*\((.*)\))?$/.exec(item.en);
      if (item.head === first.head) says.append(sense[2] || glossOf(item, line) || item.en);
      else nameNodes(says, item);
      if (item.pos) says.append(' ', make('span', 'pos', item.pos));
      link.append(says);
      if (key !== before) li.append(wordLink(item, line));
      before = key;
      return li;
    }));
    opens(card, entryHref(first));
    return card;
  }

  // The card of a Latin word: the word once, in the fullest dictionary form any of its entries
  // gives, leading to its page; then each entry with its English and what the word means there
  // (Jack, 23 November 2026: "transfer" found trānsferō four times).
  function wordCard(items, typed) {
    const first = items[0], line = leadOf(first), href = wordHref(first, line) || entryHref(first);
    const card = make('article', 'search-result search-word'); card.dataset.resultFor = first.id;
    const full = items.map(item => leadOf(item).line[1]).reduce((a, b) => b.length > a.length ? b : a);
    const title = document.createElement('h3'), link = document.createElement('a');
    link.href = href; link.append(latinNode(first, line, full)); title.append(link); card.append(title);
    if (first.form && fold(first.form) !== fold(typed)) card.append(formNote(first, typed));
    card.append(...linesOf(items, item => {
      const [li, sense] = senseLine(item), says = make('span', 'sense-en');
      nameNodes(says, item); sense.append(says);
      if (item.pos) sense.append(' ', make('span', 'pos', item.pos));
      const gloss = glossOf(item, leadOf(item));
      if (gloss) sense.append(make('span', 'sense-gloss', gloss));
      return li;
    }));
    if (items.length === 1) { const example = exampleOf(first, line); if (example) card.append(exampleNode(example)); }
    opens(card, href);
    return card;
  }

  // The card of a sentence, found by its own words: the sentence once, with its English, and the
  // entries it stands under (Jack, 13 December 2026: "angel" found Tobit's blessing three times,
  // once for each entry that quotes it).
  function exampleCard(items) {
    const first = items[0], line = first.matches[0], card = make('article', 'search-result search-example');
    card.dataset.resultFor = first.id;
    const title = document.createElement('h3'), link = make('a', '', line.line[1], 'la');
    link.href = entryHref(first); title.append(link); card.append(title);
    if (line.line[2]) card.append(make('p', 'r-says', line.line[2]));
    if (items.length === 1) {
      const under = make('p', 'r-under', 'Example under '); nameNodes(under, first); card.append(under);
    } else {
      card.classList.add('search-shared');
      card.append(make('p', 'r-under', 'Example under'), ...linesOf(items, item => {
        const [li, sense] = senseLine(item), says = make('span', 'sense-en');
        nameNodes(says, item); sense.append(says);
        if (item.pos) sense.append(' ', make('span', 'pos', item.pos));
        return li;
      }));
    }
    opens(card, entryHref(first));
    return card;
  }

  // One card for one thing. An entry found by its headword shares a card with the others of that
  // headword (572 headwords have several entries, one to a sense: "receive" found accipiō twice);
  // an entry that leads with a Latin word joins the card that has that word already, whichever way
  // it was found; and the entries found by the same sentence share the sentence's card.
  function cardsOf(matching) {
    const cards = [], shared = new Map();
    matching.forEach(item => {
      const sentence = exampleKey(item), latin = sentence ? '' : item.cited || item.matches[0]?.line[0] === 'n' ? '' : latinKey(item, leadOf(item));
      const byLatin = !item.named && (item.form || item.byWord);
      const keys = (sentence ? [sentence] : [!byLatin && item.named && item.named.own ? 'n|' + item.head : '', latin])
        .filter(Boolean).map(key => key + (item.whole ? '' : '|inside'));
      let card = keys.map(key => shared.get(key)).find(Boolean);
      if (card) card.items.push(item);
      else cards.push(card = { items: [item], kind: sentence ? 'sentence' : byLatin ? 'latin' : 'english' });
      keys.forEach(key => { if (!shared.has(key)) shared.set(key, card); });
    });
    return cards;
  }
  function cardNode({ items, kind }, typed) {
    const card = kind === 'sentence' ? exampleCard(items) : kind === 'latin' ? wordCard(items, typed)
      : items.length > 1 ? headwordCard(items) : entryCard(items[0]);
    highlight(card, current.marks);
    return card;
  }

  // While results are shown, the front page's About text does not stand under them (Jack,
  // 13 December 2026: one result, and the whole description under it); the foot links stay, and
  // their About link brings the text back.
  function show(searching) {
    results.hidden = !searching;
    if (view) view.hidden = searching;
    document.body.classList.toggle('searching', searching);
  }
  document.addEventListener('click', event => {
    if (event.target.closest('a[href="#about"]')) document.body.classList.remove('searching');
  });

  // The status line. On the front page at rest it is not shown: the search is followed by the games.
  function say(text) {
    count.textContent = text;
    if (!page) count.parentElement.classList.toggle('at-rest', text === resting);
  }

  // While the data is on its way, the rule under the field moves and the status line says so.
  function busy(on) { form.classList.toggle('loading', on); }

  // Draw the next results of the current search.
  function draw() {
    const { cards, firstInside, inside, typed } = current;
    const fragment = document.createDocumentFragment();
    const end = Math.min(cards.length, drawn + PAGE);
    for (let index = drawn; index < end; index++) {
      if (index === firstInside) fragment.append(make('h2', 'results-divide', `Inside longer words: ${inside}`));
      fragment.append(cardNode(cards[index], typed));
    }
    drawn = end;
    list.append(fragment);
    const left = cards.length - drawn;
    more.hidden = !left;
    more.textContent = left ? `Show ${Math.min(PAGE, left)} more · ${left.toLocaleString("en")} not shown` : '';
    window.lexiconDisplay?.render(list);
    tell(current.text);
  }
  // The quotations under the results (src/quotations.js) hear what was searched for, or that nothing is.
  function tell(text) { document.dispatchEvent(new CustomEvent('lexicon-results', { detail: scope ? '' : text })); }

  const inScope = item => !scope || item.k === scope || (item.x || []).includes(scope);
  // An item as a result: found by a name, or offered, with its answer first.
  function offer(item, rank, line) {
    item.close = false; item.cited = false; item.form = null; item.byWord = false; item.glossed = false; item.whole = true;
    item.named = null; item.also = ''; item.rank = rank;
    const lead = line || item.lines.find(one => one.line[0] === 'd');
    item.matches = lead ? [lead] : [];
    return item;
  }

  // The entries that match the words as typed, or have a name of which they are a form.
  function find(typed) {
    const query = squeeze(fold(typed)), written = squeeze(strict(typed));
    // A term that has the query in its own words comes before an example, and an example before a
    // term that has it only in its grammar or evidence (Jack, 19 November 2026: mons found summus,
    // tendō, immānis, and Appennīnus, each for a quotation with mōns in it, before mōns itself).
    const rank = line => line.line[0] === 'd' ? (line.own.includes(query) ? 0 : 1.5) : ({ e: 1, n: 2 })[line.line[0]];
    const forms = formsOf(query);
    // A word typed with a long vowel is Latin.
    const named = /[āēīōūȳ]/.test(typed.normalize('NFC').toLowerCase()) ? new Map() : namedBy(typed);
    const bases = [...new Set([...named.values()].map(hit => hit.base).filter(Boolean))];
    // Beside the entry found by another form of the word, those that have it in their headword: apple tree.
    const kin = query.includes(' ') || !bases.length ? null : new RegExp('(?:^| )(?:' + bases.map(escaped).join('|') + ')(?: |$)');
    const whole = new RegExp('(^|[^a-z0-9])' + escaped(query) + '($|[^a-z0-9])');
    const matching = data.items.filter(item => inScope(item) && (item.text.includes(query) || forms.has(item) || named.has(item) || (kin && kin.test(item.head))));
    matching.forEach(item => {
      item.close = false; item.cited = false; item.also = ''; item.glossed = false;
      item.named = named.get(item) || null;
      // An English word that is also a Latin form (transfer) is the English word on its own entry.
      item.form = item.named ? null : forms.get(item) || null;
      let led = false;
      item.matches = item.lines.filter(line => line.text.includes(query)).sort((a, b) => rank(a) - rank(b));
      const answer = item.lines.find(line => line.line[0] === 'd');
      const lead = line => { item.matches = [line, ...item.matches.filter(one => one !== line)]; };
      // A form of one of the record's terms leads with that term.
      if (item.form) {
        const term = item.lines.find(line => line.head && line.head === strict(item.form)) || item.lines.find(line => line.line[0] === 'd' && line.text.startsWith(fold(item.form)));
        if (term) { lead(term); led = true; }
      }
      const heading = item.heading.includes(query), relative = !item.text.includes(query) && !item.form;
      // A record's answer doesn't repeat its headword; a match on the headword finds the answer.
      // The record's own answer leads, even when another of its terms also matches (soap: sāpō
      // before sāpōnis quadrula, "a bar of soap").
      if ((heading || item.named || relative) && answer && !item.form) { lead(answer); led = true; }
      // The query is the headword of one of the record's terms, whole: that term leads. It is the
      // word as typed (tu is tū), or as typed by a reader who writes i for j and u for v (iam is
      // jam, uideo is videō); failing those, whatever folds to the same letters (tv and tū).
      const typedAs = line => line.head === written || (line.head && fold(line.head) === written);
      const word = item.lines.find(typedAs) || item.lines.find(line => line.head && fold(line.head) === query);
      if (word) { lead(word); item.form = null; }
      item.byWord = Boolean(word);
      const first = item.matches[0];
      const definition = first?.line[0] === 'd' && (led || first.own.includes(query));
      item.cited = first?.line[0] === 'd' && !definition;
      item.rank = definition && heading ? 1 : definition ? 2 : heading ? 3 : item.matches.length ? 4 : 5;
      // A term that has the query as a word of its own (mōns ignivomus) before one that has it only
      // inside a longer word (monstrous, in the gloss of immānis).
      if (item.rank === 2 && !led && !whole.test(first.own)) item.rank = 2.5;
      // The gloss is shown where it is what was found.
      item.glossed = definition && !heading && !item.named;
      if (relative && !item.named) item.rank = 3.2;
      // A name of the entry, whole: the headword (soap, or soap with a sense) before longer ones that
      // contain it (soap bubble), its other words just after it, and a form of either after those.
      if (item.named) {
        // A headword without a sense in brackets is the plain word: water before water (plants).
        item.rank = Math.min(item.rank, item.named.tier + (item.named.own && item.en.includes('(') ? 0.01 : 0));
        if (!item.named.own) {
          const key = item.named.base || nameKey(typed);
          item.also = item.others.find(name => nameKey(name) === key || looseKey(nameKey(name)) === looseKey(key)) || '';
        }
      } else if (!heading && !item.byWord && !item.form) {
        item.also = item.rank === 5 || (item.rank === 2 && !first.own.includes(query)) ? item.others.find(name => fold(name).includes(query)) || '' : '';
      }
      // A Latin form (piscinam) comes after the English headwords and before matches inside entries.
      if (item.form && item.rank > 1) item.rank = 1.5;
      // The Latin word itself ranks with the English headword itself: first where it is the record's
      // answer, then where it is one of the record's other words.
      // A word found only by reading a typed v as u (tv, tū) comes after the English word typed whole (TV).
      if (word) item.rank = Math.min(item.rank, (word === answer ? 0 : 0.5) + (typedAs(word) ? 0 : 0.6));
      if (latinFirst ? word && word === answer && typedAs(word) : item.named && item.named.own && item.named.tier === 0) item.rank -= 0.02;
      // The word itself (ship) before the entries that only have it inside a longer word (relationship, worship).
      item.whole = Boolean(item.form || item.named || relative) || whole.test(item.text);
    });
    matching.sort((a, b) => b.whole - a.whole || a.rank - b.rank || a.order - b.order);
    return { matching, bases, query, exact: [...named.values()].some(hit => !hit.base) };
  }

  // The parts of a phrase that the lexicon has: the longest names in it first (go to bed, in "time to
  // go to bed"), then its other telling words, each with its entries; a word it does not have is
  // read as the nearest spelling. Small words (where is the) are passed over.
  function partsOf(typed) {
    const words = plainWords(typed).split(' ').filter(Boolean), parts = [], used = words.map(() => false);
    for (let size = Math.min(6, words.length); size; size--) {
      const here = [];
      for (let at = 0; at + size <= words.length; at++) {
        const some = words.slice(at, at + size);
        if (used.slice(at, at + size).some(Boolean) || some.every(word => SMALL.has(word))) continue;
        if (size > 1 && /^(?:to|the|a|an)$/.test(some[0])) continue;
        let text = some.join(' '), tier = 9;
        const byName = [...namedBy(text)].filter(([item]) => inScope(item)).sort((a, b) => a[1].tier - b[1].tier || a[0].order - b[0].order);
        let hits = byName.map(([item]) => item);
        if (hits.length) tier = byName[0][1].tier;
        else if (size === 1) {
          hits = [...new Set([...(heads.get(fold(text)) || []), ...formsOf(fold(text)).keys()])].filter(inScope);
          if (!hits.length && ![...SMALL].some(small => small.length > 2 && distance(small, text, 1) <= 1)) {
            hits = closeTo(fold(text)).slice(0, 3);
            if (hits.length) text = hits[0].head;
          }
        }
        if (hits.length) here.push({ text, at, size, tier, hits });
      }
      // Of two names that overlap, the headword: go to bed before time to go.
      here.sort((a, b) => a.tier - b.tier || a.at - b.at).forEach(part => {
        if (used.slice(part.at, part.at + size).some(Boolean)) return;
        used.fill(true, part.at, part.at + size); parts.push(part);
      });
    }
    return parts.sort((a, b) => b.size - a.size || a.hits.length - b.hits.length || a.at - b.at);
  }
  // Nothing has the whole phrase: the entries and sentences that have all its telling words, and
  // then the entries of its parts, the first of each before the rest of any.
  function nearest(typed) {
    const parts = partsOf(typed), seen = new Set(), found = [];
    const add = (item, line) => { if (!seen.has(item)) { seen.add(item); found.push(offer(item, found.length, line)); } };
    const telling = plainWords(typed).split(' ').filter(word => !SMALL.has(word));
    if (telling.length > 1) {
      const tests = telling.map(word => new RegExp('(?:^|[^a-z])(?:' + [word, ...basesOf(word).map(one => one.base)].map(fold).map(escaped).join('|') + ')(?:$|[^a-z])'));
      const all = text => tests.every(test => test.test(text));
      const candidates = data.items.filter(item => inScope(item) && all(item.text));
      candidates.filter(item => item.names.some(all)).slice(0, 5).forEach(item => add(item));
      candidates.map(item => [item, item.lines.find(line => line.line[0] === 'e' && all(line.text))]).filter(([, line]) => line)
        .slice(0, 3).forEach(([item, line]) => add(item, line));
    }
    for (let i = 0; i < 6; i++) parts.forEach(part => { if (part.hits[i]) add(part.hits[i]); });
    return { found, parts };
  }

  const listed = words => words.map(word => `“${word}”`).join(', ').replace(/, (“[^“]*”)$/, words.length > 2 ? ', and $1' : ' and $1');

  // What the lexicon has no entry for, for src/missed.js: only where the builder loads it.   // {{missed}}
  const missed = words => document.dispatchEvent(new CustomEvent('lexicon-missed', { detail: { words, looked: LOOKED } }));   // {{missed}}
  function apply() {
    const typed = search.value.trim();
    remember(typed);
    if (!squeeze(fold(typed))) {
      rendered = null; current = null; drawn = 0; more.hidden = true; busy(false); show(false); list.replaceChildren();
      say(resting); empty.style.display = 'none'; delete results.dataset.for; tell('');
      missed('');   // {{missed}}
      return;
    }
    if (!data) {
      say('Loading the lexicon…'); busy(true);
      load().then(apply, () => { busy(false); say('The search could not load. Check the connection and try again.'); loading = null; });
      return;
    }
    busy(false);
    // What was typed, not only what it folds to: tu and tv are one search and two orders.
    if (typed + '|' + scope === rendered) return;
    rendered = typed + '|' + scope;
    const where = scope ? ' in ' + data.categories[scope] : '';
    const entries = n => `${n.toLocaleString('en')} ${n === 1 ? 'entry' : 'entries'}${where}`;
    // A question is searched for what it asks about, unless the lexicon has the question itself
    // (how do you say it in Latin?).
    let text = typed.replace(/[\s.,;:!?…]+$/, '') || typed, result = find(text), says = '', close = false;
    const wanted = result.exact ? '' : asked(text);
    if (wanted) {
      const again = find(wanted);
      if (again.matching.length || !result.matching.length) { result = again; text = wanted; }
    }
    let { matching, bases } = result, marks = [result.query, ...bases.map(fold)];
    const inside = matching.some(item => item.whole) ? matching.filter(item => !item.whole).length : 0;
    const phrase = plainWords(text).includes(' ');
    if (matching.length) {
      says = entries(matching.length - inside);
      if (bases.length && !phrase) says += ` for ${listed([text, ...bases.slice(0, 2)])}`;
      else if (wanted) says += ` for “${text}”`;
      // Only sentences have the phrase: the entries of its parts follow them.
      if (phrase && !inside && matching.every(item => item.rank >= 4)) {
        const had = new Set(matching);
        partsOf(text).forEach(part => part.hits.slice(0, 3).forEach(item => { if (!had.has(item)) { had.add(item); matching.push(offer(item, 6)); } }));
        says = entries(matching.length);
      }
    } else {
      // Nothing matches: a slip of the pen (pyjams), or a phrase the lexicon has only in parts.
      const near = phrase ? nearest(text) : { found: [], parts: [] };
      const unread = phrase && near.parts.reduce((n, part) => n + part.size, 0) < plainWords(text).split(' ').filter(word => !SMALL.has(word)).length;
      const alike = !phrase || unread || !near.found.length ? closeTo(fold(text)).map((item, i) => offer(item, i)) : [];
      close = true;
      if (alike.length) {
        matching = alike; marks = [];
        says = `No entry for “${text}”${where}. Close spellings:`;
      } else if (near.found.length) {
        near.found.forEach((item, i) => { item.rank = i; });
        matching = near.found; marks = near.parts.map(part => fold(part.text));
        says = `No entry for “${text}”${where}. Showing ${listed(near.parts.map(part => part.text))}.`;
      } else says = entries(0);
    }
    const cards = cardsOf(matching);
    current = { cards, firstInside: inside ? cards.findIndex(card => !card.items[0].whole) : -1, inside, close, typed, text, marks: marks.filter(mark => mark.length > 1 || marks.length === 1) }; drawn = 0;
    list.replaceChildren();
    draw();
    show(true);
    results.dataset.for = typed;
    say(says);
    emptyMessage.textContent = `No entry for “${text}”${where}.`;
    searchAll.hidden = !scope || matching.length > 0;
    empty.style.display = matching.length ? 'none' : 'block';
    missed(close && !scope ? text : '');   // {{missed}}
  }

  // The address follows the query, so that a search can be bookmarked or sent. While a word is
  // being typed the address is rewritten in place. A search the reader has looked at becomes a
  // step of its own in the browser's history when the next one begins, so that Back leads from
  // the second search to the first and not off the site (Jack, 19 November 2026: Back took him
  // to another website, where he expected the word he had searched for before). A search counts
  // as looked at when the page opened with it, when Enter is pressed, when its results are
  // clicked, or when it has stood for LOOKED milliseconds with something found. Typing on from it
  // (tow, towel) is the same search, not a new step. The rule and the number are Claude's, for
  // Jack to judge.
  const LOOKED = 1200;
  let timer, looking, held = (params.get('q') || '').trim(), looked = Boolean(held);
  function write(typed) {
    clearTimeout(timer);
    const next = new URLSearchParams();
    if (typed) next.set('q', typed);
    if (typed && scope && !page) next.set('cat', scope);
    const url = location.pathname + (next.toString() ? '?' + next : '');
    if (url !== location.pathname + location.search) {
      const step = looked && !fold(typed).startsWith(fold(held));
      history[step ? 'pushState' : 'replaceState'](null, '', url);
      looked = false;
    }
    held = typed;
    // Where "Search" in the navigation leads back to (src/nav.js): this search, for this visit.
    try {
      if (typed) sessionStorage.setItem('lexicon-last-search', (page ? `k/${page.dataset.category}.html` : 'index.html') + location.search);
      else sessionStorage.removeItem('lexicon-last-search');
    } catch {}
    clearTimeout(looking);
    if (!looked && typed) looking = setTimeout(look, LOOKED);
  }
  function look() {
    if (!data) looking = setTimeout(look, LOOKED);
    else if (current && !current.close && current.typed === held) looked = true;
  }
  function remember(typed) {
    clearTimeout(timer);
    timer = setTimeout(() => write(typed), 250);
  }
  // The reader has acted on the search as it stands: its address is written at once.
  function settle() {
    write(search.value.trim());
    clearTimeout(looking);
    looked = Boolean(held);
  }
  // Back or Forward between two searches made on this page: show the one the address names.
  addEventListener('popstate', () => {
    const now = new URLSearchParams(location.search);
    // The About link moves within the page: the text it leads to stays in view, not the search.
    if (location.hash === '#about' && (now.get('q') || '') === held) return;
    clearTimeout(timer); clearTimeout(looking);
    search.value = now.get('q') || '';
    if (!page) scope = now.get('cat') || '';
    held = search.value.trim(); looked = Boolean(held);
    rendered = null;
    apply();
  });
  results.addEventListener('click', settle, true);

  form.addEventListener('submit', event => { event.preventDefault(); apply(); settle(); });
  ['input', 'search'].forEach(event => search.addEventListener(event, apply));
  more.addEventListener('click', () => { if (current) draw(); });
  // The data is fetched as soon as the page is idle (or at the first focus, if that comes sooner),
  // unless the reader has asked the browser to save data; then it waits for the first search.
  const warm = () => { load().catch(() => { loading = null; }); };
  search.addEventListener('focus', warm, { once: true });
  if (!navigator.connection?.saveData) {
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 2000 }) : setTimeout(warm, 300));
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
  }
  search.addEventListener('keydown', event => { if (event.key === 'Escape') clear.click(); });
  clear.addEventListener('click', () => { search.value = ''; apply(); search.focus(); });
  searchAll.addEventListener('click', () => {
    if (page) { location.href = up + 'index.html?q=' + encodeURIComponent(search.value.trim()); return; }
    scope = ''; rendered = null; apply(); search.focus();
  });
  // The words offered under the front page's search are links that work by themselves; here they search in place.
  // The listener is the line's, since src/mine.js changes the links in it.
  document.querySelector('.try')?.addEventListener('click', event => {
    const typed = event.target.closest('a') && new URL(event.target.closest('a').href).searchParams.get('q');
    if (!typed || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    search.value = typed;
    apply(); settle();
  });
  // A change of display (macrons, j or i) redraws the results.
  document.addEventListener('lexicon-display', () => { rendered = null; apply(); });
  // The language may have been changed on another page before coming Back to this one.
  addEventListener('pageshow', event => { if (event.persisted) { readLanguage(); rendered = null; apply(); } });
  document.addEventListener('lexicon-lang', event => { latinFirst = event.detail === 'la'; rendered = null; apply(); });
  if (params.get('q')) { search.value = params.get('q'); apply(); }
})();
