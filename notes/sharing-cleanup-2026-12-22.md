# Making the lexicon fit to share, 22 December 2026

Jack ruled on 22 December 2026 on what must go before the lexicon is shared (`AGENTS.md`, "Nothing private on the site"). Counts are of built pages, entries (`c/`) and word pages (`l/`), before and after; the search and practice data followed them to nought.

| Ruling | Entries before | Word pages before | After | What was done |
|---|---|---|---|---|
| 1. What places the family's home | 4 | 4 | 0 | Five examples rewritten or dropped |
| 2. "Baba" | 11 | 6 | 0 | *great-grandmother* keeps its word and sources and has no example; nine examples now say *avia*, Grandma; one was dropped |
| 3. The name in English | 79 | 44 | 0 | "Theo" is "Theodorus" in 77 translations; two remarks were taken out |
| 4. "Household word" and the like | 19 | 0 | 0 | "Our choice", with the reason kept; the two family games are described as games |
| 5. "Grouped card" | 41 | 0 | 0 | A dictionary line or the author's place where the entry had none; otherwise the line went |
| 6. Loci collections, *Precēs* | 101 | 10 | 0 | The author and the place, or "not found in Lewis & Short"; also two rulings and How we decide |
| 7. The owner's name | 0 | 0 | 0 | No reader saw it; comments in pages and scripts still carry it |
| 8. The unpublished readers | front page only | | 0 | The front page's "Review notes" were removed (they stand in git); three rulings no longer mention "the editor's own Latin readers" |
| 9. The lexicon's history and workings | about 150 records | | 0 found | Rewritten as dictionary prose; `tests/test_no_history.py` has the new wordings and reads the senses too |

An example from the readers whose words were changed is now `composed`. Reviewed records that went back to draft: apple-tree, balance-bike, get-up, hand, pause-recording, rolling-pin, soup, washbasin, and yum-yum.

`tests/test_private.py` reads the built pages and data files and fails if these words return.

## Left for Jack

The doubtful examples and entries, about a dozen, are for him to judge and are not listed in this public file.

**Matters of wording:**

- "Theodorus" in the English is Claude's reading of the ruling. (Answered 23 December 2026: he is "Theo" in English.)
- "Here" before a new sense in a gloss ("a manager who acts for another; here, an AI agent") was left: it is a dictionary's use.
- The rulings page still tells the history of each ruling, as it was made to do; one says that "the editor had no preference".
- "Dad" stays in the examples as a character.
- Three claims lost the remark that they had not been checked, and are listed in `docs/todo.md`: *knowledge is power*, *mother of God*, *silence gives consent*; so has a line on Quintilian under *end in*.
