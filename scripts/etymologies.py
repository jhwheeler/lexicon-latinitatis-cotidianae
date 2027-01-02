"""The etymologies of the lexicon's words, and the game made from them (Jack, 2 January 2027).

data/etymologies/<letter>.json is the one place where a word's origin is written. Two things are
drawn from it and from nothing else: the line "Origin" on the word's page, and the game Vērē an
falsō? (vere-an-falso.html), which asks whether an ancient author explained a word rightly. Nobody
writes the verdict: each word says what it comes from (`from`), what it is only related to (`kin`),
what it does not come from (`not`), and where scholars are divided (`disputed`), and the verdict on
an author's explanation follows from where his words stand. So a corrected etymology corrects the
game. The format is in docs/data-format.md, "Etymologies"."""
import json
import re
from html import escape

AUTHORS = {'varro': 'Varro'}      # the collections of data/loci/ whose explanations may be asked about
LISTS = ('from', 'kin', 'not', 'disputed')
MARK = re.compile(r'_([^_]+)_|\*([^*]+)\*')


def load(root, words, quotations, require):
    """{head: entry}, checked against the lexicon's words and the quotations."""
    rows = {(slug, row['id']): row for slug in AUTHORS for block in quotations['collections'][slug]['blocks'] for row in block.get('rows', [])}
    found = {}
    for path in sorted((root / 'data/etymologies').glob('*.json')):
        name = f'data/etymologies/{path.name}'
        try:
            data = json.loads(path.read_text(encoding='utf-8'))
        except ValueError as error:
            raise ValueError(f'{name}: not valid JSON ({error})') from None
        require(set(data) == {'version', 'words'} and data['version'] == 1, f'{name}: needs version 1 and words')
        for entry in data['words']:
            head = entry.get('word')
            where = f'{name}: {head}'
            require(head in words, f'{where} is not a word of the lexicon')
            require(head not in found, f'{where} is there twice')
            require(not set(entry) - {'word', 'origin', 'sources', 'ancient', 'probable', *LISTS}, f'{where}: an unknown field')
            require(isinstance(entry.get('origin'), str) and entry['origin'].strip(), f'{where}: no origin')
            require(isinstance(entry.get('sources'), list) and entry['sources'], f'{where}: no sources')
            require(entry.get('probable', True) is True, f'{where}: probable is true or left out')
            named = [n for key in LISTS for n in entry.get(key, [])]
            require(len(set(named)) == len(named), f'{where}: a word stands in two of the lists {", ".join(LISTS)}')
            for key in ('from', 'kin', 'disputed'):
                for other in entry.get(key, []):
                    require(mentions(entry['origin'], other), f'{where}: {other} is in "{key}" and not in the origin line')
            for claim in entry.get('ancient', []):
                require(set(claim) == {'quotation', 'from', 'claim'} and claim['from'], f'{where}: an explanation needs quotation, from, and claim')
                slug, _, row = claim['quotation'].partition('/')
                require(slug in AUTHORS, f'{where}: {slug} has no name in AUTHORS (scripts/etymologies.py)')
                require((slug, row) in rows, f'{where}: no quotation {claim["quotation"]}')
                for other in claim['from']:
                    require(other in named, f'{where}: {AUTHORS[slug]} names {other}; say in one of {", ".join(LISTS)} what it is to the word')
                    require(mentions(claim['claim'], other), f'{where}: {other} is not in the explanation as we give it')
            found[head] = entry
    return {'words': found, 'rows': rows}


def mentions(text, name):
    return re.search(rf'(?<!\w){re.escape(name)}(?!\w)', text, re.I) is not None


def verdict(entry, claim):
    """'right', 'partly', or 'wrong', from the entry alone; None where scholars are divided, which is
    not asked."""
    of = {name: key for key in LISTS for name in entry.get(key, [])}
    kinds = {of[name] for name in claim['from']}
    if 'disputed' in kinds:
        return None
    return 'right' if kinds == {'from'} else 'wrong' if kinds == {'not'} else 'partly'


def html(text, words, prefix, query='', current=None):
    """*Latin* in italic, a link where it is a word of the lexicon; _another language_ in italic."""
    def piece(match):
        other, latin = match.groups()
        if other:
            return f'<i>{other}</i>'
        head = latin if latin in words else latin[0].lower() + latin[1:]      # a word that opens a sentence
        slug = words[head]['slug'] if head in words and head != current else ''
        inner = f'<i lang="la">{latin}</i>'
        return f'<a href="{prefix}{slug}.html{query}">{inner}</a>' if slug else inner
    return MARK.sub(piece, escape(text, quote=False))


def line(head, site):
    """The line "Origin" of a word's page, or nothing."""
    entry = site.get('etymologies', {'words': {}})['words'].get(head)      # a test may draw one page alone
    if not entry:
        return ''
    return (f'<p class="origin"><span class="fam-label">Origin:</span> {html(entry["origin"], site["words"], "", current=head)} '
            f'<span class="src">{"; ".join(entry["sources"])}</span></p>')


def listed(names):
    names = [f'*{name}*' if re.match(r'[A-Za-zĀĒĪŌŪāēīōū]', name) else name for name in names]
    return ', '.join(names[:-1]) + (' or ' if len(names) > 1 else '') + names[-1]


def reason(entry, claim):
    """Why the answer is what it is, in a sentence made from the lists."""
    word = f'*{entry["word"]}*'
    part = {key: [n for n in claim['from'] if n in entry.get(key, [])] for key in LISTS}
    both = listed(part['from']).replace(' or ', ' and ') if part['from'] else ''
    kin = listed(part['kin']).replace(' or ', ' and ') if part['kin'] else ''
    if not part['kin'] and not part['not']:
        return f'{word} {"probably comes" if entry.get("probable") else "does come"} from {both}.'
    if part['from']:
        return f'{word} comes from {both}, not from {listed(part["kin"] + part["not"])}.'
    if part['kin'] and part['not']:
        return f'{word} is related to {kin}, but not to {listed(part["not"])}.'
    if part['kin']:
        return f'{word} is related to {kin}, but does not come from it.'
    return f'{word} does not come from {listed(part["not"])}.'


def questions(site):
    """The game's questions, one for each explanation that can be judged, and how many cannot."""
    data, words, out, left = site['etymologies'], site['words'], [], 0
    for head, entry in sorted(data['words'].items(), key=lambda item: words[item[0]]['slug']):
        for claim in entry.get('ancient', []):
            answer = verdict(entry, claim)
            if answer is None:
                left += 1
                continue
            slug, _, row = claim['quotation'].partition('/')
            key = f'{words[head]["slug"]}-{slug}'
            query = f'?ex=vere-an-falso&amp;ad={key}'
            shown = lambda text: html(text, words, 'l/', query)
            row = data['rows'][slug, row]
            out.append({'id': key, 'word': head, 'slug': words[head]['slug'], 'latin': row['latin'], 'cite': f'{AUTHORS[slug]}, {row["cite"]}',
                        'author': AUTHORS[slug], 'claim': html(claim['claim'], {}, ''), 'answer': answer, 'reason': shown(reason(entry, claim)),
                        'origin': shown(entry['origin']), 'sources': '; '.join(entry['sources'])})
    ids = [question['id'] for question in out]
    if len(set(ids)) != len(ids):
        raise ValueError('data/etymologies: two explanations of one word by one author')
    return out, left


def game_data(site):
    found, left = questions(site)
    count = {answer: sum(question['answer'] == answer for question in found) for answer in ('right', 'partly', 'wrong')}
    print(f'Etymologies: {len(site["etymologies"]["words"])} words; Vērē an falsō?: {len(found)} questions '
          f'({count["right"]} right, {count["partly"]} partly, {count["wrong"]} wrong), {left} left out as disputed.')
    return ('// Generated by scripts/build.py from data/etymologies/. Do not edit.\n'
            'window.lexiconVere = ' + json.dumps({'questions': found}, ensure_ascii=False, separators=(',', ':')) + ';\n')
