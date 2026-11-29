# Praelēctiō, 29 November 2026

## What it is

*Praelēctiō* (`praelectio.html`; Quintilian's word for the teacher's going through a text before the
pupils read it) is the third of the three games Jack chose on 29 November 2026 ("the deck then
passage game"). The reader picks a short classical passage from the lobby. First come the words of
it that he may not know, as cards in the direction reading needs: the front is the dictionary form;
he says what it means and turns the card (a tap, or *Respōnsum ostende*); the back gives the English
the word has in this passage, the line or clause it stands in with the word in bold, and a link to its
entry. He marks *Iterum* (it comes round again in the same sitting until it is held once) or *Teneō*
(done), with one step back (*Redī*). When the last word is held, the passage opens: the Latin in the
serif, verse line by line, prose in paragraphs; a tap on any word that is not one of the commonest
gives a small gloss by it (dictionary form, English, a link to the entry or the word's page), the
English of every line is hidden until asked for, and the foot has the citation, a control that marks
the passage read, and the words marked *Iterum*, each a link. The reader can go straight to the
passage (*Lege*, or *Ad locum ipsum* from the cards) and take the cards again later.

## Decisions (each Claude's choice, for Jack to judge, unless said otherwise)

- **The passages**: nine, all classical, nothing composed or adapted. Verse from Jack's own verified
  collections in the latinitas repository, prose copied from the Latin Library and marked by me:
  1. *Cēnābis bene*, Catull. 13 (the dinner Fabullus must bring himself; the house and the table).
  2. *Vītam quae faciant beātiōrem*, Mart. 10.47 (the quiet life: hearth, table, sleep).
  3. *Vulpēs et cicōnia*, Phaedr. 1.26 (a fable of the dinner table, with dishes and a flagon; not
     gory, and the kind Jack tells his son).
  4. *Vulpēs et corvus*, Phaedr. 1.13.1–12 (the cheese at the window; the best known of all).
  5. *Ad Terentiam*, Cic. Fam. 14.20 (the whole letter: have the house ready, put a tub in the bath;
     the household, in Cicero's own prose).
  6. *Diēs in Tuscīs*, Plin. Ep. 9.36.1–2 (waking, the shutters closed, thinking, dictating: daily routine).
  7. *Ō rūs, quandō ego tē adspiciam*, Hor. S. 2.6.60–76 (the country supper of beans and greens and
     the talk after it).
  8. *Mēnsa Baucidis*, Ov. M. 8.660–678 (the old woman laying the table: the kitchen, the garden,
     the orchard; the passage richest in the words of the house).
  9. *Ō fortūnātōs nimium*, Verg. G. 2.458–474 (the farmers' life; Vergil of the quality Jack wants).
  No war narrative. Seneca's baths, Cato 143, and Pliny 1.6 were left for a later set; Pliny 1.6 (the
  hunt with his tablets, *panārium et lagunculam*, 105 words, the whole letter) is the first I would add.
- **The titles** are the poems' first words where they have them, and otherwise plain descriptive
  titles of mine: *Vulpēs et cicōnia*, *Vulpēs et corvus* (the edition prints *Vulpis*), *Ad
  Terentiam*, *Diēs in Tuscīs*, *Mēnsa Baucidis*.
- **The commonest words** are the first 300 lemmas of `refs/latin-frequency.tsv` (`PRAELECTIO_COMMON = 300` in
  the builder: *sum, et, quī, … amō, īra, tamquam*). Every other word
  of a passage that is not a name has an entry in `words`; a common word in an uncommon sense has one
  too (*rēs* "property" in Martial, *relicta* "bequeathed", *dūcere* "to drink in", *pōnentur*
  "served", *pēs* the leg of a table, *Vīrēs* "strength"), and so do a few common words for their form
  (*mīsēre* = *mīsērunt*; the abbreviations *s. d.*, *K. Oct.*).
- **How "common" is established**: a word is common if the builder's own linking (`FormIndex`, with
  its rules untouched) reaches a headword whose lemma is among the 300, unless another headword differs
  from it only in macrons (*malus* and *mālus*, *malum* and *mālum*: the frequency list has no macrons,
  so it cannot say which is common; `praelectio_homograph`). Otherwise the passage lists the form in
  `common` with its headword as the lexicon writes it (`"dīcitur": "dīcō"`); the builder checks that
  the headword is among the 300, and links the word only if the builder's own choice for it is that
  very headword, macrons and all. 40 forms are so listed across the nine passages, each written and
  checked by me (*mī*, *tuī*, *dabo*, *quod*, *quem*, *quam*, *quibus*, *haec*, *huic*, *hunc*, *ab*,
  *sine*, *ōre*, *ō*, *deum*, *eōdem*, …). The rule was not loosened anywhere: when the homograph
  guard came in, *māla* (apples) stopped counting as *malus* and got an entry.
- **The cards' order** is the passage's. The round is all the words not held, so the first rounds
  are long (19 to 81 words; the Georgics passage 74, Ovid 81). Splitting long passages into rounds of
  12 is an obvious next step if Jack finds them too long.
- **Words already held are left out**: a word whose record stands at box 3 or more in the
  vocabulary practice (`lexicon-practice`, read only; box 3 is three days or more, the practice's
  "known") is not asked; the lobby says how many were left out, and the switch *Etiam verba quae jam
  teneō rogā* / "Ask the words I already hold too" asks them anyway.
- **No dated spaced repetition here**: the reading is the repetition, and the vocabulary practice
  already spaces the same records. A word missed here can be sent to that practice as a list (below).
- **Adding to the reader's lists**: `lexicon-lists` is an array of `{id, name, items}` whose items
  are matched to records by id (`matchItem` in `src/practice.js`), so a named list can be added without
  touching the others. On the reader's tap only, inside try/catch, the page reads the array, appends
  `{id, name: "Praelēctiō · <title>", items: [record ids]}` (or adds the ids to a list of that very name
  already there), and writes it back; if what is stored cannot be read as an array, the control is not
  shown and nothing is written. Tested.
- **The gloss** never covers the word: it opens under the word, or over it when there is no room
  below, and is kept inside the screen (tested at 320 pixels). The glossed words are not marked
  until tapped; the words marked *Iterum* carry a thin dotted underline.
- **The place in a passage** is the first line at the top of the screen, kept as the reader scrolls;
  the address names the passage (`#mensa-baucidis`), so a reload or a link opens it at that line.
- **Storage keys**: `lexicon-praelectio` `{all, p: {id: {learned, read, missed, line}}}` and
  `lexicon-praelectio-round` (the round in progress, with its time; taken up for 12 hours, as the
  practice's round is, and opened again by itself on reload).
- **The interface's Latin** is mine and awaits Jack's review, apart from the practice's *Iterum*,
  *Teneō*, *Redī*, *Respōnsum ostende*, *Exī*, his approved *In lexicō aperī*, and the clock's
  *Lingua*, *Vocābulōrum exercitātiō*, *Ad exercitātiōnem*. Mine: *Prīmum verba locī, deinde locus
  ipse legendus*; *Locī*; *Etiam verba quae jam teneō rogā*; *N verba*; *N omissa, quia jam tenēs*;
  *novus*, *verba didicistī*, *lēctus*; *Verba*, *Verba iterum*, *Lege*; *Ad locum ipsum*; *Verbum N
  ex M*; *Anglicē ostende / cēlā*; *Lēctum notā*, *Lēctum*; *Verba repetenda*; *Nūllum verbum iterum
  rogātum est*; *Haec verba indicibus meīs adde*; *Additum indicibus tuīs*; *Indicēs servārī nōn
  potuērunt*; *Ad omnēs locōs*; *Nūllum verbum rogandum*.
- **The translations** are mine, made from the Latin, plain, with the serial comma.

## Sources, and how the Latin was checked

- Verse: `/home/claude/latinitas/src/carmina.md` (Catull. 13, Mart. 10.47) and `carmina-excerpta.md`
  (Hor. S. 2.6.60–76 from *Hoc erat in vōtīs*; Ov. M. 8.660–678 from *Baucis et Philēmōn*; Verg. G.
  2.458–474), copied by a script from their code blocks, macrons and all. Phaedrus: only the lines
  marked `~` after "Phaedrus fābulam sīc narrat" in `fabulae-aesopiae.txt` (Müller's Teubner text,
  Leipzig 1876, as on Perseus, which that file follows); the father's retelling above them was not
  touched, and the two are cleanly apart in the file.
- Prose: `/home/claude/refs/lat_text_latin_library/pliny.ep9.txt` and `cicero/fam14.txt`, copied word
  for word and marked by me; Cic. Fam. 14.20 follows the quotation of the same letter in
  `loci-cicero-epistulae.md` (already marked there), with the salutation and the close marked by me.
- **The comparison** (`scripts/praelectio_check.py`, kept, and run by `tests/test_praelectio.py`
  against the extracts in `tests/fixtures/praelectio/`): macrons off, j to i, v to u, small letters,
  letters only; the passage must equal the Latin Library's text word for word, apart from the
  differences recorded in its `checked.differences` (applied in order). Recorded: Phaedr. 1.26, one
  (Müller's *Vulpēs ad cēnam … et illī in patinā liquidam*, LL *Ad cenam vulpes … et liquidam in patulo
  marmore*); Phaedr. 1.13, six (Müller's *Quī … gaudet*, *ferē dat*, *vulpēs hunc vīdit*, *pennārum*,
  *At ille stultus, dum vult vōcem ostendere, ēmīsit ōre*, *Tunc dēmum*). Every other passage equals
  the Latin Library's text word for word. The extracts were also found again in the full LL files.
  The mirror's licence (`LICENSE.md`) is the Creative Commons Public Domain Mark 1.0, "No Copyright":
  free to copy, modify, and distribute, commercially too (said in `tests/fixtures/praelectio/README.md`).
- **Citations** checked in the files: Vergil's line 458 is file line 473 of `geo2.txt` (the poem
  starts at file line 16); Horace's 60–76 are file lines 881–897 of `serm2.txt` (line 1 at 822);
  Ovid's 660 and 678 are numbered in `ovid.met8.txt` itself; Phaedrus's fables are numbered XIII and
  XXVI in `phaedr1.txt`; Pliny's sections 1–2 and Cicero's letter XX are marked in their files.
- **Macrons**: the verse is Jack's marking; the prose and every dictionary form not taken from a
  record were marked from the lexicon's records first, then Lewis & Short (`scripts/lookup.py ls`),
  then the house rulings. Looked up that day: *cachinnus, sacculus, ēlegāns, simplicitās, interō
  (intrītus), lagōna, comedō, nitor, ingemō, stupor, aspiciō, oblīvium, holusculum, lāridum, procāx,
  ūvēscō, accumbō, impār, bicolor, faex, intibus, favilla, caelō, flāveō, illinō, colligō, Cārica,
  patulus, inhiō, illūdō, fūcō, casia, olīvum, mūgītus, assuēscō, vīvus, multō, convīctus, venustus,
  arānea, satiō, orior, verna, ālēs, decor, subdolus, resideō, Tempē, gustō, versō, fictilis, Lar*.
  Every word of the texts was also run through the builder's `FormIndex` with and without macrons:
  no word of the prose was found only when the macrons were ignored.
- **One change to Jack's text**: Hor. S. 2.6.64 has *lardō* in `carmina-excerpta.md`; the lexicon's
  record writes *lārdum* (bacon, with a note against Traupman's *lardum*), and Lewis & Short has
  *lārĭdum*, "and sync. *lardum*", so the a is long. I wrote *lārdō*. The metre cannot decide (the
  syllable is heavy by position). **For Jack**: the collection may want the same correction.
- Counts: 9 passages (7 verse, 2 prose), 768 words of Latin, 398 word entries (338 with a record),
  15 names, 40 common forms listed.

| Passage | Words | Entries | With a record |
| --- | --- | --- | --- |
| Catull. 13 | 76 | 24 | 22 |
| Mart. 10.47 | 67 | 33 | 31 |
| Phaedr. 1.26 | 68 | 34 | 31 |
| Phaedr. 1.13.1–12 | 72 | 36 | 33 |
| Cic. Fam. 14.20 | 53 | 19 | 18 |
| Plin. Ep. 9.36.1–2 | 88 | 36 | 33 |
| Hor. S. 2.6.60–76 | 116 | 61 | 48 |
| Ov. M. 8.660–678 | 122 | 81 | 59 |
| Verg. G. 2.458–474 | 106 | 74 | 63 |

## Doubtful or unverified, plainly

- The `record` of an entry is the lexicon's record of that word in this sense or its nearest; some
  nearest senses are loose and want Jack's eye: *ingrātus* under "grateful", *convīctus* under
  "society", *pariō* under "produce, yield" (here "gain"), *relinquō* under "abandon" (here
  "bequeath"), *rapiō* under "rob" (here "snatch"), *ēmittō* under "throw" (here "let fall"),
  *torqueō* under "twist" (here "torment"), *paenitentia* under "I'm sorry", *pertineō* under "extend,
  reach" (here "concern"), *lībō* under "pour a libation", *prout* under "depend", *testūdō* under
  "tortoise" (here tortoiseshell), *varius* under "colourful" (here "inlaid"), *vīctus* under "life".
  Where no record was near enough I gave none (*crātēr*, the record being the volcano's; *argentum*,
  the record being money; *palma*, *massa*, *testa*, *canistrum*, *voluntās*, *libīdō*, and others).
- *ūvēscō*: Lewis & Short leaves the e unmarked; I wrote *ūvēscō* by the rule for inchoatives, as the
  collection does. *Ephyrēia* is not in Lewis & Short; it is a name and has no entry. *Lār*: the
  lexicon's record writes the nominative long; Lewis & Short gives the plural *Lăres*.
- The Phaedrus texts follow Müller and differ from the Latin Library in several places (recorded);
  1.13 stops at line 12, as Müller rejects 13–14.
- The English of the names and the translations are mine and unreviewed.

## Words of the passages the lexicon has no record for

*cachinnus, sacculus* (Catull.); *simplicitās* (Mart.); *intrītus, lagōna* (Phaedr. 1.26); *nitor*
(the noun), *ingemō, stupor* (Phaedr. 1.13); *mīrē, āvocō* (Plin.); *oblīvium, holusculum, verna,
procāx, ūvēscō* (Hor.); *bicolor, faex, intibum, versō, favilla, fictilis, caelō, flāveō, cārica,
patulus* (Ov.); *inhiō, illūdō, fūcō, casia, olīvum, Tempē, mūgītus* (Verg.). Several are words of the
house and table that the lexicon may want: *lagōna* (flagon), *cārica* (dried fig), *intibum*
(endive), *favilla* (embers), *faex* (lees), *olīvum* (olive oil), *fictilia* (earthenware),
*sacculus* (purse), *verna* (a slave born in the house), *holusculum*.

## What the builder's linking does with some words of these texts (for the coordinator)

Found while checking which words count as common; the builder's rules were not changed:

- *sine* (the preposition) is linked to *sinō*: the lexicon seems to have no record whose term is
  *sine*, so the form goes to the verb. A wrong link in every example with *sine*.
- *multandum* is linked to the adverb *multō*, not the verb *multō, multāre* (both are heads of one page).
- *Venerēs* is linked to *venus* in the record "sex (intercourse)".
These show in the lexicon's own examples, not only here; here the entries and names take precedence.

## For AGENTS.md (the Practice section)

- `praelectio.html` (`src/praelectio.html`, `src/praelectio.js`, `data/praelectio/<id>.json`, one file
  per passage; 29 November 2026) is *Praelēctiō*, the third of the games Jack chose that day ("the deck
  then passage game"): the words of a short classical passage as cards (Latin to English), then the
  passage, every word glossed at a tap. **Classical texts only, nothing composed or adapted** (Jack:
  "reading non classical, especially composed, texts is not great"). Each passage's text is copied
  word for word, in house orthography with every macron, and `scripts/praelectio_check.py` compares it
  with the Latin Library extract in `tests/fixtures/praelectio/` (macrons off, j as i, v as u, letters
  only); a reading of another edition is kept and listed in `checked.differences`. Never take
  Phaedrus from the father's retellings in the latinitas repository, only from the verses after them.
  `praelectio_data` in the builder refuses a passage in which a word is not accounted for: a form in
  `words` (dictionary form, English in this passage, and the record of that word where there is one),
  a name in `names`, or a form of one of the `PRAELECTIO_COMMON` (300) commonest lemmas of
  `refs/latin-frequency.tsv`, reached by the builder's own linking or listed in the passage's `common`
  with its headword. Never loosen that to make a passage pass. The choice of passages, the number 300,
  the cards' order, leaving out the words held at box 3 or more in the vocabulary practice, and all of
  the page's layout are Claude's, for Jack to judge; the interface's Latin is Claude's, marked so in
  `src/praelectio.js`, apart from the practice's strings and *In lexicō aperī*. Storage keys:
  `lexicon-praelectio` and `lexicon-praelectio-round`; it reads `lexicon-practice` and never writes it,
  and writes `lexicon-lists` only when the reader taps "add the words I missed to my lists" (one named
  list appended, every other list kept, nothing written if the stored value is not an array). No dated
  spaced repetition: the reading is the repetition.

## For README.md (Practice)

**Praelēctiō** (`praelectio.html`, from `src/praelectio.html`, `src/praelectio.js`, and
`data/praelectio/`; 29 November 2026): nine short classical passages, verse and prose (Catullus 13,
Martial 10.47, two fables of Phaedrus, Cicero's letter to Terentia about the bath at Tusculum, Pliny's
morning in Tuscany, Horace's country supper, Baucis laying the table, and Vergil's fortunate farmers).
Pick one, and first its words that are not among the 300 commonest of Latin come as cards: the
dictionary form on the front; on the back what it means in this passage, the line or clause it stands
in, and its entry; *Iterum* brings a word round again in the same sitting, *Teneō* puts it away,
*Redī* takes back a mark. A word already held in the vocabulary practice (box 3 or more) is left out
unless asked for. Then the passage opens, to read: a tap on a word gives its dictionary form, its
English here, and its entry; the English of each line is shown on request; at the foot are the
citation, "mark as read", and the words marked *Iterum*, which can be added to "My lists" for the
vocabulary practice. The round in progress and the place in a passage are kept on the device
(`lexicon-praelectio`, `lexicon-praelectio-round`). Each text is the Latin Library's, word for word
(`scripts/praelectio_check.py`), in the house orthography, with the readings of another edition
recorded where the passage follows one.

## Wants from the coordinator

- `scripts/consonantal_j.py` and `scripts/check_quantities.py` do not read `data/praelectio/`; both
  pass, but they do not see these texts. Teaching them to (as they read `data/concepts/`) would guard
  the passages as the records are guarded. I checked j by a regular expression over every Latin string.
- In the unit tests' copies of the sources there is no `refs/`, so `praelectio_passages` builds a
  second `FormIndex` with the repository's frequency list (a few seconds per build of a copy), so that
  a passage is judged as in the full build. If the copies took `refs/latin-frequency.tsv` too, that
  would not be needed.
- The three wrong links above (*sine*, *multandum*, *Venerēs*) are for the lexicon, not this game.
- The commit trailer: common.md asked for "Claude Fable 5.2"; the session's own attribution
  instruction names "Claude Opus 5.5", and my commits use that.
- Front page line (`PAGE_GAMES`): it fits as it is.
