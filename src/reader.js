// Read a Latin text (reader.html; 28 December 2026). The text is read here, on the device, and sent nowhere.
// The words, their stems, and the endings come from assets/reader-data.js (scripts/reader.py), folded as the
// search folds: no macrons, j as i, v as u. What form a word stands in is read from the table of forms on the
// word's own page (scripts/paradigms.py), so that there is one set of rules and not two. The design and every
// string are Claude's, for Jack's review.
(() => {
  const $ = id => document.getElementById(id);
  const root = $('reader');
  if (!root) return;
  root.hidden = false;
  const KEY = 'lexicon-reader';           // the last text, kept on the device
  const MOST = 4;                         // how many words a form is offered as, the likeliest first
  const EXAMPLE = 'Vīvāmus, mea Lesbia, atque amēmus,\nrūmōrēsque senum sevēriōrum\nomnēs ūnius aestimēmus assis!\nsōlēs occidere et redīre possunt:\nnōbīs cum semel occidit brevis lūx,\nnox est perpetua ūna dormienda.';
  const WORD = /\p{L}[\p{L}\p{M}]*/gu;
  const fold = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i').replace(/v/g, 'u');
  const marked = text => text.normalize('NFC').toLowerCase().replace(/j/g, 'i').replace(/v/g, 'u');
  const el = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children); return node; };

  let index = null, loading = null;
  const load = () => loading ||= new Promise((resolve, reject) => {
    const script = el('script', { src: 'assets/reader-data.js', onload: resolve, onerror: () => { loading = null; script.remove(); reject(new Error('no data')); } });
    document.head.append(script);
  }).then(() => {
    const words = [], heads = new Map(), stems = new Map(), endings = new Map();
    const add = (map, key, value) => { const list = map.get(key); if (list) list.push(value); else map.set(key, [value]); };
    for (const line of window.readerData.words.split('\n')) {
      const [head, slug, forms, means, count, own, other] = line.split('|');
      const word = { head, slug: slug || head.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), forms: forms || head, means, count: +count };
      words.push(word);
      add(heads, fold(head), [word, true]);
      for (const form of other ? other.split(' ') : []) add(heads, form, [word, false]);
      for (const stem of own ? own.split(' ') : []) add(stems, stem, word);
    }
    for (const [cls, list] of Object.entries(window.readerData.endings)) for (const ending of list.split(' ')) add(endings, ending === '-' ? '' : ending, cls);
    index = { heads, stems, endings };
  });

  // The words a form may be of. A headword itself comes first, then the commoner word.
  function whole(form) {
    const found = new Map();
    for (const [word, itself] of index.heads.get(form) || []) found.set(word, Math.max(found.get(word) || 0, itself ? 2 : 1));
    for (let cut = form.length; cut >= 0; cut--) {
      for (const cls of index.endings.get(form.slice(cut)) || []) {
        for (const word of index.stems.get(cls + ':' + form.slice(0, cut)) || []) if (!found.has(word)) found.set(word, 1);
      }
    }
    const weight = ([word, rank]) => word.count * (rank === 2 ? 3 : 1);
    return [...found].sort((a, b) => weight(b) - weight(a) || b[1] - a[1]).map(([word]) => word);
  }
  const known = new Map();
  function lookUp(text) {
    const form = fold(text);
    if (!known.has(form)) {
      let words = whole(form), tail = '';
      if (!words.length) {
        for (const enclitic of ['que', 'ne', 'ue']) {
          if (form.length > enclitic.length + 1 && form.endsWith(enclitic) && (words = whole(form.slice(0, -enclitic.length))).length) { tail = enclitic; break; }
        }
      }
      known.set(form, { words, tail });
    }
    return known.get(form);
  }

  // Which cells of a word's table are the form: [the form as it is written there, what it is], or nothing
  // where the page cannot be had (no connection, and not saved).
  const pages = new Map();
  const pageOf = slug => {
    if (!pages.has(slug)) {
      pages.set(slug, fetch(`l/${slug}.html`).then(answer => answer.ok ? answer.text() : Promise.reject(new Error(String(answer.status))))
        .then(html => new DOMParser().parseFromString(html, 'text/html')).catch(() => { pages.delete(slug); return null; }));
    }
    return pages.get(slug);
  };
  const NAMES = { 'Nom.': 'nominative', 'Gen.': 'genitive', 'Dat.': 'dative', 'Acc.': 'accusative', 'Abl.': 'ablative', 'Voc.': 'vocative', 'Loc.': 'locative',
                  'Masc.': 'masculine', 'Fem.': 'feminine', 'Neut.': 'neuter', 1: 'first person', 2: 'second person', 3: 'third person' };
  function formsIn(page, text, tail) {
    if (!page || !page.querySelector('.paradigm')) return null;
    const typed = text.normalize('NFC').slice(0, tail ? -tail.length : undefined);
    const strict = /[āēīōūȳĀĒĪŌŪȲ]/.test(typed);
    const same = strict ? cell => marked(cell) === marked(typed) : cell => fold(cell) === fold(typed);
    const out = new Map();
    for (const cell of page.querySelectorAll('.paradigm td[lang]')) {
      const hit = cell.textContent.split(', ').find(item => same(item.trim()));
      if (!hit) continue;
      const row = cell.parentElement, table = cell.closest('table');
      const caption = table.querySelector('caption')?.textContent || '';
      const group = cell.closest('.pg')?.querySelector('summary').textContent || '';
      const column = [...row.children].indexOf(cell);
      const label = row.querySelector('th').textContent, top = table.querySelector('th[scope="col"]') && table.rows[0].children[column]?.textContent;
      let said;
      if (/indicative|subjunctive/i.test(group)) {
        said = `${NAMES[label]} ${column === 2 ? 'plural' : 'singular'}, ${caption.toLowerCase()} ${group.toLowerCase()}`;
      } else if (!NAMES[label]) {
        said = [label, caption].filter(Boolean).join(' ').toLowerCase().replace('infinitives', 'infinitive').replace('participles', 'participle').replace('gerund and gerundive', '').trim();
      } else {
        const number = /^(Singular|Plural)$/.test(caption) ? caption : /^(Singular|Plural)$/.test(top) ? top : '';
        const gender = !cell.colSpan || cell.colSpan === 1 ? NAMES[top] : '';
        said = [NAMES[label], number, gender].filter(Boolean).join(' ').toLowerCase();
      }
      const list = out.get(hit.trim()) || out.set(hit.trim(), []).get(hit.trim());
      if (!list.includes(said)) list.push(said);
    }
    return out;
  }
  // "nominative singular masculine, nominative singular neuter" is said once, with both genders.
  function joined(list) {
    const groups = new Map();
    for (const said of list) {
      const found = /^(.*?) (masculine|feminine|neuter)$/.exec(said);
      const key = found ? found[1] : said;
      groups.set(key, [...(groups.get(key) || []), ...(found ? [found[2]] : [])]);
    }
    return [...groups].map(([key, genders]) => genders.length ? `${key} (${genders.join(', ')})` : key).join('; or ');
  }

  const card = $('rd-card');
  let chosen = null, turn = 0;
  function close() {
    card.hidden = true;
    chosen?.removeAttribute('aria-current');
    chosen?.focus({ preventScroll: true });
    chosen = null;
  }
  async function open(link) {
    const mine = ++turn, text = link.dataset.word, { words, tail } = lookUp(text);
    chosen?.removeAttribute('aria-current');
    chosen = link;
    link.setAttribute('aria-current', 'true');
    const offered = words.slice(0, MOST);
    const items = offered.map(word => {
      const line = el('p', { className: 'rd-form' });
      const item = el('li', {}, el('p', { className: 'rd-head' }, el('a', { href: `l/${word.slug}.html`, lang: 'la', textContent: word.forms })), el('p', { className: 'rd-means', textContent: word.means }), line);
      return { word, line, item };
    });
    const list = el('ul', {}, ...items.map(({ item }) => item));
    const shut = el('button', { type: 'button', className: 'rd-close', textContent: 'Close' });
    shut.addEventListener('click', close);
    card.replaceChildren(el('div', { className: 'rd-top' }, el('b', { lang: 'la', textContent: text }), shut), list);
    if (tail) card.append(el('p', { className: 'rd-tail' }, 'With ', el('span', { lang: 'la', textContent: '-' + { que: 'que', ne: 'ne', ue: 've' }[tail] }), { que: ', “and”.', ne: ', which asks a question.', ue: ', “or”.' }[tail]));
    card.hidden = false;
    // The card must not cover the word that was tapped.
    const under = link.getBoundingClientRect().bottom - card.getBoundingClientRect().top + 12;
    if (under > 0) scrollBy({ top: under, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const found = await Promise.all(items.map(({ word }) => pageOf(word.slug).then(page => formsIn(page, text, tail))));
    if (mine !== turn) return;
    const fits = found.map(forms => forms?.size > 0);
    items.forEach(({ line, item }, n) => {
      if (fits[n]) {
        line.replaceChildren(...[...found[n]].flatMap(([form, list], i) => [i ? '; ' : '', el('span', { lang: 'la', textContent: form }), ': ' + joined(list)]));
      }
      // A word whose table has the form comes before one that only looks as if it had.
      if (fits.some(Boolean) && !fits[n]) { list.append(item); if (found[n]) item.classList.add('rd-less'); }
    });
  }

  const status = text => { $('rd-status').textContent = text; };
  function draw(text) {
    const box = $('rd-text');
    box.replaceChildren();
    let unknown = 0, count = 0;
    for (const paragraph of text.replace(/\r/g, '').split(/\n{2,}/)) {
      const p = el('p');
      let at = 0;
      for (const match of paragraph.matchAll(WORD)) {
        p.append(paragraph.slice(at, match.index));
        at = match.index + match[0].length;
        count++;
        const { words } = lookUp(match[0]);
        if (!words.length) { unknown++; p.append(match[0]); continue; }
        const link = el('a', { href: `l/${words[0].slug}.html`, textContent: match[0] });
        link.dataset.word = match[0];
        p.append(link);
      }
      p.append(paragraph.slice(at));
      box.append(p);
    }
    return { unknown, count };
  }
  function show(reading) {
    $('rd-form').hidden = reading;
    $('rd-text').hidden = $('rd-after').hidden = !reading;
    if (!reading) { card.hidden = true; chosen = null; }
  }
  async function read() {
    const text = $('rd-in').value.trim();
    if (!text) { status('Put a text in the field first.'); $('rd-in').focus(); return; }
    status('Loading the words…');
    try { await load(); } catch { status('The words could not be fetched. Try again with a connection.'); return; }
    const { unknown, count } = draw(text);
    if (unknown === count) { status('None of these words is in the lexicon.'); return; }
    status('');
    try { localStorage.setItem(KEY, text); } catch {}
    show(true);
    $('rd-text').querySelector('a')?.focus({ preventScroll: true });
  }
  $('rd-form').addEventListener('submit', event => { event.preventDefault(); read(); });
  $('rd-example').addEventListener('click', () => { $('rd-in').value = EXAMPLE; read(); });
  $('rd-edit').addEventListener('click', () => { show(false); $('rd-in').focus(); });
  $('rd-text').addEventListener('click', event => {
    const link = event.target.closest('a[data-word]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    event.preventDefault();
    if (link === chosen) close(); else open(link);
  });
  addEventListener('keydown', event => { if (event.key === 'Escape' && !card.hidden) close(); });
  try { $('rd-in').value = localStorage.getItem(KEY) || ''; } catch {}
  (window.requestIdleCallback || (work => setTimeout(work, 400)))(() => load().catch(() => {}));
})();
