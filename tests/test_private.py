"""Nothing private stands on the site.

Jack, 22 December 2026, before sharing the lexicon: what places or names the family, the
household's words as the household's, and the names of our own files say nothing to a stranger, and
some of them say too much. Theodōrus stays, as the name of a character in the examples and in the
title of a game; in the English of an example he is Theo (Jack, 23 December 2026), and nothing
explains him. So the name in English may stand in an example's English and nowhere else. See AGENTS.md,
"Nothing private on the site". The test reads what the builder writes, since that is what a reader
gets: every page, and the data of the search, the practice, and the games. And since the repository is
open, a second test reads its own files: the records, the notes, the documents, the code, and the tests.
"""
import hashlib
import html
import json
import re
import sys
import unicodedata
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from test_build import build_site  # noqa: E402  (the build the other tests share)

PRIVATE = {
    'a pet name': r'\bBaba\b|\bBabam\b',
    'the name in English, outside an example': r'\bTheo\b|\bTheodore\b',
    'who the character is': r'\bTheo(?:dore|dorus|dōrus)?\b(?:,| is| was| \()[^.!?]{0,40}\b(?:son|child|toddler|years? old)\b'
                            r'|\b(?:[Oo]ur|[Mm]y|[Tt]he (?:editor|author|owner)’s) (?:(?:little|own|young) )*(?:son|child|boy|toddler),? Theo',
    'the household': r'household(?:’s)? word|\b[Oo]ur family(?:’s)? (?:own )?(?:word|game|vocabulary)|(?:the|our) family’s own word'
                     r'|[Ii]n our (?:house|family)\b(?! (?:is|was))',
    'the grouped cards': r'[Gg]rouped (?:topic )?card',
    'the collections of quotations': r'\b[Ll]oci[- ]collection|\bloci-[a-z]+|Lat[iī]nit[aā]s (?:loci|<em>Precēs|Precēs)',
    'the unpublished readers': r'Libell(?:us|ī) [IVX]+\b|Theodōrus et pater|Ad Larem avītum|Culīna Theodōrī',
}
# Names that this file should not spell out either, since the repository is open: the SHA-256 of the
# first six letters of the word, in lower case.
UNSAID = {'d311cc3cc1438918ef60b140ec6999acdfa95f6c5f34832fcbe0d210199b5f25',
          'e007cde43e5b38419b0166f60a79d88e120edd3376509e099da507973b6da3cb',
          'a10af5f7acb6d3f21b8382be32f32f7328f633f16a7f21e5b77a88c57eeea3b5'}
CAPITALISED = re.compile(r'\b[A-Z][a-z]{5}')
# The owner's name: comments in the pages and the scripts carry it, and no reader sees those. A
# photographer's name on a picture card is another man's.
OWNER = re.compile(r'\bJack\b(?! Dykinga)')


def english_of_examples():
    """The English of every example that names Theo: there, and only there, the name may stand."""
    found = set()

    def walk(value):
        if isinstance(value, dict):
            if 'latin' in value and re.search(r'\bTheo\b', str(value.get('english', ''))):
                found.add(html.unescape(value['english']))
            for part in value.values():
                walk(part)
        elif isinstance(value, list):
            for part in value:
                walk(part)
    for path in [*(ROOT / 'data/concepts').glob('*.json'), *(ROOT / 'data/senses').glob('*.json')]:
        walk(json.loads(path.read_text(encoding='utf-8')))
    return found


def without(text, sentences):
    if re.search(r'\bTheo\b', text):
        for sentence in sentences:
            text = text.replace(sentence, ' ').replace(json.dumps(sentence, ensure_ascii=False)[1:-1], ' ')
    return text


def visible(name, content):
    """What a reader can meet in a file: a page without its comments, scripts, and styles, but with
    the text of its attributes; a data file whole."""
    if name.endswith('.html'):
        content = re.sub(r'<!--.*?-->|<(script|style)\b.*?</\1>', ' ', content, flags=re.S)
        return html.unescape(content)
    return content


# The repository's own files, which anyone can read as well as the site. Of the list above, what is
# private in itself may not stand there either: a pet name, who the character is, and the names that
# are not spelt out. The rest is only out of place on the site: an example keeps the name of its
# reader as its source, and the instructions name the owner and the files they are about.
SOURCES = ('data', 'notes', 'docs', 'src', 'scripts', 'tests', 'worker', 'refs', '.github', 'AGENTS.md', 'README.md')
IN_THE_SOURCES = ('a pet name', 'who the character is')
STATE_THE_RULE = {'AGENTS.md', 'tests/test_private.py', 'notes/sharing-cleanup-2026-12-22.md'}
WORD = re.compile(r'[^\W\d_]{6,}')


def source_files():
    for name in SOURCES:
        path = ROOT / name
        for file in [path] if path.is_file() else sorted(path.rglob('*')):
            if file.is_file() and not {'node_modules', '__pycache__', '.wrangler'} & set(file.parts):
                yield file.relative_to(ROOT).as_posix(), file


def unaccented(text):
    return ''.join(c for c in unicodedata.normalize('NFD', text) if not unicodedata.combining(c))


_known = {}


def unsaid(start):
    if start not in _known:
        _known[start] = hashlib.sha256(start.lower().encode()).hexdigest() in UNSAID
    return _known[start]


class NothingPrivate(unittest.TestCase):
    def test_no_page_or_data_file_carries_what_is_private(self):
        found, examples = [], sorted(english_of_examples(), key=len, reverse=True)
        for name, content in build_site(ROOT).items():
            if not (name.endswith('.html') or name.endswith('-data.js')):
                continue
            if isinstance(content, bytes):
                content = content.decode('utf-8')
            text = visible(name, content)
            found += [f'{name}: a name that is not to be given' for start in set(CAPITALISED.findall(text)) if unsaid(start)]
            bare = without(text, examples)
            for what, pattern in [*PRIVATE.items(), ('the owner’s name', OWNER)]:
                for match in re.finditer(pattern, bare if 'outside an example' in what else text):
                    found.append(f'{name}: {what}: {match.string[max(0, match.start() - 40):match.end() + 40]!r}')
        self.assertEqual(found[:20], [], f'{len(found)} places; see "Nothing private on the site" in AGENTS.md')

    def test_no_file_of_the_repository_carries_what_is_private(self):
        found = []
        for name, path in source_files():
            try:
                text = path.read_text(encoding='utf-8')
            except UnicodeDecodeError:
                text = ''                       # a picture or a font: only its name is read
            words = set(WORD.findall(text)) | set(WORD.findall(name))
            if any(unsaid(start) for word in words for start in {word[:6].lower(), unaccented(word)[:6].lower()}):
                found.append(f'{name}: a name that is not to be given')
            if name not in STATE_THE_RULE:
                for what in IN_THE_SOURCES:
                    for match in re.finditer(PRIVATE[what], text):
                        found.append(f'{name}: {what}: {text[max(0, match.start() - 40):match.end() + 40]!r}')
        self.assertEqual(found[:20], [], f'{len(found)} places; see "Nothing private on the site" in AGENTS.md')

    def test_the_patterns_find_what_they_are_for(self):
        for what, line in {
                'a pet name': 'Look at me, Baba!',
                'the name in English, outside an example': 'Theo’s little balance bike',
                'who the character is': 'Theo, the editor’s son', 'the household': 'Our household word.',
                'the grouped cards': 'The grouped card gave no source.', 'the unpublished readers': 'Libellus VII, Diēs',
                'the collections of quotations': 'not in Lewis & Short or the loci collections'}.items():
            with self.subTest(what=what):
                self.assertRegex(line, PRIVATE[what])
        self.assertRegex('our little boy Theo', PRIVATE['who the character is'])
        self.assertNotIn('Theo', without('<p>Theo is jumping.</p>', ['Theo is jumping.']))
        self.assertIn('Theo', without('<p>Theo is jumping.</p><p>Theo, a child</p>', ['Theo is jumping.']))
        for kept in ('Ubi est Theodōrus?', 'Theodorus is jumping.', 'Babae!', 'ibi loci', 'the household gods'):
            for what, pattern in PRIVATE.items():
                self.assertNotRegex(kept, pattern, what)


if __name__ == '__main__':
    unittest.main()
