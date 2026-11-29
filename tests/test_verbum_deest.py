"""Verbum deest (29 November 2026): a word missing from a cited sentence.
Run with python3 -m unittest tests.test_verbum_deest -v."""
import importlib.util
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('build', ROOT / 'scripts/build.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)


class VerbumDeestTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs = builder.build_site(ROOT)
        cls.site = builder.load_site(ROOT)
        text = cls.outputs['assets/verbum-deest-data.js']
        cls.text = text
        cls.data = json.loads(text[text.index('= ') + 2:].rstrip().rstrip(';'))

    def test_every_gap_gives_back_its_example_exactly(self):
        """Each sentence's pieces joined with its form are the example, word for word; the form stands
        at each gap as a whole word (an enclitic may follow it); the example is a cited one of its
        record, not composed, with its English and its citation as the lexicon shows them."""
        records, letter = self.site['records'], re.compile(r'[^\W\d_]')
        self.assertGreater(len(self.data['words']), 1000)
        for word in self.data['words']:
            record = records.get(word['i'])
            self.assertIsNotNone(record, word['i'])
            self.assertEqual(word['l'], builder.ordered_terms(record)[0]['latin'])
            examples = {phrase['latin']: phrase for phrase in record.get('phrases', [])}
            for pieces, form, english, cite, authors in word['s']:
                with self.subTest(record=word['i'], form=form):
                    self.assertGreaterEqual(len(pieces), 2)
                    latin = form.join(pieces)
                    self.assertIn(latin, examples)
                    phrase = examples[latin]
                    self.assertFalse(builder.composed(phrase))
                    self.assertEqual(english, phrase['english'])
                    self.assertEqual(cite, builder.plain(phrase['source']))
                    for before, after in zip(pieces, pieces[1:]):
                        self.assertFalse(before and letter.match(before[-1]), 'a letter before the gap')
                        self.assertFalse(after and letter.match(after[0]) and not re.match(r'(que|ne|ve)\b', after), 'a letter after the gap')
                    self.assertTrue(all(0 <= n < len(self.data['authors']) for n in authors))

    def test_no_composed_example_and_no_reader_is_in_the_data(self):
        for path in ('assets/verbum-deest-data.js', 'assets/verbum-deest.js', 'verbum-deest.html'):
            self.assertNotRegex(self.outputs[path], r'Libellus [IVX]|Culīna Theodōrī|Theodōrus et pater', path)

    def test_the_deck_comes_from_the_data(self):
        filters = [key for key in self.site['catalog']['filters'] if key != 'all']
        self.assertEqual([c[0] for c in self.data['categories']], filters)
        order = [key for key, *_ in builder.PRACTICE_SOURCES]
        ids = [a['id'] for a in self.data['authors']]
        self.assertEqual(ids, sorted(ids, key=order.index))
        self.assertTrue({'cicero', 'plautus', 'terence', 'vergil', 'horace', 'phaedrus'} <= set(ids))
        self.assertFalse(set(ids) & set(builder.PRACTICE_HANDBOOKS))
        self.assertTrue(all(a['n'] >= builder.VERBUM_SOURCE_MIN for a in self.data['authors']))

    def test_homographs_and_doubtful_tokens_are_left_out(self):
        """A gap is made only where the linker gives the token to the answer, and an example with two
        different forms of the answer is left out; an enclitic stays printed after the gap."""
        site = self.site
        record = {'id': 'x', 'terms': []}
        sum_ = {'latin': 'sum, esse, fuī, futūrus'}
        self.assertEqual(builder.verbum_gaps('nihil est quod faciam', record, sum_, site), (['nihil ', ' quod faciam'], 'est'))
        self.assertIsNone(builder.verbum_gaps('est et erit', record, sum_, site))
        acidus = {'latin': 'acidus, acida, acidum'}
        self.assertEqual(builder.verbum_gaps('invīsum acidumque duōbus', record, acidus, site), (['invīsum ', 'que duōbus'], 'acidum'))

    def test_the_spacing_is_the_practices_and_the_keys_are_the_games_own(self):
        practice, game = self.outputs['assets/practice.js'], self.outputs['assets/verbum-deest.js']
        for start in ('  const ROUND = ', '  const ROUND_DUE_MORE = ', '  const AGAIN_WAIT = ', '  const WAIT_DAYS = '):
            line = next(line for line in practice.splitlines() if line.startswith(start))
            self.assertIn(line + '\n', game, start)
        for name in ('dayStart', 'dueFrom', 'boxAfter'):
            body = re.search(r'^  function %s\(.*?^  \}\n' % name, practice, re.S | re.M)[0]
            self.assertIn(body, game, name)
        keys = set(re.findall(r"'(lexicon-[a-z-]+)'", game))
        self.assertEqual(keys, {'lexicon-verbum', 'lexicon-verbum-deck', 'lexicon-verbum-round', 'lexicon-verbum-strict',
                                'lexicon-practice', 'lexicon-practice-lang'})
        # The vocabulary practice's progress is read, never written.
        self.assertNotRegex(game, r'write\(KEY\.practice')
        page = self.outputs['verbum-deest.html']
        self.assertEqual(re.findall(r'<script src="([^"]+)"', page), ['assets/verbum-deest-data.js', 'assets/verbum-deest.js'])
        self.assertNotIn('{{', page)


if __name__ == '__main__':
    unittest.main()
