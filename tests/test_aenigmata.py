"""Aenigmata (29 November 2026): the riddles of Symphosius. The data, the metre that proves its macrons,
the text against the base witness, and the builder's checks and links."""
import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import shutil
import tempfile
import unicodedata
import unittest

ROOT = Path(__file__).resolve().parents[1]


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, ROOT / path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


builder = load('build', 'scripts/build.py')
hexameter = load('check_hexameter', 'scripts/check_hexameter.py')
DATA = json.loads((ROOT / 'data/aenigmata.json').read_text(encoding='utf-8'))
RIDDLES = DATA['riddles']


def plain(line):
    """A line as the base witness's hashes were made: no macrons or punctuation, lower case, v as u, j as i."""
    text = ''.join(c for c in unicodedata.normalize('NFD', line) if not unicodedata.combining(c))
    return ' '.join(w.lower().replace('v', 'u').replace('j', 'i') for w in re.findall(r'[A-Za-z]+', text))


class AenigmataDataTest(unittest.TestCase):
    def test_every_line_scans_as_written_and_every_departure_from_the_dictionary_is_declared_and_needed(self):
        word = lambda w: r'(?<![^\W\d_])' + re.escape(w) + r'(?![^\W\d_])'
        for riddle in RIDDLES:
            for i, line in enumerate(riddle['lines'], 1):
                licences = [item for item in riddle.get('licence', []) if item['line'] == i]
                for item in licences:     # only what no spelling shows
                    self.assertIn(item['kind'], ('lengthening', 'hiatus'))
                with self.subTest(riddle=riddle['n'], line=i):
                    ok, message = hexameter.check(line, licences)
                    self.assertTrue(ok, f'{line}: {message}')
                for item in licences:
                    with self.subTest(riddle=riddle['n'], line=i, licence=item['word']):
                        rest = [other for other in licences if other is not item]
                        self.assertFalse(hexameter.check(line, rest)[0], f'the licence on {item["word"]} is not needed')
                # A vowel written as the metre has it, against the dictionary, is declared, and is needed:
                # with the dictionary's spelling the line does not scan.
                for item in [d for d in riddle.get('scansion', []) if d['line'] == i]:
                    with self.subTest(riddle=riddle['n'], line=i, departure=item['word']):
                        self.assertRegex(line, word(item['word']))
                        dictionary_line = re.sub(word(item['word']), item['dictionary'], line, count=1)
                        self.assertFalse(hexameter.check(dictionary_line, licences)[0], f'{item["dictionary"]} scans: no departure is needed')
                        self.assertIn(item['word'][0].lower() + item['word'][1:], riddle['note'].replace('*', ''))
                        self.assertIn(item['dictionary'][0].lower() + item['dictionary'][1:], riddle['note'].replace('*', ''))
                        self.assertTrue(item['why'])
        # A vowel the metre has short against the dictionary carries a breve (Jack, 30 November 2026: the
        # bare affero, pando, claudo, and servo of riddle 4 read as slips, "Apices desunt in verbis"; he
        # chose the breve, "mālō brevēs signīs indicātās"). So every breve belongs to a declared word,
        # every declared word has one, and no final o stands bare but in the words whose o is short
        # in the dictionary too.
        breves = 'ĂăĔĕĬĭŎŏŬŭ'
        declared = {(r['n'], d['word']) for r in RIDDLES for d in r.get('scansion', [])}
        self.assertTrue(declared)
        for n, w in declared:
            with self.subTest(riddle=n, word=w):
                self.assertEqual(sum(c in breves for c in w), 1)
        for riddle in RIDDLES:
            for w in re.findall(r'[^\W\d_]+', ' '.join(riddle['lines'])):
                with self.subTest(riddle=riddle['n'], word=w):
                    if any(c in breves for c in w):
                        self.assertIn((riddle['n'], w), declared, f'{w}: a breve that is not declared')
                    if w.endswith('o') and len(w) > 2:
                        self.assertIn(w.lower(), ('ego', 'modo', 'quando', 'cito', 'duo', 'quomodo'), f'{w}: a final o with neither a macron nor a breve')

    def test_the_checker_finds_slips(self):
        # Vergil scans; a macron taken off or added where it does not belong breaks the line.
        self.assertTrue(hexameter.check('Arma virumque canō, Trōjae quī prīmus ab ōrīs')[0])
        self.assertTrue(hexameter.check('conticuēre omnēs intentīque ōra tenēbant')[0])
        self.assertFalse(hexameter.check('Arma virumque cano, Trojae qui primus ab oris')[0])
        self.assertFalse(hexameter.check('Arma vīrumque canō, Trōjae quī prīmus ab ōrīs')[0])
        ok, message = hexameter.check('Pandō domōs clausās, iterum sed claudō patentēs;')
        self.assertFalse(ok)
        self.assertIn('domōs', message)
        self.assertTrue(hexameter.check('Pando domōs clausās, iterum sed claudo patentēs;')[0])
        # A breve is a short vowel marked as short: the line scans with it as with the bare vowel.
        self.assertTrue(hexameter.check('Pandŏ domōs clausās, iterum sed claudŏ patentēs;')[0])
        self.assertTrue(hexameter.check('Exēdī Mūsās, nec adhūc tamen ipsa prŏfēcī.')[0])
        self.assertFalse(hexameter.check('Exēdī Mūsās, nec adhūc tamen ipsa prōfēcī.')[0])

    def test_every_riddle_is_whole_and_in_order(self):
        numbers = [riddle['n'] for riddle in RIDDLES]
        self.assertEqual(numbers, sorted(set(numbers)))
        self.assertGreaterEqual(len(RIDDLES), 40)
        for riddle in RIDDLES:
            with self.subTest(riddle=riddle['n']):
                self.assertEqual(len(riddle['lines']), 3)
                for field in ('title', 'answer', 'english', 'translation'):
                    self.assertTrue(riddle[field].strip())
                self.assertIsInstance(riddle['accept'], list)
                self.assertNotRegex(riddle['translation'], r'\s{2,}')
                self.assertRegex(riddle['translation'], r'[.!?]$')

    def test_no_line_holds_a_character_outside_latin_letters_macrons_and_punctuation(self):
        allowed = re.compile(r"[A-Za-zĀāĒēĪīŌōŪūȲȳËëÏïĂăĔĕĬĭŎŏŬŭ ,.;:!?’'“”‘()…—–-]+")   # the breves: vowels the metre shortens
        for riddle in RIDDLES:
            for line in riddle['lines']:
                with self.subTest(line=line):
                    self.assertRegex(line, allowed)
                    self.assertTrue(allowed.fullmatch(line))
                    self.assertEqual(unicodedata.normalize('NFC', line), line)
            for word in re.findall(r'[^\W\d_]+', ' '.join(riddle['lines'])):
                # consonantal i is j, consonantal u is v: no word begins with i or u before a vowel
                # (the riddles have no iō, no form of eō there, and no Iūlus)
                with self.subTest(word=word):
                    self.assertNotRegex(word.lower(), r'^[iu][aeouāēōū]')

    def test_the_text_is_the_base_witness_word_for_word(self):
        # The base text, the text of Musisque Deoque as the LatinISE corpus gives it, has no licence, so
        # only a hash of each of its lines is kept (tests/fixtures/aenigmata-mqdq-lines.json).
        hashes = json.loads((ROOT / 'tests/fixtures/aenigmata-mqdq-lines.json').read_text(encoding='utf-8'))['lines']
        self.assertEqual(len(hashes), 100)
        for riddle in RIDDLES:
            for i, line in enumerate(riddle['lines']):
                with self.subTest(riddle=riddle['n'], line=i + 1):
                    self.assertEqual(hashlib.sha256(plain(line).encode()).hexdigest(), hashes[str(riddle['n'])][i], plain(line))

    def test_every_record_exists_and_is_of_the_answer(self):
        for riddle in RIDDLES:
            if not riddle.get('record'):
                continue
            with self.subTest(riddle=riddle['n']):
                path = ROOT / 'data/concepts' / (riddle['record'] + '.json')
                self.assertTrue(path.is_file())
                record = json.loads(path.read_text(encoding='utf-8'))
                heads = {builder.term_head(term['latin']) for term in record['terms']}
                wanted = {builder.term_head(riddle['answer'])} | {builder.term_head(a) for a in riddle['accept']}
                self.assertTrue(heads & wanted, f'{riddle["record"]} has {heads}, not {wanted}')


class AenigmataBuildTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = builder.load_site(ROOT)
        script = builder.aenigmata_data(ROOT, cls.site)
        cls.payload = json.loads(script[script.index('=') + 1:].strip().rstrip(';'))

    def test_the_data_script_has_every_riddle_with_every_word_linked(self):
        self.assertEqual([r['n'] for r in self.payload['riddles']], [r['n'] for r in RIDDLES])
        linked = 0
        for riddle, source in zip(self.payload['riddles'], RIDDLES):
            for i, (pieces, line) in enumerate(zip(riddle['lines'], source['lines']), 1):
                # the pieces put back together are the line as written, metrical spellings and all
                self.assertEqual(''.join(p if isinstance(p, str) else p[0] for p in pieces), line)
                spelt = {d['word']: d['dictionary'] for d in source.get('scansion', []) if d['line'] == i}
                linked_words = {p[0] for p in pieces if isinstance(p, list)}
                for written, dictionary in spelt.items():
                    # a word written as the metre has it links as its dictionary spelling would
                    if self.site['forms'].resolve(dictionary)[1] == 'linked':
                        self.assertIn(written, linked_words, f'{written} lost its link')
                chosen = {c['word']: c['head'] for c in source.get('links', []) if c['line'] == i}
                for piece in pieces:
                    # every word is linked (Jack, 3 December 2026): by the linker's own rules, or by the
                    # choice made by hand in the riddle's links
                    self.assertIsInstance(piece, str if not re.search(r'[^\W\d_]', piece if isinstance(piece, str) else piece[0]) else list)
                    if isinstance(piece, list):
                        linked += 1
                        word, slug = piece
                        if word in chosen:
                            head = chosen[word]
                        else:
                            head, state = self.site['forms'].resolve(spelt.get(word, word))
                            self.assertEqual(state, 'linked')
                        self.assertEqual(self.site['words'][head]['slug'], slug)
        self.assertEqual(linked, sum(len(re.findall(r'[^\W\d_]+', line)) for r in RIDDLES for line in r['lines']))
        self.assertEqual(len(self.payload['sources']), 2)

    def test_a_word_the_linker_cannot_choose_is_linked_by_a_choice_read_in_the_line(self):
        by_n = {r['n']: r for r in RIDDLES}
        def pieces(n, i, choices):
            r = by_n[n]
            departures = [d for d in r.get('scansion', []) if d['line'] == i]
            return builder.aenigmata_pieces(r['lines'][i - 1], departures, self.site, choices)
        own = [c for c in by_n[4].get('links', []) if c['line'] == 2]
        self.assertIn(['clausās', self.site['words']['claudō']['slug']], pieces(4, 2, own))
        cases = [
            ('a word the form is not of', [c for c in own if c['word'] != 'clausās'] + [{'line': 2, 'word': 'clausās', 'head': 'vīvō'}], 'is no form of'),
            ('no word of the lexicon', [c for c in own if c['word'] != 'clausās'] + [{'line': 2, 'word': 'clausās', 'head': 'clausāre'}], 'no word of the lexicon'),
            ('a choice the linker makes itself', own + [{'line': 2, 'word': 'domōs', 'head': 'domus'}], 'itself'),
            ('a choice not used', own + [{'line': 2, 'word': 'nusquam', 'head': 'domus'}], 'not used'),
        ]
        # without its choice the word stays unlinked, and is reported
        unlinked = []
        r = by_n[4]
        got = builder.aenigmata_pieces(r['lines'][1], [d for d in r['scansion'] if d['line'] == 2], self.site,
                                       [c for c in own if c['word'] != 'clausās'], 'riddle 4', unlinked)
        self.assertIn('clausās', got)
        self.assertEqual(unlinked, ['riddle 4: clausās'])
        for name, choices, message in cases:
            with self.subTest(case=name), self.assertRaises(ValueError) as raised:
                pieces(4, 2, choices)
            self.assertIn(message, str(raised.exception))
        # a form the linker finds under no word needs a why
        rabie = [dict(c) for c in by_n[33]['links'] if c['word'] == 'rabiē']
        self.assertTrue(rabie and rabie[0].get('why'))
        rabie[0].pop('why')
        with self.assertRaises(ValueError) as raised:
            pieces(33, 3, rabie)
        self.assertIn('needs a why', str(raised.exception))

    def test_the_builder_refuses_a_malformed_riddle(self):
        cases = [
            ('two lines', lambda r: r.update(lines=r['lines'][:2]), 'three lines'),
            ('no title', lambda r: r.pop('title'), 'missing title'),
            ('a stray character', lambda r: r['lines'].__setitem__(0, r['lines'][0] + ' 7'), 'something other than'),
            ('a bad licence', lambda r: r.setdefault('licence', []).append({'line': 1, 'word': 'nusquam', 'kind': 'hiatus', 'why': 'x'}), 'not in line 1'),
            ('a shortening as a licence', lambda r: r.setdefault('licence', []).append({'line': 1, 'word': r['lines'][0].split()[0], 'kind': 'shortening', 'why': 'x'}), 'a licence needs'),
            ('a departure that is not one', lambda r: r.setdefault('scansion', []).append({'line': 1, 'word': r['lines'][0].split()[0], 'dictionary': 'nusquam', 'why': 'x'}), 'differ only in their macrons'),
            ('an unknown field', lambda r: r.update(colour='red'), 'unknown field'),
            ('a breve that is not declared', lambda r: r['lines'].__setitem__(0, r['lines'][0] + ' egŏ'), 'not declared under scansion'),
            ('a departure without its breve', lambda r: (r['lines'].__setitem__(1, r['lines'][1] + ' pando'), r.setdefault('scansion', []).append({'line': 2, 'word': 'pando', 'dictionary': 'pandō', 'why': 'x'})), 'must carry one breve'),
        ]
        for name, change, message in cases:
            with self.subTest(case=name), tempfile.TemporaryDirectory() as tmp:
                data = copy.deepcopy(DATA)
                change(data['riddles'][0])
                (Path(tmp) / 'data').mkdir()
                (Path(tmp) / 'data/aenigmata.json').write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
                with self.assertRaises(ValueError) as raised:
                    builder.aenigmata_riddles(Path(tmp))
                self.assertIn(message, str(raised.exception))
        # numbers out of order
        with tempfile.TemporaryDirectory() as tmp:
            data = copy.deepcopy(DATA)
            data['riddles'][1]['n'] = data['riddles'][0]['n']
            (Path(tmp) / 'data').mkdir()
            (Path(tmp) / 'data/aenigmata.json').write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
            with self.assertRaises(ValueError):
                builder.aenigmata_riddles(Path(tmp))

    def test_the_builder_refuses_a_record_of_another_word(self):
        site = dict(self.site)
        with tempfile.TemporaryDirectory() as tmp:
            for record, message in (('no-such-record', 'no record'), ('wolf', 'is not of the word')):
                data = copy.deepcopy(DATA)
                data['riddles'][0]['record'] = record
                (Path(tmp) / 'data').mkdir(exist_ok=True)
                (Path(tmp) / 'data/aenigmata.json').write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
                with self.subTest(record=record), self.assertRaises(ValueError) as raised:
                    builder.aenigmata_data(Path(tmp), site)
                self.assertIn(message, str(raised.exception))


if __name__ == '__main__':
    unittest.main()
