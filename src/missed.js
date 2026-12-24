(() => {
  // Missed searches (Jack, 24 December 2026: "Quod ad quaesīta irrita pertinet, hoc quoque facere volō"):
  // the words of a search on the front page that found no entry are sent to the lexicon's own Worker
  // (worker/), which counts them, so that the editor knows what is wanting. This is sent without a
  // button, so it says so where it happens, with the way to stop it, and it sends nothing else: no page,
  // no language, no name for the device. The builder puts this file on the site only where the
  // corrections have an endpoint (CORRECTIONS_ENDPOINT in scripts/build.py), and loads it on two pages:
  // the front page, and review.html, where it is explained (there it only draws the setting).
  //
  // src/search.js says what was missed by the event "lexicon-missed": the words, or none once something
  // else is searched for. They are sent when the search was looked at (Enter, or it stood as long as
  // search.js counts for its own history), never while a word is being typed; once from a device; never
  // offline, and never kept for later. A search in one category is not sent: the lexicon may have it.
  // The wording in both languages, and the numbers, are Claude's, for Jack's review.
  const ENDPOINT = '{{endpoint}}';
  const KEY = 'lexicon-missed', LANG = 'lexicon-practice-lang';   // KEY: { off, sent: [words, the latest last] }
  const SENT_MAX = 300, PATIENCE = 15000;
  const T = {
    en: {
      sending: 'Noting these words as missing from the lexicon…',
      noted: 'These words were noted as missing from the lexicon. Nothing about you is kept with them.',
      failed: 'These words could not be noted as missing.',
      off: 'Searches that find nothing are no longer sent.',
      stop: 'Don’t send any more', start: 'Send them again', more: 'What is stored'
    },
    la: {
      sending: 'Notantur haec verba, quod in lexicō dēsunt…',
      noted: 'Haec verba notāta sunt, quod in lexicō dēsunt. Nihil dē tē cum eīs servātur.',
      failed: 'Haec verba notārī nōn potuērunt.',
      off: 'Quae quaesīta nōn inveniuntur, jam nōn mittuntur.',
      stop: 'Nōlī plūra mittere', start: 'Iterum mitte', more: 'Quid servētur'
    }
  };

  // The same function as in worker/src/index.js, where it is explained; a test compares them.
  function wordsOf(text) {
    const words = text.normalize('NFC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[‐‑‒–—]/g, '-').replace(/\s+/g, ' ').trim().normalize('NFC');
    const length = [...words].length;
    if (length < 2 || length > 60 || !/\p{L}.*\p{L}/u.test(words)) return '';
    return /^(?:(?=\p{L})\p{Script=Latin}[\u0300-\u036f]{0,2}|[ '-])+$/u.test(words) ? words : '';
  }

  // A browser that asks not to be tracked is not asked again: nothing is sent, and there is no setting.
  if (navigator.globalPrivacyControl || /^(?:1|yes)$/.test(navigator.doNotTrack || window.doNotTrack || '')) return;
  function load() {
    try {
      const kept = JSON.parse(localStorage.getItem(KEY));
      return { off: kept?.off === true, sent: Array.isArray(kept?.sent) ? kept.sent.filter(words => typeof words === 'string') : [] };
    } catch { return { off: false, sent: [] }; }
  }
  // False where the device keeps nothing: then neither "off" nor what was sent would be remembered, and
  // nothing is sent.
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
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
  let words = '', state = '', timer;

  function language() { try { return localStorage.getItem(LANG) === 'la' ? 'la' : 'en'; } catch { return 'en'; } }
  function draw() {
    const { off } = load(), lang = language();
    choices.forEach(([button, value]) => button.setAttribute('aria-pressed', String(value === off)));
    line.hidden = !state;
    if (!state) return;
    line.lang = lang;
    said.textContent = T[lang][state]; toggle.textContent = T[lang][state === 'off' ? 'start' : 'stop']; more.textContent = T[lang].more;
    // In the empty result, or under the count where close spellings are shown in its stead.
    const empty = document.getElementById('empty'), message = document.getElementById('empty-message');
    (getComputedStyle(empty).display === 'none' ? document.querySelector('.meta') : message).after(line);
    window.lexiconDisplay?.render(line);
  }
  function choose(off) {
    const kept = load();
    save({ ...kept, off });
    if (off) { clearTimeout(timer); if (state) state = 'off'; }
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
  // The search has been looked at.
  async function send() {
    clearTimeout(timer);
    const mine = words, kept = load();
    if (!mine || state || kept.off) return;
    if (kept.sent.includes(mine)) { state = 'noted'; draw(); return; }
    if (navigator.onLine === false || !save(kept)) return;
    state = 'sending'; draw();
    const taken = await post({ words: mine });
    if (taken) {
      const now = load();
      save({ ...now, sent: [...now.sent.filter(one => one !== mine), mine].slice(-SENT_MAX) });
    }
    if (words === mine && state === 'sending') { state = taken ? 'noted' : 'failed'; draw(); }
  }

  document.addEventListener('lexicon-missed', event => {
    const now = wordsOf(event.detail.words);
    // The same search drawn again (a change of display) keeps its line.
    if (now !== words) { clearTimeout(timer); words = now; state = ''; if (now) timer = setTimeout(send, event.detail.looked); }
    draw();
  });
  document.getElementById('search')?.form.addEventListener('submit', send);
  document.addEventListener('lexicon-lang', () => setTimeout(draw));
  draw();
})();
