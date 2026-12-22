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
            for pieces, form, english, cite, authors, key, *variants in word['s']:
                with self.subTest(record=word['i'], form=form):
                    self.assertGreaterEqual(len(pieces), 2)
                    latin = form.join(pieces)
                    self.assertIn(latin, examples)
                    phrase = examples[latin]
                    self.assertFalse(builder.composed(phrase))
                    self.assertEqual(english, phrase['english'])
                    self.assertEqual(cite, builder.verbum_citation(phrase['source']))
                    self.assertEqual(key, builder.verbum_key(word['i'], latin))
                    self.assertEqual(variants, [builder.verbum_variants(form)] if builder.verbum_variants(form) else [])
                    for before, after in zip(pieces, pieces[1:]):
                        self.assertFalse(before and letter.match(before[-1]), 'a letter before the gap')
                        self.assertFalse(after and letter.match(after[0]) and not re.match(r'(que|ne|ve)\b', after), 'a letter after the gap')
                    self.assertTrue(all(0 <= n < len(self.data['authors']) for n in authors))

    def test_no_citation_gives_the_answer_away(self):
        """The citation is the reference alone: no colon, no "s.v. …", and neither the form taken out nor
        the answer's head among its words (a work's abbreviation, "Ter. Ad.", is not a word of the text).
        The mark "(Lewis & Short)" stays where the source has it."""
        marks = 0
        for word in self.data['words']:
            head = builder._folded(builder.term_head(word['l']))
            for pieces, form, english, cite, *_ in word['s']:
                with self.subTest(record=word['i'], cite=cite):
                    self.assertNotIn(':', cite)
                    self.assertNotIn('s.v.', cite)
                    words = set(re.findall(r'([^\W\d_]+)(?![\w.])', builder._folded(cite)))
                    self.assertNotIn(builder._folded(form), words)
                    self.assertNotIn(head, words)
                    self.assertRegex(cite, r'^[^()]*(?: \(Lewis & Short\))?$')
                    marks += cite.endswith('(Lewis & Short)')
        self.assertGreater(marks, 50)
        self.assertEqual(builder.verbum_citation('Cic. Imp. Pomp. 8: <span lang="la">victōriam reportāre</span> (Lewis &amp; Short s.v. victōria); Traupman 402'),
                         'Cic. Imp. Pomp. 8 (Lewis & Short)')

    def test_only_ancient_authors_and_the_cards_left_out_by_hand(self):
        """Authors after antiquity are left out (the coordinating session's choice); so are the six cards
        read and found not to ask for their word."""
        self.assertEqual(builder.VERBUM_LATE, ('erasmus', 'vives', 'corderius', 'comenius'))
        late = set(builder.VERBUM_LATE)
        self.assertFalse({a['id'] for a in self.data['authors']} & late)
        records, kept = self.site['records'], {(w['i'], s[5]) for w in self.data['words'] for s in w['s']}
        dropped = 0
        for record in records.values():
            for phrase in record.get('phrases', []):
                if set(builder.source_tags(phrase['source'])) & late:
                    dropped += 1
                    self.assertNotIn((record['id'], builder.verbum_key(record['id'], phrase['latin'])), kept)
        self.assertGreater(dropped, 20)
        self.assertEqual(len(builder.VERBUM_LEFT_OUT), 6)
        for record_id, label in builder.VERBUM_LEFT_OUT:
            with self.subTest(record=record_id):
                phrases = [p for p in records[record_id]['phrases'] if builder.citation_label(p['source']) == label]
                self.assertEqual(len(phrases), 1)
                self.assertNotIn((record_id, builder.verbum_key(record_id, phrases[0]['latin'])), kept)

    def test_other_spellings_of_the_same_word_are_carried(self):
        self.assertEqual(builder.verbum_variants('Ā'), ['ab', 'abs'])
        self.assertEqual(builder.verbum_variants('ex'), ['ē'])
        self.assertEqual(builder.verbum_variants('nisi'), [])
        found = {s[1].lower(): s[6] for w in self.data['words'] for s in w['s'] if len(s) > 6}
        self.assertEqual(found.get('ā'), ['ab', 'abs'])
        self.assertTrue({'ē', 'ab', 'nihil', 'neque'} & set(found))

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
        self.assertEqual(re.findall(r'<script src="([^"]+)"', page), ['assets/nav.js', 'assets/verbum-deest-data.js', 'assets/verbum-deest.js'])
        self.assertNotIn('{{', page)


if __name__ == '__main__':
    unittest.main()
