# English names and senses for what the records already answer, 23 December 2026

An audit of missing words (22 December) listed about 1,270 gaps. This pass took the part that needs little or no new Latin: 319 names that an existing record was said to answer (221 as an `also`, 98 as an example), the senses of common headwords that a search for the bare word did not reach, and four ranking faults. Every change, and every item left, is in `also-and-senses-2026-12-23.tsv`.

## Method

- The audit was made before the search learnt English inflections and apostrophes, so each item was searched again with the present `src/search.js` run over the built search data; 14 were found already.
- Each record named was read. A name went in only where the record's Latin says that English, and says it with the word that the search card shows first: an alternative lower in the record does not answer a reader who sees only the first term. So *geometry*, which would have shown *mathēmatica*, and *guilt*, which would have shown the adjective *cōnscius*, were left.
- An example went in only for a phrase or a verb, with at most two composed sentences to a record. No sentence was made up for a thing that is named by an ordinary pair of words (a steel beam, printer ink).
- A sense was made reachable as the senses of *charge* are: an `also` with the sense in brackets, which the entry's page lists under "Other senses".
- A new record was written only for a plain classical word whose article in Lewis & Short was read.

## Counts

| | |
| --- | ---: |
| `also` names for the audit's items (in 153 records) | 218 |
| `also` names that label a sense (in 30 records) | 35 |
| Examples (11 composed, 1 from Lewis & Short) | 12 |
| New records | 12 |
| Items left for the pass on new words: names, and lines of senses | 122 and 26 |

New records: do, death, dead, beautiful, take (in the hand), take (to a place), sound (noun), use (noun), lead (the metal), keep (animals), crown (of a king), act (of a play).

One reviewed record went back to draft: believe, which now also answers "trust me" (*mihi crēde*).

## Ranking, by the data

- **thank you** led with *Amō tē*, thanks for a kindness. *Grātiās tibi agō* is now the first term, and *Amō tē* the second, still recommended.
- **went** listed *abeō* before *eō* because both headwords carried a sense in brackets. The plain "go" has none now.
- **running** showed *curriculō* because "on the double" had the bare word among its names; it now has "come running".
- **set** shows *pōnō* before *solidus* and *tenisia* since "put" moved from the kitchen to the common verbs (it is still listed in the kitchen), but after adjust and group: names of the same rank stand in the order of the categories and the alphabet, and only the search could change that.
- *death*, *dead*, and *beautiful* were taken off *die* and *beauty*, whose first words are a verb and a noun.

## For the editor

- Whether *Grātiās tibi agō* should lead "thank you", which also changes the practice card.
- "Work" of a machine, and the noun "imprisonment", are names of records that lead with another word; each wants a record of its own.
- "Be late", "be early", and the like are verb phrases under an adverb, as "get up early" was before them.
