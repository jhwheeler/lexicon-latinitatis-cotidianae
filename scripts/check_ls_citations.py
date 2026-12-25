#!/usr/bin/env python3
"""Check every citation marked "(Lewis & Short)" against the article it is said to come from.

    python3 scripts/check_ls_citations.py                       # every record and table of senses
    python3 scripts/check_ls_citations.py --since REV           # only the lines that REV did not have
    python3 scripts/check_ls_citations.py --since REV --until R # the lines that R has and REV had not
    python3 scripts/check_ls_citations.py --sample 0.1 --seed 1 # and print passing lines with their context
    python3 scripts/check_ls_citations.py --out FILE            # every line's verdict, as TSV

It reads the whole article in the dictionary's XML (refs/lewis-short.xml.gz of the latinitas
repository; --refs names the folder), not an extract. The article is that of the first word of the
term, or the word named after "s.v.". A line passes when each of its references stands there in
Lewis & Short's own notation: the author ("id." is the author named before it), the work ("ib." is
the work named before it), and all the numbers in order. The one number that may be missing is
the chapter that the records leave out before a section (Cic. Off. 1, 12, 38 is Off. 1.38; Plin.
35, 6, 23, § 41 is NH 35.41). If the line quotes Latin, the words must stand beside the reference,
macrons and the spelling of i/j and u/v apart. Exit status 1 if any line fails."""
import argparse
import gzip
import html
import io
import json
import random
import re
import subprocess
import sys
import tarfile
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REFS = (ROOT.parent / 'latinitas/refs', Path('/home/claude/latinitas/refs'))
MARK = re.compile(r'Lewis (?:&amp;|&) Short')
# Lewis & Short's other names for a work -> the records' (docs/records.md, abbreviations).
WORKS = {'cic': {'desen': 'sen', 'vatin': 'vat', 'partor': 'part', 'divincaecil': 'divcaec', 'divincaec': 'divcaec', 'marcell': 'marc',
                 'deimppomp': 'imppomp', 'tim': 'univ', 'deor': 'deor', 'catil': 'cat', 'amic': 'lael', 'deamic': 'lael', 'acad': 'ac', 'qfr': 'qfr', 'adqfr': 'qfr'},
         'ter': {'phorm': 'ph'}, 'tac': {'or': 'dial', 'ann': 'a'}, 'plin': {'': 'nh', 'hn': 'nh'}, 'caes': {'bg': 'bg', 'bc': 'bc'},
         'front': {'aquaed': 'aq'}, 'ov': {'remam': 'ram', 'pont': 'p', 'met': 'm', 'fast': 'f'}, 'isid': {'': 'orig'}, 'mart': {'epigr': ''}, 'app': {'met': 'm'}}
AUTHORS = {'cat': 'catull', 'marcemp': 'marcemp'}
# The dictionary gives the chapter only; the section was read in the text of the work.
SECTIONS = {('cic', 'tusc', '2.52'): '2.22', ('cic', 'cat', '1.27'): '1.11', ('cic', 'cat', '2.23'): '2.10', ('cic', 'off', '3.68'): '3.17', ('cic', 'clu', '138'): '49'}
# A headword that the XML misprints: its key for carduus is "cardu .s".
HEADS = {'carduus': 'cardus'}
CHAPTERS = {'cic', 'plin', 'varr', 'auct', 'liv', 'gell', 'quint', 'sen'}


def fold(text):
    text = unicodedata.normalize('NFD', html.unescape(text).lower())
    return ''.join(c for c in text if not unicodedata.combining(c)).replace('j', 'i').replace('v', 'u')


def key(text):
    return re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', text.lower()))


def plain(xml):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', xml))).strip()


def words(text):
    text = re.sub(r'[^a-z]+', ' ', fold(text)).strip()
    return re.sub(r'\bliter(?=a)', 'litter', re.sub(r'\bcrat\b', 'erat', text))  # "literas"; "crat", a misprint


def head_key(word):
    return re.sub(r'[^a-z]', '', fold(word))


class Dictionary:
    def __init__(self, refs):
        with gzip.open(refs / 'lewis-short.xml.gz', 'rt', encoding='utf-8') as f:
            xml = f.read()
        self.raw = defaultdict(list)
        for m in re.finditer(r'<entryFree[^>]*\bkey="([^"]+)"[^>]*>(.*?)</entryFree>', xml, re.S):
            self.raw[head_key(m[1])].append((m[1], m[2]))
        self.cache = {}

    def articles(self, word):
        k = head_key(word)
        if k not in self.cache:
            # The records write dējiciō, conjiciō; the dictionary has some of these compounds under deicio, conicio.
            keys = dict.fromkeys([k, k.replace('iici', 'ici'), HEADS.get(k, k)])
            self.cache[k] = [(name, *citations(xml)) for key_ in keys for name, xml in self.raw.get(key_, [])]
        return self.cache[k]


author_page = re.compile(r'(?:^|\s)p\.\s*$')


def split_ref(text):
    """'N. D. 2, 48, 124' -> ('nd', ['2', '48', '124'], prologue?)."""
    m = re.match(r'\W*((?:[^\d§]|\d(?=st|nd))*)', text)
    work = re.sub(r'\b(prooem|praef|prol|fin|init|al|sq|sqq|s)\b\.?', '', m[1])
    return re.sub(r'p$', '', key(work)) if author_page.search(work) else key(work), re.findall(r'\d+', text[m.end():]), re.findall(r'\b(prooem|praef|prol)\b', text)


BARE = re.compile(r"((?:[A-Z][a-z]+\.|Ov|Cato|Varro|id\.),? )(?:((?:(?:de |in |ad |[A-Z][A-Za-z]{0,6}\. ?)*|ib\. ))((?:(?:prol|praef|prooem)\. )?(?:§ ?)?\d+(?:, ?(?:§ ?)?\d+)*)|(l\. l\.))")


def citations(xml):
    """The article's text, and its citations: (author, work, numbers, start, end) in that text."""
    text, out, author, work, pos = '', [], '', '', 0
    for m in re.finditer(r'<bibl\b[^>]*>(.*?)</bibl>', xml, re.S):
        before = len(text)
        text = join(text, xml[pos:m.start()])
        a = re.search(r'<author>(.*?)</author>', m[1], re.S)
        rest = plain(m[1][a.end():] if a else m[1])
        name = key(plain(a[1])) if a else ''
        # citations that the XML leaves outside its elements
        author, work = bare(plain_keep(xml[pos:m.start()]), before, author, work, out)
        start = len(text)
        text = join(text, m[1])
        pos = m.end()
        w, numbers, pro = split_ref(rest)
        if name and name not in ('id', 'idib'):
            if name != author:
                work = ''
            author = AUTHORS.get(name, name)
        if w.startswith('ib') or (not w and numbers and name in ('', 'idib') and work):
            w = work
        w = WORKS.get(author, {}).get(w, w)
        if re.match(r'(?:dig|cod(?:th|iust|just))$', w):  # a law book, which the dictionary names without an author
            author, w = w, ''
        work = w
        after = re.match(r',? ?§ ?(\d+)', plain_keep(xml[pos:pos + 40]))
        if after and pro:
            numbers = numbers + [after[1]]
        letter = re.match(r', ?[aA], ?(\d+)', plain_keep(xml[pos:pos + 40]))
        if letter:  # an enclosed letter, Cic. Att. 9, 2, a, 1, which the XML cuts after the 2
            numbers = numbers + [letter[1]]
        out.append((author, w, numbers, start, len(text), pro))
    bare(plain_keep(xml[pos:]), len(text), author, work, out)
    text = join(text, xml[pos:])
    return text, out


def plain_keep(xml):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', xml)))


def bare(text, offset, author, work, out):
    for m in BARE.finditer(text):
        name = key(m[1])
        if name != 'id':
            if name not in KNOWN:
                continue
            author, work = AUTHORS.get(name, name), ''
        if m[4]:
            continue
        w, numbers, pro = split_ref((m[2] or '') + m[3])
        w = work if w.startswith('ib') else WORKS.get(author, {}).get(w, w)
        work = w
        out.append((author, w, numbers, offset + m.start(), offset + m.end(), pro))
    return author, work


def join(text, xml):
    return text + re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', xml)))


ONE = re.compile(r'(?P<a>[A-Z][a-z]+\.?(?: Emp\.| Fl\.| Max\.)?)? ?(?P<w>(?:(?:de|Q\.|[A-Z][A-Za-z]*\.?|in|ad)(?: |$))*)(?P<p>(?:prol|praef|prooem)\. ?)?(?P<n>\d+(?:\.\d+)*(?:[–-]\d+)?)')


def ours(line):
    """The references of a line of ours: (author, work, numbers)."""
    head = re.split(r':\s*(?=<span|\S)', line, maxsplit=1)[0]
    head = plain(re.sub(r'\(?Lewis (?:&amp;|&) Short.*', '', head))
    out, author, work = [], '', ''
    for piece in re.split(r'[;,] ?', head):
        piece = piece.strip(' .')
        via = re.match(r'(.+?) (?:ap\.|in(?= (?:Cic|Non|Gell|Serv|Rhet|Liv)\.)) (?=[A-Z])', piece)
        if via:  # "Varr. ap. Non. 176.31", "Cael. in Cic. Fam. 8.12.2": the reference is Nonius's, and Varro stands before it
            piece, author, work = piece[via.end():], '', ''
        m = re.search(r'\d', piece)
        if not m:
            if key(piece):
                author = key(piece)
            continue
        before = piece[:m.start()]
        if re.fullmatch(r'p\. ', before) and out:  # "Apul. M. 8, p. 207.39": the page and line go with the book
            out[-1] = (*out[-1][:2], out[-1][2] + re.findall(r'\d+', piece), *out[-1][3:])
            continue
        pro = re.findall(r'\b(prooem|praef|prol)\b', piece)
        parts = re.sub(r'\b(prooem|praef|prol)\b\.?', '', before).split()
        if parts:
            if key(parts[0]) in KNOWN:
                author, parts = key(parts[0]), parts[1:]
                if author in ('val', 'marc', 'cod', 'treb') and parts:
                    author, parts = author + key(parts[0]), parts[1:]
                work = ''
            if parts and parts != ['p.']:
                work = key(''.join(parts))
        out.append((author, WORKS.get(author, {}).get(work, work), re.findall(r'\d+', re.split('[–-]', piece[m.start():])[0]), pro, key(via[1].split()[0]) if via else ''))
    return out


KNOWN = set('cic caes liv plaut plin uerg verg hor ov varr quint cato col suet tac nep sall sen mart petr vitr cels gell juv lucr phaedr curt catull prop tib '
            'stat ter vulg apul app dig just luc val flor vell pers sil pall front isid tert aug aus scrib marc cod claud macr auct enn fest amm lact cassiod prud hier treb non prisc charis diom apic colum'.split())


def same(a, b, dtext=''):
    """Our numbers against the dictionary's."""
    (author, _, n, pro, _), (_, _, d, _, _, dpro) = a, b
    if bool(pro) != bool(dpro):
        return False
    if SECTIONS.get((author, a[1], '.'.join(n))) == '.'.join(d):
        return True
    if author == 'ter' and len(n) == 1 and len(d) == 3:
        return True  # Terence is cited by the line, where the dictionary has act, scene, and verse
    if (author, a[1]) == ('cic', 'par') and d[-1:] == n:
        return True
    if author == 'plin' and a[1] == 'nh' and len(d) == 4 and [d[0], d[-1]] == n:
        return True  # book, two numberings of the chapter, section
    if author == 'cato' and d[:1] == ['1'] and d[1:] == n:
        return True  # De agri cultura has one book, which the dictionary sometimes counts
    if ', p. ' in dtext and len(d) > len(n) and d[:len(re.findall(r'\d+', dtext.split(', p. ')[0]))] == n:
        return True  # the page of an edition, after the whole reference
    return n == d or (author in CHAPTERS and len(d) == len(n) + 1 and len(d) >= 2 and d[:-2] + d[-1:] == n)


def author_same(a, b):
    return a == b or {a, b} in ({'app', 'apul'}, {'cat', 'catull'})


def named(ref, c, text):
    """The same author and work. "Cod. Th.", "Treb. Poll. Claud.": the XML divides these names in other places."""
    if author_same(ref[0], c[0]) and fold(ref[1]) == fold(c[1]):
        return True
    ours_, theirs = ref[0] + ref[1], c[0] + c[1]
    return ours_ == theirs or bool(theirs) and ours_.endswith(theirs) and ours_ in key(text[max(0, c[3] - 12):c[4]])


def article_named(line):
    """The headword after "s.v.", without what follows it: a division of the article ("fēlīcitās II", "classis I B 2"),
    a colon and the dictionary's words, a remark in brackets. Two articles may be named ("ōs and sublinō")."""
    m = re.search(r's\.\s?v\. ([^,:;()]+)', plain(line))
    return re.sub(r' [IVX]+\b.*$', '', m[1]).strip(' .') if m else ''


def quoted_words(line):
    """The Latin that follows the reference and a colon; the mark may stand between ("Cic. Rep. 1.16 (Lewis & Short): …")."""
    m = re.search(r'(?:\d|Short(?:,? s\.\s?v\. (?:<span lang="la">)?[^<()]+(?:</span>)?)?\)):\s*(?=<span)', line)
    return re.findall(r'<span lang="la">(.*?)</span>', line[m.end():]) if m else []


def check(line, latin, dictionary, quoted=''):
    """(verdict, detail, article, context)."""
    sv = article_named(line)
    if sv:
        heads = [sv]
    else:
        heads = [re.sub(r'\(.*?\)', ' ', latin).replace('/', ' ').split(',')[0].split()[0].strip('.!?…')] if latin.strip() else ['']
    arts = [a for word in heads[0].split(' and ') for a in dictionary.articles(word)]
    if not arts:
        return 'fail', f'no article {heads[0]}', heads[0], ''
    refs = [] if re.match(r'(?:Traupman|M-O|Levi)', line) else ours(line)
    if not refs:
        return 'none', 'no reference in the line', heads[0], ''
    quotes = quoted_words(line)
    if quoted:
        quotes = [quoted]
    context, last = '', ''
    for number, ref in enumerate(refs):
        found = [(name, text, c) for name, text, cs in arts for c in cs
                 if named(ref, c, text) and same(ref, c, text[c[3]:c[4]])
                 and (not ref[4] or ref[4] in key(text[max(0, c[3] - 60):c[3] + 12]))]
        if not found and len(refs) == 1 and any(literally(line, text) for _, text, _ in arts):
            return 'pass', '', heads[0], ''
        if not found:
            return 'fail', 'reference not in the article: ' + ' '.join([ref[0], ref[1], *ref[2]]), heads[0], context
        if number == 0 and quotes:
            def beside(hit):
                name, text, c = hit
                near = ' ' + words(text[max(0, c[3] - 420):c[4] + 60]) + ' '
                pieces = [words(p) for q in quotes[:1] for p in re.split(r'…|\.\.\.|\([^)]*\)|\[[^\]]*\]', plain(q))]
                bare = ' ' + words(re.sub(r'\([^)]*\)', ' ', text[max(0, c[3] - 420):c[4] + 60])) + ' '
                return all(' ' + p + ' ' in near or ' ' + p + ' ' in bare for p in pieces if p)
            hits = [h for h in found if beside(h)]
            if not hits:
                return 'fail', 'the words are not beside the reference', heads[0], show(found[0])
            found = hits
        context = context or show(found[0])
    return 'pass', '', heads[0], context


def literally(line, text):
    """A line that gives one reference to an author the script has no table for (Fann. de Pond. 8): the same
    words and numbers, one after another, in the article."""
    ref = re.sub(r'\s*\(Lewis.*', '', plain(line))
    if ':' in ref or ';' in ref or not re.search(r'\d', ref):
        return None
    parts = re.findall(r'[a-z]+|\d+', fold(ref))
    return re.search(r'\b' + r'[ ,.§]+'.join(map(re.escape, parts)) + r'\b', fold(text))


def show(hit):
    name, text, c = hit
    return re.sub(r'\s+', ' ', text[max(0, c[3] - 260):c[4] + 60])


def load(revision=None):
    if revision is None:
        files = {str(p.relative_to(ROOT)): p.read_text(encoding='utf-8') for d in ('concepts', 'senses') for p in (ROOT / 'data' / d).glob('*.json')}
    else:
        data = subprocess.run(['git', '-C', str(ROOT), 'archive', revision, 'data/concepts', 'data/senses'], capture_output=True, check=True).stdout
        with tarfile.open(fileobj=io.BytesIO(data)) as tar:
            files = {m.name: tar.extractfile(m).read().decode('utf-8') for m in tar if m.name.endswith('.json')}
    out = {}
    for name, text in sorted(files.items()):
        record = json.loads(text)
        if '/concepts/' in name:
            for term in record['terms']:
                for line in term.get('evidence', []):
                    if MARK.search(line):
                        out[(name, term['latin'], line, '')] = term.get('gloss') or record['english']
        else:
            for sense in record['senses']:
                e = sense.get('example')
                if e and MARK.search(e['source']):
                    out[(name, record['head'], e['source'], e['latin'])] = sense['gloss']
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--refs', type=Path)
    parser.add_argument('--since')
    parser.add_argument('--until')
    parser.add_argument('--sample', type=float, default=0)
    parser.add_argument('--seed', type=int, default=1)
    parser.add_argument('--out', type=Path)
    args = parser.parse_args()
    refs = args.refs or next((p for p in REFS if (p / 'lewis-short.xml.gz').exists()), None)
    if refs is None:
        sys.exit('refs/lewis-short.xml.gz not found: name the folder with --refs')
    lines = load(args.until)
    if args.since:
        before = load(args.since)
        lines = {k: v for k, v in lines.items() if k not in before}
    dictionary = Dictionary(refs)
    rows = [(k, gloss, check(k[2], k[1], dictionary, k[3])) for k, gloss in lines.items()]
    if args.out:
        args.out.write_text(''.join('\t'.join([r[0], k[0], k[1], plain(k[2]), g, r[1], r[2], r[3]]) + '\n' for k, g, r in rows), encoding='utf-8')
    failed = [(k, g, r) for k, g, r in rows if r[0] == 'fail']
    for k, g, r in failed:
        print(f'{Path(k[0]).stem} | {k[1]} | {plain(k[2])} | {r[1]} (s.v. {r[2]})')
    passed = [x for x in rows if x[2][0] == 'pass']
    if args.sample:
        for k, g, r in random.Random(args.seed).sample(passed, round(len(passed) * args.sample)):
            print(f'\n{Path(k[0]).stem} | {k[1]} | {plain(g)} | {plain(k[2])}\n    …{r[3]}')
    print(f'{len(rows)} lines, {len(passed)} pass, {len(failed)} fail, {len(rows) - len(passed) - len(failed)} name the article only')
    return bool(failed)


if __name__ == '__main__':
    sys.exit(main())
