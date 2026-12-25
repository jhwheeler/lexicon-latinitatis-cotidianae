"""What a shared link shows (scripts/sharing.py), and the numbers and dates that the builder reckons for
the front page (24 December 2026)."""
import os
import re
import struct
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from test_build import build_site, builder  # noqa: E402  (the build the other tests share)

sharing = builder.sharing
TAGS = ('og:site_name', 'og:type', 'og:url', 'og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt')


def tags(page):
    head = page[:page.index('</head>')]
    return [(key, unescape(value)) for key, value in re.findall(r'<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)">', head)]


class SharedLinks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs = build_site(ROOT)
        cls.site = builder.load_site(ROOT)

    def of(self, path):
        return dict(tags(self.outputs[path]))

    def test_every_page_has_every_tag_once_with_absolute_addresses(self):
        wrong = []
        for path, page in self.outputs.items():
            if not path.endswith('.html'):
                continue
            found = tags(page)
            values = dict(found)
            if [key for key, _ in found] != [*TAGS, 'twitter:card'] or not all(value.strip() for value in values.values()):
                wrong.append(path)
            elif (f'<link rel="canonical" href="{values["og:url"]}">' not in page or not values['og:url'].startswith(builder.SITE_URL)
                  or values['og:image'] != builder.SITE_URL + 'share.png' or len(values['og:description']) > sharing.LONGEST + 1):
                wrong.append(path)
        self.assertEqual(wrong[:10], [], f'{len(wrong)} pages')

    def test_no_description_has_two_stops_together(self):
        # A dictionary form ends in a full stop of its own (tessera, tesserae f.), and a phrase in its mark.
        wrong = [path for path, page in self.outputs.items() if path.endswith('.html')
                 for text in re.findall(r'<meta (?:name="description"|property="og:description") content="([^"]*)">', page)
                 if re.search(r'[.?!…][”’)]*\s*\.', unescape(text))]
        self.assertEqual(wrong[:10], [], f'{len(wrong)} pages')

    def test_the_picture_is_there_with_the_size_the_tags_state(self):
        picture = self.outputs[sharing.IMAGE]
        self.assertTrue(picture.startswith(b'\x89PNG\r\n\x1a\n'))
        self.assertEqual(struct.unpack('>II', picture[16:24]), (1200, 630))
        front = self.of('index.html')
        self.assertEqual((front['og:image:width'], front['og:image:height']), ('1200', '630'))
        self.assertLess(len(picture), 300_000, 'WhatsApp passes over a large picture')
        # Nobody needs it offline, so it is not among the files saved when the site installs.
        self.assertNotIn(sharing.IMAGE, self.outputs['sw.js'])

    def test_an_entry_a_word_a_game_and_a_list_say_what_they_are(self):
        hiccup = self.of('c/hiccup.html')
        self.assertEqual(hiccup['og:title'], 'hiccup: singultus, singultūs m.')
        self.assertIn('hiccups', hiccup['og:description'])
        self.assertEqual(hiccup['og:url'], 'https://latinedicitur.com/c/hiccup.html')
        self.assertEqual(self.of('c/how-are-you.html')['og:title'], 'how are you? Quid agis?')
        volo = self.of('l/volo.html')
        self.assertIn('volō, velle', volo['og:title'])
        self.assertIn('volō, volāre', volo['og:title'])
        self.assertRegex(volo['og:description'], r'\bfly\b.*\bwant\b')
        self.assertEqual(self.of('hora.html')['og:title'], 'Tell the time: Hōra cum ūnciā')
        self.assertEqual(self.of('hora.html')['og:description'], builder.HORA['line'])
        self.assertEqual(self.of('topics.html')['og:title'], 'Topics')
        self.assertEqual(self.of('loci.html')['og:title'], 'Quotations for everyday life')
        self.assertTrue(self.of('k/culina.html')['og:description'].startswith('Everyday Latin for'))

    def test_the_page_of_a_replaced_entry_shows_the_entry_it_leads_to(self):
        old, record = next((old, record) for record in self.site['records'].values() for old in record.get('replaces', []) if builder.was_record(old))
        moved = self.of(f'c/{old}.html')
        self.assertEqual(moved, self.of(f'c/{record["id"]}.html'))

    def test_the_preview_does_not_name_the_character_of_the_readers(self):
        named = [path for path in self.outputs if path.startswith('c/') and re.search(r'\bTheo(?:d[oō]r|\b)', self.of(path)['og:description'])]
        self.assertEqual(named, [])

    def test_a_long_description_is_cut_after_a_word(self):
        self.assertEqual(sharing.shortened('one two, three', 9), 'one two…')
        self.assertEqual(sharing.shortened('one two', 9), 'one two')
        self.assertEqual(sharing.sentence('“Hooray!”'), '“Hooray!”')


class FrontPage(unittest.TestCase):
    def test_abouts_number_is_the_count_of_the_entries_to_the_nearest_hundred(self):
        self.assertEqual([builder.about_count(n) for n in (42, 100, 8232, 8250, 8495, 12345)], ['42', '100', '8,200', '8,300', '8,500', '12,300'])
        front = build_site(ROOT)['index.html']
        count = len(list((ROOT / 'data/concepts').glob('*.json')))
        self.assertIn(f'With about {builder.about_count(count)} of them, I review whatever I can', front)

    def test_the_day_of_the_latest_change_is_the_last_commits_and_todays_without_a_history(self):
        with tempfile.TemporaryDirectory() as temp:
            before = date.today().isoformat()
            self.assertIn(builder.updated(Path(temp)), (before, date.today().isoformat()))
            git = lambda *words: subprocess.run(['git', '-C', temp, *words], check=True, capture_output=True, env={
                'PATH': os.environ['PATH'], 'HOME': temp, 'GIT_COMMITTER_DATE': '2026-03-05T12:00:00Z', 'GIT_AUTHOR_DATE': '2020-01-01T12:00:00Z',
                'GIT_AUTHOR_NAME': 'a', 'GIT_AUTHOR_EMAIL': 'a@example.com', 'GIT_COMMITTER_NAME': 'a', 'GIT_COMMITTER_EMAIL': 'a@example.com'})
            git('init')
            git('commit', '--allow-empty', '-m', 'a day')
            self.assertEqual(builder.updated(Path(temp)), '2026-03-05')

    def test_the_day_stands_on_the_front_page_only_and_nothing_of_the_making(self):
        outputs = build_site(ROOT)
        dated = [path for path, page in outputs.items() if path.endswith('.html') and '· updated <time' in page]
        self.assertEqual(dated, ['index.html'])
        self.assertRegex(outputs['index.html'], r'· updated <time datetime="20\d\d-\d\d-\d\d">\d{1,2} [A-Z][a-z]+ 20\d\d</time> ·')
        self.assertNotIn('record format', outputs['index.html'])

    def test_the_readers_own_page_is_saved_on_the_device_and_linked_from_every_footer(self):
        outputs = build_site(ROOT)
        self.assertIn('"mine.html"', outputs['sw.js'])
        self.assertIn('"assets/mine.js"', outputs['sw.js'])
        self.assertFalse(f'{builder.SITE_URL}mine.html<' in outputs['sitemap.xml'])      # empty to anyone but the reader
        self.assertIn('href="mine.html">Favourites and recents</a>', outputs['index.html'])
        self.assertIn('href="../mine.html">Favourites and recents</a>', outputs['c/hiccup.html'])
        self.assertIn('need JavaScript', re.search(r'<p class="noscript-note">.*?</p>', outputs['mine.html'])[0])


if __name__ == '__main__':
    unittest.main()
