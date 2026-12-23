// The filter of a page of quotations (loci/): a field that keeps the quotations with every word typed,
// and a switch that keeps the lines for small children. The switch is remembered on the device under
// lexicon-loci-child. Without scripts neither is shown, and every quotation is (scripts/loci.py).
(() => {
  'use strict';
  const main = document.querySelector('.quotations');
  const field = document.getElementById('lq-q');
  if (!main || !field) return;
  const KEY = 'lexicon-loci-child';
  const switched = document.getElementById('lq-child'), clear = document.getElementById('lq-clear');
  const count = document.getElementById('lq-count'), none = document.getElementById('lq-none');

  // As the lexicon's search folds: no macrons or other marks, j as i, v as u. A word typed is found at
  // the beginning of a word, in the Latin or in the note.
  const fold = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i').replace(/v/g, 'u');
  const words = text => fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const rows = [...main.querySelectorAll('.lq')];
  const sections = [...main.querySelectorAll('.lq-sec')];
  let texts = null;      // read when the first letter is typed
  const read = () => rows.map(row => ' ' + words([...row.querySelectorAll('.la, .lq-use')].map(part => part.textContent).join(' ')).join(' '));

  let child = false;
  try { child = Boolean(switched) && localStorage.getItem(KEY) === '1'; } catch {}

  // A quotation that a link leads to is shown whatever the switch says, until something is typed or switched.
  const aimed = () => { try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return null; } };

  function apply(target = null) {
    const typed = words(field.value);
    if (typed.length && !texts) texts = read();
    let shown = 0;
    rows.forEach((row, n) => {
      row.hidden = row !== target && ((child && !('child' in row.dataset)) || !typed.every(word => texts[n].includes(' ' + word)));
      if (!row.hidden) shown++;
    });
    const narrowed = child || typed.length > 0;
    main.classList.toggle('narrowed', narrowed);      // the notes between the quotations stand aside (the stylesheet)
    sections.forEach(section => { section.hidden = narrowed && !section.querySelector('.lq:not([hidden])'); });
    if (switched) switched.setAttribute('aria-pressed', String(child));
    count.textContent = shown === rows.length ? `${rows.length.toLocaleString('en')} quotations` : `${shown.toLocaleString('en')} of ${rows.length.toLocaleString('en')} quotations`;
    none.hidden = shown > 0;
  }

  const follow = () => {
    const target = aimed();
    const row = target && target.closest('.lq'), section = target && target.closest('.lq-sec');
    if (!row && !(section && section.hidden)) return;
    // A link to a section that the filter has put away takes the filter off.
    if (!row) { child = false; field.value = ''; }
    apply(row);
    target.scrollIntoView();
  };

  field.addEventListener('input', () => apply());
  field.form.addEventListener('submit', event => { event.preventDefault(); field.blur(); });
  clear.addEventListener('click', () => { field.value = ''; apply(); field.focus(); });
  if (switched) switched.addEventListener('click', () => {
    child = !child;
    try { if (child) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch {}
    apply();
  });
  addEventListener('hashchange', follow);
  if (child || field.value) apply();
  if (location.hash) follow();
})();
