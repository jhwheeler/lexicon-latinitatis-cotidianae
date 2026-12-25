#!/usr/bin/env python3
"""The ids of the quotations' flash cards, and whether any has been lost.

A reader's progress on a card is kept in the browser under the card's id, which is made from the line's
citation and first six words (card_id in scripts/loci_cards.py). When an export corrects one of these the
card has a new id, and the progress would be lost with nothing said. So the ids of the cards as they were
last published are kept in data/quotation-cards/ids.txt, a line to each: the id, the citation, and the
words. An id that is there and is not made from data/loci/ any more must have its line in
data/quotation-cards/gone.json: under "moved", {old: new}, where the line is the same and was corrected, or
under "removed" where it was taken out (or no longer makes a card).

    python3 scripts/quotation_ids.py            says what is wrong, with the pairs that seem to belong together
    python3 scripts/quotation_ids.py --write    the same, and if nothing is lost writes ids.txt anew

Run it with --write after every export of the quotations, and commit both files with the export. A unit test
(tests/test_loci_cards.py) runs the check. What is in gone.json stays there: a reader may come back after a year.
"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import build as builder  # noqa: E402

loci, cards = builder.loci, builder.loci_cards
IDS = 'data/quotation-cards/ids.txt'


def current(quotations):
    """{'<collection>:<id>': (citation, first words)} of the cards made from data/loci/, as they are hashed."""
    return {f'{slug}:{key}': (' '.join(row['cite'].split()), ' '.join(builder.fold(word) for word in cards.words(row['latin'])[:6]))
            for slug, (chosen, _) in cards.choose(quotations, builder).items() for key, row, _, _ in chosen}


def published(text):
    return {key: (cite, words) for key, cite, words in (line.split('\t') for line in text.splitlines() if line)}


def written(ids):
    return ''.join(f'{key}\t{cite}\t{words}\n' for key, (cite, words) in sorted(ids.items()))


def likely(key, before, now):
    """The new cards that may be the one that is gone: of its collection, with its citation or its words."""
    slug, (cite, words) = key.split(':')[0], before[key]
    return [new for new, (own, same) in now.items() if new not in before and new.startswith(slug + ':')
            and (own == cite or same.split()[:3] == words.split()[:3])]


def problems(before, now, moved, removed):
    """What is wrong, a line to each; before and now as published and current give them."""
    found = [f'{key} is moved in {cards.GONE}, but is a card again: take the line out' for key in sorted(moved.keys() & now.keys())]
    found += [f'{old} moves to {new} in {cards.GONE}, which is no card; if that line was removed, put {new} under "removed"'
              for old, new in sorted(moved.items()) if new not in now and new not in removed]
    lost = sorted(before.keys() - now.keys() - moved.keys() - removed)
    for key in lost:
        cite, words = before[key]
        near = likely(key, before, now)
        found.append(f'{key} is gone ({cite}: {words}): ' + (
            'if it was corrected, under "moved": ' + ' or '.join(f'"{key}": "{new}" ({now[new][0]}: {now[new][1]})' for new in near)
            if near else f'no new card is like it; if the line was removed, under "removed": "{key}"'))
    if lost:
        found.append(f'Readers\' progress on {"this card" if len(lost) == 1 else f"these {len(lost)} cards"} would be lost: write each into {cards.GONE}, '
                     'under "moved" or "removed", then run python3 scripts/quotation_ids.py --write.')
    return found


def main(arguments):
    before = published((ROOT / IDS).read_text(encoding='utf-8')) if (ROOT / IDS).exists() else {}
    now = current(loci.load(ROOT))
    found = problems(before, now, *cards.gone(ROOT))
    if found:
        print('\n'.join(found))
        return 1
    if '--write' in arguments:
        (ROOT / IDS).write_text(written(now), encoding='utf-8')
    behind = '' if '--write' in arguments or written(now) == written(before) else ' ids.txt is behind: run this with --write.'
    print(f'{len(now):,} cards, {len(now.keys() - before.keys()):,} of them new; no progress is lost.{behind}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
