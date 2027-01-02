"""The etymologies of the lexicon's words, and the game made from them (Jack, 2 January 2027).

data/etymologies/<letter>.json is the one place where a word's origin is written. Two things are
drawn from it and from nothing else: the etymology on the word's page, and the game Vērē an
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
TYPES = ('inherited', 'borrowed', 'derived', 'compound', 'imitative', 'name', 'form', 'unknown')
FIELDS = {'word', 'form', 'type', 'origin', 'stages', 'root', 'cognates', 'discussion', 'probable', 'sources', 'ancient', *LISTS}
LANGUAGES = {'PIE': 'Proto-Indo-European', 'PIt': 'Proto-Italic'}
GREEK = re.compile('[\u0370-\u03ff\u1f00-\u1fff]')
MARK = re.compile(r'_([^_]+)_|\*([^*]+)\*')


def load(root, words, quotations, require):
    """{head: its entries}, checked against the lexicon's words and the quotations. A head has one entry,
    or one for each of its words (volō, velle and volō, volāre), told apart by `form`."""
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
            require(all(entry.get('form') and other.get('form') and entry['form'] != other['form'] for other in found.get(head, [])),
                    f'{where} is there twice')
            require(not set(entry) - FIELDS, f'{where}: an unknown field')
            require(entry.get('type') in TYPES, f'{where}: type must be one of {", ".join(TYPES)}')
            for key in ('stages', 'cognates'):
                for item in entry.get(key, []):
                    require(set(item) <= {'lang', 'form', 'gloss'} and item.get('lang') and item.get('form'), f'{where}: {key} need lang and form')
            for item in entry.get('stages', []):
                require(item['lang'] not in LANGUAGES or '*' in item['form'], f'{where}: {item["form"]} is reconstructed and needs its asterisk')
            require(set(entry.get('root', {'form'})) <= {'form', 'gloss'}, f'{where}: a root has form and gloss')
            prose = ' '.join([entry.get('origin') or '', *entry.get('discussion', [])])
            require(isinstance(entry.get('origin'), str) and entry['origin'].strip(), f'{where}: no origin')
            require(isinstance(entry.get('sources'), list) and entry['sources'], f'{where}: no sources')
            require(entry.get('probable', True) is True, f'{where}: probable is true or left out')
            named = [n for key in LISTS for n in entry.get(key, [])]
            require(len(set(named)) == len(named), f'{where}: a word stands in two of the lists {", ".join(LISTS)}')
            for key in ('from', 'kin', 'disputed'):
                for other in entry.get(key, []):
                    require(mentions(prose, other), f'{where}: {other} is in "{key}" and not in the text')
            for claim in entry.get('ancient', []):
                require(set(claim) == {'quotation', 'from', 'claim'} and claim['from'], f'{where}: an explanation needs quotation, from, and claim')
                slug, _, row = claim['quotation'].partition('/')
                require(slug in AUTHORS, f'{where}: {slug} has no name in AUTHORS (scripts/etymologies.py)')
                require((slug, row) in rows, f'{where}: no quotation {claim["quotation"]}')
                for other in claim['from']:
                    require(other in named, f'{where}: {AUTHORS[slug]} names {other}; say in one of {", ".join(LISTS)} what it is to the word')
                    require(mentions(claim['claim'], other), f'{where}: {other} is not in the explanation as we give it')
            found.setdefault(head, []).append(entry)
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


def _other(form):
    """A form that is not Latin: Greek upright, the rest in italic (also *smīχeslī, with its one Greek letter)."""
    return escape(form) if GREEK.search(form) and not re.search('[a-z]', form) else f'<i>{escape(form)}</i>'


def _gloss(item):
    return f' “{escape(item["gloss"].replace("“", "‘").replace("”", "’"))}”' if item.get('gloss') else ''


def line(head, site):
    """The etymology in one line, for the top of a page whose senses are long: the chain of the word's
    earlier forms, or what it was made from, and the way to the whole of it further down."""
    entries = site.get('etymologies', {'words': {}})['words'].get(head, [])      # a test may draw one page alone
    if len(entries) != 1:
        return f'<p class="ety-line"><a href="#etymology">Etymology ↓</a></p>' if entries else ''
    entry = entries[0]
    if entry.get('stages'):
        doubt = 'perhaps ' if re.match('Uncertain|Unknown|Perhaps|Probably|Possibly', entry['origin']) or entry['type'] == 'unknown' else ''
        links = [f'<span class="ety-lang">{escape("PIE" if stage["lang"] == "PIE" else LANGUAGES.get(stage["lang"], stage["lang"]))}</span> {_other(stage["form"])}'
                 + (_gloss(stage) if i == 0 else '') for i, stage in enumerate(entry['stages'])]
        text = doubt + ' <span class="ety-to">›</span> '.join(links + [f'<i lang="la">{escape(head)}</i>']) + '.'
    else:
        text = html(entry['origin'], site['words'], '', current=head)
    return f'<p class="ety-line"><span class="fam-label">Etymology:</span> {text} <a href="#etymology">More ↓</a></p>'


def section(head, site):
    """The whole etymology, open, in a section of its own."""
    entries = site.get('etymologies', {'words': {}})['words'].get(head, [])
    if not entries:
        return ''
    words, parts = site['words'], []
    for entry in entries:
        text = lambda value: html(value, words, '', current=head)
        if len(entries) > 1:
            parts.append(f'<h3 class="ety-form" lang="la">{escape(entry["form"])}</h3>')
        parts.append(f'<p class="ety-origin">{text(entry["origin"])}</p>')
        if entry.get('stages'):
            parts.append('<ul class="ety-stages">' + ''.join(
                f'<li><span class="ety-lang">{escape(LANGUAGES.get(stage["lang"], stage["lang"]))}</span><span>{_other(stage["form"])}{_gloss(stage)}</span></li>'
                for stage in entry['stages']) + '</ul>')
        if entry.get('root'):
            parts.append(f'<p class="ety-row"><span class="ety-label">Root</span> {_other(entry["root"]["form"])}{_gloss(entry["root"])}</p>')
        if entry.get('cognates'):
            parts.append('<p class="ety-row"><span class="ety-label">Cognates</span> ' + ', '.join(
                f'{escape(item["lang"])} {_other(item["form"])}{_gloss(item)}' for item in entry['cognates']) + '</p>')
        if entry.get('discussion'):
            parts.append(f'<p class="ety-row"><span class="ety-label">Discussion</span> {" ".join(text(sentence) for sentence in entry["discussion"])}</p>')
        parts.append(f'<p class="ety-sources">{"; ".join(entry["sources"])}</p>')
    return ('<section class="sec ety" id="etymology" aria-labelledby="etymology-h"><div class="sec-head"><h2 id="etymology-h">Etymology</h2></div>'
            + ''.join(parts) + '</section>')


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
    for head, entry in sorted(((head, entry) for head, entries in data['words'].items() for entry in entries), key=lambda item: words[item[0]]['slug']):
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
