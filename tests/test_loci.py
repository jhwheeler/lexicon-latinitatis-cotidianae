"""The quotations (Locī): the checks of their data, their pages, and the links between them and the
entries. The checks read a copy of data/loci/ alone, so they cost no build; the pages are read from
the build the other tests share."""
import json
import re
import shutil
import sys
import tempfile
import unittest
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from test_build import build_site, builder  # noqa: E402  (the build the other tests share)

loci = builder.loci


def texts(html):
    return unescape(re.sub(r'<[^>]+>', '', html))


class Checks(unittest.TestCase):
    """The builder refuses a malformed collection, and says where."""
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        shutil.copytree(ROOT / 'data/loci', self.root / 'data/loci')
        self.slug = self.read('index')['groups'][0]['collections'][0]['slug']

    def read(self, name):
        return json.loads((self.root / f'data/loci/{name}.json').read_text(encoding='utf-8'))

    def refused(self, change, message, name=None):
        name = name or self.slug
        data = self.read(name)
        kept = json.dumps(data, ensure_ascii=False)
        change(data)
        path = self.root / f'data/loci/{name}.json'
        path.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, message):
            loci.load(self.root)
        path.write_text(kept, encoding='utf-8')

    @staticmethod
    def table(data):
        return next(block for block in data['blocks'] if block['type'] == 'loci')

    def test_a_malformed_collection_is_refused(self):
        table, rows = self.table, lambda data: self.table(data)['rows']

        def same_id(data):
            rows(data)[1]['id'] = rows(data)[0]['id']
        for name, change, message in (
                ('no title', lambda d: d.pop('title'), 'missing fields: title'),
                ('a row without its citation', lambda d: rows(d)[0].pop('cite'), 'missing fields: cite'),
                ('a field nobody knows', lambda d: rows(d)[0].update(rating=3), 'unknown fields: rating'),
                ('one id twice', same_id, 'repeated row id'),
                ('an id that is no id', lambda d: rows(d)[0].update(id='A b'), 'invalid row id'),
                ('an unknown occasion', lambda d: rows(d)[0].update(occ=['nusquam']), 'unknown occasion: nusquam'),
                ('an occasion twice', lambda d: rows(d)[0].update(occ=['mane', 'mane']), 'an occasion twice'),
                ('a rate out of range', lambda d: rows(d)[0].update(rate=4), 'rate is 1, 2, or 3'),
                ('a role out of range', lambda d: table(d)['roles'].update(use=9), 'the role use points at no column: 9'),
                ('a role that is missing', lambda d: table(d)['roles'].pop('child'), 'missing fields: child'),
                ('no Latin', lambda d: table(d)['roles'].update(latin=None), 'the role latin points at no column'),
                ('two roles in one column', lambda d: table(d)['roles'].update(use=table(d)['roles']['latin']), 'two roles for one column'),
                ('a short row', lambda d: rows(d)[0]['cells'].pop(), r'cells for \d+ columns'),
                ('an empty quotation', lambda d: rows(d)[0]['cells'].__setitem__(table(d)['roles']['latin'], ' '), 'expected nonempty text'),
                ('a row lost', lambda d: rows(d).pop(), 'quotations, not'),
                ('a block nobody knows', lambda d: d['blocks'].append({'type': 'picture'}), 'unknown block type: picture'),
                ('another slug', lambda d: d.update(slug='nemo'), 'its slug is nemo')):
            with self.subTest(name):
                self.refused(change, message)

    def test_a_malformed_index_is_refused(self):
        first = lambda data: data['groups'][0]['collections'][0]
        for name, change, message in (
                ('a count that is not so', lambda d: first(d).update(rows=1), 'quotations, not 1'),
                ('a collection of an author not decided', lambda d: first(d).update(slug='ennius'), 'ennius has no line in COLLECTIONS'),
                ('a file not listed', lambda d: d['groups'][0]['collections'].pop(0), 'files that are not listed'),
                ('an occasion listed twice', lambda d: d['occasions'].append(d['occasions'][0]), 'repeated occasion')):
            with self.subTest(name):
                self.refused(change, message, 'index')
        (self.root / f'data/loci/{self.slug}.json').unlink()
        with self.assertRaisesRegex(ValueError, 'is missing'):
            loci.load(self.root)

    def test_the_site_is_not_built_from_a_malformed_collection(self):
        # Before anything else is read: the copy has no other data at all.
        data = self.read(self.slug)
        self.table(data)['rows'][0]['occ'] = ['nusquam']
        (self.root / f'data/loci/{self.slug}.json').write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'unknown occasion'):
            build_site(self.root)

    def test_occasions_are_optional(self):
        for path in (self.root / 'data/loci').glob('*.json'):
            data = json.loads(path.read_text(encoding='utf-8'))
            for block in data.get('blocks', []):
                for row in block['rows'] if block['type'] == 'loci' else ():
                    row.pop('occ', None), row.pop('rate', None)
            path.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
        quotations = loci.load(self.root)
        self.assertEqual(loci.by_occasion(quotations), {})
        self.assertFalse([path for path in loci.paths(quotations) if 'occasion' in path])


class Matching(unittest.TestCase):
    """What makes an entry's quotation and a row one line."""
    def pairs(self, source, latin, row, cite='Plaut. Aul. 89', slug='plautus', evidence=False):
        made = {'id': 'x', 'slug': slug, 'latin': row, 'authority': cite, 'order': 0, 'records': []}
        quotations = {'collections': {slug: {'blocks': [{'type': 'loci', 'rows': [made]}]}}}
        term = {'latin': 'x', 'status': 'recommended'}
        record = {'terms': [term]}
        if evidence:
            term['evidence'] = [f'{source}: <span lang="la">{latin}</span>']
        else:
            record['phrases'] = [{'latin': latin, 'english': '', 'source': source}]
        return bool(list(loci.matches(quotations, {'r': record}, builder.SimpleNamespace(**vars(builder)))))

    def test_places_are_compared_by_their_numbers(self):
        for citation, numbers in (('Cic. Fam. XIV 4, 1–3', [(14, 14), (4, 4), (1, 3)]), ('Cic. Fam. 14.4.1–3', [(14, 14), (4, 4), (1, 3)]),
                                  ('Varr. L. L. 5.21', [(5, 5), (21, 21)]), ('Varr. LL V 21', [(5, 5), (21, 21)]), ('Vulg. Lc. 10, 5', [(10, 10), (5, 5)]),
                                  ('Hor. C. 1.11.8', [(1, 1), (11, 11), (8, 8)]), ('Plaut. Men. 225b–225c', [(225, 225)]), ('Ter. And. 125–26', [(125, 126)]),
                                  ('Publ. Syr. N 58, quoted by Gell. 17.14.4', [(58, 58)]), ('Ter. Ph. 5 (Lewis & Short s.v. x 3)', [(5, 5)]), ('Schott. Conf. Dē hieme', [])):
            with self.subTest(citation):
                self.assertEqual(loci.place(citation), numbers)
        same = lambda one, other: loci.same_place(loci.place(one), loci.place(other))
        self.assertIs(same('Cic. Off. 1.29.105', 'Off. I 105'), True)
        self.assertIs(same('Cato 18.7', 'Agr. 18'), True)
        self.assertIs(same('Cic. Fam. 7.4', 'Fam. VII 5, 3'), False)
        self.assertEqual(same('Liv. 21.4.6', 'Liv. XXI 4, 5'), 'near')
        self.assertIsNone(same('Schott. Conf.', 'Schott. Conf. Dē hieme'))

    def test_a_line_is_one_only_with_its_author_its_words_and_its_place(self):
        row = 'abī intrō, occlūde jānuam. jam ego hīc erō.'
        self.assertTrue(self.pairs('Plaut. Aul. 89', 'jam ego hīc erō', row))
        self.assertTrue(self.pairs('Plaut. Aul. 89', 'Jam ego hīc erō', row, evidence=True))
        self.assertTrue(self.pairs('Plaut. Aul. 89', 'abī intrō', row))                    # two words, all of the shorter text
        self.assertTrue(self.pairs('Plaut. Aul. 1.2.11', 'jam ego hīc erō', row))          # by act and scene
        self.assertFalse(self.pairs('Plaut. Aul. 1.2.11', 'abī intrō', row))
        self.assertFalse(self.pairs('Plaut. Aul. 103', 'abī intrō', row))                  # said again elsewhere
        self.assertFalse(self.pairs('Plaut. Men. 89', 'jam ego hīc erō', row))             # another play
        self.assertFalse(self.pairs('Ter. Ad. 89', 'jam ego hīc erō', row))                # another author
        self.assertFalse(self.pairs('Plaut. Aul. 89', 'jam ego hīc manēbō nec erō', row))  # three words of a longer text
        self.assertFalse(self.pairs('Plaut. Aul. 89', 'abī intrō … ego hīc', row))         # an omission breaks the run
        self.assertFalse(self.pairs('composed', 'jam ego hīc erō', row))

    def test_the_light_markdown_is_drawn_and_escaped(self):
        self.assertEqual(loci.inline('say *hōc* & <b> **now**'), 'say <em lang="la">hōc</em> &amp; &lt;b&gt; <strong>now</strong>')
        self.assertEqual(loci.inline('*quom* = *cum*'), '<em>quom</em> = <em>cum</em>')
        self.assertEqual(loci.inline('mellis P. * et'), 'mellis P. * et')
        self.assertEqual(loci.inline(r'*pānis* from \*pāst-ni-, *pāscō*'), '<em lang="la">pānis</em> from *pāst-ni-, <em lang="la">pāscō</em>')
        self.assertEqual(loci.inline('***Magis … quam* correcting:**'), '<strong><em>Magis … quam</em> correcting:</strong>')
        self.assertIn('href="https://x.org/a"', loci.inline('[a](https://x.org/a)'))
        self.assertNotIn('<a', loci.inline('[a](javascript:alert)'))
        self.assertEqual(loci.prose('Two:\n- one\n- two'), '<p>Two:</p><ul><li>one</li><li>two</li></ul>')
        self.assertEqual(loci.bilingual('Māne (waking, getting up)'), '<span lang="la">Māne</span> (waking, getting up)')
        self.assertIn('<span lang="grc">ἕσπερον</span>', loci.inline('eum Graecī vocant ἕσπερον, nostrī', True))


class Pages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = build_site(ROOT)
        cls.quotations = loci.load(ROOT)
        cls.items = {path: dict(re.findall(r'<li class="lq" id="([^"]+)"( data-child)?>', html)) for path, html in cls.site.items() if path.startswith('loci/')}

    def test_every_collection_has_its_page_and_every_row_its_anchor(self):
        for slug, collection in self.quotations['collections'].items():
            with self.subTest(slug):
                path = f'loci/{slug}.html'
                rows = loci.rows_of(collection)
                self.assertEqual(list(self.items[path]), [row['id'] for row in rows])
                self.assertEqual([bool(mark) for mark in self.items[path].values()], [row['child'] for row in rows])
                self.assertIn(f'<a class="lq-cite" href="#{rows[0]["id"]}"', self.site[path])
                self.assertIn(f'>{builder.escape(rows[0]["cite"])}</a>', self.site[path])
                self.assertIn(f'href="loci/{slug}.html"', self.site['loci.html'])
                # The Latin stands as the data has it, whole, under lang="la".
                shown = [texts(latin) for latin in re.findall(r'<p class="la tap" lang="la">(.*?)</p>', self.site[path])]
                self.assertEqual(shown, [row['latin'] if loci._stars(row['latin']) is None else row['latin'].replace('*', '') for row in rows])

    def test_every_occasion_lists_its_rows(self):
        by_occasion = loci.by_occasion(self.quotations)
        self.assertEqual({path for path in self.items if 'occasion-' in path}, {f'loci/occasion-{key}.html' for key in by_occasion})
        for key, rows in by_occasion.items():
            with self.subTest(key):
                page = self.site[f'loci/occasion-{key}.html']
                self.assertEqual(list(self.items[f'loci/occasion-{key}.html']), [f'{row["slug"]}-{row["id"]}' for row in rows])
                self.assertEqual({row['order'] for row in rows}, {row['order'] for row in loci.every_row(self.quotations) if key in row['occ']})
                for row in rows[:5]:
                    self.assertIn(f'href="{row["slug"]}.html#{row["id"]}"', page)
                self.assertIn(f'href="loci/occasion-{key}.html"', self.site['loci.html'])
                for one, two in zip(rows, rows[1:]):
                    if one['slug'] == two['slug']:
                        self.assertGreaterEqual((one['rate'], -one['order']), (two['rate'], -two['order']))

    def test_the_entries_and_the_rows_lead_to_each_other(self):
        # That each link reaches an anchor, the builder's check_links has seen; here, that it goes both ways.
        there = set()
        for path, html in self.site.items():
            if path.startswith('c/'):
                found = re.findall(r'<a class="lq-from" href="\.\./(loci/[a-z-]+\.html)#([^"]+)">Quotations: [^<]+</a>', html)
                self.assertEqual(len(found), len(set(found)), f'{path} leads to a quotation twice')
                there |= {(path, *link) for link in found}
        back = set()
        for slug in self.quotations['collections']:
            path = f'loci/{slug}.html'
            for anchor, item in re.findall(r'<li class="lq" id="([^"]+)"[^>]*>(.*?)</li>', self.site[path], re.S):
                back |= {(record, path, anchor) for record in re.findall(r'href="\.\./(c/[^"]+)"', item)}
        self.assertTrue(there)
        self.assertEqual(there, back)

    def test_the_section_is_reached_listed_and_saved(self):
        for path in loci.paths(self.quotations):
            self.assertIn(path, self.site)
            self.assertIn(f'{builder.SITE_URL}{path}</loc>', self.site['sitemap.xml'])
        # On the front page a rubric of their own, under the topics and above the lead; in the navigation a button of the phone's bar.
        front = self.site['index.html']
        self.assertIn('<div class="rubric" id="quotations"><h2 id="quotations-title">Quotations</h2><a href="loci.html">All ', front)
        for anchor in ('by-author', 'by-occasion'):
            self.assertIn(f'<a href="loci.html#{anchor}">', front)
            self.assertNotIn(f'<ul class="topics" aria-labelledby="quotations-title">', front)   # .topics is the topics, and a test counts them
            self.assertIn(f'id="{anchor}"', self.site['loci.html'])
        self.assertLess(front.index('id="contents-title"'), front.index('id="quotations-title"'))
        self.assertLess(front.index('id="quotations-title"'), front.index('class="home-lead"'))
        self.assertRegex(front, r'<a data-nav="quotations" href="loci\.html"><svg ')
        self.assertIn('<a href="loci.html">Quotations</a>: ', self.site['topics.html'])
        files = json.loads(re.search(r'const FILES = (\[.*?\]);', self.site['sw.js']).group(1))
        self.assertIn('loci.html', files)
        self.assertIn('assets/loci.js', files)
        self.assertFalse([path for path in files if path.startswith('loci/')])       # saved as they are read
        self.assertRegex(self.site['sw.js'], r'const KEPT = .*loci')

    def test_the_pages_say_nothing_of_our_files(self):
        for path in loci.paths(self.quotations):
            text = texts(re.sub(r'<script.*?</script>', '', self.site[path], flags=re.S))
            self.assertNotRegex(text, r'(?i)loci[- ]collection|loci-[a-z]+\.md|latinitas repo', path)


class Words(unittest.TestCase):
    """The words of the quotations: one reading of them for the links, the word pages, and the search."""
    @classmethod
    def setUpClass(cls):
        cls.site = build_site(ROOT)
        cls.quotations = loci.load(ROOT)
        cls.rows = {(row['slug'], row['id']): row for row in loci.every_row(cls.quotations)}
        # What the collections' pages say: {word page: the rows whose words lead to it}.
        cls.links = {}
        for slug in cls.quotations['collections']:
            for anchor, item in re.findall(r'<li class="lq" id="([^"]+)"[^>]*><p class="la tap" lang="la">(.*?)</p>', cls.site[f'loci/{slug}.html']):
                for word in re.findall(r'href="\.\./(l/[^"]+)"', item):
                    cls.links.setdefault(word, set()).add((slug, anchor))
        script = cls.site['assets/quotations-data.js']
        cls.data = json.loads(script[script.index('{'):script.rindex(';')])

    @staticmethod
    def section(page):
        found = re.search(r'<section class="sec lq-word".*?</section>', page, re.S)
        return found.group(0) if found else ''

    def test_a_words_page_is_the_other_end_of_the_links(self):
        sections = {path: self.section(html) for path, html in self.site.items() if path.startswith('l/')}
        self.assertEqual({path for path, section in sections.items() if section}, set(self.links))
        folded = beyond = 0
        for path, there in self.links.items():
            section = sections[path]
            shown = re.findall(r'<a class="lq-cite" href="\.\./loci/([a-z-]+)\.html#([^"]+)"', section)
            self.assertEqual(len(shown), min(len(there), loci.WORD_MOST), path)
            self.assertEqual(len(set(shown)), len(shown), path)
            self.assertLessEqual(set(shown), there, path)
            order = [loci._usable(self.rows[row]) for row in shown]
            self.assertEqual(order, sorted(loci._usable(self.rows[row]) for row in there)[:loci.WORD_MOST], path)
            folded += '<details' in section
            every = re.search(r'href="\.\./loci\.html\?q=[^"&]+&amp;w=([^"]+)">All ([\d,]+) quotations ›', section)
            self.assertEqual(bool(every), len(there) > loci.WORD_MOST, path)
            if every:
                beyond += 1
                self.assertEqual((f'l/{every.group(1)}.html', int(every.group(2).replace(',', ''))), (path, len(there)))
                self.assertLess(len(section), 20_000, path)
        self.assertTrue(folded and beyond)

    def test_the_pages_of_the_words_do_not_grow_by_more_than_a_fifth(self):
        added = whole = 0
        for path, html in self.site.items():
            if path.startswith('l/'):
                added += len(self.section(html).encode())
                whole += len(html.encode())
        self.assertLess(added, (whole - added) / 5)

    def test_the_search_has_every_row_and_every_word(self):
        data, rows = self.data, loci.every_row(self.quotations)
        self.assertEqual([(slug, count) for slug, _, count in data['collections']], [(slug, one['rows']) for slug, one in self.quotations['collections'].items()])
        columns = {name: data[name].split('\n') for name in ('ids', 'cites', 'latin', 'notes')}
        self.assertEqual({len(column) for column in columns.values()} | {len(data['marks'])}, {len(rows)})
        for n, row in enumerate(rows):
            self.assertEqual(int(data['marks'][n]), row['rate'] + 4 * row['child'])
            self.assertEqual(texts(columns['latin'][n].replace('{', '').replace('}', '')), texts(loci.inline(row['latin'], True)))
        words = dict(line.split('|', 1) for line in data['words'].split('\n'))
        slugs = {f'l/{rest.split("|")[0] or builder.fold(head)}.html' for head, rest in words.items()}
        self.assertEqual(slugs, set(self.links))
        # A word is known by the forms that stand in the lines, and by its stems for those that do not.
        slug, forms, stems = words['ambulō'].split('|')
        self.assertIn('ambulētis', forms.split())
        self.assertIn('v1 ambul', stems)
        self.assertIn('are', data['endings']['v1'].split())

    def test_the_search_is_on_its_page_and_saved(self):
        page = self.site['loci.html']
        self.assertIn('<script src="assets/quotations.js" defer></script>', page)
        self.assertRegex(page, r'<form class="lq-tools" id="lq-search"[^>]*>')        # the stylesheet hides .lq-tools without scripts
        self.assertIn('<section id="lq-found" aria-label="Quotations found" hidden>', page)
        self.assertIn('<script src="assets/quotations.js" defer></script>', self.site['index.html'])
        self.assertFalse([path for path in self.site if path.startswith('k/') and 'assets/quotations.js' in self.site[path]])
        files = json.loads(re.search(r'const FILES = (\[.*?\]);', self.site['sw.js']).group(1))
        self.assertLessEqual({'assets/quotations.js', 'assets/quotations-data.js'}, set(files))


if __name__ == '__main__':
    unittest.main()
