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
    base = {'word': 'terra', 'type': 'inherited', 'origin': '“Dry land”: from the root of *torreō*.', 'kin': ['torreō'], 'not': ['terō'], 'sources': ['de Vaan 616'],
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
        self.assertIn('“Dry land”: from the root of <a href="torreo.html"><i lang="la">torreō</i></a>.', etymologies.section('terra', site))
        self.assertEqual(etymologies.line('lac', site) + etymologies.section('lac', site), '')

    def test_the_line_gives_the_earlier_forms_and_the_section_everything(self):
        full = dict(stages=[{'lang': 'PIE', 'form': '*ters-h₂-', 'gloss': 'dry land'}, {'lang': 'PIt', 'form': '*tersā-'}],
                    root={'form': '*ters-', 'gloss': 'dry out'}, cognates=[{'lang': 'English', 'form': 'thirst'}, {'lang': 'Greek', 'form': 'τέρσομαι', 'gloss': 'become dry'}],
                    discussion=['De Vaan doubts it.'])
        site = load(entry(**full))
        line, section = etymologies.line('terra', site), etymologies.section('terra', site)
        self.assertRegex(line, r'PIE</span> <i>\*ters-h₂-</i> “dry land” .*Proto-Italic</span> <i>\*tersā-</i> .*<i lang="la">terra</i>')
        for part in ('Proto-Indo-European', '<i>*ters-</i> “dry out”', 'English <i>thirst</i>, Greek τέρσομαι “become dry”', 'De Vaan doubts it.', 'de Vaan 616'):
            self.assertIn(part, section)
        self.assertIn('perhaps', etymologies.line('terra', load(entry(**{**full, 'origin': 'Uncertain: perhaps of the root of *torreō*.'}))))

    def test_two_words_under_one_head_have_an_entry_each(self):
        site = load(entry(form='terra, terrae f.'), entry(form='terra, other', ancient=None))
        self.assertEqual(etymologies.section('terra', site).count('ety-form'), 2)

    def test_malformed_entries_are_refused(self):
        bad = {
            'not a word of the lexicon': entry(word='humus'),
            'no sources': entry(sources=[]),
            'in two of the lists': entry(**{'not': ['terō', 'torreō']}),
            'not in the text': entry(origin='Unknown.'),
            'say in one of': entry(**{'not': None}),
            'no quotation': entry(ancient=[{'quotation': 'varro/z', 'from': ['terō'], 'claim': 'from *terō*'}]),
            'not in the explanation': entry(ancient=[{'quotation': 'varro/a', 'from': ['terō'], 'claim': 'It is trodden.'}]),
            'an unknown field': entry(verdict='wrong'),
            'type must be': entry(type='old'),
            'needs its asterisk': entry(stages=[{'lang': 'PIE', 'form': 'ters-'}]),
            'cognates need lang and form': entry(cognates=[{'form': 'thirst'}]),
        }
        for message, item in bad.items():
            with self.subTest(message=message), self.assertRaisesRegex(ValueError, message):
                load(item)
        with self.assertRaisesRegex(ValueError, 'there twice'):
            load(entry(), entry())


if __name__ == '__main__':
    unittest.main()
