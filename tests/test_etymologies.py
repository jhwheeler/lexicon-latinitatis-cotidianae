"""The etymologies (data/etymologies/, scripts/etymologies.py) and the game made from them. No test here
builds the site: the checks are run on small entries, and the repository's own data by every build."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import etymologies  # noqa: E402

WORDS = {head: {'slug': slug} for head, slug in (('terra', 'terra'), ('terō', 'tero'), ('torreō', 'torreo'), ('lac', 'lac'))}
QUOTATIONS = {'collections': {'varro': {'blocks': [{'type': 'prose'}, {'rows': [{'id': 'a', 'latin': 'terra quod teritur', 'cite': 'LL V 21'}]}]}}}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def entry(**changes):
    base = {'word': 'terra', 'origin': '“Dry land”: from the root of *torreō*.', 'kin': ['torreō'], 'not': ['terō'], 'sources': ['de Vaan 616'],
            'ancient': [{'quotation': 'varro/a', 'from': ['terō'], 'claim': '*Terra* is from *terō*.'}]}
    return {key: value for key, value in {**base, **changes}.items() if value is not None}


def load(*entries):
    with tempfile.TemporaryDirectory() as folder:
        (Path(folder) / 'data/etymologies').mkdir(parents=True)
        (Path(folder) / 'data/etymologies/t.json').write_text(json.dumps({'version': 1, 'words': list(entries)}), encoding='utf-8')
        return {'etymologies': etymologies.load(Path(folder), WORDS, QUOTATIONS, require), 'words': WORDS}


class Etymologies(unittest.TestCase):
    def test_the_verdict_follows_the_etymology(self):
        claim = entry()['ancient'][0]
        for key, origin, answer in (('from', 'From *terō*.', 'right'), ('kin', 'Of the root of *terō*.', 'partly'),
                                    ('not', 'Unknown.', 'wrong'), ('disputed', 'Perhaps from *terō*.', None)):
            with self.subTest(key=key):
                changed = entry(kin=None, origin=origin, **{'not': None})
                changed[key] = ['terō']
                self.assertEqual(etymologies.verdict(changed, claim), answer)
                found, left = etymologies.questions(load(changed))
                self.assertEqual([q['answer'] for q in found], [answer] if answer else [])
                self.assertEqual(left, 0 if answer else 1)

    def test_a_mixed_explanation_is_partly_right(self):
        claim = {'from': ['torreō', 'terō']}
        self.assertEqual(etymologies.verdict(entry(), claim), 'partly')
        self.assertEqual(etymologies.reason(entry(), claim), '*terra* is related to *torreō*, but not to *terō*.')

    def test_the_game_and_the_page_say_the_same(self):
        site = load(entry())
        question = etymologies.questions(site)[0][0]
        self.assertEqual(question['latin'], 'terra quod teritur')
        self.assertIn('“Dry land”: from the root of <a href="l/torreo.html?ex=vere-an-falso&amp;ad=terra-varro"><i lang="la">torreō</i></a>.', question['origin'])
        self.assertIn('“Dry land”: from the root of <a href="torreo.html"><i lang="la">torreō</i></a>.', etymologies.line('terra', site))
        self.assertEqual(etymologies.line('lac', site), '')

    def test_malformed_entries_are_refused(self):
        bad = {
            'not a word of the lexicon': entry(word='humus'),
            'no sources': entry(sources=[]),
            'in two of the lists': entry(**{'not': ['terō', 'torreō']}),
            'not in the origin line': entry(origin='Unknown.'),
            'say in one of': entry(**{'not': None}),
            'no quotation': entry(ancient=[{'quotation': 'varro/z', 'from': ['terō'], 'claim': 'from *terō*'}]),
            'not in the explanation': entry(ancient=[{'quotation': 'varro/a', 'from': ['terō'], 'claim': 'It is trodden.'}]),
            'an unknown field': entry(verdict='wrong'),
        }
        for message, item in bad.items():
            with self.subTest(message=message), self.assertRaisesRegex(ValueError, message):
                load(item)
        with self.assertRaisesRegex(ValueError, 'there twice'):
            load(entry(), entry())


if __name__ == '__main__':
    unittest.main()
