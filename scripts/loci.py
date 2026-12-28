"""The quotations (Locī): lines of Latin authors that can be said in everyday life, by author and by
occasion, and the links between them and the entries that quote the same lines.

The data is data/loci/: index.json (the groups and collections in reading order, and the occasions)
and one <slug>.json for each collection. It is exported from the editor's own files and is never
edited here; an export is put in whole, so nothing below counts on a number of rows. The format is in
docs/data-format.md, and what the section is for in AGENTS.md, "Quotations (Locī)".

scripts/build.py imports this module and calls, in order, load (reads and checks the files, before
anything else is read, so that a slip is reported at once), connect (finds the entries that quote a
row), occurrences (finds the words of the rows), then word_section for each Latin word's page, pages,
and search_script (what the search across all the quotations reads). What these need of the builder they are given as `b`, the builder's own names.
"""
from html import escape
import json
import re
from pathlib import Path
from urllib.parse import quote

# Each collection's name in English, and the abbreviation its author is cited by. The abbreviation
# gives the author's tag, by the builder's own table of sources (PRACTICE_SOURCES), so that a quotation
# in an entry and a row here are compared only within one author. A new collection needs a line here:
# the author is a decision, and a wrong one makes wrong links.
COLLECTIONS = {
    'plautus': ('Plautus', 'Plaut.'),
    'terentius': ('Terence', 'Ter.'),
    'cato': ('Cato, On Farming', 'Cato'),
    'varro': ('Varro', 'Varr.'),
    'cicero-epistulae': ('Cicero, Letters', 'Cic.'),
    'cicero-philosophica': ('Cicero, Philosophical works', 'Cic.'),
    'cicero-de-oratore': ('Cicero, On the Orator and Speeches', 'Cic.'),
    'lucretius': ('Lucretius', 'Lucr.'),
    'catullus': ('Catullus', 'Catull.'),
    'publilius': ('Publilius Syrus', 'Publ.'),
    'vergilius-eclogae': ('Vergil, Eclogues', 'Verg.'),
    'vergilius': ('Vergil, Georgics and Aeneid', 'Verg.'),
    'horatius': ('Horace', 'Hor.'),
    'livius': ('Livy', 'Liv.'),
    'ovidius': ('Ovid', 'Ov.'),
    'vitruvius': ('Vitruvius', 'Vitr.'),
    'celsus': ('Celsus', 'Cels.'),
    'phaedrus': ('Phaedrus', 'Phaedr.'),
    'seneca-epistulae': ('Seneca, Letters', 'Sen.'),
    'seneca-dialogi': ('Seneca, Dialogues and On Benefits', 'Sen.'),
    'petronius': ('Petronius', 'Petr.'),
    'quintilianus': ('Quintilian', 'Quint.'),
    'columella': ('Columella', 'Col.'),
    'plinius': ('Pliny, Letters and Natural History', 'Plin.'),
    'martialis': ('Martial', 'Mart.'),
    'tacitus': ('Tacitus', 'Tac.'),
    'juvenalis': ('Juvenal', 'Juv.'),
    'suetonius': ('Suetonius', 'Suet.'),
    'gellius': ('Gellius', 'Gell.'),
    'fronto': ('Fronto and Marcus Aurelius, Letters', 'Front.'),
    'apuleius': ('Apuleius', 'Apul.'),
    'vulgata': ('The Vulgate', 'Vulg.'),
    'minucius': ('Minucius Felix, Octavius', 'Min. Fel.'),
    'ambrosius': ('Ambrose, Hexameron', 'Ambr.'),
    'prudentius': ('Prudentius', 'Prud.'),
    'hieronymus': ('Jerome, Letters', 'Hier.'),
    'augustinus': ('Augustine', 'Aug.'),
    'sulpicius': ('Sulpicius Severus, on St Martin and the hermits', 'Sulp. Sev.'),
    'benedictus': ('Benedict, Rule', 'Bened.'),       # Lewis & Short has "Reg. Bened. 35" (s.v. septimanus)
    'hermeneumata': ('Hermeneumata, Ancient schoolbook dialogues', 'Herm.'),
    'disticha-catonis': ('Distichs of Cato', 'Dist. Cat.'),
    'ausonius': ('Ausonius', 'Aus.'),
    'macrobius': ('Macrobius, Saturnalia', 'Macr.'),
    'patricius-beda-anselmus': ('Patrick, Bede, and Anselm', 'Beda'),
    'aquinas': ('Thomas Aquinas', 'Aquin.'),
    'kempis': ('Thomas a Kempis, The Imitation of Christ', 'Kemp.'),
    'vives': ('Vives', 'Vīv.'),
    'erasmus': ('Erasmus', 'Erasm.'),
    'schottenius': ('Schottennius', 'Schott.'),
    'comenius': ('Comenius', 'Comen.'),
}
# The rows of a collection that are another author's: the Columella and the Varro under Cato, the
# Gellius and the Nonius under Varro, the hymns of Ambrose under Augustine,
# Patrick, Anselm, and Eadmer beside Bede, and the letter that is wrongly called Aquinas's.
OTHER_AUTHORS = {('cato', 'Col.'): 'Col.', ('cato', 'RR'): 'Varr.', ('varro', 'Gell.'): 'Gell.', ('varro', 'Nōn.'): 'Non.',
                 ('augustinus', 'Ambr. hymn.'): 'Ambr.',
                 ('patricius-beda-anselmus', 'Patr. Conf.'): 'Patr.', ('patricius-beda-anselmus', 'Anselm. Prosl.'): 'Anselm.',
                 ('patricius-beda-anselmus', 'Anselm. Ep.'): 'Anselm.', ('patricius-beda-anselmus', 'Eadm. V. Ans.'): 'Eadm.',
                 ('aquinas', 'Ps.-Thom.'): 'Ps.-Thom.'}
# The authors who are no source of the practice cards, so that the builder's table does not know them.
MORE_AUTHORS = {'schottennius': re.compile(r'Schott'), 'jerome': re.compile(r'Hier\.|Jerome'), 'benedict': re.compile(r'Bened\.'),
                'ausonius': re.compile(r'Aus\.|Ausonius'), 'macrobius': re.compile(r'Macr\.|Macrobius'), 'apuleius': re.compile(r'Apul\.|Apuleius'),
                'minucius felix': re.compile(r'Min\. Fel\.'), 'bede': re.compile(r'Beda'), 'patrick': re.compile(r'Patr\.'), 'anselm': re.compile(r'Anselm\.'),
                'eadmer': re.compile(r'Eadm\.'), 'aquinas': re.compile(r'Aquin\.|Aquinas'), 'kempis': re.compile(r'Kemp\.|Kempis'),
                'ambrose': re.compile(r'Ambr\.|Ambrose'), 'augustine': re.compile(r'Aug\.|Augustine'), 'sulpicius severus': re.compile(r'Sulp\. Sev\.|Sulpic'),
                'fronto': re.compile(r'Front\.|Fronto'), 'hermeneumata': re.compile(r'Herm\.|Hermeneumata'), 'disticha catonis': re.compile(r'Dist\. Cat\.')}

SLUG = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*')
ROW_ID = re.compile(r'[a-z0-9][a-z0-9-]*')
ROLES = ('work', 'locus', 'latin', 'use', 'child')
OMISSION = '…'
RUN = 4                 # the fewest consecutive words two texts must share (a shorter text: all of it)
RUN_WITHOUT_PLACE = 5   # where one of the two gives no number to compare


def require(condition, message):
    if not condition:
        raise ValueError(message)


def _fields(value, required, optional, where):
    require(isinstance(value, dict), f'{where}: expected an object')
    require(set(required) <= value.keys(), f'{where}: missing fields: {", ".join(sorted(set(required) - value.keys()))}')
    unknown = value.keys() - set(required) - set(optional)
    require(not unknown, f'{where}: unknown fields: {", ".join(sorted(unknown))}')


def _text(value, where):
    require(isinstance(value, str) and bool(value.strip()), f'{where}: expected nonempty text')
    return value


def _strings(value, where, some=False):
    require(isinstance(value, list) and all(isinstance(v, str) for v in value) and (value or not some), f'{where}: expected a list of text')
    return value


# Reading and checking ------------------------------------------------------------------------------

def load(root):
    """data/loci/, checked: {'groups', 'occasions': {id: occasion}, 'collections': {slug: collection},
    'total'}, each row as _row makes it, with its place in the reading order."""
    folder = Path(root) / 'data/loci'
    index = json.loads((folder / 'index.json').read_text(encoding='utf-8'))
    where = 'Quotations, index.json'
    _fields(index, ('groups', 'occasions'), (), where)
    occasions = {}
    for occasion in index['occasions']:
        _fields(occasion, ('id', 'latin', 'english'), (), where)
        key = _text(occasion['id'], where)
        require(SLUG.fullmatch(key) and key not in occasions, f'{where}: invalid or repeated occasion: {key}')
        _text(occasion['latin'], where), _text(occasion['english'], where)
        occasions[key] = occasion
    collections = {}
    require(isinstance(index['groups'], list) and index['groups'], f'{where}: no groups')
    for group in index['groups']:
        _fields(group, ('latin', 'english', 'collections'), (), where)
        _text(group['latin'], where), _text(group['english'], where)
        require(isinstance(group['collections'], list) and group['collections'], f'{where}: an empty group: {group["english"]}')
        for listed in group['collections']:
            _fields(listed, ('slug', 'title', 'rows'), (), where)
            slug = _text(listed['slug'], where)
            require(SLUG.fullmatch(slug) and slug not in collections, f'{where}: invalid or repeated collection: {slug}')
            require(slug in COLLECTIONS, f'{where}: {slug} has no line in COLLECTIONS (scripts/loci.py): its English name and its author')
            require((folder / f'{slug}.json').is_file(), f'{where}: {slug}.json is missing')
            collections[slug] = _collection(json.loads((folder / f'{slug}.json').read_text(encoding='utf-8')), slug, occasions)
            require(listed['rows'] == collections[slug]['rows'], f'{where}: {slug} has {collections[slug]["rows"]} quotations, not {listed["rows"]}')
    unlisted = {path.stem for path in folder.glob('*.json')} - {'index'} - collections.keys()
    require(not unlisted, f'{where}: files that are not listed: {", ".join(sorted(unlisted))}')
    quotations = {'groups': index['groups'], 'occasions': occasions, 'collections': collections}
    for order, row in enumerate(every_row(quotations)):
        row['order'] = order
    quotations['total'] = sum(collection['rows'] for collection in collections.values())
    return quotations


def _collection(data, slug, occasions):
    where = f'Quotations, {slug}.json'
    _fields(data, ('slug', 'title', 'rows', 'blocks'), ('child',), where)
    require(data['slug'] == slug, f'{where}: its slug is {data["slug"]}')
    _text(data['title'], where)
    require(isinstance(data['blocks'], list) and data['blocks'], f'{where}: no blocks')
    english, author = COLLECTIONS[slug]
    ids, blocks = set(), []
    for block in data['blocks']:
        require(isinstance(block, dict), f'{where}: expected a block')
        kind = block.get('type')
        if kind == 'heading':
            _fields(block, ('type', 'level', 'text'), (), where)
            require(block['level'] in (1, 2, 3, 4), f'{where}: a heading of level {block["level"]}')
            _text(block['text'], where)
        elif kind == 'prose':
            _fields(block, ('type', 'md'), (), where)
            # The parts of a long collection come as a paragraph "# Liber I": a heading above the others.
            part = re.fullmatch(r'# +(.+)', _text(block['md'], where).strip())
            if part:
                block = {'type': 'heading', 'level': 1, 'text': part.group(1)}
        elif kind == 'table':
            _fields(block, ('type', 'columns', 'rows'), (), where)
            columns = _strings(block['columns'], where, True)
            require(isinstance(block['rows'], list) and all(len(_strings(row, where)) == len(columns) for row in block['rows']),
                    f'{where}: a table with a row of the wrong length')
        elif kind == 'loci':
            _fields(block, ('type', 'columns', 'roles', 'rows'), (), where)
            columns, roles = _strings(block['columns'], where, True), block['roles']
            _fields(roles, ROLES, (), f'{where}, roles')
            for role, at in roles.items():
                require(at is None and role in ('use', 'child') or type(at) is int and 0 <= at < len(columns),
                        f'{where}: the role {role} points at no column: {at}')
            named = [at for at in roles.values() if at is not None]
            require(len(set(named)) == len(named), f'{where}: two roles for one column')
            require(isinstance(block['rows'], list) and block['rows'], f'{where}: an empty table of quotations')
            rows = []
            for row in block['rows']:
                _fields(row, ('id', 'cite', 'cells'), ('occ', 'rate'), where)
                key = _text(row['id'], where)
                require(ROW_ID.fullmatch(key), f'{where}: invalid row id: {key}')
                require(key not in ids, f'{where}: repeated row id: {key}')
                ids.add(key)
                here = f'{where}, {key}'
                _text(row['cite'], f'{here}, cite')
                cells = _strings(row['cells'], here)
                require(len(cells) == len(columns), f'{here}: {len(cells)} cells for {len(columns)} columns')
                _text(cells[roles['latin']], f'{here}, latin')
                occ = _strings(row.get('occ', []), f'{here}, occ')
                unknown = [name for name in occ if name not in occasions]
                require(not unknown, f'{here}: unknown occasion: {", ".join(unknown)}')
                require(len(set(occ)) == len(occ), f'{here}: an occasion twice')
                require('rate' not in row or type(row['rate']) is int and 1 <= row['rate'] <= 3, f'{here}: rate is 1, 2, or 3, not {row.get("rate")}')
                rows.append(_row(slug, author, columns, roles, row))
            block = {'type': 'loci', 'rows': rows}
        else:
            raise ValueError(f'{where}: unknown block type: {kind}')
        blocks.append(block)
    require(len(ids) == data['rows'], f'{where}: {len(ids)} quotations, not {data["rows"]}')
    return {'slug': slug, 'title': data['title'], 'english': english, 'rows': len(ids), 'blocks': blocks, 'ids': ids}


def _row(slug, author, columns, roles, row):
    """A row as the pages use it. The citation comes ready (`cite`), so the cells of the work and the
    place are not shown; `authority` is the citation with its author, to compare with an entry's."""
    cell = lambda role: row['cells'][roles[role]].strip() if roles[role] is not None else ''
    author = OTHER_AUTHORS.get((slug, cell('work')), author)
    cite = row['cite'].strip()
    return {'id': row['id'], 'slug': slug, 'cite': cite, 'authority': cite if cite.startswith(author) else f'{author} {cite}',
            'latin': cell('latin'), 'use': cell('use'), 'child': cell('child').startswith('✓'),
            'more': [(columns[n], text) for n, text in enumerate(row['cells']) if n not in roles.values() and text.strip()],
            'occ': row.get('occ', []), 'rate': row.get('rate', 0), 'records': []}


def rows_of(collection):
    return [row for block in collection['blocks'] if block['type'] == 'loci' for row in block['rows']]


def every_row(quotations):
    return [row for collection in quotations['collections'].values() for row in rows_of(collection)]


def by_occasion(quotations):
    """{occasion id: its rows}, for the occasions that have some, in the index's order. The rows go by
    collection, and within one the lines most often of use first, then as the collection has them."""
    order = {slug: n for n, slug in enumerate(quotations['collections'])}
    found = {key: [] for key in quotations['occasions']}
    for row in every_row(quotations):
        for key in row['occ']:
            found[key].append(row)
    return {key: sorted(rows, key=lambda row: (order[row['slug']], -row['rate'], row['order'])) for key, rows in found.items() if rows}


# The light Markdown of the notes -------------------------------------------------------------------

_MACRON = re.compile(r'[āēīōūȳĀĒĪŌŪȲ]')
_GREEK_LETTER = r'\u0370-\u03ff\u1f00-\u1fff'
_GREEK = re.compile(rf'[{_GREEK_LETTER}](?:[{_GREEK_LETTER}\u0300-\u036fʼ’\s,;·…]*[{_GREEK_LETTER}ʼ’])?')
_STAR = '\ue000'
_LINK = re.compile(r'\[([^\]\n]+)\]\((https://[^\s()"<>]+)\)')
# Words that show a heading, or a bold run, to be English even where a Latin word in it has a macron.
_ENGLISH = re.compile(r'\b(?:the|and|of|for|with|what|how|from|by|on|to|is|are|was|not|before|after|recipe|recipes|lines|house|home|words?|correcting)\b', re.I)


def _stars(text):
    """The text as a tree of emphasis: [str or ('em'|'strong', [...])], or None where the stars do not
    pair (a lone star in a text, where a sign of weight is lost), and stand for themselves."""
    root = []
    stack = [('', root)]
    for piece in re.split(r'(\*+)', text):
        if not piece.startswith('*'):
            if piece:
                stack[-1][1].append(piece)
            continue
        left = len(piece)
        while left:
            top = stack[-1][0]
            if top == 'em' and left != 2:
                stack.pop()
                left -= 1
            elif top == 'strong' and left >= 2:
                stack.pop()
                left -= 2
            else:
                kind = 'strong' if left >= 2 else 'em'
                if kind in [name for name, _ in stack]:
                    return None
                children = []
                stack[-1][1].append((kind, children))
                stack.append((kind, children))
                left -= 2 if kind == 'strong' else 1
    return root if len(stack) == 1 else None


def _words_of(tree):
    return ''.join(part if isinstance(part, str) else _words_of(part[1]) for part in tree)


def _leaf(text, write):
    """Text as HTML, its Greek marked as Greek, so that the display options and a voice leave it be."""
    out, at = [], 0
    for match in _GREEK.finditer(text):
        out += [write(text[at:match.start()]), f'<span lang="grc">{escape(match.group(0))}</span>']
        at = match.end()
    return ''.join(out) + write(text[at:])


def inline(text, latin=False, write=escape):
    """Light Markdown as HTML: everything escaped, **bold**, *italic*, and links. Outside Latin an
    italic run with a macron is Latin, and so is a bold one with no English word in it; `write` draws
    the plain text (for a Latin cell the builder's, which links each word)."""
    def draw(tree, inside):
        out = []
        for part in tree:
            if isinstance(part, str):
                out.append(_leaf(part, write))
                continue
            kind, children = part
            words = _words_of(children)
            own = not inside and bool(_MACRON.search(words)) and not (
                kind == 'strong' and (_ENGLISH.search(words) or any(not isinstance(child, str) for child in children)))
            language = ' lang="la"' if own else ''
            out.append(f'<{kind}{language}>{draw(children, inside or own)}</{kind}>')
        return ''.join(out)

    def emphasis(piece):
        tree = _stars(piece)
        return draw([piece] if tree is None else tree, latin)
    text = text.replace('\\*', _STAR)      # \*pāst-ni-: the asterisk of a form that is reconstructed
    out, at = [], 0
    for match in _LINK.finditer(text):
        out += [emphasis(text[at:match.start()]), f'<a href="{escape(match.group(2))}" rel="noopener noreferrer" target="_blank">{emphasis(match.group(1))}</a>']
        at = match.end()
    return (''.join(out) + emphasis(text[at:])).replace(_STAR, '*')


def prose(md):
    """A paragraph or a list of the notes as HTML. A run of list lines is a list; other lines are a paragraph."""
    runs = []
    for line in md.strip().split('\n'):
        item = re.match(r'\s*(-|\d+\.)\s+(.*)', line)
        kind = ('ul' if item.group(1) == '-' else 'ol') if item else 'p'
        if line.strip():
            if not runs or runs[-1][0] != kind:
                runs.append((kind, []))
            runs[-1][1].append(item.group(2) if item else line.strip())
    return ''.join(f'<p>{inline(" ".join(lines))}</p>' if kind == 'p' else f'<{kind}>' + ''.join(f'<li>{inline(line)}</li>' for line in lines) + f'</{kind}>'
                   for kind, lines in runs)


def bilingual(text):
    """A title or a heading, part Latin and part English (Māne (waking, getting up); Īra — anger),
    each part in its language. The first part is Latin unless it says otherwise."""
    out, first = [], True
    for part in re.split(r'( — |: | \()', text):
        if part in (' — ', ': ', ' ('):
            out.append(escape(part))
            continue
        latin = not _ENGLISH.search(part) and (first or bool(_MACRON.search(part)))
        first = False
        out.append(f'<span lang="la">{inline(part, True)}</span>' if latin and part.strip() else inline(part))
    return ''.join(out)


# The entries that quote a row ----------------------------------------------------------------------

_LATIN_SPAN = re.compile(r'<span lang="la">(.*?)</span>', re.S)
# A number of a place: figures, with or without a letter (225b), or a Roman numeral rightly formed, so
# that LL (de lingua Latina) and Lc. (Luke) are none.
_ONE = r'(?:\d+(?=[a-z]?\b)|(?=[IVXLC])C{0,3}(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})\b)'
_NUMBER = re.compile(rf'(?<!\w)({_ONE})[a-z]?(?:\s*[–-]\s*({_ONE})[a-z]?)?(?!\w)')


def _roman(text):
    values = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100}
    return sum(-values[a] if b != ' ' and values[a] < values[b] else values[a] for a, b in zip(text, text[1:] + ' '))


def place(citation):
    """The numbers of a citation, each as a range: "Cic. Fam. XIV 4, 1–3" is [(14, 14), (4, 4), (1, 3)],
    and so is "Cic. Fam. 14.4.1–3". What stands in brackets, and an author who quotes the line
    ("quoted by Gell. 17.14.4"), is left out."""
    citation = re.sub(r'\([^()]*\)', '', citation).split(', quoted')[0]
    citation = re.sub(r'\b[A-Z]\.\s?(?=[A-Z]\.|\d)', '', citation)        # L. L. 5.21, C. 1.11: a title, not a numeral
    number = lambda text: int(text) if text.isdigit() else _roman(text)
    out = []
    for match in _NUMBER.finditer(citation):
        first, last = match.group(1), match.group(2) or match.group(1)
        if first.isdigit() and last.isdigit() and len(last) < len(first):
            last = first[:-len(last)] + last                              # 125–26
        out.append((number(first), max(number(first), number(last))))
    return out


def same_place(one, other):
    """Whether two citations' numbers name one place: True, False, 'near' (the last number is one off:
    editions count sections and lines differently), or None, where either has no number. Of a place that
    one gives more fully, what both give is compared: Off. 1.29.105 is I 105, and Cato 18.7 is 18."""
    if not one or not other:
        return None
    meet = lambda a, b, by=0: a[0] <= b[1] + by and b[0] <= a[1] + by
    if len(one) != len(other):
        shorter = min(len(one), len(other))
        # The same numbers as far as both go, or the same first and last (with one number, either of them).
        return (all(meet(a, b) for a, b in zip(one[:shorter], other[:shorter]))
                or (shorter == 1 or meet(one[0], other[0])) and meet(one[-1], other[-1]))
    if not all(meet(a, b) for a, b in zip(one[:-1], other[:-1])):
        return False
    return True if meet(one[-1], other[-1]) else 'near' if meet(one[-1], other[-1], 1) else False


def _stretches(text, fold):
    """The words of a text, folded, in stretches between its omissions."""
    return [words for words in ([fold(word) for word in re.findall(r'[^\W\d_]+', part)] for part in text.split(OMISSION)) if words]


def shared_run(one, other):
    """The longest run of consecutive words that two texts, given as stretches, have in common."""
    best = 0
    for left in one:
        for right in other:
            row = [0] * (len(right) + 1)
            for word in left:
                previous, row = row, [0] * (len(right) + 1)
                for n, here in enumerate(right):
                    if word == here:
                        row[n + 1] = previous[n] + 1
                        best = max(best, row[n + 1])
    return best


def quotations_of(record, b):
    """The Latin a record quotes from a named source: (where it stands, citation, Latin). An example is
    known by ('example', its Latin, its source), a term's evidence by ('evidence', the whole line, the term's Latin)."""
    for phrase in record.get('phrases', []):
        if not b.composed(phrase):
            yield ('example', phrase['latin'], phrase['source']), b.plain(phrase['source']), phrase['latin']
    for term in b.ordered_terms(record):
        for evidence in term.get('evidence', []):
            at, citation = 0, ''
            for match in _LATIN_SPAN.finditer(evidence):
                # What stands before the Latin cites it; a second quotation keeps the first's citation if it has none.
                before = b.plain(evidence[at:match.start()])
                citation = before if author_tags(before, b) else citation
                at = match.end()
                if citation:
                    yield ('evidence', evidence, term['latin']), citation, b.plain(match.group(1))


_TAGS = {}


def author_tags(citation, b):
    """The author and the work of a citation, as the builder's table of sources names them, or MORE_AUTHORS the author."""
    if citation not in _TAGS:
        _TAGS[citation] = tuple(b.source_tags(citation)) or tuple(key for key, author in MORE_AUTHORS.items() if author.match(citation))[:1]
    return _TAGS[citation]


def matches(quotations, records, b):
    """Every quotation of a record that is the same line as a row, with the row that fits it best:
    (record id, where, row, length of the run). A wrong link is worse than none, so they are one line only
    if the author is the same; if the works are, where both are known; if the texts share RUN consecutive
    words, or all of the shorter one when it has two or three; and if the places agree. The last keeps
    apart the formulas an author repeats (Quid agis?, abī intrō). A comedy cited by act and scene cannot
    be compared with the line of the play, and a dialogue without numbers has nothing to compare: then
    the run must have RUN or RUN_WITHOUT_PLACE words."""
    texts, index = {}, {}
    for row in every_row(quotations):
        tags = author_tags(row['authority'], b)
        stretches = _stretches(row['latin'], b._folded)
        size = sum(map(len, stretches))
        texts[row['order']] = (row, tags, stretches, place(row['authority']), size)
        for words in stretches if tags else ():
            for length in (2, 3, RUN):
                for n in range(len(words) - length + 1):
                    index.setdefault((tags[0], tuple(words[n:n + length])), set()).add(row['order'])
    for key, record in records.items():
        for where, citation, latin in quotations_of(record, b):
            tags = author_tags(citation, b)
            stretches = _stretches(latin, b._folded)
            size = sum(map(len, stretches))
            if not tags or size < 2:
                continue
            candidates = set()
            for words in stretches:
                for length in {min(size, RUN), 2, 3}:
                    for n in range(len(words) - length + 1):
                        # Two or three words count only where they are the whole of the shorter text.
                        candidates |= {order for order in index.get((tags[0], tuple(words[n:n + length])), ())
                                       if length == RUN or length == min(size, texts[order][4])}
            at, found = place(citation), []
            for order in candidates:
                row, row_tags, row_stretches, row_at, row_size = texts[order]
                if len(tags) > 1 and len(row_tags) > 1 and tags[1] != row_tags[1]:
                    continue
                agrees = same_place(at, row_at)
                if agrees is False and tags[0] in ('plautus', 'terence') and len(at) > 1 and len(tags) > 1 and tags == row_tags:
                    agrees = 'by scene'
                run = shared_run(stretches, row_stretches)
                needed = {True: min(RUN, size, row_size), None: RUN_WITHOUT_PLACE}.get(agrees, RUN)
                if agrees is not False and run >= needed:
                    found.append((agrees is not True, -run, order))
            if found:
                _, run, order = min(found)
                yield key, where, texts[order][0], -run


def connect(quotations, records, b):
    """Link the records and the rows, both ways: quotations['links'] is {record id: {where: row}}, and each
    row's `records` the ids of those that quote it. A record leads to a row once: from its example,
    which every reader sees, and only without one from a term's evidence."""
    links = quotations['links'] = {}
    for key, where, row, _ in matches(quotations, records, b):
        here = links.setdefault(key, {})
        if where not in here and key not in row['records']:
            here[where] = row
            row['records'].append(key)
    quotations['linked'] = (len(links), sum(bool(row['records']) for row in every_row(quotations)))


def record_link(site, record, *where):
    """The quiet link from a quotation in an entry to its row, or nothing. The wording is Claude's, for
    Jack's review."""
    row = site.get('quotations', {}).get('links', {}).get(record['id'], {}).get(where)
    if not row:
        return ''
    return f' <a class="lq-from" href="../loci/{row["slug"]}.html#{row["id"]}">Quotations: {escape(COLLECTIONS[row["slug"]][0])}</a>'


# The words of the rows ----------------------------------------------------------------------------
# One reading of the rows' words, by the linker (FormIndex.resolve), serves three things, so that they
# cannot disagree: the links of a quotation's words, the quotations on a Latin word's page, and the
# search across all the quotations.

WORD_FIRST = 5          # a word's quotations that show on its page
WORD_MOST = 10          # those the page has at all, the rest of them folded; beyond, a link to the search


def _usable(row):
    """The order of a search and of a word's page: the lines most often of use, then the shorter."""
    return -row['rate'], len(row['latin'].replace('*', '')), row['order']


def occurrences(quotations, site, b):
    """Draw the Latin of every row, its words linked, and keep what the links say: row['heads'], the words
    it has; quotations['by_word'], {head: its rows, the most usable first}; quotations['forms'], {head:
    the forms of it that stand in the rows, as written}; and quotations['resolved'], how many words of
    the rows were linked, and how many there are."""
    links = b.Links(site, 'concept')         # the pages of the quotations stand one folder down, as the entries' do
    by_word, forms, counts = {}, {}, [0, 0]
    for row in every_row(quotations):
        heads = row['heads'] = set()

        def write(text):
            for piece, state, head in b.latin_words(text, site['forms']):
                counts[1] += bool(state)
                if state == 'linked':
                    counts[0] += 1
                    heads.add(head)
                    forms.setdefault(head, set()).add(piece)
            return links.text(text)
        row['la'] = inline(row['latin'], True, write)
        row['la_plain'] = inline(row['latin'], True)
        for head in heads:
            by_word.setdefault(head, []).append(row)
    quotations['by_word'] = {head: sorted(rows, key=_usable) for head, rows in by_word.items()}
    quotations['forms'], quotations['resolved'] = forms, tuple(counts)


def _cite(row):
    """A row's citation with its author, leading to its place in its collection."""
    language = ' lang="la"' if _MACRON.search(row['authority']) else ''
    return f'<a class="lq-cite" href="../loci/{row["slug"]}.html#{row["id"]}"{language}>{escape(row["authority"])}</a>'


def word_section(head, site):
    """The quotations that have a word, in any of its forms, for its page: exactly the rows whose words
    lead to that page. The Latin is not linked here, for the pages' weight."""
    quotations = site.get('quotations', {})
    rows = quotations.get('by_word', {}).get(head)
    if not rows:
        return ''
    items = [f'<li><p class="la" lang="la">{row["la_plain"]}</p>'
             f'<p class="lq-src">{_cite(row)}</p>'
             + (f'<p class="lq-use">{inline(row["use"])}</p>' if row['use'] else '') + '</li>' for row in rows[:WORD_MOST]]
    # One line is not worth folding away.
    first = WORD_FIRST if len(items) > WORD_FIRST + 1 else len(items)
    folded = (f'<details class="lq-rest"><summary>{len(items) - first} more</summary><ul>{"".join(items[first:])}</ul></details>'
              if len(items) > first else '')
    every = (f'<p class="lq-all"><a href="../loci.html?q={quote(head.rstrip(".!?"))}&amp;w={site["words"][head]["slug"]}">All {len(rows):,} quotations ›</a></p>'
             if len(rows) > len(items) else '')
    return ('<section class="sec lq-word" aria-labelledby="quotations-h"><div class="sec-head"><h2 id="quotations-h">Quotations</h2></div>'
            f'<ul>{"".join(items[:first])}</ul>{folded}{every}</section>')


def _packed(html):
    """HTML for the search's data: the commonest tags as one sign each, which src/quotations.js turns
    back; quotation marks need no escape in text."""
    html = html.replace('{', '&#123;').replace('}', '&#125;').replace('&#x27;', "'").replace('&quot;', '"')
    return html.replace('<em lang="la">', '{').replace('</em>', '}')


def _id_from(text, b):
    return re.sub(r'[^a-z0-9]+', '-', b.fold(text)).strip('-')


def search_script(quotations, site, b):
    """assets/quotations-data.js, for src/quotations.js: the rows and the words that have some. The rows
    stand in the reading order, a column of them to a string with a line to each, which packs best: the id
    (nothing where the citation gives it, "+" where the author and the citation do), the citation without
    its collection's author ("=" before one that is whole), the Latin, and the note; `marks` is a digit to
    each, its rate, and 4 more for small children. A word is its head, the slug of its page (where the head
    does not give it), the forms of it in the rows as they are written (its own spelling understood; "-"
    where that is not one), and its stems by their class of endings, so that a form that stands in no row
    (ambulāre) finds the word too."""
    index = site['forms']
    ids, cites, latin, notes, marks = [], [], [], [], []
    for row in every_row(quotations):
        author = COLLECTIONS[row['slug']][1] + ' '
        whole = not row['authority'].startswith(author)
        cite = row['authority'].removeprefix(author)
        ids.append('' if row['id'] == _id_from(cite, b) else '+' if not whole and row['id'] == _id_from(author + cite, b) else row['id'])
        cites.append('=' * whole + cite)
        latin.append(_packed(row['la_plain']))
        notes.append(_packed(inline(row['use'])))
        marks.append(str(row['rate'] + 4 * row['child']))
    line = lambda cells: '\n'.join(cell.replace('\n', ' ') for cell in cells)
    words, classes = [], set()
    for head in sorted(quotations['by_word']):
        slug, own, bare = site['words'][head]['slug'], quotations['forms'][head], head.rstrip('.!?')
        stems = sorted(index.paradigm.get(head, ()))
        classes |= {cls for cls, _ in stems}
        words.append('|'.join((head, '' if slug == b.fold(head) else slug, ' '.join(sorted(own - {bare}) + ([] if bare in own else ['-'])),
                               ' '.join(f'{cls} {b.uv_fold(stem)}' for cls, stem in stems))))
    data = {'collections': [[slug, COLLECTIONS[slug][1], collection['rows']] for slug, collection in quotations['collections'].items()],
            'ids': line(ids), 'cites': line(cites), 'latin': line(latin), 'notes': line(notes), 'marks': ''.join(marks), 'words': '\n'.join(words),
            'endings': {cls: ' '.join(sorted({b.uv_fold(ending) for ending in b._LINK_ENDINGS[cls]})) for cls in sorted(classes)}}
    return 'window.quotationsData = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'


# The pages -----------------------------------------------------------------------------------------
# The English of these pages is Claude's wording, for Jack's review, but for the names of the groups and
# the occasions and the notes, which come with the data.

CHILD_MARK = '<span class="lq-child" title="Natural to say to or with a small child">✓ for small children</span>'


def _draw_rows(quotations, site, b):
    """What stands under each row, alike on every page; its Latin is drawn by occurrences."""
    records = site['records']
    for row in every_row(quotations):
        lines = [f'<p class="lq-use">{inline(row["use"])}</p>'] if row['use'] else []
        lines += [f'<p class="lq-more"><span class="lab">{escape(name)}</span> {inline(text)}</p>' for name, text in row['more']]
        if row['records']:
            keys = sorted(row['records'], key=lambda key: (records[key]['english'].lower(), key))
            heads = [records[key]['english'] for key in keys]
            named = lambda key: records[key]['english'] + (f' ({records[key]["sense"]})' if heads.count(records[key]['english']) > 1 and 'sense' in records[key] else '')
            lines.append('<p class="lq-in">In the lexicon: ' + ', '.join(f'<a href="../c/{key}.html">{escape(named(key))}</a>' for key in keys) + '</p>')
        whole = site.get('text_links', {}).get(('row', row['order']))
        if whole:
            lines.append(f'<p class="lq-in">Whole text: <a href="../texts/{whole["slug"]}.html" lang="la">{escape(whole["title"].replace("[", "(").replace("]", ")"))}</a></p>')
        row['notes'] = ''.join(lines)


def _item(row, anchor, href, what, latin):
    language = ' lang="la"' if _MACRON.search(row['cite']) else ''
    return (f'<li class="lq" id="{anchor}"{" data-child" if row["child"] else ""}><p class="la tap" lang="la">{latin}</p>'
            f'<p class="lq-src"><a class="lq-cite" href="{href}" title="{what}"{language}>{escape(row["cite"])}</a>'
            f'{CHILD_MARK if row["child"] else ""}</p>{row["notes"]}</li>')


def _tools(rows):
    """The filter of a page: a field, and the switch for small children where the page has lines of both
    kinds. They need scripts (src/loci.js); without them the stylesheet hides them."""
    switch = ('<button type="button" class="lq-switch" id="lq-child" aria-pressed="false">Only lines for small children</button>'
              if len({row['child'] for row in rows}) == 2 else '')
    return ('<form class="lq-tools" role="search" aria-label="These quotations"><p class="lq-field"><input id="lq-q" type="search" autocomplete="off" '
            'enterkeyhint="done" placeholder="Filter: Latin or English" aria-label="Filter these quotations">'
            f'<button type="button" class="clear" id="lq-clear">Clear</button></p><p class="lq-row">{switch}'
            f'<span class="lq-count" id="lq-count" role="status" aria-live="polite">{len(rows):,} quotations</span></p></form>'
            '<p class="lq-none" id="lq-none" hidden>No quotation on this page has that.</p>')


# Folded as soon as it is read, so that the first quotation is not far down a phone's screen; without
# scripts it stays open, and nothing is out of reach.
_FOLD = "<script>document.currentScript.previousElementSibling.removeAttribute('open')</script>"


def _folded(name, content, kind):
    return f'<details class="lq-fold {kind}" open><summary>{name}</summary>{content}</details>{_FOLD}'


def _collection_page(collection, b):
    blocks, opening = list(collection['blocks']), []
    while blocks and blocks[0]['type'] == 'prose':
        opening.append(blocks.pop(0))
    parts = any(block['type'] == 'heading' and block['level'] == 1 for block in blocks)
    taken, sections, out, stack = set(collection['ids']), [], [], []
    for block in blocks:
        if block['type'] == 'heading':
            level = block['level']
            while stack and stack[-1] >= level:
                stack.pop()
                out.append('</section>')
            stack.append(level)
            name = re.sub(r'[^a-z0-9]+', '-', b.fold(re.split(r' — |: | \(', block['text'].replace('*', ''))[0])).strip('-')
            anchor = base = f's-{name or "section"}'
            n = 1
            while anchor in taken:
                n += 1
                anchor = f'{base}-{n}'
            taken.add(anchor)
            tag = f'h{level + 1 if parts else level}'
            sections.append((level, anchor, block['text']))
            out.append(f'<section class="lq-sec" aria-labelledby="{anchor}"><{tag} id="{anchor}" class="lq-h{level}">{bilingual(block["text"])}</{tag}>')
        elif block['type'] == 'prose':
            out.append(f'<div class="lq-prose">{prose(block["md"])}</div>')
        elif block['type'] == 'table':
            head = ''.join(f'<th scope="col">{inline(cell)}</th>' for cell in block['columns'])
            body = ''.join('<tr>' + ''.join(f'<td>{inline(cell)}</td>' for cell in row) + '</tr>' for row in block['rows'])
            out.append('<div class="lq-prose lq-table" tabindex="0" role="region" aria-label="Table">'
                       f'<table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>')
        else:
            out.append('<ul class="lqs">' + ''.join(_item(row, row['id'], '#' + row['id'], 'Link to this quotation', row['la']) for row in block['rows']) + '</ul>')
    out += ['</section>'] * len(stack)
    top = min((level for level, *_ in sections), default=1)
    contents = '<ol class="lq-contents">' + ''.join(f'<li class="in-{level - top}"><a href="#{anchor}"><span>{bilingual(text)}</span></a></li>' for level, anchor, text in sections) + '</ol>'
    english, slug, count = collection['english'], collection['slug'], f'{collection["rows"]:,}'
    body = ('<div class="quotations"><p class="kind"><a href="../loci.html">Quotations</a></p>'
            f'<h1 class="page-title">{escape(english)}</h1><p class="lq-title">{bilingual(collection["title"])}</p>'
            + (_folded('About this collection', ''.join(prose(block['md']) for block in opening), 'lq-about') if opening else '')
            + (_folded(f'Sections ({len(sections)})', contents, 'lq-sections') if len(sections) > 1 else '')
            + _tools(rows_of(collection)) + '\n'.join(out) + '</div>')
    return b.page_shell(f'{english}: Latin quotations for everyday life · {b.SITE_NAME}',
                        f'{count} lines of Latin ({english}) that can be said in everyday life, each with its place and a note on its use.',
                        f'loci/{slug}.html', '../', body, scripts=('loci',), current='quotations')


def _occasion_page(occasion, rows, quotations, b):
    groups = {}
    for row in rows:
        groups.setdefault(row['slug'], []).append(row)
    names = {slug: escape(quotations['collections'][slug]['english']) for slug in groups}
    contents = ('<ol class="lq-contents">' + ''.join(f'<li><a href="#from-{slug}"><span>{name} <span class="lq-n">{len(groups[slug])}</span></span></a></li>'
                                                      for slug, name in names.items()) + '</ol>')
    sections = '\n'.join(
        f'<section class="lq-sec" aria-labelledby="from-{slug}"><h2 id="from-{slug}" class="lq-h2"><a href="{slug}.html">{names[slug]}</a></h2><ul class="lqs">'
        + ''.join(_item(row, f'{slug}-{row["id"]}', f'{slug}.html#{row["id"]}', 'This line in its collection', row['la_plain']) for row in found) + '</ul></section>'
        for slug, found in groups.items())
    english, key = occasion['english'], occasion['id']
    body = ('<div class="quotations"><p class="kind"><a href="../loci.html">Quotations</a></p>'
            f'<h1 class="page-title">{escape(english)}</h1><p class="lq-title"><span lang="la">{escape(occasion["latin"])}</span></p>'
            + (_folded(f'Authors ({len(groups)})', contents, 'lq-sections') if len(groups) > 1 else '') + _tools(rows) + sections + '</div>')
    return b.page_shell(f'{english}: Latin quotations by occasion · {b.SITE_NAME}',
                        f'{len(rows):,} lines from Latin authors for an occasion of everyday life ({english[0].lower() + english[1:]}), each with its place and a note on its use.',
                        f'loci/occasion-{key}.html', '../', body, scripts=('loci',), current='quotations')


def _index_page(quotations, occasions, whole, b):
    line = lambda href, english, latin, count: (
        f'<li><a href="{href}"><span class="toc-name">{escape(english)}</span><span class="toc-n">{count:,}<span class="vh"> quotations</span></span>'
        f'<span class="toc-la">{latin}</span></a></li>')
    authors = ''.join(
        f'<h3 class="lq-group">{escape(group["english"])} <span lang="la">{escape(group["latin"])}</span></h3><ol class="toc">'
        + ''.join(line(f'loci/{item["slug"]}.html', COLLECTIONS[item['slug']][0], bilingual(item['title']), item['rows']) for item in group['collections'])
        + '</ol>' for group in quotations['groups'])
    listed = ''
    if occasions:
        listed = ('<div class="rubric"><h2 id="by-occasion">By occasion</h2></div><ol class="toc">' + ''.join(
            line(f'loci/occasion-{key}.html', quotations['occasions'][key]['english'], f'<span lang="la">{escape(quotations["occasions"][key]["latin"])}</span>', len(rows))
            for key, rows in occasions.items()) + '</ol>')
    # The search across all the quotations (src/quotations.js), hidden without scripts. Its words are Claude's.
    tools = ('<form class="lq-tools" id="lq-search" role="search" action="loci.html" aria-label="All the quotations"><p class="lq-field">'
             '<input id="lq-q" type="search" name="q" autocomplete="off" enterkeyhint="search" placeholder="Search all the quotations" '
             'aria-label="Search all the quotations"><button type="button" class="clear" id="lq-clear">Clear</button></p><p class="lq-row" id="lq-row" hidden>'
             '<button type="button" class="lq-switch" id="lq-child" aria-pressed="false">Only lines for small children</button>'
             '<span class="lq-count" id="lq-count" role="status" aria-live="polite"></span></p></form>'
             '<section id="lq-found" aria-label="Quotations found" hidden><ul class="lqs" id="lq-list"></ul>'
             '<p class="lq-none" id="lq-none" hidden>No quotation has that.</p>'
             '<button type="button" class="more-results" id="lq-more" hidden></button></section>')
    body = ('<div class="quotations-index"><h1 class="page-title">Quotations</h1><p class="lq-title"><span lang="la">Locī</span></p>'
            f'<p class="lead">{quotations["total"]:,} lines from Latin authors, from Plautus to Comenius, chosen because they can be said in everyday life. '
            'Each has its place and a note on its use; ✓ marks what is natural to say to or with a small child.</p>'
            + tools + '<div id="lq-index">' + ('<p class="page-contents"><a href="#by-author">By author</a><a href="#by-occasion">By occasion</a>' + ('<a href="texts.html">Whole texts</a>' if whole else '') + '</p>' if occasions else '')
            + f'<div class="rubric"><h2 id="by-author">By author</h2></div>{authors}{listed}</div></div>')
    return b.page_shell(f'Quotations for everyday life · {b.SITE_NAME}',
                        f'{quotations["total"]:,} lines from Latin authors, from Plautus to Comenius, to say in everyday life, by author and by occasion.',
                        'loci.html', '', body, scripts=('quotations',), current='quotations')


def paths(quotations):
    """The section's pages, for the sitemap: the index, the collections, the occasions."""
    return ['loci.html'] + [f'loci/{slug}.html' for slug in quotations['collections']] + [f'loci/occasion-{key}.html' for key in by_occasion(quotations)]


def pages(quotations, site, b):
    """{path: page} for the whole section."""
    _draw_rows(quotations, site, b)
    occasions = by_occasion(quotations)
    out = {'loci.html': _index_page(quotations, occasions, bool(site.get('texts')), b)}
    out.update({f'loci/{slug}.html': _collection_page(collection, b) for slug, collection in quotations['collections'].items()})
    out.update({f'loci/occasion-{key}.html': _occasion_page(quotations['occasions'][key], rows, quotations, b) for key, rows in occasions.items()})
    return out
