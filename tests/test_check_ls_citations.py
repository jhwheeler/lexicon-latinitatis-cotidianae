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

    def test_headword_left_out(self):
        d = dictionary(insector='flagito testes, ' + cite('id.', 'Font. 1') + ': aliquem maledictis, ' + cite('Cic.', 'Fin. 2, 25, 80'))
        line = 'Cic. Fin. 2.80: <span lang="la">aliquem {}</span> (Lewis &amp; Short)'
        self.assertEqual(self.verdict(line.format('maledictīs īnsectārī'), 'īnsector', d), 'pass')
        self.assertEqual(self.verdict(line.format('verbīs īnsectārī'), 'īnsector', d), 'fail')
        self.assertEqual(self.verdict(line.format('testēs īnsectārī'), 'īnsector', d), 'fail')  # another place's word

    def test_page_outside_its_element(self):
        d = dictionary(atat=cite('Charis.', 'p. 214') + ' P.: attatatae, cave cadas, <bibl><author>id.</author> ib.</bibl> p. 213 P.: next')
        line = 'Charis. p. {} P.: <span lang="la">attatatae, cavē cadās</span> (Lewis &amp; Short)'
        self.assertEqual(self.verdict(line.format(213), 'atat', d), 'pass')
        self.assertEqual(self.verdict(line.format(215), 'atat', d), 'fail')

    def example(self, source, terms, latin, d):
        return checker.check_example(source, terms, d, latin)[0]

    def test_example_stands_in_the_article_of_any_term(self):
        d = dictionary(tardus='<quote>tarde percipere,</quote> ' + cite('Cic.', 'Rosc. Com. 11, 31'), lentus='slow')
        source = 'Cic. Rosc. Com. 31 (Lewis &amp; Short)'
        self.assertEqual(self.example(source, ['lentē', 'lentus, lenta, lentum'], 'tardē percipere', d), 'fail')
        self.assertEqual(self.example(source, ['lentus, lenta, lentum', 'tardus, tarda, tardum'], 'tardē percipere', d), 'pass')
        self.assertEqual(self.example(source, ['tardus, tarda, tardum'], 'tardē intellegere', d), 'fail')
        self.assertEqual(self.example(source.replace('31', '32'), ['tardus, tarda, tardum'], 'tardē percipere', d), 'fail')
        self.assertEqual(self.example(source, [], 'tardē percipere', d), 'fail')

    def test_example_names_its_article(self):
        d = dictionary(tardus='<quote>tarde percipere,</quote> ' + cite('Cic.', 'Rosc. Com. 11, 31'), lentus='slow')
        source = 'Cic. Rosc. Com. 31 (Lewis &amp; Short s.v. <span lang="la">{}</span>)'
        self.assertEqual(self.example(source.format('tardus'), ['lentē'], 'tardē percipere', d), 'pass')
        self.assertEqual(self.example(source.format('lentus'), ['tardus, tarda, tardum'], 'tardē percipere', d), 'fail')

    def test_phrase_of_a_handbook_compared_with_a_place(self):
        d = dictionary(vinco='vincere judicio, ' + cite('Cic.', 'Rosc. Com. 18, 53'))
        source = 'Traupman 194; {}Cic. Rosc. Com. {}{} (Lewis &amp; Short s.v. <span lang="la">vincō</span>)'
        for cf, section, words, verdict in [
                ('cf. ', '53', ': vincere jūdiciō', 'pass'), ('cf. ', '53', '', 'pass'), ('cf. ', '54', '', 'fail'),
                ('cf. ', '53', ': vincere causā', 'fail'), ('', '53', '', 'fail')]:  # without "cf." the phrase itself is said to stand there
            self.assertEqual(self.example(source.format(cf, section, words), ['causa, causae f.'], 'causā vincere', d), verdict)

    def test_a_place_cut_short_fails(self):
        d = dictionary(diu='pugnatum est, ' + cite('Caes.', 'B. G. 1, 26, 1') + ': next, ' + cite('Cic.', 'Tusc. 3, 7, 15'), system='a system, ' + cite('Mart. Cap.', '9, §§ 947, 953'))
        self.assertEqual(self.verdict('Caes. BG 1.26.1 (Lewis &amp; Short)', 'diū', d), 'pass')
        self.assertEqual(self.verdict('Caes. BG 1.26 (Lewis &amp; Short)', 'diū', d), 'fail')
        self.assertEqual(self.verdict('Cic. Tusc. 3 (Lewis &amp; Short)', 'diū', d), 'fail')
        self.assertEqual(self.verdict('Mart. Cap. 9.947 (Lewis &amp; Short)', 'system', d), 'pass')

    def test_words_of_a_sense_are_checked_everywhere(self):
        d = dictionary(van='of the wagon, <bibl><author>Fann.</author> de Pond. 8</bibl>')
        self.assertEqual(self.verdict('Fann. de Pond. 8 (Lewis &amp; Short)', 'van', d, 'of the wagon'), 'pass')
        self.assertEqual(self.verdict('Fann. de Pond. 8 (Lewis &amp; Short)', 'van', d, 'haec verba nusquam sunt'), 'fail')

    def test_headword_supplied(self):
        d = dictionary(calamus='quoad intinguntur calami, ' + cite('Quint.', '10, 3, 31') + ': next: veri, the reed, ' + cite('Cic.', 'Off. 1, 5, 15'))
        self.assertEqual(self.verdict('Quint. 10.3.31: <span lang="la">quoad intinguntur calamī</span> (Lewis &amp; Short)', 'calamus', d), 'pass')
        self.assertEqual(self.verdict('Quint. 10.3.31: <span lang="la">quoad calamī</span> (Lewis &amp; Short)', 'calamus', d), 'fail')
        self.assertEqual(checker.check('Cic. Off. 1.15: <span lang="la">vērī calamus</span> (Lewis &amp; Short)', 'calamus', d)[:2], ('pass', 'headword supplied'))

    def test_compound_filed_under_its_prefix(self):
        d = checker.Dictionary.of('<entryFree id="n1" type="main" key="super6"><orth extent="full" lang="la">sŭpĕr -ēmĭnĕo</orth>, victor viros supereminet omnes, '
                                  + cite('Verg.', 'A. 6, 857') + '</entryFree>')
        line = 'Verg. A. 6.857: <span lang="la">victor virōs superēminet omnēs</span> (Lewis &amp; Short{})'
        self.assertEqual(self.verdict(line.format(''), 'superēmineō, superēminēre', d), 'pass')
        self.assertEqual(self.verdict(line.format(' s.v. <span lang="la">super</span>'), 'superēmineō', d), 'fail')

    def test_line_of_terence(self):
        d = dictionary(adigo='tu, homo, adigis me ad insaniam, ' + cite('Ter.', 'Ad. 1, 2, 31'), resipisco=cite('Ter.', 'Heaut. 4, 8, 3'))
        line = 'Ter. Ad. {}: <span lang="la">adigis mē ad īnsāniam</span> (Lewis &amp; Short)'
        self.assertEqual(self.verdict(line.format('111'), 'adigō', d), 'pass')
        self.assertEqual(self.verdict(line.format('115'), 'adigō', d), 'fail')
        self.assertEqual(self.verdict(line.format('7601'), 'adigō', d), 'fail')
        self.assertEqual(self.verdict('Ter. Heaut. 842–844 (Lewis &amp; Short)', 'resipīscō', d), 'pass')

    def test_more_exact_than_the_dictionary(self):
        d = dictionary(ferox='ferox, ' + cite('Sall.', 'C. 43') + ' fin.; ' + cite('Cic.', 'Off. 1, 38') + '; ' + cite('Liv.', '1, 9, 6'))
        self.assertEqual(checker.check('Sall. C. 43.4 (Lewis &amp; Short)', 'ferōx', d)[:2], ('pass', 'more exact than the dictionary'))
        self.assertEqual(self.verdict('Liv. 1.9.6.7 (Lewis &amp; Short)', 'ferōx', d), 'fail')
        self.assertEqual(self.verdict('Cic. Off. 1.38.5 (Lewis &amp; Short)', 'ferōx', d), 'fail')  # Cicero's sections run on through the chapters

    def test_places_after_the_first(self):
        d = dictionary(clades='accipere cladem, to be beaten, ' + cite('Liv.', '3, 26, 3') + '; 5, 11, 5; 22, 51, 11: next.')
        line = 'Liv. {}: <span lang="la">accipere clādem</span> (Lewis &amp; Short)'
        self.assertEqual(self.verdict(line.format('22.51.11'), 'clādēs', d), 'pass')
        self.assertEqual(self.verdict(line.format('22.51.12'), 'clādēs', d), 'fail')

    def test_ciceros_works_are_ciceros(self):
        d = dictionary(erumpo='breaks away, ' + cite('Quint.', '4, 3, 17') + ': repente erumpat, ' + cite('id.', 'de Or. 2, 58, 235'))
        self.assertEqual(self.verdict('Cic. de Or. 2.235: <span lang="la">repente ērumpat</span> (Lewis &amp; Short)', 'ērumpō', d), 'pass')

    def test_prologue_outside_the_element(self):
        d = dictionary(dedico='illum librum tuis, ' + cite('Phaedr.', '3') + ' prol. 30; next')
        self.assertEqual(self.verdict('Phaedr. 3 prol. 30 (Lewis &amp; Short)', 'dēdicō', d), 'pass')
        self.assertEqual(self.verdict('Phaedr. 3.30 (Lewis &amp; Short)', 'dēdicō', d), 'fail')

    def test_speakers_between_the_words(self):
        d = dictionary(tantus='<i>Lo.</i> Numquid amplius? <i>Ly.</i> Tantum est, ' + cite('Plaut.', 'Merc. 2, 2, 12'))
        self.assertEqual(self.verdict('Plaut. Merc. 2.2.12: <span lang="la">Numquid amplius? — Tantum est.</span> (Lewis &amp; Short)', 'tantus', d), 'pass')


if __name__ == '__main__':
    unittest.main()
