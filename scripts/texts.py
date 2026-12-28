"""The whole texts (Jack, 28 December 2026: «omnēs precēs et carmina in lexicon inclūdere»): prayers, psalms,
hymns, and poems that the entries and the quotations give a line or two of, each entire on a page of its own.

data/texts/<slug>.json, one file to a text, is exported from the editor's own files and never edited here; see "Whole
texts" in docs/data-format.md. This file checks them, links each with the entries and the quotations that have a
line of it, and draws texts.html and texts/<slug>.html. Every Latin word is linked by the builder's linker, as in a quotation.
"""

from html import escape
import json
import re

import loci

KINDS = {   # in the order of texts.html: the singular over a page, the heading, and the line under it
    'prayer': ('Prayer', 'Prayers', 'Prayers for the times of the day, for meals, for work, for a journey, and for feasts, with the English under each line.'),
    'psalm': ('Psalm', 'Psalms', 'From the Latin Bible (the Clementine Vulgate), by its own numbers, with the Hebrew number in brackets, and the English of the Douay–Rheims Bible under each verse.'),
    'hymn': ('Hymn', 'Hymns', 'Hymns of Ambrose and Prudentius, entire.'),
    'poem': ('Poem', 'Poems', 'Poems of Catullus, Vergil, Horace, Ovid, Martial, and Hadrian, entire.'),
    'passage': ('From a longer poem', 'Passages', 'Well-known passages from longer poems.'),
}
AUTHORS = {'Catullus': 'Catullus', 'Vergilius': 'Vergil', 'Horātius': 'Horace', 'Ovidius': 'Ovid', 'Mārtiālis': 'Martial', 'Hadriānus': 'Hadrian',
           'Lucrētius': 'Lucretius', 'Ambrosius': 'Ambrose', 'Prūdentius': 'Prudentius'}
RUN = 4                 # how many consecutive words a quotation must share with a text of its author to be a line of it
SOURCES = {
    'prayer': '',
    'psalm': '',
    'hymn': 'The text of Prudentius is that of H. J. Thomson (1949), as digitised by the Perseus Digital Library (CC BY-SA); Ambrose’s is that of Migne’s <i lang="la">Patrologia Latina</i>.',
    'poem': '', 'passage': '',
}
_FIELDS = {'slug', 'kind', 'title', 'author', 'citation', 'metre', 'lines', 'glosses', 'order', 'english', 'about'}
_OPTIONAL = {'version', 'translation', 'beside', 'occasions', 'concepts'}


def load(root, require, occasions=()):
    """Every text of data/texts/, checked, in order; none where the folder is not there."""
    out = []
    for path in sorted((root / 'data/texts').glob('*.json')):
        text = json.loads(path.read_text(encoding='utf-8'))
        where = f'data/texts/{path.name}'
        require(_FIELDS <= set(text) <= _FIELDS | _OPTIONAL, f'{where}: its fields are not those of a text')
        require(text['slug'] == path.stem and re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', text['slug']), f'{where}: its slug is not the name of the file')
        require(text['kind'] in KINDS, f'{where}: no such kind as {text["kind"]}')
        require(text['lines'] and all({'n', 'text'} <= set(line) and line['text'].strip() for line in text['lines']), f'{where}: a line without text or number')
        require('version' not in text or len(text['version']) == len(text['lines']), f'{where}: the version has not a line to each line')
        require('version' in text or 'beside' not in text, f'{where}: something beside a version that is not there')
        require(set(text.get('beside', ())) <= {str(line['n']) for line in text['lines']}, f'{where}: something beside a line that is not there')
        require(('version' in text) == ('translation' in text), f'{where}: a version needs its translation named, and a translation its version')
        require(set(text.get('occasions', ())) <= set(occasions) or not occasions, f'{where}: an occasion that data/loci/index.json does not have')
        out.append(text)
    return sorted(out, key=lambda text: text['order'])


def _words(text, b):
    return [b._folded(word) for word in re.findall(r'[^\W\d_]+', text)]


def connect(texts, quotations, records, b):
    """Find the lines of the texts among the quotations and in the entries: text['rows'] and text['records'] (ids), and
    the ways back, site['text_links']: {('row', order): text, (record id, *where): text}. The author must be the same and
    RUN consecutive words, or all of a shorter line of two or more where the place in the work agrees too."""
    index, links = {}, {}
    for text in texts:
        text['rows'], text['records'] = [], []
        text['tags'] = loci.author_tags(text['citation'], b)
        words = _words(' '.join(line['text'] for line in text['lines']), b)
        for n in range(len(words) - RUN + 1):
            index.setdefault((text['tags'][:1], tuple(words[n:n + RUN])), []).append(text)

    def find(latin, tags):
        for part in latin.split(loci.OMISSION):
            words = _words(part, b)
            for n in range(len(words) - RUN + 1):
                found = index.get((tags[:1], tuple(words[n:n + RUN])))
                if found:
                    return found[0]
        return None

    for row in loci.every_row(quotations):
        tags = loci.author_tags(row['authority'], b)
        text = find(row['latin'], tags) if tags else None
        if text:
            links['row', row['order']] = text
            text['rows'].append(row)
    for key, record in records.items():
        for where, citation, latin in loci.quotations_of(record, b):
            tags = loci.author_tags(citation, b)
            text = find(latin, tags) if tags else None
            if text:
                links[(key, *where)] = text
                if key not in text['records']:
                    text['records'].append(key)
    named = {}
    for text in texts:
        for key in text.get('concepts', ()):
            b.require(key in records, f'data/texts/{text["slug"]}.json: no entry {key}')
            named.setdefault(key, []).append(text)
    return links, named


def _name(text):
    """A text's Latin title as a page names it: a psalm's Hebrew number in round brackets."""
    return text['title'].replace('[', '(').replace(']', ')')


def link(text, up, words='The whole text'):
    """The quiet link from a line to the text it is of. The wording is Claude's, for Jack's review."""
    return f' <a class="lq-from" href="{up}texts/{text["slug"]}.html">{words}: <span lang="la">{escape(_name(text))}</span></a>' if text else ''


def record_link(site, record, *where):
    return link(site.get('text_links', {}).get((record['id'], *where)), '../')


def record_section(site, record):
    """On an entry's page, the texts it is the name of or belongs to (the Lord's Prayer; a hymn): five, then the way to the rest."""
    found = site.get('texts_named', {}).get(record['id'], [])
    if not found:
        return ''
    items = ''.join(f'<li><a href="../texts/{t["slug"]}.html"><span lang="la">{escape(_name(t))}</span></a> <span class="tx-en">{escape(t["english"])}</span></li>' for t in found[:5])
    rest = f'<p class="lq-all"><a href="../texts.html#{found[0]["kind"]}">All of them ›</a></p>' if len(found) > 5 else ''
    return f'<section class="sec tx-named" aria-labelledby="texts-h"><div class="sec-head"><h2 id="texts-h">Whole texts</h2></div><ul>{items}</ul>{rest}</section>'


def _lines(text, links):
    every = text['kind'] in ('psalm', 'prayer')
    out = []
    for n, line in enumerate(text['lines']):
        number = str(line['n'])
        shown = text['kind'] != 'prayer' and (every or number.isdigit() and int(number) % 5 == 0)
        classes = ' '.join(name for name, on in (('in', line.get('indent')), ('st', line.get('stanza'))) if on)
        speaker = f'<b class="tx-who" lang="la">{escape(line["speaker"])}</b>' if line.get('speaker') else ''
        version = f'<span class="tx-v">{escape(text["version"][n])}</span>' if 'version' in text else ''
        if number in text.get('beside', ()):       # the KJV where it says something else; or the sense of the Latin, where the English does
            mark = '<abbr title="King James Version">KJV</abbr>' if text['kind'] == 'psalm' else 'Latin'
            version += f'<span class="tx-b"><span class="tx-m">{mark}</span> {escape(text["beside"][number])}</span>'
        out.append(f'<li id="v{number}"{f" class={chr(34)}{classes}{chr(34)}" if classes else ""}>{speaker}'
                   + (f'<span class="tx-n">{number}</span>' if shown else '')
                   + f'<span class="tap" lang="la">{links.text(line["text"])}</span>{version}</li>')
    return f'<ol class="tx-lines tx-{text["kind"]}">' + ''.join(out) + '</ol>'


def _page(text, before, after, site, b):
    links, records = b.Links(site, 'concept'), site['records']
    kind, heading, _ = KINDS[text['kind']]
    author = AUTHORS.get(text['author'], '')
    place = ' · '.join(x for x in (escape(text['citation']), f'<span lang="la">{escape(text["metre"])}</span>' if text['metre'] else '') if x)
    body = [f'<article class="text"><p class="kind"><a href="../texts.html">Whole texts</a> · <a href="../texts.html#{text["kind"]}">{heading}</a></p>'
            f'<h1 class="hw" lang="la">{escape(_name(text))}</h1><p class="tx-title">{escape(text["english"])}</p>'
            f'<p class="tx-place">{escape(author) + " · " if author and text["citation"][:3] != author[:3] else ""}{place}</p><p class="tx-about">{escape(text["about"])}</p>'
            + (f'<p class="tx-whose">The English: {escape(text["translation"])}</p>' if 'translation' in text else ''), _lines(text, links)]
    if text['glosses']:
        body.append('<section class="sec" aria-labelledby="gl-h"><div class="sec-head"><h2 id="gl-h">Words explained in Latin</h2></div><ul class="tx-gl" lang="la">'
                    + ''.join(f'<li>{escape(gloss)}</li>' for gloss in text['glosses']) + '</ul></section>')
    if text['records']:
        keys = sorted(text['records'], key=lambda key: (records[key]['english'].lower(), key))
        body.append('<section class="sec" aria-labelledby="in-h"><div class="sec-head"><h2 id="in-h">In the lexicon</h2></div><p class="tx-in">Entries that quote it: '
                    + ', '.join(f'<a href="../c/{key}.html">{escape(records[key]["english"])}</a>' for key in keys) + '.</p></section>')
    if text['kind'] in ('poem', 'passage', 'hymn'):
        body.append('<p class="tx-note">Where the verse makes a vowel longer or shorter than the dictionary has it, it is printed as the verse has it.'
                    + (' ' + SOURCES[text['kind']] if SOURCES[text['kind']] else '') + '</p>')
    near = ''.join(f'<a rel="{rel}" href="{t["slug"]}.html">{sign.format(f"<span lang={chr(34)}la{chr(34)}>{escape(_name(t))}</span>")}</a>'
                   for rel, sign, t in (('prev', '‹ {}', before), ('next', '{} ›', after)) if t)
    body.append(f'<nav class="tx-near" aria-label="The texts beside this one">{near}</nav></article>')
    whose = f' by {author}' if author else ''
    return b.page_shell(f'{_name(text)}: {text["english"]} · {b.SITE_NAME}',
                        f'{_name(text)}, {text["english"]} ({text["citation"]}): the whole {kind.lower() if text["kind"] != "passage" else "passage"}{whose} in Latin, with every long vowel marked and the words linked to the dictionary.',
                        f'texts/{text["slug"]}.html', '../', '\n'.join(body), current='quotations')


def _index(texts, b):
    sections = []
    for kind, (_, heading, line) in KINDS.items():
        found = [text for text in texts if text['kind'] == kind]
        if not found:
            continue
        items, author = [], None
        for text in found:
            if text['author'] in AUTHORS and text['author'] != author:
                items.append(('</ol>' if items else '') + f'<h3 class="lq-group">{escape(AUTHORS[text["author"]])}</h3><ol class="toc tx-toc">')
            elif not items:
                items.append('<ol class="toc tx-toc">')
            author = text['author']
            items.append(f'<li><a href="texts/{text["slug"]}.html"><span class="toc-name" lang="la">{escape(_name(text))}</span><span class="toc-la">{escape(text["english"])}</span></a></li>')
        sections.append(f'<div class="rubric"><h2 id="{kind}">{heading}</h2></div><p class="shelf-line">{line}</p>{"".join(items)}</ol>')
    contents = ''.join(f'<a href="#{kind}">{KINDS[kind][1]}</a>' for kind in KINDS if any(text['kind'] == kind for text in texts))
    body = ('<div class="quotations-index"><p class="kind"><a href="loci.html">Quotations</a></p><h1 class="page-title">Whole texts</h1>'
            '<p class="lq-title"><span lang="la">Precēs et carmina</span></p>'
            f'<p class="lead">{len(texts)} prayers, psalms, hymns, and poems, entire, to say, to sing, or to have by heart. Every long vowel is marked, and most words lead to their own pages.</p>'
            f'<p class="page-contents">{contents}</p>{"".join(sections)}</div>')
    return b.page_shell(f'Whole prayers, hymns, and poems in Latin · {b.SITE_NAME}',
                        f'{len(texts)} Latin prayers, psalms, hymns, and poems, entire, with every long vowel marked and the words linked to the dictionary.', 'texts.html', '', body, current='quotations')


def paths(texts):
    return ['texts.html'] + [f'texts/{text["slug"]}.html' for text in texts] if texts else []


def pages(texts, site, b):
    if not texts:
        return {}
    out = {'texts.html': _index(texts, b)}
    for kind in KINDS:
        group = [text for text in texts if text['kind'] == kind]
        for n, text in enumerate(group):
            out[f'texts/{text["slug"]}.html'] = _page(text, group[n - 1] if n else None, group[n + 1] if n + 1 < len(group) else None, site, b)
    return out
