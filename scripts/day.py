"""The day's pages (Jack, 28 December 2026: «optimē», to Claude's proposal): for each moment of a day, from waking to
bedtime, the sentences to say, the words, the quotations, and the whole texts, on one page. data/day.json chooses the
entries; the quotations and the texts come by their occasions. day.html lists the moments. Everything is Claude's
choice and wording, for Jack to correct.
"""
from html import escape
import json

import loci

QUOTES = 8              # how many quotations a page has, the most usable first; beyond, a link to all of the occasion
LONGEST = 9             # an example under a word has at most this many words


def load(root, records, quotations, require):
    path = root / 'data/day.json'
    if not path.is_file():
        return []
    moments = json.loads(path.read_text(encoding='utf-8'))['moments']
    for moment in moments:
        where = f'data/day.json, {moment.get("id")}'
        require(set(moment) == {'id', 'latin', 'english', 'occasions', 'say', 'words'}, f'{where}: its fields are not those of a moment')
        for name in ('say', 'words'):
            require(len(set(moment[name])) == len(moment[name]), f'{where}: an entry twice under {name}')
            missing = [key for key in moment[name] if key not in records]
            require(not missing, f'{where}: no entry {", ".join(missing)}')
        require(set(moment['occasions']) <= set(quotations['occasions']), f'{where}: an occasion that data/loci/index.json does not have')
    require(len({m['id'] for m in moments}) == len(moments), 'data/day.json: two moments with one id')
    return moments


def _example(record, term, site, b):
    """The shortest example of an entry that has its word in it and can be said in a breath."""
    has = b.answer_test(term, site['answer_forms'])
    fits = [p for p in record.get('phrases', []) if len(p['latin'].split()) <= LONGEST and '…' not in p['latin'] and has(b.example_words(p['latin']))
            and p['latin'].rstrip('”»')[-1:] in '.!?']
    return min(fits, key=lambda p: (not b.composed(p), len(p['latin'])), default=None)


def _entry(record, site, links, b, sentence):
    term = b.ordered_terms(record)[0]
    ours = b.ours_mark(term)
    latin = term['latin']
    english = record['english'] + (f' ({record["sense"]})' if 'sense' in record and not sentence else '')
    example = None if sentence else _example(record, term, site, b)
    said = (f'<p class="dy-ex"><span class="tap" lang="la">{links.text(example["latin"])}</span> <span class="tx-en">{escape(example["english"])}</span></p>' if example else '')
    if sentence:
        return (f'<li><p class="dy-la" lang="la">{ours}{escape(latin)}</p><p class="dy-en"><a href="../c/{record["id"]}.html">{escape(english)}</a></p></li>')
    return (f'<li><p class="dy-w"><a href="../c/{record["id"]}.html">{escape(english)}</a> <span lang="la">{ours}{escape(latin)}</span></p>{said}</li>')


def _page(moment, before, after, quotations, texts, site, b):
    links, records = b.Links(site, 'concept'), site['records']
    section = lambda key, name, body: (f'<section class="sec" aria-labelledby="{key}-h"><div class="sec-head"><h2 id="{key}-h">{name}</h2></div>{body}</section>')
    parts = [f'<div class="day"><p class="kind"><a href="../day.html">Through the day</a></p><h1 class="page-title">{escape(moment["english"])}</h1>'
             f'<p class="lq-title"><span lang="la">{escape(moment["latin"])}</span></p>']
    parts.append(section('say', 'To say', '<ul class="dy dy-say">' + ''.join(_entry(records[key], site, links, b, True) for key in moment['say']) + '</ul>'))
    parts.append(section('words', 'Words', '<ul class="dy dy-words">' + ''.join(_entry(records[key], site, links, b, False) for key in moment['words']) + '</ul>'))
    occasions, seen, rows = loci.by_occasion(quotations), set(), []
    for key in moment['occasions']:
        for row in occasions.get(key, []):
            if row['order'] not in seen:
                seen.add(row['order'])
                rows.append(row)
    rows.sort(key=lambda row: (not row['child'], *loci._usable(row)))
    # One line of an author at a time, so that the page is not all Plautus.
    chosen, authors = [], {}
    for row in rows:
        if authors.get(row['slug'], 0) < 2 and len(chosen) < QUOTES:
            authors[row['slug']] = authors.get(row['slug'], 0) + 1
            chosen.append(row)
    if chosen:
        more = ' · '.join(f'<a href="../loci/occasion-{key}.html">{escape(quotations["occasions"][key]["english"])} ›</a>' for key in moment['occasions'] if occasions.get(key))
        parts.append(section('quotations', 'From the authors', '<div class="lq-word"><ul>' + ''.join(
            f'<li><p class="la" lang="la">{row["la_plain"]}</p><p class="lq-src">{loci._cite(row)}</p>' + (f'<p class="lq-use">{loci.inline(row["use"])}</p>' if row['use'] else '') + '</li>'
            for row in chosen) + f'</ul><p class="lq-all">All of them: {more}</p></div>'))
    whole = [text for text in texts if set(text.get('occasions', ())) & set(moment['occasions'])]
    if whole:
        kinds = {'prayer': 'Prayers', 'psalm': 'Psalms', 'hymn': 'Hymns', 'poem': 'Poems', 'passage': 'Passages'}
        body = ''.join(f'<p class="dy-kind">{name}</p><ul class="dy-tx">' + ''.join(
            f'<li><a href="../texts/{t["slug"]}.html"><span lang="la">{escape(t["title"].replace("[", "(").replace("]", ")"))}</span></a> <span class="tx-en">{escape(t["english"])}</span></li>'
            for t in whole if t['kind'] == kind) + '</ul>' for kind, name in kinds.items() if any(t['kind'] == kind for t in whole))
        parts.append(section('whole', 'Whole texts', f'<div class="tx-named">{body}</div>'))
    near = ''.join(f'<a rel="{rel}" href="{m["id"]}.html">{sign.format(escape(m["english"]))}</a>' for rel, sign, m in (('prev', '‹ {}', before), ('next', '{} ›', after)) if m)
    parts.append(f'<nav class="tx-near" aria-label="The moments beside this one">{near}</nav></div>')
    lower = moment['english'][0].lower() + moment['english'][1:]
    return b.page_shell(f'{moment["english"]} in Latin · {b.SITE_NAME}', f'What to say in Latin for {lower}: sentences, words, lines from the authors, and whole prayers and poems.',
                        f'day/{moment["id"]}.html', '../', '\n'.join(parts), current='topics')


def _index(moments, b):
    items = ''.join(f'<li><a href="day/{m["id"]}.html"><span class="toc-name">{escape(m["english"])}</span><span class="toc-la" lang="la">{escape(m["latin"])}</span></a></li>' for m in moments)
    return b.page_shell(f'Through the day in Latin · {b.SITE_NAME}', 'What to say in Latin from waking to bedtime: for each moment of the day the sentences, the words, the quotations, and the whole texts.',
                        'day.html', '', '<h1 class="page-title">Through the day</h1><p class="lq-title"><span lang="la">Per diem</span></p>'
                        '<p class="lead">For each moment of the day, on one page: sentences to say, words, lines from the authors, and whole prayers and poems.</p>'
                        f'<ol class="toc">{items}</ol>', current='topics')


def paths(moments):
    return ['day.html'] + [f'day/{m["id"]}.html' for m in moments] if moments else []


def pages(moments, quotations, texts, site, b):
    if not moments:
        return {}
    out = {'day.html': _index(moments, b)}
    for n, moment in enumerate(moments):
        out[f'day/{moment["id"]}.html'] = _page(moment, moments[n - 1] if n else None, moments[n + 1] if n + 1 < len(moments) else None, quotations, texts, site, b)
    return out
