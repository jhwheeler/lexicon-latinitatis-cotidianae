#!/usr/bin/env python3
"""Compare the passages of Praelēctiō (data/praelectio/*.json) word for word with the Latin Library.

    python3 scripts/praelectio_check.py                 # every passage against its extract in tests/fixtures/praelectio/
    python3 scripts/praelectio_check.py --library DIR   # the same, with each extract also found in a checkout of the
                                                        # Latin Library's texts (the CLTK mirror), as the passage's
                                                        # `checked.library` names it

Both sides are folded the same way: the macrons are taken off, j becomes i and v becomes u, capitals are
made small, and everything that is not a letter (punctuation, the editions' line and section numbers) is
dropped. What is left must be the same words in the same order. Where the passage follows another
edition than the Latin Library's, `checked.differences` lists each place as {"ours": "...", "library":
"..."} (words, as printed, of either text, with a word of context where one text has words the other
lacks), in the order of the passage: each "ours" is found in the passage after the one before and replaced
by its "library", and then the two must be the same. A difference not listed
is a slip, and the script names it with the words around it.
"""
import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/praelectio'
FIXTURES = ROOT / 'tests/fixtures/praelectio'


def fold_words(text):
    """The words of a text, folded: no macrons, i for j, u for v, small letters, letters only."""
    text = unicodedata.normalize('NFD', text)
    text = ''.join(c for c in text if not unicodedata.combining(c)).lower().replace('j', 'i').replace('v', 'u')
    return re.findall(r'[a-z]+', text)


def passage_words(passage):
    return fold_words(' '.join(passage['text']))


def compare(passage, library_text):
    """The differences between a passage and the Latin Library's text that its record does not explain:
    a list of messages, empty when the two agree."""
    ours, theirs = passage_words(passage), fold_words(library_text)
    at = 0
    for difference in passage.get('checked', {}).get('differences', []):
        mine, other = fold_words(difference['ours']), fold_words(difference['library'])
        place = next((i for i in range(at, len(ours) - len(mine) + 1) if ours[i:i + len(mine)] == mine), None) if mine else None
        if place is None:
            return [f'{passage["id"]}: the recorded reading "{difference["ours"]}" is not in the passage (after word {at})']
        ours = ours[:place] + other + ours[place + len(mine):]
        at = place + len(other)
    if ours == theirs:
        return []
    n = 0
    while n < min(len(ours), len(theirs)) and ours[n] == theirs[n]:
        n += 1
    return [f'{passage["id"]}: word {n + 1} differs: ours "{" ".join(ours[max(0, n - 3):n + 4])}", '
            f'the Latin Library "{" ".join(theirs[max(0, n - 3):n + 4])}"']


def load_passages(data=DATA):
    return [json.loads(path.read_text(encoding='utf-8')) for path in sorted(Path(data).glob('*.json'))]


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--library', type=Path, help='a checkout of the Latin Library texts (CLTK mirror)')
    args = parser.parse_args()
    problems = []
    for passage in load_passages():
        fixture = FIXTURES / f'{passage["id"]}.txt'
        if not fixture.exists():
            problems.append(f'{passage["id"]}: no extract {fixture.relative_to(ROOT)}')
            continue
        extract = fixture.read_text(encoding='utf-8')
        problems += compare(passage, extract)
        if args.library:
            source = (args.library / passage['checked']['library']).read_text(encoding='utf-8')
            if ' '.join(fold_words(extract)) not in ' '.join(fold_words(source)):
                problems.append(f'{passage["id"]}: the extract is not in {passage["checked"]["library"]}')
    for problem in problems:
        print(problem)
    print(f'{len(load_passages())} passages, {len(problems)} problems')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
