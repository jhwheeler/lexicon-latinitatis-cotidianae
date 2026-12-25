// What a reader meets first: runs the site's own search (src/search.js, over the built
// assets/search-data.js) for each line of a list of English words, and prints the entry that comes
// first. Run after scripts/build.py:
//
//     node scripts/first_answer.mjs words.txt          # one word or phrase to a line, or "-" for stdin
//
// The columns, parted by tabs: the words; how they were found (headword; also, another name of the
// entry; form, a name reached from another form of the words; latin; inside, only within an entry;
// close, no entry); the entry's id; its name, with its sense; its first Latin, with * if it is our
// own formation; and the next two entries that have the words as a name.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const words = readFileSync(process.argv[2] === '-' ? 0 : process.argv[2], 'utf-8').split('\n').map(line => line.trim()).filter(Boolean);

// The least of a page that the script asks for; it draws nothing, since only its answers are read.
const node = () => new Proxy(function () {}, {
  get: (target, name) => name in target ? target[name]
    : name === Symbol.toPrimitive ? () => '' : name === Symbol.iterator ? function* () {} : name === 'dataset' ? (target.dataset = {})
    : name === 'textContent' || name === 'value' ? '' : node(),
  set: (target, name, value) => { target[name] = value; return true; }, apply: () => node(), construct: () => node() });
const window = {};
const page = { window, console, URLSearchParams, URL, Map, Set, Promise, setTimeout: () => 0, clearTimeout() {}, addEventListener() {},
  Event: class {}, CustomEvent: class {}, NodeFilter: {}, navigator: { connection: { saveData: true } },
  location: { search: '', pathname: '/', hash: '' }, history: {}, sessionStorage: {},
  document: { getElementById: node, querySelector: () => null, createElement: node, addEventListener() {}, dispatchEvent() {}, readyState: 'loading',
    head: { append(script) { vm.runInContext(readFileSync(new URL('assets/search-data.js', root), 'utf-8'), context); script.onload(); } } } };
const context = vm.createContext(page);
const source = readFileSync(new URL('src/search.js', root), 'utf-8'), end = source.lastIndexOf('})();');
vm.runInContext(source.slice(0, end) + 'window.ask = { load, find, asked, nearest, closeTo, leadOf, placeOf, plainWords, fold };\n' + source.slice(end), context);
const { load, find, asked, nearest, closeTo, leadOf, placeOf, plainWords, fold } = window.ask;
await load();

const latin = item => { item.matches ||= []; const line = leadOf(item); return line ? ((item.o || []).includes(placeOf(item, line)) ? '*' : '') + line.line[1] : ''; };
for (const typed of words) {
  const text = typed.replace(/[\s.,;:!?…]+$/, '') || typed;   // from here as apply() in src/search.js
  let result = find(text), how = '';
  const wanted = result.exact ? '' : asked(text);
  if (wanted) { const again = find(wanted); if (again.matching.length || !result.matching.length) result = again; }
  let items = result.matching;
  if (!items.length) {
    how = 'close';
    const near = plainWords(text).includes(' ') ? nearest(text).found : [];
    items = near.length ? near : closeTo(fold(text));
  }
  const first = items[0];
  if (!first) { console.log([typed, 'nothing', '', '', '', ''].join('\t')); continue; }
  how ||= first.named ? (first.named.base ? 'form' : first.named.own ? 'headword' : 'also') : first.byWord || first.form ? 'latin' : 'inside';
  const next = how === 'close' ? [] : items.slice(1).filter(item => item.named && !item.named.base).slice(0, 2);
  console.log([typed, how, first.id.replace(/^c-/, ''), first.en, latin(first), next.map(item => `${item.id.replace(/^c-/, '')}: ${latin(item)}`).join(' | ')].join('\t'));
}
