(() => {
  // Missed searches (Jack, 24 December 2026: "Quod ad quaesīta irrita pertinet, hoc quoque facere volō"):
  // the words of a search on the front page that found no entry are sent to the lexicon's own Worker
  // (worker/), which counts them, so that the editor knows what is wanting. This is sent without a
  // button, so it says so where it happens, with the way to stop it, and it sends nothing else: no page,
  // no language, no name for the device. The builder puts this file on the site only where the
  // corrections have an endpoint (CORRECTIONS_ENDPOINT in scripts/build.py), and loads it on two pages:
  // the front page, and review.html, where it is explained (there it only draws the setting).
  //
  // What is sent, and when. src/search.js says what was missed by the event "lexicon-missed": the words, or
  // none once something else is searched for. They are sent only when
  // - the reader typed them here: never a search that came with the address (?q=…), from a link, a bookmark,
  //   or another site's page, and never inside another page's frame;
  // - he has finished: he pressed Enter or left the field, and the same search then stood as long as
  //   search.js counts for its own history (LOOKED). A pause is not the end of a word, so however long the
  //   field stands still while he is in it, nothing is sent: never while a word is being typed;
  // - on a device that has not seen it before, the notice stood in view for NOTICE and was not declined;
  // - they are a word or a phrase (wordsOf) of WORDS_MAX words at most;
  // and then once from a device; never offline, and never kept for later. A search in one category is not
  // sent: the lexicon may have it. The wording in both languages, and the numbers, are Claude's, for Jack's
  // review; the two below are provisional until he rules on them.
  const NOTICE = 10000;   // how long the first notice stands before the first search is sent; 0: sent at once
  const WORDS_MAX = 5;    // a search of more words is not sent; Infinity: whatever its length.
                          // `privacy` in src/review.js says the number ("five", "quīnque"), and that the notice comes first
  const ENDPOINT = '{{endpoint}}';
  const KEY = 'lexicon-missed', LANG = 'lexicon-practice-lang';   // KEY: { off, told: the notice was seen, sent: [words, the latest last] }
  const SENT_MAX = 300, PATIENCE = 15000, TICK = 250;
  const T = {
    en: {
      notice: 'When a short search finds nothing, its words are sent to us, a name or a sentence too, so that we know what the lexicon lacks. Only the words, the day, and a count are kept, for a year. These will be sent in a moment.',
      sending: 'Noting these words as missing from the lexicon…',
      noted: 'These words were sent and noted as missing from the lexicon. With them only the day and a count are kept, for a year.',
      failed: 'These words could not be noted as missing.',
      off: 'Searches that find nothing are not sent from this device.',
      stopFirst: 'Don’t send any', stop: 'Don’t send any more', start: 'Allow sending', more: 'What is stored'
    },
    la: {
      notice: 'Verba pauca quae quaesīta nōn inveniuntur ad nōs mittuntur, etiam nōmen aut sententia, sī id scrīpsistī, ut sciāmus quid in lexicō dēsit. Verba, diēs, numerus tantum servantur, per annum. Haec mox mittentur.',
      sending: 'Notantur haec verba, quod in lexicō dēsunt…',
      noted: 'Haec verba missa et notāta sunt, quod in lexicō dēsunt. Cum eīs diēs tantum et numerus servantur, per annum.',
      failed: 'Haec verba notārī nōn potuērunt.',
      off: 'Ex hōc nāvigātrō nōn mittuntur quae quaesīta nōn inveniuntur.',
      stopFirst: 'Nōlī mittere', stop: 'Nōlī plūra mittere', start: 'Sine mittī', more: 'Quid servētur'
    }
  };

  // The same function as in worker/src/index.js, where it is explained; a test compares them.
  function wordsOf(text) {
    const words = text.normalize('NFC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[‐‑‒–—]/g, '-').replace(/\s+/g, ' ').trim().normalize('NFC');
    const length = [...words].length;
    if (length < 2 || length > 60 || !/\p{L}.*\p{L}/u.test(words)) return '';
    return /^(?:(?=\p{L})\p{Script=Latin}[\u0300-\u036f]{0,2}|[ '-])+$/u.test(words) ? words : '';
  }

  // A browser that asks not to be tracked is not asked again: nothing is sent, and there is no setting. Nor
  // is anything sent from inside another page, which could have opened this one unseen.
  if (navigator.globalPrivacyControl || /^(?:1|yes)$/.test(navigator.doNotTrack || window.doNotTrack || '') || window.top !== window) return;
  let unkept = null;   // the choice, where the device did not keep it: it holds for the visit
  function load() {
    let kept = null;
    try { kept = JSON.parse(localStorage.getItem(KEY)); } catch {}
    return { off: unkept ?? kept?.off === true, told: kept?.told === true, sent: Array.isArray(kept?.sent) ? kept.sent.filter(words => typeof words === 'string') : [] };
  }
  // False where the device keeps nothing: then neither "off" nor what was sent would be remembered, and
  // nothing is sent.
  function save(state) {
    try { const text = JSON.stringify(state); localStorage.setItem(KEY, text); return localStorage.getItem(KEY) === text; } catch { return false; }
  }

  // The setting, behind "Aa". The panel is in English, whatever the language of the games.
  const row = document.createElement('p'), choices = [['Sent', false], ['Not sent', true]].map(([label, off]) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label;
    button.addEventListener('click', () => choose(off));
    return [button, off];
  });
  row.className = 'display-row'; row.id = 'missed-setting';
  row.append(Object.assign(document.createElement('span'), { textContent: 'Missed searches' }), ...choices.map(([button]) => button));
  document.querySelector('.settings-panel')?.append(row);

  // The line under a search that found nothing.
  const line = document.createElement('p'), said = document.createElement('span'), toggle = document.createElement('button'), more = document.createElement('a');
  line.className = 'missed'; line.hidden = true; line.setAttribute('role', 'status');
  toggle.type = 'button'; more.href = 'review.html#privacy';
  line.append(said, ' ', toggle, ' ', more);
  toggle.addEventListener('click', () => choose(!load().off));
  const field = document.getElementById('search');
  // words: what was missed. typed: the field as the reader last typed in it. settled: whether he has
  // finished with it. state: what the line says, a key of T.
  let words = '', typed = null, settled = false, state = '', timer, watch;

  function language() { try { return localStorage.getItem(LANG) === 'la' ? 'la' : 'en'; } catch { return 'en'; } }
  function draw() {
    const { off } = load(), lang = language();
    choices.forEach(([button, value]) => button.setAttribute('aria-pressed', String(value === off)));
    line.hidden = !state;
    if (!state) return;
    line.lang = lang;
    said.textContent = T[lang][state]; toggle.textContent = T[lang][{ off: 'start', notice: 'stopFirst' }[state] || 'stop']; more.textContent = T[lang].more;
    // In the empty result, or under the count where close spellings are shown in its stead.
    const empty = document.getElementById('empty'), message = document.getElementById('empty-message');
    (getComputedStyle(empty).display === 'none' ? document.querySelector('.meta') : message).after(line);
    window.lexiconDisplay?.render(line);
  }
  function choose(off) {
    const kept = { ...load(), off };
    unkept = save(kept) ? null : off;
    if (off) { const shown = state; hold(); if (shown) state = 'off'; }
    else if (state === 'off') state = kept.sent.includes(words) ? 'noted' : '';
    draw();
  }

  async function post(body) {
    const stop = new AbortController(), patience = setTimeout(() => stop.abort(), PATIENCE);
    try {
      const response = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
        credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', cache: 'no-store', signal: stop.signal });
      return response.ok && (await response.json()).ok === true;
    } catch { return false; } finally { clearTimeout(patience); }
  }
  // Nothing that was on its way to being sent is sent any more.
  function hold() {
    clearTimeout(timer); clearInterval(watch);
    if (state === 'notice') state = '';
  }
  // May the words be sent as they stand? Asked before the wait, after it, and after the notice.
  const mine = () => words && settled && field.value.trim() === typed && words.split(' ').length <= WORDS_MAX && !load().off;
  // The reader has finished with the search, or the search he has finished with was drawn.
  function consider(looked) {
    if (state || !mine()) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (state || !mine()) return;
      const kept = load();
      if (kept.sent.includes(words)) { state = 'noted'; draw(); }
      else if (navigator.onLine === false || !save(kept)) return;
      else if (kept.told || !NOTICE) send();
      else tell();
    }, looked);
  }
  // The notice comes before the first search is sent. Its time runs only while it can be read.
  function tell() {
    let left = NOTICE;
    state = 'notice'; draw();
    watch = setInterval(() => {
      const box = said.getBoundingClientRect(), view = window.visualViewport, top = view ? view.offsetTop : 0;
      if (document.visibilityState === 'visible' && box.top >= top && box.bottom <= top + (view ? view.height : innerHeight)) left -= TICK;
      if (left > 0) return;
      const ready = mine() && navigator.onLine !== false && save({ ...load(), told: true });
      hold();
      if (ready) send(); else draw();
    }, TICK);
  }
  async function send() {
    const sent = words;
    state = 'sending'; draw();
    const taken = await post({ words: sent });
    if (taken) {
      const now = load();
      save({ ...now, sent: [...now.sent.filter(one => one !== sent), sent].slice(-SENT_MAX) });
    }
    if (words === sent && state === 'sending') { state = taken ? 'noted' : 'failed'; draw(); }
  }

  let looked = 0;
  document.addEventListener('lexicon-missed', event => {
    const now = wordsOf(event.detail.words);
    looked = event.detail.looked;
    // The same search drawn again (a change of display) keeps its line.
    if (now !== words) { hold(); words = now; state = ''; }
    draw();
    consider(looked);
  });
  if (field) {
    // Before src/search.js hears of it. Only what the reader does counts, not what a script puts there.
    document.addEventListener('input', event => {
      if (event.target !== field || !event.isTrusted) return;
      typed = field.value.trim(); settled = false;
      hold(); draw();
    }, true);
    const settle = () => { settled = true; consider(looked); };
    field.form.addEventListener('submit', settle);
    // Another window in front of this one is not the end of the search: then the field keeps its place.
    field.addEventListener('blur', () => setTimeout(() => { if (document.hasFocus() && document.activeElement !== field) settle(); }));
  }
  document.addEventListener('lexicon-lang', () => setTimeout(draw));
  draw();
})();
