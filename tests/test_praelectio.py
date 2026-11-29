"""Praelēctiō (29 November 2026): the passages in data/praelectio/, their words, and the builder's checks."""
import copy
import json
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import build  # noqa: E402
import praelectio_check  # noqa: E402

LIBRARY = Path('/home/claude/refs/lat_text_latin_library')


class PraelectioTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = build.load_site(ROOT)
        cls.common = build.praelectio_common_lemmas(ROOT)
        cls.passages = praelectio_check.load_passages()
        script = build.praelectio_data(ROOT, cls.site)
        cls.data = json.loads(re.match(r'(?s).*?window\.lexiconPraelectio = (.*);\n$', script).group(1))

    def validate(self, passage):
        return build.praelectio_passage(passage, self.site, self.common, passage['id'])

    def test_every_passage_validates_and_is_written(self):
        self.assertGreaterEqual(len(self.passages), 6)
        self.assertEqual([p['id'] for p in self.data['passages']],
                         [p['id'] for p in sorted(self.passages, key=lambda p: p['order'])])
        for passage in self.passages:
            with self.subTest(passage=passage['id']):
                self.assertIn(passage['kind'], ('verse', 'prose'))
                words = len(praelectio_check.passage_words(passage))
                self.assertTrue(50 <= words <= 140, f'{words} words')
                self.assertEqual(len(passage['text']), len(passage['english']))

    def test_each_text_is_the_latin_library_text_word_for_word(self):
        for passage in self.passages:
            with self.subTest(passage=passage['id']):
                extract = (ROOT / 'tests/fixtures/praelectio' / f'{passage["id"]}.txt').read_text(encoding='utf-8')
                self.assertEqual(praelectio_check.compare(passage, extract), [])
                if LIBRARY.exists():
                    source = (LIBRARY / passage['checked']['library']).read_text(encoding='utf-8')
                    self.assertIn(' '.join(praelectio_check.fold_words(extract)), ' '.join(praelectio_check.fold_words(source)))

    def test_the_comparison_folds_macrons_j_v_case_and_punctuation_and_finds_a_slip(self):
        self.assertEqual(praelectio_check.fold_words('Jūcundissime, Vīrēs; “ō”  5'), ['iucundissime', 'uires', 'o'])
        passage = copy.deepcopy(next(p for p in self.passages if p['id'] == 'cenabis-bene'))
        extract = (ROOT / 'tests/fixtures/praelectio/cenabis-bene.txt').read_text(encoding='utf-8')
        passage['text'][0] = passage['text'][0].replace('bene', 'male')
        self.assertTrue(praelectio_check.compare(passage, extract)[0].startswith('cenabis-bene: word 2 differs'))
        passage = copy.deepcopy(next(p for p in self.passages if p['id'] == 'vulpes-et-corvus'))
        extract = (ROOT / 'tests/fixtures/praelectio/vulpes-et-corvus.txt').read_text(encoding='utf-8')
        passage['checked']['differences'].pop()        # Tunc dēmum (Müller), Tum demum (the Latin Library)
        self.assertTrue(praelectio_check.compare(passage, extract))

    def test_every_word_is_accounted_for_and_glossed_named_or_common(self):
        for passage, out in zip(sorted(self.passages, key=lambda p: p['order']), self.data['passages']):
            with self.subTest(passage=passage['id']):
                words = [piece for line in out['lines'] for piece in line if isinstance(piece, list)]
                self.assertEqual(len(words), sum(1 for item in passage['text'] for _ in build.LATIN_TOKEN.finditer(item)))
                for piece in words:
                    if len(piece) == 2 and isinstance(piece[1], int):
                        self.assertLess(piece[1], len(passage['words']))
                    elif len(piece) == 3:
                        self.assertLess(piece[2], len(passage['names']))
                # every entry is used, and its forms stand in the text
                glossed = {piece[1] for piece in words if len(piece) == 2 and isinstance(piece[1], int)}
                self.assertEqual(glossed, set(range(len(passage['words']))))
                for lemma in passage.get('common', {}).values():
                    self.assertIn(build.praelectio_lemma(lemma), self.common)

    def test_every_record_exists_and_has_the_word(self):
        for passage in self.passages:
            for word in passage['words']:
                if 'record' in word:
                    with self.subTest(word=word['latin']):
                        record = self.site['records'][word['record']]
                        heads = {build.form_key(build.term_head(t['latin'])) for t in record['terms']}
                        self.assertIn(build.form_key(build.term_head(word['latin'])), heads)

    def test_a_malformed_passage_is_refused_with_a_clear_message(self):
        good = next(p for p in self.passages if p['id'] == 'cenabis-bene')
        cases = []
        bad = copy.deepcopy(good); bad['words'][0]['forms'].append('cēnāvimus'); cases.append((bad, 'listed but not in the text: cēnāvimus'))
        bad = copy.deepcopy(good); bad['words'][0]['record'] = 'no-such-record'; cases.append((bad, 'there is no record no-such-record'))
        bad = copy.deepcopy(good); bad['words'][0]['record'] = 'wine'; cases.append((bad, 'the record wine has no term cēnō'))
        bad = copy.deepcopy(good); bad['english'].pop(); cases.append((bad, 'text has 14 items and english 13'))
        bad = copy.deepcopy(good); bad['words'] = [w for w in bad['words'] if 'nāsum' not in w['forms']]
        cases.append((bad, 'not accounted for (in words, names, or common): nāsum'))
        bad = copy.deepcopy(good); bad['common']['nāsum'] = 'nāsus'; bad['words'] = [w for w in bad['words'] if 'nāsum' not in w['forms']]
        cases.append((bad, 'not among the 300 commonest lemmas'))
        for passage, message in cases:
            with self.subTest(message=message):
                with self.assertRaises(ValueError) as caught:
                    self.validate(passage)
                self.assertIn(message, str(caught.exception))

    def test_a_word_with_a_macron_homograph_is_not_taken_as_common_by_itself(self):
        forms = self.site['forms']
        self.assertTrue(build.praelectio_homograph(forms, 'mālum'))     # the apple beside malum, evil
        out = next(p for p in self.data['passages'] if p['id'] == 'mensa-baucidis')
        māla = next(piece for line in out['lines'] for piece in line if isinstance(piece, list) and piece[0] == 'māla')
        self.assertEqual(out['words'][māla[1]][0], 'mālum, mālī n.')

    def test_the_words_stand_in_the_order_of_the_text_and_their_forms_with_its_macrons(self):
        # The sorting step and the cards follow the order of `words`, which must be the text's.
        for passage, out in zip(sorted(self.passages, key=lambda p: p['order']), self.data['passages']):
            with self.subTest(passage=passage['id']):
                glossed = [piece[1] for line in out['lines'] for piece in line if isinstance(piece, list) and len(piece) == 2 and isinstance(piece[1], int)]
                self.assertEqual(list(dict.fromkeys(glossed)), list(range(len(passage['words']))))
                text = ' '.join(passage['text'])
                for word in passage['words']:
                    for form in word['forms']:
                        self.assertRegex(text, r'(?<![^\W\d_])' + re.escape(form.rstrip('.')), form)

    def test_a_verse_passage_has_as_many_lines_as_its_citation_spans(self):
        for passage in self.passages:
            span = re.search(r'(\d+)–(\d+)$', passage['citation'])
            if passage['kind'] == 'verse' and span:
                with self.subTest(passage=passage['id']):
                    self.assertEqual(len(passage['text']), int(span.group(2)) - int(span.group(1)) + 1)

    # Records whose English headword misled a reader about the word's sense in this passage (the
    # independent check of 29 November 2026, and my own second reading): never to come back.
    MISLEADING = {
        ('vitam-beatiorem', 'ingrātus'): 'grateful', ('vitam-beatiorem', 'relicta'): 'abandon',
        ('vitam-beatiorem', 'Summum'): 'extreme', ('vitam-beatiorem', 'parta'): 'produce-yield',
        ('vitam-beatiorem', 'rāra'): 'few', ('vulpes-et-corvus', 'prior'): 'former-of-two',
        ('vulpes-et-corvus', 'raptum'): 'rob', ('vulpes-et-corvus', 'ēmīsit'): 'throw',
        ('vulpes-et-corvus', 'paenitentiā'): 'im-sorry', ('vulpes-et-ciconia', 'torquet'): 'twist',
        ('vulpes-et-ciconia', 'aequō'): 'fair-just', ('o-rus', 'pertinet'): 'extend-reach',
        ('o-rus', 'prout'): 'depend', ('o-rus', 'oritur'): 'rise-river', ('mensa-baucidis', 'super'): 'over',
        ('mensa-baucidis', 'leviter'): 'slightly', ('mensa-baucidis', 'sincērae'): 'sincere',
        ('mensa-baucidis', 'fabricāta'): 'assemble', ('mensa-baucidis', 'crātēr'): 'crater',
        ('mensa-baucidis', 'argentō'): 'money', ('dies-in-tuscis', 'facile'): 'far-much',
    }

    def test_no_entry_carries_a_record_known_to_mislead_in_its_passage(self):
        for passage in self.passages:
            for word in passage['words']:
                for form in word['forms']:
                    bad = self.MISLEADING.get((passage['id'], form))
                    if bad:
                        with self.subTest(passage=passage['id'], form=form):
                            self.assertNotEqual(word.get('record'), bad)

    def test_nothing_of_the_readers_is_in_the_data(self):
        for path in sorted((ROOT / 'data/praelectio').glob('*.json')):
            text = path.read_text(encoding='utf-8')
            for word in ('Libellus', 'Theodōr', 'Theodor', 'Culīna', 'libell'):
                self.assertNotIn(word, text, path.name)

    def test_the_repository_has_the_frequency_list_and_a_copy_without_it_still_builds(self):
        """The passages' words are held against refs/latin-frequency.tsv. The repository always has it, so
        the site is never built without that check; a copy of the sources and scripts without refs/
        (tests/test_convert_cards.py makes one) has no list at all, and the passages are then built
        without the two checks that need it, not refused (GitHub's check, 29 November 2026)."""
        self.assertTrue((ROOT / 'refs/latin-frequency.tsv').is_file())
        self.assertTrue(self.common)
        passage = json.loads(sorted((ROOT / 'data/praelectio').glob('*.json'))[0].read_text(encoding='utf-8'))
        built = build.praelectio_passage(copy.deepcopy(passage), self.site, None, passage['id'])
        self.assertEqual(built['id'], passage['id'])


if __name__ == '__main__':
    unittest.main()
