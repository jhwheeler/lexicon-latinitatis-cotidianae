"""A record's prose is about the word, never about the lexicon's own past.

Jack, 13 December 2026, on the note under yogurt ("The formerly printed
initial ō ... is no longer asserted"): "This sort of meta-narrative about
the history of the lexicon's creation is completely out of place." What an
entry used to say belongs in the commit; see AGENTS.md, "No history of the
lexicon in an entry".
"""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

HISTORY = re.compile(
    r"formerly printed|no longer asserted|not asserted here"
    r"|earlier (version|draft|claim|assertion|reading) "
    r"|ha(s|ve) been (removed|replaced|withdrawn|corrected)"
    r"|withdrawn on review|source audit|checked source"
    r"|no unverified|this reading is Claude"
    # How a text was read is not a citation (Jack, 13 November and 13 December 2026).
    r"|checked against|against the <a"
    # 22 December 2026: the lexicon, the record, or its editor as an actor, and what was not looked up.
    r"|\bour record\b|\b(the|this|our) lexicon’s"
    r"|\b(the|this) (lexicon|record|draft) (also|already|has|gives|uses|lists|leads|keeps|prefers|follows|writes|says|explicitly|recommended)\b"
    r"|\bin (the|this) lexicon\b|this (record|entry) (does|did|uses)|\band so does this record"
    r"|\bonce rested on\b|was corrected on|until \d+ (October|November|December) 20\d\d"
    r"|not (checked|scanned) (here|for this)|(have not|not been able to) (check|read)(ed)?\b|could not open"
    r"|\b(is|not) (entered|used) here\b|(it is|form|are) given here|cited for it here|not settled here"
    r"|grouped (topic )?card|working descriptions?\b",
    re.I,
)

# The English of a quotation may say such things in an author's own voice.
SKIP = {"review", "english", "latin", "also", "evidence", "source", "example"}


def strings(node, key=""):
    if isinstance(node, str):
        yield key, node
    elif isinstance(node, dict):
        for k, v in node.items():
            if k not in SKIP:
                yield from strings(v, k)
    elif isinstance(node, list):
        for v in node:
            yield from strings(v, key)


class NoHistory(unittest.TestCase):
    def test_no_record_tells_the_lexicons_history(self):
        found = []
        for path in sorted((ROOT / "data").glob("concepts/*.json")) + sorted((ROOT / "data").glob("senses/*.json")):
            for key, text in strings(json.loads(path.read_text(encoding="utf-8"))):
                if HISTORY.search(re.sub(r"Vatican lexicon’s", "", text)):
                    found.append(f"{path.name} ({key}): {text[:120]}")
        self.assertEqual(found, [], "say what is true of the word; the history is in git")


if __name__ == "__main__":
    unittest.main()
