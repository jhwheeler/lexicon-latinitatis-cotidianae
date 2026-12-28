"""The whole texts: scripts/texts.py and data/texts/."""

import json
from pathlib import Path
import re
import shutil
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import build  # noqa: E402
import texts  # noqa: E402


class TextTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.texts = texts.load(ROOT, build.require)

    def test_every_text_is_whole_and_marked(self):
        self.assertGreater(len(self.texts), 90)
        by_slug = {text['slug']: text for text in self.texts}
        self.assertEqual(by_slug['exegi-monumentum']['lines'][-1]['n'], 16)
        self.assertEqual(len(by_slug['tityre-tu-patulae']['lines']), 83)
        self.assertTrue(by_slug['pater-noster']['lines'][-1]['text'].startswith('Āmēn'))
        for text in self.texts:
            said = ' '.join(line['text'] for line in text['lines'])
            with self.subTest(text=text['slug']):
                self.assertRegex(said, '[āēīōūĀĒĪŌŪ]')
                self.assertNotRegex(said, r'[*`|]')
                self.assertTrue(all(line.strip() for line in text.get('version', [])))
                # A final o that the verse makes short has its breve.
                self.assertLessEqual({w.lower() for w in re.findall(r'\b[^\W\d_]+o\b', said)},
                                     {'ego', 'modo', 'duo', 'cito', 'quōmodo', 'rhoso', 'o'})

    def test_a_malformed_text_is_refused(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / 'data/texts').mkdir(parents=True)
            text = json.loads((ROOT / 'data/texts/pater-noster.json').read_text(encoding='utf-8'))
            for change in ({'kind': 'song'}, {'slug': 'other'}, {'version': ['one']}, {'translation': None}, {'beside': {'99': 'x'}}, {'lines': []}, {'extra': 1}, {'occasions': ['nowhere']}):
                with self.subTest(change=change):
                    changed = {key: value for key, value in {**text, **change}.items() if value is not None}
                    (root / 'data/texts/pater-noster.json').write_text(json.dumps(changed), encoding='utf-8')
                    with self.assertRaises(ValueError):
                        texts.load(root, build.require, {'mensa': 1, 'mane': 1, 'vesper': 1})
            shutil.rmtree(root / 'data/texts')
            self.assertEqual(texts.load(root, build.require), [])


if __name__ == '__main__':
    unittest.main()
