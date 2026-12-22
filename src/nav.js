(() => {
  // The navigation (src/nav.css): on every page, the games that stand by themselves too. Without this
  // script it is still five plain links.
  const root = document.documentElement, nav = document.querySelector('.site-nav');
  if (!nav || !document.currentScript) return;
  const home = new URL('../', document.currentScript.src), search = nav.querySelector('[data-nav="search"]');

  // "Search" leads back to the last search of this visit, with its results: src/search.js keeps the
  // address in sessionStorage (a new visit starts afresh). Opened from the home screen of an iPhone the
  // lexicon has no Back button, so this is the way from an entry to the results it was found in.
  const LAST = 'lexicon-last-search';
  const last = () => {
    try {
      const kept = sessionStorage.getItem(LAST) || '';
      return /^(?:index|k\/[a-z0-9-]+)\.html\?q=/.test(kept) ? kept : '';
    } catch { return ''; }
  };
  const aim = () => { search.href = new URL(last() || 'index.html', home).href; };
  aim();
  addEventListener('pageshow', aim);
  const field = document.getElementById('search'), front = document.body.classList.contains('front');
  const about = nav.querySelector('[data-nav="about"]');
  const mark = here => [search, about].forEach(link => { if (link === here) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current'); });
  search.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    aim();
    if (!front || !field || (!field.value && last())) return;
    // On the front page itself: up to the field, with whatever has been found under it.
    event.preventDefault();
    mark(search);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (field.value) document.body.classList.add('searching');
    scrollTo(0, 0);
    if (!field.value) field.focus();
  });
  // The front page holds both the search and About.
  if (front) {
    const here = () => mark(location.hash === '#about' ? about : search);
    here();
    addEventListener('hashchange', here);
    about.addEventListener('click', () => mark(about));
  }

  // A phone's keyboard leaves little room: while a text field has the focus the bar is hidden.
  const writes = node => node instanceof Element && (node.matches('textarea, [contenteditable="true"]')
    || (node.matches('input') && !/^(?:checkbox|radio|button|submit|reset|range|color|file|hidden)$/.test(node.type)));
  const look = () => root.classList.toggle('typing', writes(document.activeElement) && !document.activeElement.readOnly);
  addEventListener('focusin', look);
  addEventListener('focusout', () => setTimeout(look));
  look();
})();
