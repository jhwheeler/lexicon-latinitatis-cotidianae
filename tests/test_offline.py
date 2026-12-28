"""The whole lexicon packed for a device without a connection (scripts/offline.py). The bundles are read
from the build the other tests share; what the page and the service worker do with them is in
tests/offline.browser.test.mjs."""
import gzip
import hashlib
import json
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from test_build import build_site, builder  # noqa: E402  (the build the other tests share)

offline = builder.offline


class Bundles(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = build_site()
        cls.pages = {path: text for path, text in cls.site.items() if path.startswith(('c/', 'l/', 'loci/', 'texts/'))}
        cls.manifest = json.loads(cls.site['offline/manifest.json'])

    def test_every_page_is_in_one_bundle_as_it_was_written(self):
        found = {}
        for name in self.manifest['bundles']:
            pages = json.loads(gzip.decompress(self.site[f'offline/{name}.json.gz']))
            self.assertFalse(found.keys() & pages.keys(), name)
            self.assertTrue(all(offline.bundle_of(path) == name for path in pages), name)
            found.update(pages)
        self.assertEqual(found, self.pages)

    def test_the_manifest_says_what_is_there(self):
        files = {path for path in self.site if path.startswith('offline/')}
        self.assertEqual(files, {'offline/manifest.json'} | {f'offline/{name}.json.gz' for name in self.manifest['bundles']})
        for name, (digest, size, unpacked, pages) in self.manifest['bundles'].items():
            packed = self.site[f'offline/{name}.json.gz']
            text = gzip.decompress(packed)
            self.assertEqual((digest, size, unpacked, pages),
                             (hashlib.sha256(text).hexdigest()[:16], len(packed), len(text), len(json.loads(text))), name)
            self.assertLess(unpacked, 4e6, f'{name} is unpacked whole on a phone')
        rows = self.manifest['bundles'].values()
        self.assertEqual(self.manifest['pages'], len(self.pages))
        self.assertEqual(self.manifest['size'], sum(row[1] for row in rows))

    def test_a_page_added_changes_its_own_bundle_and_no_other(self):
        """The rule reads the page's path alone, and the same pages give the same bytes."""
        few = {path: self.pages[path] for path in sorted(self.pages)[::20]}
        before = offline.bundles(few)
        self.assertEqual(before, offline.bundles(dict(reversed(few.items()))))
        after = offline.bundles({**few, 'c/a-new-word.html': 'new'})
        name = offline.bundle_of('c/a-new-word.html')
        self.assertEqual({path for path in after if after[path] != before.get(path)}, {'offline/manifest.json', f'offline/{name}.json.gz'})
        # The places of some pages, written down: if these move, every device fetches everything again.
        self.assertEqual([offline.bundle_of(path) for path in ('c/soap.html', 'l/caccabus.html', 'loci/plautus.html')],
                         ['c-128-016', 'l-128-106', 'loci-64-053'])
        for path in ('k/culina.html', 'index.html', 'loci.html', 'chartae/leo.jpg', 'offline/manifest.json'):
            self.assertIsNone(offline.bundle_of(path), path)

    def test_nothing_of_the_day_or_the_build_stands_on_every_page(self):
        """A date, a count, or a version on every page would change every bundle with every build, and
        each device that keeps the lexicon would fetch all of it again. The line under a page's
        title and the footer are the same on all: what stands there may not be a number that moves."""
        # The date of the latest change (builder.updated) is on the front page alone.
        self.assertIn('<time datetime="', self.site['index.html'])
        self.assertFalse([path for path, page in self.pages.items() if '<time' in page])
        for folder in ('c/', 'l/', 'loci/'):
            lines = None
            for path in [path for path in self.pages if path.startswith(folder)][:200]:
                if 'http-equiv="refresh"' in self.pages[path]:
                    continue
                here = set(self.pages[path].split('\n'))
                lines = here if lines is None else lines & here
            words = re.sub(r'<svg.*?</svg>|<[^>]+>', ' ', '\n'.join(line for line in lines if 'content="width=' not in line and '<script' not in line and 'localStorage' not in line))
            self.assertNotRegex(words, r'20[2-9]\d|\d,\d{3}|\?v=', folder)

    def test_the_service_worker_does_not_save_them_when_it_installs(self):
        files = json.loads(re.search(r'const FILES = (\[.*?\]);', self.site['sw.js']).group(1))
        self.assertFalse([path for path in files if path.startswith('offline/')])
        self.assertIn('assets/offline.js', files)
        self.assertNotIn('offline/', self.site['sitemap.xml'])


if __name__ == '__main__':
    unittest.main()
