"""The flash cards of the quotations (scripts/loci_cards.py): which rows make one, the cue, and the ids that
a reader's progress is kept under. All but the last class read data/loci/ alone and cost no build."""
import json
import random
import re
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from test_build import build_site, builder  # noqa: E402  (the build the other tests share)

loci, cards = builder.loci, builder.loci_cards


def made(latin, use):
    return cards.cue({'latin': latin, 'use': use}, builder)


class Cues(unittest.TestCase):
    def test_a_cue_is_the_translation_and_the_occasion(self):
        for latin, use, cue in (
                ('hōra quota est?', '"what time is it?"', ('what time is it?', '')),
                ('flēre dēsine', '"stop crying" — bedtime', ('stop crying', 'bedtime')),
                ('dīc mihi, sī fīās tū leō, quālis eris?', 'the game: "tell me, if you turned into a lion, what kind would you be?"',
                 ('tell me, if you turned into a lion, what kind would you be?', 'the game')),
                ('Avēs volant sub nūbibus.', '*Mundus.* "The birds fly under the clouds"', ('The birds fly under the clouds', '')),
                # Remarks on the text are put away, with all that follows them.
                ('jam advesperāscit', '"it\'s getting dark" (OCT *jam*) — time to go in; *vesper* is evening', ('it’s getting dark', 'time to go in')),
                ('stā īlicō', '"stop right there" (ūnus fōns)', ('stop right there', '')),
                # A dialogue has all its turns.
                ('Etiam vigilās? — Vigilō.', '"are you awake yet?" — "I am" — in the morning', ('are you awake yet? — I am', 'in the morning')),
                # A name is no part of the answer.
                ('Ō Meliboee, venī', '"O Meliboee, come here"', ('O Meliboee, come here', ''))):
            with self.subTest(latin):
                self.assertEqual(made(latin, use), cue)

    def test_a_row_without_a_fair_cue_is_left_out(self):
        for latin, use, reason in (
                ('nōn timēbō mala, quoniam tū mēcum es.', 'the dark stairs, a night walk', 'no translation'),
                ('nihil tam difficile est', 'encouragement (*nihil* "nothing")', 'no translation'),                  # only a word, in an aside
                ('sōlēs occidere et redīre possunt: nōbīs nox est perpetua', '"suns can set"', 'only a part'),
                ('Quī vocāminī? — Manricus et Mendoza.', '"what are your names, my friends, all of you?"', 'only a part'),   # one turn of two
                ('vōx alit plēnius', '"the living voice nourishes more fully" than any book', 'only a part'),
                ('noctua canit', 'the little owl "sings and stays awake at night"', 'only a part'),
                ('mī Tīrō', '"my dear X"', 'gives the Latin away'),
                ('nūllum animal dormit', '"no animal is asleep"', 'gives the Latin away'),
                ('hinc illae lacrimae', '"so *that\'s* where the tears come from"', 'gives the Latin away'),
                ('… cum omnibus', '"with them all"', 'not one plain line')):
            with self.subTest(latin):
                self.assertEqual(made(latin, use), reason)
                self.assertIn(reason, cards.REASONS)


class Chosen(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.quotations = loci.load(ROOT)
        cls.chosen = cards.choose(cls.quotations, builder)

    def test_no_cue_has_a_word_of_its_answer_or_any_latin(self):
        plain = lambda text: re.findall(r'[a-z]+', builder.fold(text))
        for slug, (chosen, _) in self.chosen.items():
            for _, row, english, occasion in chosen:
                front = f'{english} {occasion}'
                names = {word for name in re.findall(r'[A-Z]\w+', front) for word in plain(name)}
                self.assertEqual(set(plain(front)) & set(plain(row['latin'])) - names - cards.ALIKE, set(), f'{slug}, {row["cite"]}: {front}')
                self.assertNotRegex(front, r'[*āēīōūȳĀĒĪŌŪȲ"]', f'{slug}, {row["cite"]}')
                self.assertTrue(english)

    def test_every_row_is_a_card_or_is_counted_as_left_out(self):
        for slug, (chosen, left) in self.chosen.items():
            with self.subTest(slug):
                self.assertEqual(len(chosen) + sum(left.values()), self.quotations['collections'][slug]['rows'])
                self.assertLessEqual(set(left), set(cards.REASONS))
                self.assertEqual(len({key for key, *_ in chosen}), len(chosen))

    def test_the_author_of_a_row_in_anothers_collection_has_a_name(self):
        self.assertEqual({(slug, author) for (slug, _), author in loci.OTHER_AUTHORS.items()}, set(cards.OTHERS))

    def test_a_card_keeps_its_id_when_an_export_reorders_adds_and_renumbers(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        shutil.copytree(ROOT / 'data/loci', Path(temp.name) / 'data/loci')
        mix = random.Random(1)
        for path in (Path(temp.name) / 'data/loci').glob('*.json'):
            data = json.loads(path.read_text(encoding='utf-8'))
            number = 0
            for block in data.get('blocks', []):
                if block['type'] == 'loci':
                    mix.shuffle(block['rows'])
                    for row in block['rows']:
                        number += 1
                        row['id'] = f'row-{number}'
            path.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
        again = cards.choose(loci.load(temp.name), builder)
        lines = lambda chosen: {slug: {key: (row['cite'], row['latin'], english, occasion) for key, row, english, occasion in found} for slug, (found, _) in chosen.items()}
        self.assertEqual(lines(again), lines(self.chosen))

    def test_a_corrected_macron_or_ending_keeps_the_id(self):
        row = {'slug': 'x', 'cite': 'Verg. Ecl. I 1', 'latin': 'Tityre, tu patulae recubans sub tegmine fagi'}
        self.assertEqual(cards.card_id(row, builder), cards.card_id({**row, 'latin': 'Tītyre, tū patulae recubāns sub tegmine fāgī!'}, builder))
        self.assertNotEqual(cards.card_id(row, builder), cards.card_id({**row, 'cite': 'Verg. Ecl. I 2'}, builder))


class Built(unittest.TestCase):
    def test_the_cards_are_a_file_of_their_own_saved_for_use_offline(self):
        site = build_site(ROOT)
        script = site['assets/quotation-cards.js']
        data = json.loads(script[script.index('{'):script.rindex('}') + 1])
        self.assertIn('"assets/quotation-cards.js"', site['sw.js'])
        self.assertNotIn('quotation-cards.js', site['practice.html'])       # fetched by the page when it is wanted
        self.assertIn("'assets/quotation-cards.js'", site['assets/practice.js'])
        order = [slug for slug in loci.load(ROOT)['collections']]
        self.assertEqual([author['i'] for author in data['authors']], [slug for slug in order if slug in {author['i'] for author in data['authors']}])
        for author in data['authors']:
            anchors = set(re.findall(r'<li class="lq" id="([^"]+)"', site[f'loci/{author["i"]}.html']))
            self.assertLessEqual({card['r'] for card in author['c']}, anchors)
            for card in author['c']:
                self.assertRegex(card['i'], r'^[0-9a-f]{10}$')
                self.assertEqual(card.get('g', 0), int(len(cards.words(card['l'])) > data['short']))
        # The page on the practice gives the limit of the first deck.
        self.assertIn(f'of {data["short"]} words at most', site['how-practice-works.html'])


if __name__ == '__main__':
    unittest.main()
