#!/usr/bin/env python3
"""Compare the tables of forms (scripts/paradigms.py) with the forms found in the lexicon's own texts.

Every word of the examples and the quotations that the linker gives to a headword with a table is
looked for among the table's forms. What the tables do not mean to show is passed over: the cases of
participles and gerundives, comparatives and superlatives, adverbs, and the short perfects (amāsse).
The rest is printed with its count, the commonest first. Most of it is right as it stands (an old
spelling, a poet's form, an enclitic); a form that a table gives differently is a rule or a macron to
correct. Without --all only the first 60 lines are printed; the script changes nothing.
"""

import argparse
from collections import Counter
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import build  # noqa: E402
import paradigms  # noqa: E402

VERB = re.compile(r'(nt|nd|[tsx]|ūr)(us|a|um|ī|ae|ō|ā|am|em|ōrum|ārum|īs|ōs|ās|e|ē|is|i|ia|ium|ibus|ēs|ū)$'
                  r'|[āēīō](sse|stī|stis|runt|ram|rat|rant|rim|rit|ssem|sset|ssent|rō|rīs|ris|rās|rāmus)$')
NOUN = re.compile(r'(iōr(is|ī|em|e|ēs|um|ibus|a)|ior|ius|ssim\w*|[rl]im(us|a|um|ī|ae|ō|ā|am|ōrum|ārum|īs|ōs|ās|ē)|iter|nter|ē)$')


def texts(site):
    for record in site['records'].values():
        for phrase in record.get('phrases', []):
            yield build.plain(phrase['latin'])
    for path in sorted((ROOT / 'data/loci').glob('*.json')):
        for block in json.loads(path.read_text(encoding='utf-8')).get('blocks', []):
            if block['type'] == 'loci':
                for row in block['rows']:
                    yield build.plain(row['cells'][block['roles']['latin']])


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--all', action='store_true')
    options = parser.parse_args()
    site = build.load_site(ROOT)
    forms, verbs = {}, set()
    for head, info in site['words'].items():
        found = [(shown, build.word_paradigm(shown['latin'], build.grammar(shown)))
                 for shown, _ in build.word_groups(info['uses']) if build.inflection(shown)]
        if any(p for _, p in found):
            forms[head] = {build.form_key(f) for _, p in found if p for f in paradigms.all_forms(p)} | {build.form_key(head)}
        if any(build.inflection(shown) == 'Conjugation' for shown, _ in found):
            verbs.add(head)
    seen, missing = 0, Counter()
    for text in texts(site):
        for word in build.LATIN_TOKEN.findall(text):
            head = site['forms'].resolve(word)[0]
            if head not in forms:
                continue
            seen, key = seen + 1, build.form_key(word)
            if key in forms[head] or any(key.endswith(e) and key[:-len(e)] in forms[head] for e in ('que', 'ne', 'ue')):
                continue
            if not (VERB if head in verbs else NOUN).search(key):
                missing[head, key] += 1
    print(f'{len(forms):,} words with a table; {seen:,} words of text compared; {sum(missing.values()):,} not in the table of their word:')
    for (head, key), count in missing.most_common(None if options.all else 60):
        print(f'  {count:4}  {key}  ({head})')


if __name__ == '__main__':
    main()
