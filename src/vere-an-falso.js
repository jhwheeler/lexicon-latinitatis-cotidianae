/* Vērē an falsō? (2 January 2027): an ancient author explains where a Latin word comes from; the reader says
   whether that is true, partly true, or false, and sees what is known. The game is Claude's proposal, which
   Jack took up. Its questions, answers, and explanations come from assets/vere-an-falso-data.js
   (window.lexiconVere), which the builder makes from data/etymologies/: nothing about a word is written here.
   Every Latin string of the interface below is Claude's wording, for Jack's review. */
(function () {
'use strict';
const QUESTIONS = (window.lexiconVere || { questions: [] }).questions;
const BY_ID = new Map(QUESTIONS.map(q => [q.id, q]));

const T = {
  la: { eyebrow: 'Unde dictum?', task: 'Rēctēne dīcit?', right: 'Vērē', partly: 'Ex parte', wrong: 'Falsō',
    partlyNote: 'Ex parte: verba cognāta sunt, sed aliter ac dīcit.', origin: 'Etymologia', entry: 'In lexicō aperī', next: 'Perge',
    yes: 'Rēctē jūdicāvistī.', no: 'Nōn ita est.', restart: 'Dēnuō incipe', restartSure: 'Iterum preme ut omnia dēleās', langH: 'Lingua',
    back: 'Omnēs lūdī', links: 'Ad lexicon', practice: 'Vocābulōrum exercitātiō', tally: (n, m) => `Rēctē: ${n} ex ${m}` },
  en: { eyebrow: 'Where does it come from?', task: 'Is he right?', right: 'True', partly: 'Partly', wrong: 'False',
    partlyNote: 'Partly: the words are related, but not as he says.', origin: 'Etymology', entry: 'Open in the lexicon', next: 'Next',
    yes: 'You judged rightly.', no: 'Not so.', restart: 'Start over', restartSure: 'Press again to clear all your progress', langH: 'Language',
    back: 'All games', links: 'To the lexicon', practice: 'Flash cards', tally: (n, m) => `Right: ${n} of ${m}` }
};

/* Everything stays on the device, each access inside try/catch: lexicon-vere holds how each question was
   last answered ({"terra-varro": "r"}, "w" wrongly), under the word's page and the author, never its place. */
const KEY = 'lexicon-vere', LANG = 'lexicon-practice-lang';
let progress = {};
try { progress = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
if (typeof progress !== 'object' || Array.isArray(progress)) progress = {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) {} }
let lang = 'en';
try { if (localStorage.getItem(LANG) === 'la') lang = 'la'; } catch (e) {}
const t = key => T[lang][key];
const el = id => document.getElementById(id);
const buttons = [...el('answers').querySelectorAll('button')];
const MARK = { good: 'M5 12.5l4.5 4.5L19 7.5', bad: 'M6 6l12 12M18 6L6 18' };
const markSVG = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MARK[k]}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

let current = null, chosen = '', sure = false;

/* One at random: first those not yet asked, then those last answered wrongly, then all. Never the same twice running. */
function pick() {
  const others = QUESTIONS.filter(q => q !== current);
  const pool = [others.filter(q => !progress[q.id]), others.filter(q => progress[q.id] === 'w'), others].find(list => list.length) || QUESTIONS;
  return pool[Math.floor(Math.random() * pool.length)];
}

function show(question) {
  current = question;
  chosen = '';
  el('word').textContent = question.word;
  el('author').textContent = question.author;
  el('claim').innerHTML = question.claim;
  el('quote').textContent = question.latin;
  el('cite').textContent = question.cite;
  el('reason').innerHTML = question.reason;
  el('origin').innerHTML = question.origin;
  el('sources').innerHTML = question.sources;
  el('entry').href = 'l/' + question.slug + '.html?ex=vere-an-falso&ad=' + question.id;
  try { history.replaceState(null, '', '#' + question.id); } catch (e) {}
  paint();
}

function paint() {
  const done = chosen !== '', good = chosen === current.answer;
  buttons.forEach(button => {
    button.disabled = done;
    button.className = !done ? '' : button.dataset.answer === current.answer ? 'right' : button.dataset.answer === chosen ? 'wrong' : '';
  });
  el('partly-note').hidden = done;
  el('solution').hidden = !done;
  el('message').className = 'message' + (done ? good ? ' good' : ' bad' : '');
  el('message').innerHTML = done ? `<span class="v">${markSVG(good ? 'good' : 'bad')}${t(good ? 'yes' : 'no')}</span>` : '';
  el('tally').textContent = t('tally')(QUESTIONS.filter(q => progress[q.id] === 'r').length, QUESTIONS.length);
}

buttons.forEach(button => button.addEventListener('click', () => {
  if (chosen) return;
  chosen = button.dataset.answer;
  progress[current.id] = chosen === current.answer ? 'r' : 'w';
  save();
  paint();
  el('next').focus({ preventScroll: true });
}));
el('next').addEventListener('click', () => { show(pick()); window.scrollTo({ top: 0 }); buttons[0].focus({ preventScroll: true }); });

const $restart = el('restart');
$restart.addEventListener('click', () => {
  if (!sure) { sure = true; $restart.textContent = t('restartSure'); return; }
  sure = false;
  progress = {};
  try { localStorage.removeItem(KEY); } catch (e) {}
  $restart.textContent = t('restart');
  show(pick());
});
$restart.addEventListener('blur', () => { if (sure) { sure = false; $restart.textContent = t('restart'); } });

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); node.lang = lang; });
  el('back').setAttribute('aria-label', t('back'));
  el('back').title = t('back');
  el('links').setAttribute('aria-label', t('links'));
  el('lang').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (sure) $restart.textContent = t('restartSure');
  if (current) paint();
}
el('lang').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang;
  try { localStorage.setItem(LANG, lang); } catch (e) {}
  applyLang();
}));
window.addEventListener('hashchange', () => { const q = BY_ID.get(location.hash.slice(1)); if (q && q !== current) show(q); });

if (QUESTIONS.length) show(BY_ID.get(location.hash.slice(1)) || pick());
applyLang();
})();
