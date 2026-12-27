"""The flash cards of the quotations: which rows of data/loci/ make a card, and the English cue made
from a row's note. Practice decks by author were asked for by Jack on 24 December 2026; the rules here
are Claude's, for him to judge. scripts/build.py writes data() to assets/quotation-cards.js, which
src/practice.js reads only when a deck of quotations is chosen.

A card shows the English of a line and, where the note says it, when to say it; the reader says the
Latin. The notes were written to stand beside the Latin, so many cannot be a cue: some give only the
occasion, some translate only a part, some quote the Latin. A cue is therefore never put together from
what might do: the first translation in quotation marks is taken if it stands for the whole line, and a
row that fails any test is left out, with the reason (REASONS). Nothing here counts on the number of
rows, and nothing reads a row's own id, which is not kept from one export to the next.
"""
from collections import Counter
import hashlib
import json
from pathlib import Path
import re

import loci

# The default deck is the lines most often of use (rate 3) of so many Latin words at most. A longer line
# is hard to say from its English alone; the reader can add them.
SHORT = 10
# English words for each Latin word, at the least, for a translation to be of the whole line. English
# needs more words than Latin; with fewer, the note mostly gives only a part of the line.
COVERS = 0.9
# The authors of rows that stand in another author's collection (loci.OTHER_AUTHORS), as a card names them.
OTHERS = {('cato', 'Col.'): 'Columella', ('cato', 'Varr.'): 'Varro', ('varro', 'Gell.'): 'Gellius', ('varro', 'Non.'): 'Nonius',
          ('augustinus', 'Ambr.'): 'Ambrose',
          ('patricius-beda-anselmus', 'Patr.'): 'Patrick', ('patricius-beda-anselmus', 'Anselm.'): 'Anselm',
          ('patricius-beda-anselmus', 'Eadm.'): 'Eadmer', ('aquinas', 'Ps.-Thom.'): 'a letter once thought to be by Aquinas'}
# Words that are spelt alike in English and in Latin but are not the same word: they give nothing away.
ALIKE = {'a', 'ad', 'an', 'at', 'die', 'dies', 'do', 'es', 'fare', 'has', 'hic', 'his', 'i', 'in', 'is', 'it', 'late', 'male',
         'me', 'more', 'no', 'o', 'one', 'per', 'quit', 're', 'si', 'sit', 'sum', 'sole', 'tot', 'use', 'us', 'vice'}
# The ids that are gone, and what became of them: {"moved": {old: new}, "removed": [old]}, each "<collection>:<id>".
# scripts/quotation_ids.py finds an id that is gone without a line here.
GONE = 'data/quotation-cards/gone.json'
CARD = re.compile(r'[a-z0-9-]+:[0-9a-f]{10}')
REASONS = ('no translation', 'only a part', 'gives the Latin away', 'not one plain line', 'the same line again')

_WORD = re.compile(r"[^\W\d_]+(?:['’-][^\W\d_]+)*")
_LATIN = re.compile(r'[*āēīōūȳĀĒĪŌŪȲ\u0370-\u03ff\u1f00-\u1fff]')
# Remarks on the text, on another line, or on the collection, which mean nothing on a card.
_REMARK = re.compile(r'\b(?:Latin Library|Perseus|Loeb|OCT|ccel|cf|class|Servius|Müller|Notae|manuscripts?|editions?|the text has|previous|next line|'
                     r'(?:last|first) (?:half|line|(?:two |three |four )?words)|like this one|see (?:the|also)|etymology|cognate|inherited|'
                     r'ablative|accusative|genitive|dative|subjunctive|future|imperative|perfect)\b|^(?:\w+ )?(?:right|wrong)\b', re.I)
_TITLE = re.compile(r'^\s*(?:\*\*[^*]+\*\*|\*[^*]+\*)\s*')      # **Turturēs.**: the name of the poem or chapter
_ASIDE = re.compile(r'\s*\([^()]*\)')
_JOIN = re.compile(r'[\s—/;,.…]*')                              # what may stand between the turns of a dialogue


def words(text):
    return _WORD.findall(text)


def _curly(text):
    return re.sub(r"(?:(?<=^)|(?<=[\s(“—]))'(?=\w)", '‘', text).replace("'", '’')


def _occasion(text):
    """What is left of a note beside its translation, as far as it is plain English about the use."""
    text = _ASIDE.sub(lambda aside: '' if _LATIN.search(aside.group(0)) or _REMARK.search(aside.group(0)) or re.search(r'[\d"]', aside.group(0)) else aside.group(0), text)
    kept = []
    for sentence in re.split(r'(?<=[.;])\s+', text.strip(' —:;,')):
        if _LATIN.search(sentence) or _REMARK.search(sentence) or sentence.count('(') != sentence.count(')') or sentence.count('"') % 2:
            break
        kept.append(sentence)
    said = ' '.join(kept).strip(' —:;,.')
    said = said[1:-1] if re.fullmatch(r'\([^()]*\)', said) else said
    return _curly(re.sub(r'"([^"]*)"', r'“\1”', said))


def cue(row, b):
    """(the English of the line, when to say it), or the reason why the row makes no card."""
    latin, note = row['latin'], row['use']
    if '*' in latin or ' / ' in latin or latin.startswith(loci.OMISSION):
        return 'not one plain line'
    note = _TITLE.sub('', note)
    # Brackets outside the quotation marks are asides: a quotation in one is not the translation.
    pieces = [(match.group(0), match.group(1)) for match in re.finditer(r'"([^"]*)"|\([^()]*\)|[^"()]+|[()]', note)]
    at = next((n for n, (_, quoted) in enumerate(pieces) if quoted), None)
    if at is None:
        return 'no translation'
    turns = latin.count(' — ') + 1
    quoted, end, before = [pieces[at][1]], at + 1, ''.join(piece for piece, _ in pieces[:at])
    if turns > 1:      # a dialogue: its turns may each have quotation marks of their own
        for n in range(at + 1, len(pieces)):
            if pieces[n][1]:
                quoted.append(pieces[n][1])
                end = n + 1
            elif not _JOIN.fullmatch(pieces[n][0]):
                break
    after = ''.join(piece for piece, _ in pieces[end:])
    said = ' — '.join(quoted).strip()
    if before.strip() and not before.rstrip().endswith((':', '.', '—')) or re.match(r'\s*\w', _ASIDE.sub('', after)):
        return 'only a part'      # the quotation is a piece of the note's own sentence
    if len(words(said)) < COVERS * len(words(latin)) or said.count(' — ') + 1 < turns:
        return 'only a part'
    if _LATIN.search(said) or re.search(r'\bX\b', said):
        return 'gives the Latin away'
    first, then = _occasion(before), _occasion(after)
    occasion = first + (('. ' if then[0].isupper() else '; ') if first and then else '') + then
    # No word of the answer, but for names, which the translation has to give.
    answer = {b.fold(word): word for word in words(latin)}
    shared = [word for word in words(said + ' ' + occasion) if b.fold(word) in answer and b.fold(word) not in ALIKE
              and not (word[0].isupper() and answer[b.fold(word)][0].isupper() and len(word) > 2)]
    return 'gives the Latin away' if shared else (_curly(said), occasion)


def card_id(row, b):
    """A card's id within its collection: its citation and its first six words, folded and hashed. A row's
    own id will not do: it is the citation with a number for the second and third row of one place, so a
    row added or moved would shift it, and a reader's progress would pass to another line."""
    first = [b.fold(word) for word in words(row['latin'])[:6]]
    return hashlib.sha256(json.dumps([row['slug'], ' '.join(b.fold(row['cite']).split()), first]).encode('utf-8')).hexdigest()[:10]


def choose(quotations, b):
    """{slug: ([(id, row, cue, occasion)], Counter of the reasons)}, the cards in the collection's order.
    Of rows that share an id (the same place and beginning) the most usable is the card, then the first
    by its text, so that the order of the rows decides nothing."""
    chosen = {}
    for slug, collection in quotations['collections'].items():
        cards, left = {}, Counter()
        for row in loci.rows_of(collection):
            made = cue(row, b)
            if isinstance(made, str):
                left[made] += 1
                continue
            key, rank = card_id(row, b), (-row['rate'], row['latin'])
            if key in cards:
                left['the same line again'] += 1
                if cards[key][0] <= rank:
                    continue
            cards[key] = (rank, (key, row, *made))
        chosen[slug] = (sorted((card for _, card in cards.values()), key=lambda card: card[1]['order']), left)
    return chosen


def gone(root):
    """(moved, removed) of GONE, checked in its form; moved leads straight to the last id of a line that has
    moved more than once."""
    found = json.loads((Path(root) / GONE).read_text(encoding='utf-8'))
    loci.require(isinstance(found, dict) and set(found) == {'moved', 'removed'} and isinstance(found['moved'], dict) and isinstance(found['removed'], list),
                 f'{GONE}: expected "moved" (an object) and "removed" (a list)')
    moved, removed = found['moved'], found['removed']
    for key in (*moved, *moved.values(), *removed):
        loci.require(isinstance(key, str) and CARD.fullmatch(key), f'{GONE}: not a card, <collection>:<id>: {key}')
    both = sorted(moved.keys() & set(removed))
    loci.require(not both, f'{GONE}: both moved and removed: {", ".join(both)}')
    last = {}
    for old, new in moved.items():
        way = {old}
        while new in moved and new not in way:
            way.add(new)
            new = moved[new]
        loci.require(new not in way, f'{GONE}: {old} moves in a circle')
        last[old] = new
    return last, set(removed)


def data(quotations, b, moved=None):
    """The cards as a script, so that they work from disk as the vocabulary's do. `short` is SHORT, for the
    page to say. Each author (a collection, in reading order; one without cards is left out) has i (its
    slug), n (its name in English), and c, its cards: i (card_id), e (the English), w (when to say it),
    l (the Latin), c (the citation), r (the row's id, for the link to its place), a (the author, where it is not
    the collection's), and u, g, and k, each 1 or not there: among the most usable, long, natural with
    a small child. `moved` has the ids that have moved ({old: new}, from gone): the page takes a reader's
    progress from the one to the other."""
    authors = []
    for slug, (chosen, _) in choose(quotations, b).items():
        cards = []
        for key, row, english, occasion in chosen:
            other = next((name for (of, author), name in OTHERS.items() if of == slug and row['authority'].startswith(author)), '')
            card = {'i': key, 'e': english, 'w': occasion, 'l': row['latin'], 'c': row['cite'], 'r': row['id'], 'a': other,
                    'u': int(row['rate'] == 3), 'g': int(len(words(row['latin'])) > SHORT), 'k': int(row['child'])}
            cards.append({name: value for name, value in card.items() if value})
        if cards:
            authors.append({'i': slug, 'n': quotations['collections'][slug]['english'], 'c': cards})
    return ('window.lexiconQuotationCards = '
            + json.dumps({'short': SHORT, 'moved': moved or {}, 'authors': authors}, ensure_ascii=False, separators=(',', ':')) + ';\n')
