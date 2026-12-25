#!/usr/bin/env python3
"""Check every citation marked "(Lewis & Short)" against the article it is said to come from.

    python3 scripts/check_ls_citations.py                       # every record (terms and examples) and table of senses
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
macrons and the spelling apart (i/j, u/v, "literas", "convitium"); the article's own headword may be missing
there, as the dictionary leaves it out ("res, Cic. de Or. 1, 16, 69" under rusticus). The examples of a
record (phrases) are checked in the same way: the article is that of any of its terms, and the
example's Latin is what must stand beside the reference. Exit status 1 if any line fails."""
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
WORKS = {'cic': {'desen': 'sen', 'vatin': 'vat', 'partor': 'part', 'divincaecil': 'divcaec', 'divincaec': 'divcaec', 'caecil': 'divcaec', 'marcell': 'marc',
                 'deimppomp': 'imppomp', 'tim': 'univ', 'deor': 'deor', 'catil': 'cat', 'amic': 'lael', 'am': 'lael', 'deamic': 'lael', 'acad': 'ac', 'qfr': 'qfr', 'adqfr': 'qfr',
                 'quinct': 'quint', 'caec': 'caecin', 'flacc': 'fl', 'sexrosc': 'roscam', 'harusp': 'harresp', 'haruspresp': 'harresp', 'prodom': 'dom', 'divin': 'div',
                 'redinsen': 'redsen', 'postredinsen': 'redsen', 'postredsen': 'redsen', 'redadquir': 'redquir', 'postredadquir': 'redquir', 'epadbrut': 'adbrut'},
         'ter': {'phorm': 'ph', 'andr': 'and'}, 'tac': {'or': 'dial', 'ann': 'a', 'am': 'a', 'germ': 'g', 'hist': 'h'}, 'plin': {'': 'nh', 'hn': 'nh'}, 'caes': {'bg': 'bg', 'bc': 'bc'},
         'front': {'aquaed': 'aq'}, 'hor': {'od': 'c'}, 'serv': {'adverga': 'a', 'verga': 'a', 'advergg': 'g', 'vergg': 'g', 'adverge': 'e', 'verge': 'e'}, 'veg': {'m': 'mil'}, 'ov': {'remam': 'ram', 'pont': 'p', 'met': 'm', 'fast': 'f', 'her': 'h', 'trist': 'tr'}, 'isid': {'': 'orig'},
         'prud': {'stef': 'perist', 'peristeph': 'perist'}, 'qcic': {'petitcons': 'pet'}, 'mart': {'epigr': ''}, 'app': {'met': 'm'}, 'col': {'rr': ''}, 'petr': {'s': '', 'sat': '', 'poet': ''}, 'hier': {'epvestmul': 'ep'}, 'sall': {'cat': 'c', 'jug': 'j'},
         'plaut': {'epid': 'ep', 'bac': 'bacch', 'asin': 'as', 'amph': 'am', 'casin': 'cas'},
         'suet': {'cal': 'calig', 'gramm': 'gram', 'vitell': 'vit', 'vitter': 'vitter'},
         'nep': {'alcib': 'alc', 'pel': 'pelop', 'han': 'hann', 'iph': 'iphicr', 'iphic': 'iphicr', 'hamilc': 'ham', 'cat': 'cato', 'tim': 'timoth'},
         'sen': {'consadhelv': 'helv', 'conshelv': 'helv', 'adhelv': 'helv', 'consadmarc': 'marc', 'consmarc': 'marc', 'admarc': 'marc', 'constsap': 'const',
                 'tranqan': 'tranq', 'nq': 'qn', 'hipp': 'hippol', 'oed': 'oedip', 'apocol': 'apoc'},
         'tert': {'depall': 'pall', 'prax': 'advprax', 'scap': 'adscap', 'adscapul': 'adscap', 'praescrhaeret': 'praescr', 'depraescr': 'praescr', 'poen': 'paen', 'poenit': 'paen',
                  'depudic': 'pud', 'pudic': 'pud', 'deanim': 'anim'},
         'vulg': {'psa': 'ps', 'sirach': 'sir', 'eccli': 'sir', 'ecclus': 'sir', 'joan': 'johan', 'joh': 'johan', 'ex': 'exod', 'levit': 'lev', 'ephes': 'eph', 'jerem': 'jer'},
         'macr': {'somnscip': 'somn', 'sat': 's'}, 'aug': {'civd': 'civ', 'civdei': 'civ', 'cd': 'civ', 'enarrinpsa': 'inpsa'}, 'cassiod': {'varr': 'var'}, 'aus': {'edyll': 'idyll'}}
AUTHORS = {'cat': 'catull', 'marcemp': 'marcemp'}
# The dictionary gives the chapter only; the section was read in the text of the work.
SECTIONS = {('cic', 'tusc', '2.52'): '2.22', ('cic', 'cat', '1.27'): '1.11', ('cic', 'cat', '2.23'): '2.10', ('cic', 'off', '3.68'): '3.17', ('cic', 'clu', '138'): '49'}
# The same, for the lines that had taken a chapter of the dictionary for a section: "off 2.49=2.14" is Off. 2.49, in chapter 14.
SECTIONS_OF_CICERO = """
agr: 2.41=2.16 1.7=1.3 3.4=3.2
arch: 17=8
balb: 41=18 57=26
brut: 261=75 218=60 183=49 275=79
caecin: 16=6 11=4 17=6 21=8 39=13 5=2 60=21
cael: 14=6 16=7 28=12 9=4
cat: 2.11=2.5 3.2=3.1 2.12=2.6 2.20=2.9
clu: 34=12 158=58 179=64
deor: 1.207=1.48 1.219=1.51 1.6=1.2 1.93=1.20 2.147=2.34 2.14=2.3 2.364=2.89 2.36=2.9
div: 2.7=2.2 1.79=1.36 1.94=1.42 2.124=2.60 2.36=2.15 2.57=2.26
divcaec: 46=14 58=18
dom: 115=44
fat: 30=13 28=12
fl: 14=6 26=11 65=27 9=4
imppomp: 61=21 64=22 19=7
inv: 1.35=1.25 2.55=2.18
lael: 48=14 95=25 61=17 88=24 99=26
leg: 1.14=1.4 3.25=3.11
mil: 27=10 41=15 72=27
mur: 13=6
nd: 2.145=2.58 3.47=3.19 2.131=2.53 2.164=2.66 3.35=3.14
off: 1.88=1.25 2.77=2.22 3.38=3.9 1.29=1.9 1.33=1.10 2.49=2.14 2.5=2.2
par: 34=5.1 51=6.3
part: 139=40
phil: 9.13=9.6 2.30=2.12 2.44=2.18 4.5=4.2
planc: 2=1 96=40
provcons: 5=3
rabpost: 8=4
rep: 2.31=2.17 3.24=3.12 5.3=5.2 6.19=6.18 1.23=1.15 1.31=1.19 1.37=1.23 1.56=1.36 1.7=1.4 1.8=1.4 2.21=2.11 2.23=2.12 2.24=2.12 2.38=2.21 2.39=2.22 2.6=2.3 2.70=2.44 3.47=3.35 6.29=6.26
roscam: 73=27 135=46 146=50
rosccom: 36=12
sest: 15=7 24=10 61=28
top: 58=14
tusc: 3.43=3.18 4.27=4.12 1.12=1.6 2.60=2.25 4.48=4.21
verr: 2.2.142=2.2.58 2.4.56=2.4.25 2.5.99=2.5.38 2.1.11=2.1.4 2.1.126=2.1.48 2.1.5=2.1.2 2.1.60=2.1.23 2.1.66=2.1.26 2.2.131=2.2.53 2.2.15=2.2.5 2.2.161=2.2.67 2.2.162=2.2.67 2.2.50=2.2.21
    2.2.55=2.2.23 2.2.66=2.2.27 2.2.74=2.2.30 2.3.187=2.3.80 2.3.195=2.3.84 2.4.107=2.4.48 2.4.109=2.4.49 2.4.134=2.4.60 2.4.146=2.4.65 2.5.46=2.5.18
    2.5.63=2.5.25
deiot: 27=9
marc: 2=1
or: 155=46
pis: 26=12 43=19 48=21 65=27 73=30 93=38 97=40 21=9
quint: 19=5 34=10 48=15
rabperd: 2=1
univ: 13=4 15=5 17=6 18=6 22=7 38=11 52=14 14=4
vat: 31=13
"""
for _line in re.sub(r'\n    ', ' ', SECTIONS_OF_CICERO).strip().split('\n'):
    _work, _pairs = _line.split(': ')
    SECTIONS.update({('cic', _work, pair.split('=')[0]): pair.split('=')[1] for pair in _pairs.split()})
SECTIONS['auct', 'her', '4.29'] = '4.21'
# How many verses of Terence stand before each scene, in the Oxford text's numbers.
TERENCE = {
    'ad': '1.1=25 1.2=80 2.1=154 2.2=208 2.3=253 2.4=264 3.1=287 3.2=298 3.3=354 3.4=446 3.5=510 4.1=516 4.2=539 4.3=591 4.4=609 4.5=634 4.6=712 4.7=718 5.1=762 5.2=775 5.3=786 5.4=854 5.5=881 5.6=888 5.7=898 5.8=923 5.9=957',
    'and': '1.1=27 1.2=171 1.3=205 1.4=227 1.5=235 2.1=300 2.2=337 2.3=374 2.4=403 2.5=411 2.6=431 3.1=458 3.2=480 3.3=532 3.4=579 3.5=607 4.1=624 4.2=683 4.3=715 4.4=739 4.5=795 5.1=819 5.2=841 5.3=871 5.4=903 5.5=956 5.6=964',
    'eun': '1.1=45 1.2=80 2.1=206 2.2=231 2.3=292 3.1=390 3.2=453 3.3=506 3.4=538 3.5=548 4.1=614 4.2=628 4.3=642 4.4=667 4.5=726 4.6=738 4.7=770 5.1=816 5.2=839 5.3=909 5.4=922 5.5=970 5.6=1001 5.7=1024 5.8=1030',
    'heaut': '1.1=52 1.2=174 2.1=212 2.2=228 2.3=241 2.4=380 3.1=409 3.2=511 3.3=561 4.1=613 4.2=667 4.3=678 4.4=722 4.5=748 4.6=804 4.7=828 4.8=841 5.1=873 5.2=953 5.3=1002 5.4=1023 5.5=1044',
    'hec': '1.1=57 1.2=75 2.1=197 2.2=242 2.3=273 3.1=280 3.2=335 3.3=360 3.4=414 3.5=450 4.1=515 4.2=576 4.3=606 4.4=622 5.1=726 5.2=766 5.3=798 5.4=840',
    'ph': '1.1=34 1.2=50 1.3=152 1.4=178 2.1=230 2.2=314 2.3=347 2.4=440 3.1=464 3.2=484 3.3=533 4.1=566 4.2=590 4.3=605 4.4=681 4.5=712 5.1=727 5.2=765 5.3=783 5.4=819 5.5=828 5.6=840 5.7=893 5.8=989'}
TERENCE = {play: {scene.split('=')[0]: int(scene.split('=')[1]) for scene in scenes.split()} for play, scenes in TERENCE.items()}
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


# Spellings of the dictionary that the records write otherwise; both sides are brought to one before they are compared.
SPELLINGS = [(re.compile(a), b) for a, b in (
    (r'\bliter(?=[ai])', 'litter'), (r'\bbrachi', 'bracchi'), (r'\bpulcr', 'pulchr'), (r'\bher(?=us\b|um\b|a\b|ae\b|am\b)', 'er'), (r'\bdelini', 'deleni'), (r'\bcrat\b', 'erat'), (r'intellig', 'intelleg'), (r'\bneglig', 'negleg'), (r'\bconuiti', 'conuici'), (r'\bsolati', 'solaci'),
    (r'\bepistol', 'epistul'), (r'\bnunci', 'nunti'), (r'\bcoen', 'cen'), (r'\bcauss', 'caus'), (r'lacrym', 'lacrim'), (r'\bquum\b', 'cum'), (r'\bsylu', 'silu'),
    (r'\bfoemin', 'femin'), (r'\bmoest', 'maest'), (r'\bconditio(?=n|\b)', 'condicio'), (r'iic', 'ic'), (r'\bad(?=([cfglnpt])[aeiou])', r'a\1'), (r'\bad(?=([cfgp])[lr])', r'a\1'),
    (r'\bad(?=s[aeiou])', 'as'), (r'\bin(?=[mp])', 'im'), (r'\bin(?=[lr][aeiou])', 'i'), (r'\bcon(?=[mp])', 'com'), (r'\bconl', 'coll'))]


def words(text):
    text = re.sub(r'[^a-z]+', ' ', fold(text)).strip()
    for wrong, right in SPELLINGS:
        text = wrong.sub(right, text)
    return text


def head_key(word):
    return re.sub(r'[^a-z]', '', fold(word))


class Dictionary:
    def __init__(self, refs):
        with gzip.open(refs / 'lewis-short.xml.gz', 'rt', encoding='utf-8') as f:
            self.read(f.read())

    @classmethod
    def of(cls, xml):
        dictionary = cls.__new__(cls)
        dictionary.read(xml)
        return dictionary

    def read(self, xml):
        self.raw, self.cache = defaultdict(list), {}
        for m in re.finditer(r'<entryFree[^>]*\bkey="([^"]+)"[^>]*>(.*?)</entryFree>', xml, re.S):
            # The XML files some compounds under the prefix, with a number: its super6 is "sŭpĕr -ēmĭnĕo", its re2 "rĕ -nāvĭgo".
            whole = re.match(r'\s*<orth[^>]*>([^<\s]+) -([^<\s,]+)</orth>', m[2])
            name = plain(whole[1] + whole[2]) if whole else m[1]
            self.raw[head_key(name)].append((name, m[2]))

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
    text = re.sub(r'(?<=\d) \(\d+\)', '', text)  # "Q. Fr. 2, 13 (15), 4", "Prop. 3 (4), 11, 21": a second numbering in brackets
    m = re.match(r'\W*((?:[^\d§]|\d(?=st|nd))*)', text)
    work = re.sub(r'\b(prooem|praef|prol|fin|init|al|sq|sqq|s)\b\.?', '', m[1])
    work = re.sub(r'\bpp?\.\s*$', '', work)
    return re.sub(r'p$', '', key(work)) if author_page.search(work) else key(work), re.findall(r'\d+', text[m.end():]), re.findall(r'\b(prooem|praef|prol)\b', text)


BARE = re.compile(r"((?:[A-Z][a-z]+\.?|id\.?|ib\.(?= \d)),? )(?:((?:(?:de |in |ad |pro |et |stef\. |[A-Z][A-Za-z]{0,6}(?:[.:] ?|, (?=\d)| )|pp?\. )*|ib\. ))((?:(?:prol|praef|prooem)\. )?(?:§ ?)?\d+(?:(?:, ?|\. (?=\d))(?:§ ?)?\d+)*)|(l\. l\.))")


def citations(xml):
    """The article's text, and its citations: (author, work, numbers, start, end) in that text."""
    text, out, author, work, pos, behind = '', [], '', '', 0, ''
    for m in re.finditer(r'<bibl\b[^>]*>(.*?)</bibl>', xml, re.S):
        before = len(text)
        text = join(text, xml[pos:m.start()])
        a = re.search(r'<author>(.*?)</author>', m[1], re.S)
        rest = plain(m[1][a.end():] if a else m[1])
        name = {'ib': 'idib'}.get(key(plain(a[1])), key(plain(a[1]))) if a else ''  # "<author>ib.</author> 1, 2, 13"
        rest = re.sub(r'^\W*poët\. ', '', rest)
        before_it = plain_keep(xml[pos:m.start()])
        split = re.search(r'\bCic\. ((?:Div\. )?(?:in |pro |de |ad )?)$', before_it)
        if split and name not in ('cic', 'id'):  # "Cic. <bibl><author>Cat.</author> 3, 10, 25": the XML takes the work for an author
            name, rest = 'cic', split[1] + (plain(a[1]) + ' ' if a else '') + rest
        inside = re.match(r'\W*(Cic)\. (?=[A-Z])', rest)
        if inside:  # "<author>id.</author> Cic. Att. 4, 2"
            name, rest = 'cic', rest[inside.end():]
        # citations that the XML leaves outside its elements
        author, work = bare(plain_keep(xml[pos:m.start()]), before, author, work, out)
        start = len(text)
        text = join(text, m[1])
        pos = m.end()
        w, numbers, pro = split_ref(rest)
        if name == 'id' and behind and w and not w.startswith('ib'):
            author, work, behind = behind, '', ''
        if name and name not in ('id', 'idib'):
            if name != author:
                work = ''
            author = AUTHORS.get(name, name)
        if w.startswith('ib') or (not w and numbers and name in ('', 'idib') and work):
            w = work
        w = WORKS.get(author, {}).get(w, w)
        if name in ('id', 'idib') and author != 'cic':
            meant = w if w == 'am' else WORKS['cic'].get(w, w)
            if meant in ONLY_CICERO and (author, meant) not in {('nep', 'att'), ('caes', 'fam')}:
                author, w = 'cic', meant  # "Quint. 4, 3, 17: ..., id. de Or. 2, 58, 235": an author between them has fallen out
            elif w in PLAYS and author not in ('ter', 'plaut') and len(numbers) == 3:
                author, w = 'plaut', PLAYS[w]
        if re.match(r'(?:dig|cod(?:th|iust|just))$', w):  # a law book, which the dictionary names without an author
            author, w = w, ''
        work = w
        behind_it = plain_keep(xml[pos:pos + 160])[:40]
        cut = re.match(r' (prol|praef|prooem)\.(?: (?:§ )?(\d+))?', behind_it) if len(numbers) == 1 else None
        if cut:  # "<bibl>Phaedr. 3</bibl> prol. 30"
            pro, numbers = pro + [cut[1]], numbers + ([cut[2]] if cut[2] else [])
        rest_of_it = re.match(r'(?: \(\d+\), (\d+)|, no?\. (\d+)(?:, § (\d+))?)', behind_it)
        if rest_of_it:  # "Q. Fr. 2, 13</bibl> (15), 4", "Ep. 22</bibl>, no. 35", "34, 8, 19</bibl>, no. 29, § 88"
            numbers = numbers + [rest_of_it[1] or rest_of_it[3] or rest_of_it[2]]
        page = re.match(r' p\. (\d+) P\.', behind_it) if not numbers else None
        if page:  # "<bibl>id. ib.</bibl> p. 213 P."
            numbers = [page[1]]
        after = re.match(r',? ?§§? ?(\d+)', behind_it)
        if after and (pro or author == 'plin' and w == 'nh' and '§' not in rest):
            numbers = numbers + [after[1]]
        more = re.match(r', (\d+)(?=[,;:.]| )', behind_it)
        most_of_it = re.match(r',? (\d+), (?:§ )?(\d+)(?:, § (\d+))?(?=[,;:.]| |$)', behind_it)
        if most_of_it and len(numbers) == 1 and author in ('plaut', 'ter', 'plin') and not pro:  # "Ep. 3</bibl>, 3, 22"; "9</bibl> 30, 48, § 91"
            numbers = numbers + [n for n in most_of_it.groups() if n]
        if more and len(numbers) == 2 and author in ('plaut', 'ter', 'cic', 'caes', 'hor', 'mart'):  # the XML closes the element before the last number
            numbers = numbers + [more[1]]
        book = re.match(r' ([A-Z][a-z]+)\. (\d+), (\d+)', plain_keep(xml[pos:pos + 40]))
        if author == 'vulg' and not w and len(numbers) == 1 and book:  # "<bibl>Vulg. 2</bibl> Pet. 1, 21"
            w, numbers = key(numbers[0] + book[1]), numbers + [book[2], book[3]]
        letter = re.match(r', ?[a-dA-D][,.] ?(\d+)', plain_keep(xml[pos:pos + 40]))
        if letter:  # an enclosed letter, Cic. Att. 9, 2, a, 1, which the XML cuts after the 2
            numbers = numbers + [letter[1]]
        two = re.match(r'(.*?§ ?\d+), (\d+(?:, ?(?:§ ?)?\d+){2,})$', rest)
        if two:  # "16, 18, 30, § 73, 16, 43, 84, § 230": two places in one element
            out.append((author, w, re.findall(r'\d+', two[1]), start, len(text), pro))
            numbers = re.findall(r'\d+', two[2])
        out.append((author, w, numbers, start, len(text), pro))
        chain(plain_keep(xml[pos:pos + 200])[:80], len(text), out)
        quoted = re.search(r'\b([A-Z][a-z]+)\.,? [A-Za-z. ]{0,30}ap\. $', before_it)
        if quoted and author in GRAMMARIANS and key(quoted[1]) in KNOWN:
            behind = key(quoted[1])  # "Cic. Fragm. ap. Non. 37, 25; id. Att. 2, 12, 4": this "id." is Cicero, not Nonius
        elif name not in ('id', 'idib', ''):
            behind = ''
    bare(plain_keep(xml[pos:]), len(text), author, work, out)
    text = join(text, xml[pos:])
    return text, out


def plain_keep(xml):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', xml)))


def bare(text, offset, author, work, out):
    at = 0
    while m := BARE.search(text, at):
        name = key(m[1])
        if name in PLAYS and len(re.findall(r'\d+', m[3] or '')) == 3 and not m[2]:  # "Stich. 2, 1, 6": the author has fallen out
            out.append(('plaut', PLAYS[name], re.findall(r'\d+', m[3]), offset + m.start(), offset + m.end(), []))
            at = m.end()
            continue
        if name == 'ac' and not m[2] and len(re.findall(r'\d+', m[3] or '')) == 3:  # "Ac. 2, 20, 66"
            out.append(('cic', 'ac', re.findall(r'\d+', m[3]), offset + m.start(), offset + m.end(), []))
            at = m.end()
            continue
        if name == 'ann' and not m[2] and m[3] and re.search(r'\bTac\.', text[max(0, m.start() - 160):m.start()]):  # "So in Tac.: ..., Ann. 2, 30"
            name, author, work = 'id', 'tac', 'a'
            out.append((author, work, re.findall(r'\d+', m[3]), offset + m.start(), offset + m.end(), []))
            at = m.end()
            continue
        if name == 'ib' and work + author:  # "Cod. Just. 1, 3, 56: mulier, ib. 1, 2, 13"
            out.append((author, work, re.findall(r'\d+', m[3]), offset + m.start(), offset + m.end(), []))
            at = m.end()
            continue
        if name != 'id' and name not in KNOWN:  # "Auster, Ov M. 2, 853": the author may be the next word
            at = m.start() + len(m[1])
            continue
        at = m.end()
        if name != 'id':
            author, work = AUTHORS.get(name, name), ''
        if m[4]:
            continue
        w, numbers, pro = split_ref((m[2] or '') + m[3])
        w = work if w.startswith('ib') else WORKS.get(author, {}).get(w, w)
        work = w
        for listed in [[page] for page in numbers] if 'pp.' in (m[2] or '') else [numbers]:  # "Diom. pp. 288, 289 P."
            out.append((author, w, listed, offset + m.start(), offset + m.end(), pro))
        chain(text[m.end():m.end() + 80], offset + m.end(), out)
    return author, work


def chain(text, offset, out):
    """The places that follow a citation without a name: "Liv. 3, 26, 3; 5, 11, 5; 8, 12, 17", "Trin. 2, 2, 39 and 40"."""
    at = 0
    while m := re.match(r'(; | and )(?:§ ?)?(\d+(?:, ?(?:§ ?)?\d+)*)(?=[ ;:.,)—]|$)', text[at:]):
        author, w, numbers = out[-1][:3]
        new = re.findall(r'\d+', m[2])
        if len(new) < len(numbers):
            if m[1] != ' and ' or len(new) != 1:
                return
            new = numbers[:-1] + new
        out.append((author, w, new, offset + at + m.start(), offset + at + m.end(), []))
        at += m.end()


def join(text, xml):
    return text + re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', xml)))


ONLY_CICERO = {'ac', 'att', 'fam', 'deor', 'off', 'phil', 'tusc', 'verr', 'div', 'fin', 'nd', 'roscam', 'rosccom', 'leg', 'rep', 'brut', 'sest', 'planc', 'mur', 'cael', 'clu', 'lael'}
PLAYS = {'stich': 'stich', 'aul': 'aul', 'bacch': 'bacch', 'capt': 'capt', 'cas': 'cas', 'cist': 'cist', 'curc': 'curc', 'merc': 'merc', 'mil': 'mil', 'most': 'most',
         'poen': 'poen', 'ps': 'ps', 'rud': 'rud', 'trin': 'trin', 'truc': 'truc'}
GRAMMARIANS = {'non', 'gell', 'fest', 'macr', 'prisc', 'charis', 'diom', 'serv', 'quint', 'suet', 'paul', 'don', 'isid', 'lact', 'aug'}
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
            if key(parts[0]) == 'pers' and author == 'plaut' and m[0] and len(re.findall(r'\d+', piece)) == 3:
                work, parts = 'pers', []  # "Plaut. Aul. 3.3.11; Pers. 4.4.25" is the Persa, not Persius
            elif key(parts[0]) in KNOWN:
                author, parts = key(parts[0]), parts[1:]
                if author in ('val', 'marc', 'cod', 'treb') and parts:
                    author, parts = author + key(parts[0]), parts[1:]
                work = ''
            if parts and parts != ['p.']:
                work = key(''.join(parts[:-1] if parts[-1] in ('p.', 'pp.') else parts))
        out.append((author, WORKS.get(author, {}).get(work, work), re.findall(r'\d+', re.split('[–-]', piece[m.start():])[0]), pro, key(via[1].split()[0]) if via else '',
                    (re.search(r'[–-](\d+)$', piece) or ['', ''])[1]))  # the end of a range, "842–844"
    return out


KNOWN = set('cic caes liv plaut plin uerg verg hor ov varr quint cato col suet tac nep sall sen mart petr vitr cels gell juv lucr phaedr curt catull prop tib '
            'stat ter vulg apul app dig just luc val flor vell pers sil pall front isid tert aug aus scrib marc cod claud macr auct enn fest amm lact cassiod prud hier treb non prisc charis diom apic colum mel serv arn eutr hyg veg ambros firm'.split())


def same(a, b, dtext=''):
    """Our numbers against the dictionary's."""
    author, n, pro, d, dpro = a[0], a[2], a[3], b[2], b[5]
    if bool(pro) != bool(dpro) and not (author in ('plaut', 'ter') and len(d) == 1 and n == d):  # "Plaut. Cas. prol. 9" is line 9
        return False
    if SECTIONS.get((author, a[1], '.'.join(n))) == '.'.join(d):
        return True
    if author == 'ter' and len(n) == 1 and len(d) == 3:  # Terence is cited by the line, where the dictionary has act, scene, and verse
        before = TERENCE.get(a[1], {}).get('.'.join(d[:2]))
        return before is not None and int(n[0]) - 1 <= before + int(d[2]) <= int(a[5] or n[0]) + 1  # editions divide some verses differently
    if (author, a[1]) == ('cic', 'par') and d[-1:] == n:
        return True
    if author == 'plin' and a[1] == 'nh' and len(d) == 4 and [d[0], d[-1]] == n:
        return True  # book, two numberings of the chapter, section
    if author == 'cato' and d[:1] == ['1'] and d[1:] == n:
        return True  # De agri cultura has one book, which the dictionary sometimes counts
    if ', p. ' in dtext and len(d) > len(n) and d[:len(re.findall(r'\d+', dtext.split(', p. ')[0]))] == n:
        return True  # the page of an edition, after the whole reference
    if more_exact(author, a[1], n, d):
        return True
    return n == d or (author in CHAPTERS and len(d) == len(n) + 1 and len(d) >= 2 and d[:-2] + d[-1:] == n)


# How many numbers a full place has, in the works whose chapters are divided into sections of their own.
DEPTH = {'caes': 3, 'liv': 3, 'quint': 3, 'gell': 3, 'curt': 3, 'vell': 3, 'just': 3, 'val': 3, 'valmax': 3, 'col': 3, 'vitr': 3, 'cels': 3, 'plinep': 3,
         'tac': 3, 'tacagr': 2, 'tacg': 2, 'tacdial': 2, 'suet': 2, 'sall': 2, 'nep': 2, 'senep': 2, 'senben': 3, 'senira': 3, 'cicatt': 3, 'cicfam': 3, 'cicqfr': 3}


def more_exact(author, work, n, d):
    """The line has the section where the dictionary gives the chapter only ("Sall. C. 43 fin." is our C. 43.4). Whether it is the
    right section only the text can say, so these lines are counted apart."""
    return len(d) >= 1 and n[:-1] == d and len(n) == DEPTH.get(author + work, 0 if author in ('cic', 'plin', 'sen') else DEPTH.get(author, 0))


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
    context, shown, note = '', False, ''
    for number, ref in enumerate(refs):
        found = [(name, text, c) for name, text, cs in arts for c in cs
                 if named(ref, c, text) and same(ref, c, text[c[3]:c[4]])
                 and (not ref[4] or ref[4] in key(text[max(0, c[3] - 60):c[3] + 12]))]
        if not found and len(refs) == 1 and any(literally(line, text, quotes) for _, text, _ in arts):
            return 'pass', '', heads[0], ''
        if not found:
            return 'fail', 'reference not in the article: ' + ' '.join([ref[0], ref[1], *ref[2]]), heads[0], context
        if quotes and not shown:
            def beside(hit):
                name, text, c = hit
                near = ' ' + words(text[max(0, c[3] - 420):c[4] + 60]) + ' '
                pieces = [words(p) for q in quotes[:1] for p in re.split(r'…|\.\.\.|—|\([^)]*\)|\[[^\]]*\]', plain(q))]
                bare = ' ' + words(re.sub(r'\([^)]*\)', ' ', text[max(0, c[3] - 420):c[4] + 60])) + ' '
                return all(' ' + p + ' ' in near or ' ' + p + ' ' in bare for p in pieces if p)

            def supplied(hit):
                name, text, c = hit
                return headword_left_out(name, text, c, [words(p) for q in quotes[:1] for p in re.split(r'…|\.\.\.|—|\([^)]*\)|\[[^\]]*\]', plain(q))])
            hits = [h for h in found if beside(h)]
            if not hits:
                hits = [h for h in found if supplied(h)]
                note = 'headword supplied' if hits else note
            if not hits and number == len(refs) - 1:  # of several places, the words may be those of any one
                return 'fail', 'the words are not beside the reference', heads[0], show(found[0])
            if hits:
                found, shown = hits, True
        if all(more_exact(ref[0], ref[1], ref[2], c[2]) for _, _, c in found):
            note = note or 'more exact than the dictionary'
        context = context or show(found[0])
    return 'pass', note, heads[0], context


def check_example(source, terms, dictionary, latin):
    """An example of a record: its Latin must stand beside its reference in the article of one of the record's terms, or in the
    article that the source names after "s.v.". Where the source quotes other words itself ("Traupman 186; cf. Cic. Rep. 2.51: …"),
    the mark is on those, and they are what must stand there."""
    handbook = re.match(r'(?:Traupman|M-O|Levi)[^;]*(?:;|,(?= cf\.))\s*(cf\. )?(?=.*\d.*\(Lewis)', source)
    if handbook:  # the phrase is the handbook's; "cf." compares a place and does not say that the phrase stands there
        source = source[handbook.end():]
        latin = '' if handbook[1] else latin
    own = re.search(r'\d:\s*(?!<span)([^<(]+?)\s*\(Lewis', source)
    if own:
        source = source.replace(own[1], f'<span lang="la">{own[1]}</span>')
    if own or quoted_words(source):
        latin = ''
    if article_named(source):
        return check(source, '', dictionary, latin)
    verdicts = [check(source, term, dictionary, latin) for term in dict.fromkeys(terms)]
    return next((v for wanted in (('pass',), ('none',), ('fail', 'the words are not beside the reference'), ()) for v in verdicts if v[:len(wanted)] == wanted),
                ('fail', 'the record has no term', '', ''))


def headword_left_out(name, text, c, pieces):
    """The dictionary leaves its headword out of a quotation where the reader can supply it: "res, Cic. de Or. 1, 16, 69" in the
    article rusticus is rēs rūstica, "aliquem maledictis, id. Fin. 2, 25, 80" under insector is aliquem maledictīs īnsectārī.
    All the other words must stand together, as the last words before this reference and after the one before it."""
    stem = re.sub(r'(?:[aeiou]s|um|[aeio]r|[aeio])$', '', head_key(name))
    if len(stem) < 3 or len(pieces) != 1:
        return False
    own = words(stem)[:max(3, len(stem) - 1)]
    rest = [w for w in pieces[0].split() if not w.startswith(own)]
    if not rest or len(rest) == len(pieces[0].split()):
        return False
    before = re.split(r'\d[^A-Za-z]*(?:[:;.—]|al\.)', text[max(0, c[3] - 200):c[3]])[-1]
    last = before.split(':')[-1]
    cuts = [0] + [m.end() for m in re.finditer(r'[,;:.()—]', last)] + [len(last)]
    # The words must be a whole clause, from its beginning or up to the reference: where the dictionary prints the headword
    # among them ("quoad intinguntur calami"), or another word, they must agree as they stand.
    return any(words(last[:cut]).split() == rest for cut in cuts) or any(words(last[cut:]).split() == rest for cut in cuts)


def literally(line, text, quotes):
    """A line that gives one reference to an author the script has no table for (Fann. de Pond. 8, XII Tab. 10.9): the same
    words and numbers, one after another, in the article; and the words it quotes, if any, before them."""
    ref = re.sub(r'\s*\(Lewis.*', '', plain(line)).split(':')[0]
    if ';' in ref or not re.search(r'\d', ref):
        return False
    parts = re.findall(r'[a-z]+|\d+', fold(ref))
    pieces = [words(p) for q in quotes[:1] for p in re.split(r'…|\.\.\.|—|\([^)]*\)', plain(q))]
    for m in re.finditer(r'\b' + r'[ ,.§]+'.join(map(re.escape, parts)) + r'\b', fold(text)):
        if '§§' not in m[0] and re.match(r'[ ,.§]+\d', fold(text)[m.end():]):
            continue  # the beginning of a longer place
        before = ' ' + words(fold(text)[max(0, m.start() - 300):m.start()]) + ' '
        if all(' ' + p + ' ' in before for p in pieces if p):
            return True
    return False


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
            terms = tuple(term['latin'] for term in record['terms'])
            for example in record.get('phrases', []):
                if MARK.search(example['source']):
                    out[(name, terms, example['source'], example['latin'])] = example['english']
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
    rows = [(k, gloss, (check_example if isinstance(k[1], tuple) else check)(k[2], k[1], dictionary, k[3])) for k, gloss in lines.items()]
    # An example is shown by its own words, a line of evidence by its term's.
    rows = [((k[0], 'example: ' + k[3], k[2], k[3]) if isinstance(k[1], tuple) else k, gloss, verdict) for k, gloss, verdict in rows]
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
    for note in ('headword supplied', 'more exact than the dictionary'):  # these pass on the reader's word: --out lists them
        print(f'    of those that pass, {note}: {sum(r[1] == note for _, _, r in passed)}')
    return bool(failed)


if __name__ == '__main__':
    sys.exit(main())
