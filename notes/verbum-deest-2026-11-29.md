# Verbum deest, 29 November 2026

The first of the three games Jack chose on 29 November 2026 ("Those two plus the deck then passage
game"), after he wrote that the flash cards are "dull after a little while" and that reading composed
texts "is not great". The name, the design, and every detail below are the coordinating session's and
Claude's, not Jack's.

## The game

`verbum-deest.html` shows a sentence cited from an author (Plautus, Terence, Cicero, Vergil, Horace,
Phaedrus, and others) with the record's own word taken out, the English of the whole sentence under
it, and the citation. The reader types the missing word in the form the sentence needs and checks it
(Enter or *Probā*). Right: the word stands in the sentence in lapis with a tick. Wrong: what was typed
stays, struck through with a cross, and the right form follows it. *Ostende* shows the word and counts
as wrong (a right form already typed counts as right). *Indicium* gives first the English headword,
then the first letter. After each answer the card shows the dictionary form, the English headword, and
a link to the entry. A round is ten sentences; at its end come the tally and the words missed, each a
link to its entry. The lobby holds the deck (my words, authors, categories), the count of words and
sentences, and Start. Progress is spaced by word, with the vocabulary practice's boxes and waits, and a
word that comes back comes back in another of its sentences.

## Decisions (all Claude's choice, for Jack to judge)

- **Which records**: those whose first recommended term has a single-word head and is not a saying.
  Terms of several words and sayings are left out of this first version: 2,116 of 7,834 records.
- **Which examples**: not `composed` (so nothing of ours and nothing from the readers), with at least
  one author among its source tags that is not a handbook, containing the answer (`answer_test`), with
  English, of 4 to 32 words and at most 200 characters (`VERBUM_WORDS`, `VERBUM_CHARS`).
- **Only ancient authors** (the coordinating session's choice, after Jack's "reading non classical,
  especially composed, texts is not great"; for Jack to judge): an example with a tag of an author after
  about AD 600 (`VERBUM_LATE`: Erasmus, Vives, Corderius, Comenius) is left out (62 examples); an author
  the table does not know (Schottenius, Pontanus) gives no tag and so no card. The Vulgate, Tertullian,
  Augustine, and Prudentius stay, to be chosen or not by author.
- **Six cards left out by hand** (`VERBUM_LEFT_OUT`, record id and citation, each with its reason), read
  by the independent checker and the coordinator: *pergis* (Mart. 14.163.1, "Are you still playing?"),
  *sēcūrī* (Cic. Att. 12.52.2, "don't worry"), *marem* (Liv. 22.1.13, where *gallum* fits as well), *sī*
  (Cic. Fam. 9.20.3, *sī mē amās* as "please"), *cujum* (Verg. E. 3.1, the reader types *cujus*), and
  Catull. 5.7–9 under *deinde* (the sentence prints *dein* twice).
- **The citation is the reference alone** (`verbum_citation`): nothing after a colon and no "s.v. …",
  which gave the answer away on seven cards ("Cic. Imp. Pomp. 8: victōriam reportāre (Lewis & Short s.v.
  victōria)"); the mark "(Lewis & Short)" stays where the source has it, cut down to those words. Other
  bracketed remarks of a source ("(Publilius Syrus)") are dropped with it.
- **Other spellings of the same word are right** (`VERBUM_VARIANTS`, Claude's list): *ā / ab / abs*, *ē /
  ex*, *deinde / dein*, *nihil / nīl*, *atque / ac*, *neque / nec*, *sīve / seu*; not *nī* for *nisi*.
  Each gap carries its variants (25 sentences); one typed is right, the author's form stands in the
  gap, and a line says *Auctor scrīpsit «ā».* / "The author wrote ā."
- **A round keeps heads and sentences apart**: one record per Latin head (*ut* has four records,
  *ratiō* eight), as the practice's round, and no sentence twice, compared by its text, since one card
  would otherwise show, filled in, the word the next asks for.
- **A sentence is named by a key** (`verbum_key`: 6 hex digits of a hash of record id and Latin): the
  kept round names its sentences so, and a card whose key the data no longer has is dropped from it.
  `n`, the sentence that comes next, stays an index taken modulo the count.
- **The keyboard**: the field's buttons (*Probā*, *Indicium*, *Ostende*) stand directly under the
  sentence, above its English and citation; on a screen of 400px or less the sentence is set a little
  smaller and the margins narrower; when the field takes the focus the sentence is scrolled to the top
  under the bar, or further, as long as the field stays in view, until *Probā* ends within the top
  296px. The page has room below the card during a round so that it can scroll so far.
- **Which token is the gap** (`verbum_gaps`): a token is the answer when its folded form is one of the
  answer's forms (the stems `answer_test` uses) and the linker (`FormIndex.resolve`, which reads the
  macrons and has the homograph rules of "Every Latin word linked") links it to the answer's head. The
  example is kept only when every token that may be a form of the answer is so linked, and they are one
  token or several of the identical spelling; a token that is a form of the answer but linked elsewhere
  or left ambiguous drops the example. A token that another word under the same head could give
  (*volō, velle* and *volō, volāre*: terms with no stem in common) drops it too. A word that is not
  inflected (*ut*, *cum*, *in*) must stand once, since it may stand twice in two senses.
- **Enclitics**: handled. *acidumque*, *līneāmentaque*: the gap takes the word and *-que* stays printed
  after it; an enclitic is taken off only when the whole word is no word of the lexicon (so *itaque*,
  *bene* are never cut). 38 sentences have an enclitic after the gap.
- **The same form several times** (*exportārī … exportārī*, *corium … corium*, 32 sentences): one field
  at the first place; the others show "…" until the answer, then the form.
- **The field's width** goes up in steps of four letters (at least six), so it fits the answer but does
  not give its length away.
- **Judging** is the gap games': capitals, j and i, u and v alike; a form without macrons is right and
  shown with them unless *Apicēs exigere* is on, when it is marked and can be tried again.
- **A hint does not count** against the answer.
- **The round**: ten sentences, made up as the practice's round, with the practice's share of
  repetitions scaled from twelve to ten (at most 5 while there are new words; 7 or 8 when many wait).
  Kept on the device and taken up after a reload for 12 hours.
- **Spacing**: one record per lexicon record, `{b, due, t, n}`: the practice's record plus `n`, the
  sentence that comes next. Right is "Got it", wrong or shown "Again". The constants and `dayStart`,
  `dueFrom`, `boxAfter` are copies of `src/practice.js`; a unit test compares them. A new word starts at
  a sentence chosen at random; each mark moves `n` on by one, so a word missed comes back in its next
  sentence (among those the deck's authors allow).
- **The deck**: three groups, as the practice's filter lines. *Verba mea* (the records with a progress
  record in `lexicon-practice`, read and never written) is chosen at first when there are 20 or more such
  words with sentences and no deck is stored. Authors with 15 words or more (`VERBUM_SOURCE_MIN`), in the
  order of `PRACTICE_SOURCES`; choosing authors also limits which sentences a word brings. Categories
  from the catalog, only those that have words.
- **The page**: the gap games' look (a card on the ground), lobby and round in the page itself rather
  than a layer; an X in the header leaves the round (the round is kept). Macron keys under the field, as
  in the gap games, with ȳ added.

## Data and counts

`verbum_deest_data` in `scripts/build.py` writes `assets/verbum-deest-data.js` (0.64 MB, 0.25 MB
gzipped; the practice data is 2.9 MB). Counts from the build of 29 November 2026:

| | |
|---|---|
| records | 7,834 |
| with a single-word first term | 5,718 (2,116 left out: several words or sayings) |
| their examples | 10,314 |
| from an author after antiquity | 62 |
| cited from an ancient author, not composed | 5,698 |
| containing the answer (`answer_test`) | 3,373 |
| left out by hand (`VERBUM_LEFT_OUT`) | 6 |
| left out for length | 178 |
| left out as doubtful (no safe token) | 587 |
| **kept** | **2,602 sentences in 1,795 words** |

The brief's 3,884 counted every record; the 3,373 here are those of single-word terms. No example
lacked its English. 25 authors are offered, Cicero (637 words) to Suetonius (16). The data file is
0.66 MB, 0.27 MB gzipped.

## How the gaps were checked

A seeded sample of 300 sentences was written out and read whole: the gap, the form, the English, the
dictionary form, and whether the form typed could be judged right. No gap was in the wrong word and no
form was wrong. Two classes of mistake were found in the rules and fixed:

1. *ut*, *cum*, *in* standing twice in a sentence could be two words (purpose and "as"): a word that is
   not inflected must now stand once (17 sentences fewer).
2. The homograph check took two records of the same verb with a different number of principal parts
   (*sum, esse, fuī, futūrus* and *sum, esse, fuī*) for two words, and dropped every sentence of *sum*:
   now only terms with no stem in common count as homographs. The 38 sentences this let in were all read;
   all were right.

An independent checker then read 586 of the sentences for the coordinator and found no gap in the
wrong word; its other findings, vetted by the coordinator, are those applied above (the citations, the
Latin of the interface, the variants, the heads and sentences in a round, the keys, the keyboard, the
late authors, and the six cards).

The pieces joined with the form give back each example exactly, and no example is composed: the unit
tests check it for every sentence. No Latin is composed or copied for the game; the sentences are the
records' own examples and were not re-checked against the editions here (they were checked when they
went into the records).

## Doubtful or unverified

- Where a record's example fits another sense of the word than the record's headword, the card says so
  as the record does: the example of *nōs* "ourselves" uses *nōs* as "we"; *cibāria* is "pet food" with
  a sentence of a farm dog's rations; *superstes* is "survive". These are matters of the records, not of
  the gaps; the forms are right.
- The answer is the form the sentence has; another right form (a synonym, another spelling) is wrong.
- The Latin of the interface is Claude's, not reviewed by Jack (read again for agreement with *verbum*
  and *sententia* at the coordinator's request: the status labels are *novum*, *repetendum*, *ēlāpsum*,
  the count line *1 nunc repetendum · 1 novum*, plural *repetenda*, *nova*; the line under the title is
  *Sententiae auctōris verbum deest: scrībe id eā fōrmā quam sententia postulat.*, *deest* with the
  dative): *Ex auctōribus*, the line under it, *Verba mea* and its two lines (*… hīc appārēbunt*),
  *Auctor scrīpsit «…».*, *Auctōrēs*, the deck's help, *Indicium*, *Anglicē* (reused) and *Prīma
  littera*, *Verbum quod deest*, *Rēctē.*, *Nōn rēctē.*, *Ecce verbum.*, *Cursus cōnfectus* (reused),
  *Rēctē 1 ex 10.*, *Quae nōn tenuistī:*, *Ad fasciculum*, *Proximum verbum redībit …*, *Nūlla hīc
  verba.* The game's name follows the data's *deest* (19 to 1 against *dēest*; Lewis & Short gives *dē-*
  with *deest* in synaeresis).
- Not looked at on a real iPhone.

## Still to do

- Accept another term of the same record as "also possible" (now only the author's form and its
  variants are right).
- Win back some of the 587 sentences dropped as unsafe. The checker read 60 of them: about 45 would be
  good gaps. A token that spells the record's own head exactly would recover 83; accepting an
  "ambiguous" link whose candidates include the answer's head would recover 382 but needs reading first,
  since it lets in *vīsa speciēs* under the noun *vīsum*.

## For AGENTS.md (Practice)

- `verbum-deest.html` (`src/verbum-deest.html`, `src/verbum-deest.js`, data by `verbum_deest_data` in
  `scripts/build.py`) is *Verbum deest*: a sentence cited from an author with the record's own word taken
  out, to be typed in the form the sentence needs (29 November 2026, one of the three games Jack chose
  that day; the design is the coordinating session's, for Jack to judge). Only records whose first
  recommended term is one word, and only examples that are not composed, are cited from an author who is
  not a handbook, and contain the answer. **The builder decides the gap, never the page**, and leans to
  leaving an example out: the token must be a form of the answer by `answer_test`'s stems and linked to
  the answer by `FormIndex.resolve`, every such token the same spelling, no homograph under the same
  head able to give it, and a word that is not inflected must stand once; an enclitic stays printed after
  the gap. Never loosen this to raise the count: a gap in the wrong word is worse than no card. Only
  ancient authors (`VERBUM_LATE` lists those left out: Erasmus, Vives, Corderius, Comenius; the
  coordinating session's choice, for Jack to judge), and not the cards of `VERBUM_LEFT_OUT`, read and
  found not to ask for their word (add a card there only after reading it). The citation is the reference
  alone, with "(Lewis & Short)" where the source has it (`verbum_citation`), never what follows a colon or
  "s.v.", which can give the answer away. Other spellings of the same word are right (`VERBUM_VARIANTS`:
  *ab* for *ā*, *nīl* for *nihil*; not *nī* for *nisi*), and the author's form is named. A round holds one
  record per Latin head and no sentence twice (by its text), and names its sentences by the builder's
  key (`verbum_key`), never by their place. The field's buttons stand under the sentence, above its
  English, so that they stay above a phone's keyboard; a browser test holds *Probā* within the top 300px
  at 320 by 568 for the longest sentences. Its
  spacing is the vocabulary practice's (the constants and `dayStart`, `dueFrom`, `boxAfter` copied; a test
  compares them), one record per lexicon record, `{b, due, t, n}`, `n` the sentence that comes next, so
  a word comes back in another of its sentences. Its storage keys are `lexicon-verbum` (progress),
  `lexicon-verbum-deck`, `lexicon-verbum-round`, and `lexicon-verbum-strict`; it reads `lexicon-practice`
  for "My words" and never writes it. Its Latin strings are Claude's, marked in the script.

## For README.md (Practice)

*Verbum deest* (`verbum-deest.html`) shows a sentence of a Latin author from the lexicon's own examples
with one word missing, the record's word, and the English of the sentence; you type the word in the
form the sentence needs. Only ancient authors are used, and the citation shows the reference alone. A
form without macrons counts unless you require them, and so does another spelling of the same word
(*ab* for *ā*, *nīl* for *nihil*); *Indicium* gives the
English headword, then the first letter; *Ostende* shows the word and counts as a miss. Words are spaced
as in the vocabulary practice, and a word that comes back comes back in another sentence. The deck is
your words from the vocabulary practice (the default once you have twenty with sentences), authors, and
categories. A round has one word of each Latin head and no sentence twice. About 2,600 sentences of
some 1,800 words.

## Wants from the coordinator

- The `.gitignore`, sitemap, service worker, and front-page lines are the scaffold's; nothing more is
  wanted there.
- My page's foot links also name *Ubi est Theodōrus?* (as one gap game); drop it if the coordinator
  prefers the list in common.md only.
- The scaffold's line on the front page says "a line of Plautus, Cicero, or Vergil": true.
- `test_practice_cards_are_one_per_record_with_kind_and_sources` passes for this page; on this branch it
  fails only for the other two games' placeholders.
