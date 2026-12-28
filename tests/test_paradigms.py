"""The tables of a word's forms: scripts/paradigms.py."""

from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import paradigms  # noqa: E402


def cells(latin, title='', group=None):
    """The rows of one table, as the cells of each joined by a stroke."""
    found = paradigms.paradigm(latin)
    table = next(t for t in found['tables'] if t['title'] == title and (group is None or t.get('group') == group))
    return ['/'.join(row[1:]) for row in table['rows']]


class ParadigmTests(unittest.TestCase):
    def test_nouns(self):
        cases = {
            'lexicon, lexicī n.': ['lexicon/lexica', 'lexicī/lexicōrum', 'lexicō/lexicīs', 'lexicon/lexica', 'lexicō/lexicīs'],
            'fīlia, fīliae f.': ['fīlia/fīliae', 'fīliae/fīliārum', 'fīliae/fīliīs, fīliābus', 'fīliam/fīliās', 'fīliā/fīliīs, fīliābus'],
            'hortus, hortī m.': ['hortus/hortī', 'hortī/hortōrum', 'hortō/hortīs', 'hortum/hortōs', 'hortō/hortīs', 'horte/hortī'],
            'urbs, urbis f.': ['urbs/urbēs', 'urbis/urbium', 'urbī/urbibus', 'urbem/urbēs, urbīs', 'urbe/urbibus'],
            'mare, maris n.': ['mare/maria', 'maris/marium', 'marī/maribus', 'mare/maria', 'marī/maribus'],
            'sitis, sitis f.': ['sitis/sitēs', 'sitis/sitium', 'sitī/sitibus', 'sitim/sitēs, sitīs', 'sitī/sitibus'],
            'manus, manūs f.': ['manus/manūs', 'manūs/manuum', 'manuī/manibus', 'manum/manūs', 'manū/manibus'],
            'spēs, speī f.': ['spēs/spēs', 'speī/—', 'speī/—', 'spem/spēs', 'spē/—'],
            'litterae, litterārum f. pl.': ['litterae', 'litterārum', 'litterīs', 'litterās', 'litterīs'],
            'Rōma, Rōmae f.': ['Rōma', 'Rōmae', 'Rōmae', 'Rōmam', 'Rōmā'],
            'mūsēum, mūsēī n.': ['mūsēum/mūsēa', 'mūsēī/mūsēōrum', 'mūsēō/mūsēīs', 'mūsēum/mūsēa', 'mūsēō/mūsēīs'],
        }
        for latin, wanted in cases.items():
            with self.subTest(latin=latin):
                self.assertEqual(cells(latin), wanted)

    def test_third_declension_genitive_plural(self):
        for latin, plural in {'canis, canis m.': 'canum', 'pater, patris m.': 'patrum', 'nox, noctis f.': 'noctium', 'rēx, rēgis m.': 'rēgum',
                              'vulpēs, vulpis f.': 'vulpium', 'nūbēs, nūbis f.': 'nūbium', 'animal, animālis n.': 'animālium',
                              'nōmen, nōminis n.': 'nōminum', 'os, ossis n.': 'ossium', 'homō, hominis m.': 'hominum'}.items():
            with self.subTest(latin=latin):
                self.assertTrue(cells(latin)[1].endswith('/' + plural), cells(latin)[1])

    def test_adjectives_and_pronouns(self):
        self.assertEqual(cells('pulcher, pulchra, pulchrum', 'Singular')[0], 'pulcher/pulchra/pulchrum')
        self.assertEqual(cells('omnis, omne', 'Singular')[4], 'omnī/omnī/omnī')
        self.assertEqual(cells('major, majus', 'Plural')[1], 'majōrum/majōrum/majōrum')
        self.assertEqual(cells('tōtus, tōta, tōtum', 'Singular')[1], 'tōtīus/tōtīus/tōtīus')
        self.assertEqual(cells('vetus, veteris', 'Plural')[0], 'veterēs/veterēs/vetera')
        self.assertEqual(cells('hic, haec, hoc', 'Singular')[4], 'hōc/hāc/hōc')

    def test_verbs(self):
        self.assertEqual(cells('moneō, monēre, monuī, monitum', 'Present', 'Active indicative'), ['moneō/monēmus', 'monēs/monētis', 'monet/monent'])
        self.assertEqual(cells('capiō, capere, cēpī, captum', 'Present', 'Passive indicative')[1], 'caperis, capere/capiminī')
        # The house's quantities: the future perfect in -eris, the perfect subjunctive in -erīs.
        self.assertEqual(cells('dīcō, dīcere, dīxī, dictum', 'Future perfect', 'Active indicative')[1], 'dīxeris/dīxeritis')
        self.assertEqual(cells('dīcō, dīcere, dīxī, dictum', 'Perfect', 'Active subjunctive')[1], 'dīxerīs/dīxerītis')
        self.assertEqual(cells('dīcō, dīcere, dīxī, dictum', 'Imperative')[0], 'dīc')
        self.assertEqual(cells('dō, dare, dedī, datum', 'Present', 'Active indicative'), ['dō/damus', 'dās/datis', 'dat/dant'])
        self.assertEqual(cells('redeō, redīre, rediī, reditum', 'Perfect', 'Indicative')[1], 'redīstī/redīstis')
        self.assertEqual(cells('dēsum, deesse, dēfuī', 'Present', 'Indicative'), ['dēsum/dēsumus', 'dees/deestis', 'deest/dēsunt'])
        self.assertEqual(cells('loquor, loquī, locūtus sum', 'Future', 'Indicative')[0], 'loquar/loquēmur')

    def test_a_verb_without_an_object_has_no_passive_persons(self):
        found = paradigms.paradigm('veniō, venīre, vēnī, ventum')
        self.assertNotIn('venior', paradigms.all_forms(found))
        self.assertIn('venītur, ventum est', found['note'])

    def test_no_table_where_the_form_does_not_say(self):
        for latin in ('fortasse', 'ā, ab + abl.', 'Licet.', 'colluō', 'decem', 'edepol, pol', 'fās, indecl. n.', 'grātiās agere'):
            with self.subTest(latin=latin):
                self.assertIsNone(paradigms.paradigm(latin))


if __name__ == '__main__':
    unittest.main()
