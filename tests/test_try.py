import json
from pathlib import Path
import re
import shutil
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
import build as builder  # noqa: E402

# The words after "Try:" on the front page (data/try.json). The checks read the records once and draw
# no page; that the search really finds each word first is tried in tests/front.browser.test.mjs.


class TryWordsTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = builder.load_site(ROOT)
        cls.pool = json.loads((ROOT / 'data/try.json').read_text(encoding='utf-8'))

    def check(self, **changes):
        with tempfile.TemporaryDirectory() as temp:
            (Path(temp) / 'data').mkdir()
            (Path(temp) / 'data/try.json').write_text(json.dumps({**self.pool, **changes}, ensure_ascii=False), encoding='utf-8')
            return builder.try_pool(Path(temp), self.site)

    def test_the_pool_passes_and_jacks_four_are_in_it(self):
        pool = builder.try_pool(ROOT, self.site)
        self.assertEqual(pool['first'], ['hiccup', 'leftovers', 'take turns', 'perendiē'])
        self.assertGreaterEqual(len(pool['english']), 20)
        self.assertGreaterEqual(len(pool['latin']), 5)

    def test_the_page_as_built_has_jacks_four(self):
        line = builder.try_line(ROOT, self.site)
        self.assertEqual(line, builder.try_line(ROOT, self.site), 'nothing by chance in the built page')
        self.assertEqual(re.sub('<[^>]*>', '', line), 'Try: hiccup · leftovers · take turns · perendiē')

    def test_a_bad_word_is_refused_with_a_plain_message(self):
        english, latin = self.pool['english'], self.pool['latin']
        for changes, message in [
                ({'english': english + ['no such word']}, 'no entry has “no such word” as its headword'),
                ({'latin': latin + ['hodie']}, '“hodie” has no macron'),
                ({'latin': latin + ['nūllumverbum']}, 'no entry has “nūllumverbum” as its first Latin word'),
                ({'latin': latin + ['ōscitō']}, 'answered by the same entry, yawn'),
                ({'english': english + ['hiccup']}, 'has a word twice'),
                ({'english': english + ['refrigerator']}, '“refrigerator” and “fridge” are answered by the same entry'),
                ({'english': english + ['']}, 'must be a list of words'),
                ({'first': ['hiccup', 'leftovers', 'perendiē', 'take turns']}, 'the Latin last'),
                ({'first': ['soap', 'leftovers', 'take turns', 'perendiē']}, 'three of the English words'),
                ({'more': []}, 'Unknown fields')]:
            with self.subTest(message), self.assertRaisesRegex(ValueError, message):
                self.check(**changes)

    def test_a_bad_word_stops_the_build(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for path in ('data', 'src'):
                shutil.copytree(ROOT / path, root / path)
            (root / 'data/try.json').write_text(json.dumps({**self.pool, 'english': self.pool['english'] + ['no such word']}), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'data/try.json: no entry has “no such word”'):
                builder.build_site(root)


if __name__ == '__main__':
    unittest.main()
