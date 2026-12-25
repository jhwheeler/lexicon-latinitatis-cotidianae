"""How the citation check reads a line of ours and an article of the dictionary (scripts/check_ls_citations.py).

The dictionary itself is not in this repository, so the articles here are small ones made for the test."""
import sys
import unittest
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import check_ls_citations as checker  # noqa: E402


def dictionary(**articles):
    d = checker.Dictionary.__new__(checker.Dictionary)
    d.raw, d.cache = defaultdict(list), {}
    for name, xml in articles.items():
        d.raw[checker.head_key(name)].append((name, xml))
    return d


def cite(author, place):
    return f'<bibl><author>{author}</author> {place}</bibl>'


class CitationCheck(unittest.TestCase):
    def verdict(self, line, latin, d, quoted=''):
        return checker.check(line, latin, d, quoted)[0]

    def test_article_named(self):
        for line, head in [
                ('Liv. 1.2 (Lewis &amp; Short s.v. <span lang="la">reclīnō</span>)', 'reclīnō'),
                ('Lewis &amp; Short s.v. <span lang="la">fēlīcitās</span> II', 'fēlīcitās'),
                ('Lewis &amp; Short s.v. <span lang="la">scaena</span> (the stage only)', 'scaena'),
                ('Lewis &amp; Short, s.v. <span lang="la">brevis</span>: brevī tempore', 'brevis'),
                ('Liv. 1.2 (Lewis &amp; Short)', '')]:
            self.assertEqual(checker.article_named(line), head)

    def test_place_must_stand_in_the_article_named(self):
        d = dictionary(tardus='<quote>tarde percipere,</quote> ' + cite('Cic.', 'Rosc. Com. 11, 31'), alius=cite('Cic.', 'Off. 1, 1, 1'))
        line = 'Cic. Rosc. Com. 31: <span lang="la">tardē percipere</span> (Lewis &amp; Short s.v. <span lang="la">{}</span>)'
        self.assertEqual(self.verdict(line.format('tardus'), 'tardē', d), 'pass')
        self.assertEqual(self.verdict(line.format('alius'), 'tardē', d), 'fail')
        self.assertEqual(self.verdict(line.format('tardus').replace('31', '32'), 'tardē', d), 'fail')

    def test_words_after_the_mark_are_checked(self):
        d = dictionary(rejicio='Socratem omnem istam disputationem rejecisse, ' + cite('Cic.', 'Rep. 1, 10, 16'))
        line = 'Cic. Rep. 1.16 (Lewis &amp; Short): <span lang="la">Sōcratem {} istam</span>'
        self.assertEqual(self.verdict(line.format('omnem'), 'rejiciō, rejicere', d), 'pass')
        self.assertEqual(self.verdict(line.format('tōtam'), 'rejiciō, rejicere', d), 'fail')

    def test_compounds_of_jacio(self):
        d = dictionary(deicio='ea spe dejecti, ' + cite('Caes.', 'B. G. 1, 8, 4'))
        self.assertEqual(self.verdict('Caes. BG 1.8.4: <span lang="la">eā spē dējectī</span> (Lewis &amp; Short)', 'dējiciō, dējicere', d), 'pass')

    def test_letter_quoted_among_ciceros(self):
        d = dictionary(excutio='excutiuntur tabellarii, <bibl><author>Asin. Poll. ap. Cic.</author> Fam. 10, 31, 4</bibl>',
                       alter='excutiuntur tabellarii, ' + cite('Cic.', 'Fam. 10, 31, 4'))
        line = 'Asin. Poll. in Cic. Fam. 10.31.4: <span lang="la">excutiuntur tabellāriī</span> (Lewis &amp; Short)'
        self.assertEqual(checker.ours(line)[0][:3], ('cic', 'fam', ['10', '31', '4']))
        self.assertEqual(self.verdict(line, 'alter', d), 'fail')


if __name__ == '__main__':
    unittest.main()
