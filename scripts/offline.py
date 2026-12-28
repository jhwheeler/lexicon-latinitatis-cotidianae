"""The whole lexicon for a device without a connection (Jack, 24 December 2026: «Tōtum lexicon sine
rētī valdē placet, immō mihi necesse est»): the pages that the service worker does not save when it
installs (every entry, every Latin word, and the pages of the quotations), packed into bundles, which
src/offline.js fetches when a reader asks for them and src/sw.js unpacks as a page is opened. See "The
whole lexicon offline" in README.md.

A bundle is a file of JSON, a map from a page's path to its HTML, compressed with gzip here, so that
the published site stays small and nothing depends on how the host sends it. offline/manifest.json
lists the bundles:

    {"version": …, "pages": 17782, "size": …, "bundles": {"c-128-000": [hash, size, unpacked size, pages], …}}

size is the bytes to fetch, which is also the room they take on the device. A bundle's hash is that of
its text before it is compressed, so another version of zlib, which may pack the same text differently,
changes nothing.
"""
import gzip
import hashlib
import json

FOLDER = 'offline/'
# Among how many bundles each kind of page is shared out (Claude's choice, measured on 24 December 2026).
# To open a page the device unpacks its whole bundle, so smaller bundles open faster, and a small change
# to the site makes less to fetch again: a new entry (4 pages changed) cost 0.84 MB of 15.4 with 32
# bundles of each kind, 0.43 of 15.6 with 64, and 0.24 of 16.0 with 128. The number is part of a bundle's
# name, so it can be changed: the devices then fetch that kind again and drop the old bundles.
SHARES = {'c': 128, 'l': 128, 'loci': 64, 'texts': 8}


def digest(content):
    return hashlib.sha256(content).hexdigest()[:16]


def bundle_of(path):
    """The bundle a page is in, or None. It is found from the page's own path and nothing else, so that a
    page added or taken away never moves another. bundleOf in src/sw.js has the same rule."""
    kind, _, name = path.partition('/')
    if kind not in SHARES or not name.endswith('.html'):
        return None
    share = int(hashlib.sha256(path.encode('utf-8')).hexdigest()[:8], 16) % SHARES[kind]
    return f'{kind}-{SHARES[kind]}-{share:03d}'


def bundles(outputs):
    """The files of offline/, from the pages already made: {path: bytes, or text for the manifest}."""
    shares = {}
    for path in sorted(outputs):
        name = bundle_of(path)
        if name:
            shares.setdefault(name, {})[path] = outputs[path]
    files, listed = {}, {}
    for name, pages in sorted(shares.items()):
        text = json.dumps(pages, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        packed = gzip.compress(text, 6, mtime=0)      # no time in the file: the same pages give the same bytes
        files[f'{FOLDER}{name}.json.gz'] = packed
        listed[name] = [digest(text), len(packed), len(text), len(pages)]
    hashes = json.dumps({name: row[0] for name, row in listed.items()}, sort_keys=True)
    files[f'{FOLDER}manifest.json'] = json.dumps({
        'version': digest(hashes.encode('utf-8')), 'pages': sum(row[3] for row in listed.values()),
        'size': sum(row[1] for row in listed.values()), 'bundles': listed}, separators=(',', ':')) + '\n'
    return files
