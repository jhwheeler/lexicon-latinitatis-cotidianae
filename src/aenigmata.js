/* Aenigmata (29 November 2026): the riddles of Symphosius, one at a time; the reader guesses the word and
   types it. The riddles come from assets/aenigmata-data.js (window.lexiconAenigmata), written by the
   builder from data/aenigmata.json. Every Latin string of the interface below is Claude's wording, for
   Jack's review, except those reused from strings he knows: "Probā", "Ostende", "Perge", "Apicēs",
   "Apicēs exigere", "Optiōnēs", "Lingua", "Ad exercitātiōnem", and "Vocābulōrum exercitātiō" (the gap
   games and the clock), and "In lexicō aperī" and "Iterum temptā", which he approved on his own page.
   An answer is judged as the gap games judge a gap (norm, strip, judge in src/lacunae.html): a word typed
   without macrons is right and is shown with them, unless "require macrons" is on; j is read as i and v
   as u, capitals as small letters; what the reader typed is never silently replaced. The nominative is
   asked for: anything typed after a comma (the genitive, the gender) is not judged. */
(function () {
'use strict';
const DATA = window.lexiconAenigmata || { riddles: [], sources: [] };
const RIDDLES = DATA.riddles;
const BY_N = new Map(RIDDLES.map(r => [r.n, r]));

const T = {
  la: { task: 'Quid sum?', answerLabel: 'Respōnsum', check: 'Probā', hint: 'Indicium', reveal: 'Ostende', next: 'Perge',
    again: 'Iterum temptā', keys: 'Apicēs', keysLabel: 'Vōcālēs apice notātae', english: 'Anglicē', translation: 'Sententia',
    note: 'Nota', entry: 'In lexicō aperī', listH: 'Omnia aenigmata', optH: 'Optiōnēs', strict: 'Apicēs exigere',
    restart: 'Dēnuō incipe', restartSure: 'Iterum preme ut omnia dēleās', langH: 'Lingua', sources: 'Fontēs',
    back: 'Omnēs lūdī', links: 'Ad lexicon', practice: 'Vocābulōrum exercitātiō',
    eyebrow: n => 'Aenigma ' + roman(n), tally: (n, m) => `Solūta: ${n} ex ${m}`,
    right: 'Rēctē!', wrong: 'Nōndum. Iterum temptā.', apex: 'Verbum rēctum est, apicēs dēsunt.',
    shownMsg: 'Respōnsum ostēnsum est.', allDone: 'Omnia aenigmata solūta sunt.', lastOne: 'Hoc ūnum restat.', hint1: 'Prīma littera.', hint2: 'Prīma littera et numerus litterārum.',
    solved: 'solūtum', shown: 'ostēnsum', open: 'nōndum solūtum', item: n => 'Aenigma ' + roman(n) },
  en: { task: 'What am I?', answerLabel: 'Answer', check: 'Check', hint: 'Hint', reveal: 'Show', next: 'Next riddle',
    again: 'Try again', keys: 'Macrons', keysLabel: 'Letters with macrons', english: 'In English', translation: 'Translation',
    note: 'Note', entry: 'Open in the lexicon', listH: 'All the riddles', optH: 'Options', strict: 'Require macrons',
    restart: 'Start over', restartSure: 'Press again to clear all your progress', langH: 'Language', sources: 'Text',
    back: 'All games', links: 'To the lexicon', practice: 'Flash cards',
    eyebrow: n => 'Riddle ' + roman(n), tally: (n, m) => `Solved: ${n} of ${m}`,
    right: 'Right!', wrong: 'Not yet. Try again.', apex: 'The word is right; the macrons are missing.',
    shownMsg: 'The answer is shown.', allDone: 'Every riddle is solved.', lastOne: 'This is the only one left.', hint1: 'The first letter.', hint2: 'The first letter and the number of letters.',
    solved: 'solved', shown: 'shown', open: 'not yet solved', item: n => 'Riddle ' + roman(n) }
};

function roman(n) {
  const table = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [value, letters] of table) while (n >= value) { out += letters; n -= value; }
  return out;
}

/* Judging, as the gap games judge. */
function norm(s) {
  return s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim().replace(/j/g, 'i').replace(/v/g, 'u');
}
function strip(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
}
function head(form) { return form.split(',')[0].trim(); }
function answers(r) { return [head(r.answer)].concat(r.accept.map(head)); }
/* {state: 'empty' | 'right' | 'apex' | 'wrong', form} */
function judge(r, value, strict) {
  const v = norm(head(value)).replace(/[.!?]+$/, '');
  if (!v) return { state: 'empty' };
  const forms = answers(r);
  const exact = forms.findIndex(f => norm(f) === v);
  if (exact >= 0) return { state: 'right', form: forms[exact] };
  const bare = forms.findIndex(f => strip(norm(f)) === strip(v));
  if (bare >= 0) return strict ? { state: 'apex' } : { state: 'right', form: forms[bare] };
  return { state: 'wrong' };
}

/* Everything stays on the device, each access inside try/catch: lexicon-aenigmata holds what was done
   with each riddle ({"16": "s"} solved, "h" shown), lexicon-aenigmata-strict the switch; the language is
   the practice page's (lexicon-practice-lang). */
const KEY = 'lexicon-aenigmata', STRICT = 'lexicon-aenigmata-strict', LANG = 'lexicon-practice-lang';
function read(key, fallback) {
  try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
let progress = read(KEY, {});
if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};
let lang = 'en';   // on a first visit; Latin is a remembered choice (22 December 2026)
try { if (localStorage.getItem(LANG) === 'la') lang = 'la'; } catch (e) {}
const t = k => T[lang][k];

const el = id => document.getElementById(id);
const $verse = el('verse'), $answer = el('answer'), $msg = el('message'), $pattern = el('pattern'), $was = el('was'),
      $check = el('check'), $hint = el('hint'), $reveal = el('reveal'), $next = el('next'), $again = el('again'),
      $solution = el('solution'), $list = el('list'), $strict = el('opt-strict'), $restart = el('restart');

const MARK = { good: 'M5 12.5l4.5 4.5L19 7.5', bad: 'M6 6l12 12M18 6L6 18', apex: 'M5 12h14', shown: 'M6 12h12' };
const markSVG = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MARK[k]}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

let current = null;      // the riddle on the screen
let view = 'open';       // 'open', 'right', or 'shown'
let hints = 0;           // how many hints were given for the riddle on the screen
let msg = { key: '', kind: '' };

/* The riddles not yet solved come first, in the edition's order (Claude's choice): Perge goes to the next
   one after this that is neither solved nor shown; when none is left, to the next that was only shown,
   which is asked again; and when every riddle is solved it stays, and the page says so (the pages
   checker, 29 November 2026: Perge had gone silently to a riddle already solved). */
function nextAfter(n) {
  const after = RIDDLES.filter(r => r.n > n).concat(RIDDLES.filter(r => r.n <= n));
  return after.find(r => !progress[r.n] && r.n !== n) || after.find(r => progress[r.n] === 'h' && r.n !== n) || null;
}
function firstOpen() { return RIDDLES.find(r => !progress[r.n]) || RIDDLES.find(r => progress[r.n] === 'h') || RIDDLES[0]; }
function goOn() {
  const r = nextAfter(current.n);
  if (!r) { const all = progress[current.n] === 's'; setMessage(all ? 'allDone' : 'lastOne', all ? 'good' : ''); $next.hidden = true; return false; }
  show(r, progress[r.n] === 'h');
  return true;
}

/* Every word of the lines is a link to its page, before the riddle is answered as after (Jack, 3 December
   2026: "Velim ut omnia verba in aenigmatīs vincula sint"): a word looked up while guessing is the point
   of the game. Until then no word was linked before the answer, lest a page give it away; the builder's
   check found no word whose page lists the answer's entry or its family. */
function drawLines(r) {
  $verse.textContent = '';
  r.lines.forEach(pieces => {
    const p = document.createElement('p');
    pieces.forEach(piece => {
      if (typeof piece === 'string') { p.appendChild(document.createTextNode(piece)); return; }
      const a = document.createElement('a');
      a.href = 'l/' + piece[1] + '.html?ex=aenigmata&ad=' + r.n;
      a.textContent = piece[0];
      p.appendChild(a);
    });
    $verse.appendChild(p);
  });
}

function show(r, fresh) {
  current = r;
  hints = 0;
  $was.hidden = true;
  $was.textContent = '';
  $pattern.textContent = '';
  $answer.value = '';
  $answer.readOnly = false;
  $answer.lang = '';
  $answer.className = '';
  setMessage('', '');
  const done = progress[r.n];
  view = fresh || !done ? 'open' : done === 's' ? 'right' : 'shown';
  if (view !== 'open') {
    $answer.value = head(r.answer);
    $answer.readOnly = true;
    $answer.lang = 'la';
    $answer.className = view;
  }
  el('eyebrow').textContent = T.la.eyebrow(r.n);
  drawLines(r);
  paint();
  drawList();
  try { history.replaceState(null, '', '#' + r.n); } catch (e) {}
}

function paint() {
  const r = current;
  const open = view === 'open';
  $check.hidden = $hint.hidden = $reveal.hidden = !open;
  el('keys').hidden = !open;
  $next.hidden = $again.hidden = open;
  $solution.hidden = open;
  if (!open) {
    el('sol-title').textContent = r.title;
    el('sol-form').textContent = r.answer;
    el('sol-en').textContent = r.english;
    el('sol-tr').textContent = r.translation;
    el('sol-note').replaceChildren(...(r.note || '').split(/\*([^*]+)\*/).map((s, i) => { if (!(i % 2)) return document.createTextNode(s); const e = document.createElement('i'); e.lang = 'la'; e.textContent = s; return e; }));
    el('sol-note-p').hidden = !r.note;
    el('entry').hidden = !r.record;
    if (r.record) el('entry').href = 'c/' + r.record + '.html?ex=aenigmata&ad=' + r.n;
  }
  el('tally').textContent = t('tally')(RIDDLES.filter(x => progress[x.n] === 's').length, RIDDLES.length);
}

function paintMessage() {
  $msg.className = 'message' + (msg.kind ? ' ' + msg.kind : '');
  $msg.textContent = '';
  if (!msg.key) return;
  const span = document.createElement('span');
  span.className = 'v';
  if (MARK[msg.kind]) span.innerHTML = markSVG(msg.kind);
  span.appendChild(document.createTextNode(t(msg.key)));
  $msg.appendChild(span);
}
function setMessage(key, kind) { msg = { key, kind }; paintMessage(); }

function drawList() {
  $list.textContent = '';
  RIDDLES.forEach(r => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.n = r.n;
    const done = progress[r.n];
    b.className = done === 's' ? 'solved' : done === 'h' ? 'shown' : '';
    if (current && current.n === r.n) b.setAttribute('aria-current', 'true');
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = roman(r.n);
    const what = document.createElement('span');
    what.className = 'what';
    if (done === 's') what.textContent = r.title;     // only a solved riddle gives its answer away
    const mark = document.createElement('span');
    mark.className = 'mark';
    if (done) mark.innerHTML = markSVG(done === 's' ? 'good' : 'shown');
    b.setAttribute('aria-label', t('item')(r.n) + ', ' + (done === 's' ? r.title + ', ' + t('solved') : done === 'h' ? t('shown') : t('open')));
    b.append(num, mark, what);
    b.addEventListener('click', () => { show(r); el('eyebrow').scrollIntoView({ block: 'center' }); });
    li.appendChild(b);
    $list.appendChild(li);
  });
}

function mark(n, value) {
  if (value === 'h' && progress[n] === 's') return;
  progress[n] = value;
  write(KEY, progress);
}

function check() {
  if (view !== 'open') return;
  const res = judge(current, $answer.value, $strict.checked);
  $answer.classList.remove('wrong', 'apex', 'fresh');
  if (res.state === 'empty') { setMessage('', ''); return; }
  if (res.state === 'right') {
    $answer.value = res.form;
    finish('right');
    return;
  }
  void $answer.offsetWidth;
  $answer.classList.add(res.state, 'fresh');
  setMessage(res.state === 'apex' ? 'apex' : 'wrong', res.state === 'apex' ? 'apex' : 'bad');
}

function finish(how) {
  view = how;
  mark(current.n, how === 'right' ? 's' : 'h');
  $answer.readOnly = true;
  $answer.lang = 'la';
  $answer.className = how;
  $pattern.textContent = '';
  drawLines(current);
  setMessage(how === 'right' ? 'right' : 'shownMsg', how === 'right' ? 'good' : '');
  paint();
  drawList();
  $next.focus({ preventScroll: true });
}

/* "Adjuvā": first the first letter of each word, then the number of letters too. */
function hint() {
  if (view !== 'open') return;
  hints = Math.min(hints + 1, 2);
  const words = head(current.answer).split(' ');
  $pattern.textContent = words.map(w => w[0].toUpperCase() + (hints > 1 ? ' _'.repeat(strip(w).length - 1) : '…')).join('   ');
  setMessage(hints > 1 ? 'hint2' : 'hint1', '');
}

/* "Ostende" judges what was typed first: a right answer stays the reader's own; a wrong one is kept,
   struck through, under the answer shown in its place. */
function reveal() {
  if (view !== 'open') return;
  const typed = $answer.value.trim();
  if (typed) {
    const res = judge(current, typed, $strict.checked);
    if (res.state === 'right') { $answer.value = res.form; finish('right'); return; }
    $was.textContent = typed;
    $was.hidden = false;
  }
  $answer.value = head(current.answer);
  finish('shown');
}

$check.addEventListener('click', check);
$hint.addEventListener('click', hint);
$reveal.addEventListener('click', reveal);
$next.addEventListener('click', () => { if (goOn()) { window.scrollTo({ top: 0 }); $answer.focus({ preventScroll: true }); } });
$again.addEventListener('click', () => { show(current, true); $answer.focus(); });
$answer.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
$answer.addEventListener('input', () => $answer.classList.remove('wrong', 'apex', 'fresh'));

/* The macron keys write into the field without taking the focus from it, so a phone's keyboard stays open. */
let lastPos = null;
$answer.addEventListener('blur', () => { lastPos = $answer.selectionStart; });
el('keys').addEventListener('pointerdown', e => { if (e.target.closest('button')) e.preventDefault(); });
el('keys').addEventListener('click', e => {
  const ch = e.target.dataset && e.target.dataset.ch;
  if (!ch || $answer.readOnly) return;
  const pos = document.activeElement === $answer ? $answer.selectionStart : (lastPos ?? $answer.value.length);
  $answer.value = $answer.value.slice(0, pos) + ch + $answer.value.slice(document.activeElement === $answer ? $answer.selectionEnd : pos);
  $answer.dispatchEvent(new Event('input', { bubbles: true }));
  $answer.focus();
  $answer.setSelectionRange(pos + ch.length, pos + ch.length);
  lastPos = pos + ch.length;
});

$strict.checked = read(STRICT, false) === true;
$strict.addEventListener('change', () => write(STRICT, $strict.checked));

/* Start over clears the progress after a second press, so that one slip of the thumb loses nothing. */
let sure = false;
$restart.addEventListener('click', () => {
  if (!sure) { sure = true; $restart.textContent = t('restartSure'); return; }
  sure = false;
  progress = {};
  try { localStorage.removeItem(KEY); } catch (e) {}
  $restart.textContent = t('restart');
  show(RIDDLES[0], true);
});
$restart.addEventListener('blur', () => { if (sure) { sure = false; $restart.textContent = t('restart'); } });

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); node.lang = lang; });
  el('keys').setAttribute('aria-label', t('keysLabel'));
  el('back').setAttribute('aria-label', t('back'));
  el('back').title = t('back');
  el('links').setAttribute('aria-label', t('links'));
  el('lang').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (sure) $restart.textContent = t('restartSure');
  if (current) { paint(); drawList(); }
  paintMessage();
}
el('lang').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  lang = b.dataset.lang;
  try { localStorage.setItem(LANG, lang); } catch (e) {}
  applyLang();
}));

el('sources-text').textContent = DATA.sources.join('; ') + '.';

function fromHash() {
  const n = parseInt((location.hash || '').slice(1), 10);
  return BY_N.get(n) || null;
}
window.addEventListener('hashchange', () => {
  const r = fromHash();
  if (r && (!current || r.n !== current.n)) show(r);
});

if (RIDDLES.length) { const first = fromHash() || firstOpen(); show(first, !location.hash && progress[first.n] === 'h'); }
applyLang();
})();
