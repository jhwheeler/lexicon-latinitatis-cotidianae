# Aenigmata: the riddles of Symphosius (29 November 2026)

Built by Claude, one of three builders working in parallel for the coordinating session, after Jack's
request of 29 November 2026 for other games than the flash cards ("Those two plus the deck then passage
game"). The game's name, its design, and everything below are the coordinating session's or Claude's,
not Jack's.

## The game

`aenigmata.html` shows one riddle of Symphosius at a time: its number in Roman numerals (*Aenigma XVI*),
its three hexameters set as verse, and a field for the answer. The reader types the word the riddle
describes and presses *Probā* (or Enter); *Adjuvā* gives first the first letter, then the number of
letters; *Ostende* shows the answer. A word typed without macrons is right and is shown with them (unless
*Apicēs exigere* is on); the nominative is asked for, and the genitive need not be typed. Once a riddle is
answered or shown, the page gives the title and the dictionary form, the English name, a translation, a
note (a variant of the other witness, what the riddle plays on, or where the metre departs from the dictionary), the words of
the lines linked to their pages in the lexicon, and a link to the entry; *Perge* goes on to the next riddle
not yet done. A list of every riddle (*Omnia aenigmata*) shows which are solved (a tick and the answer) and
which were shown (a dash under a dotted rule, no answer); any can be opened from it, and the address keeps
the riddle (`aenigmata.html#16`). 44 riddles are in, of the 100.

## Decisions (each Claude's choice, for Jack to judge)

- **A first set of 44, not 100.** The brief allowed a first set of at least 40, chosen for everyday things
  the lexicon has entries for, if not every line of all hundred could be scanned and every doubtful word
  looked up in the time. Every one of the 44 is finished: scanned, looked up, translated, and linked.
- **The numbering is the base text's** (the order of the riddles in the MQDQ file, 1 *Graphium* to 100
  *Monumentum*, the preface left out). Migne numbers otherwise from 11 on in places (he has *Flūmen et
  piscis* at 11 and *Nix* at 12, the anchor at 98, the jar at 99, the numbers riddle at 100, and so
  *Monumentum* at 97); his number is kept in each riddle as `pl`, and the notes say where it matters.
- **The titles are Migne's**, put into house orthography with macrons (*Pullus in ōvō*, *Ēricius*,
  *Cochlea*), because the MQDQ file has no titles at all. One keeps his old spelling, *Foenum*, as the
  edition's spelling; its answer is the lexicon's *faenum*, and *fēnum* and *foenum* are accepted.
- **The answer is the dictionary form the lexicon writes** (*scōpae, scōpārum f. pl.* for Migne's title
  *Scōpa*, which is accepted too), and `accept` holds only what is truly right: the lexicon's other word
  for the same thing (*caepa* beside *cēpa*, *ērināceus* beside *ēricius*), the singular *scōpa*, *pullus*
  for the phrase *pullus in ōvō*, and the two spellings of hay.
- **The punctuation of the lines is ours.** The MQDQ file is tokenised and its punctuation is partly lost
  (colons appear as full stops); the punctuation was set by sense, with both witnesses in view. The test
  compares words, not punctuation.
- **The metre decides, and the marks follow it** (the house rule for verse, "in verse the metre decides",
  and the Carmina's practice; the coordinating session's correction of its own brief, the same day, which
  first had the dictionary's quantity kept under a licence). Symphosius shortens a long final *-ō* again and
  again (*pando*, *claudo*, *servo* in the key's riddle alone), as later verse does; those words are written
  with a short *o*, as the line sounds, 34 of them, and *profēcī* in the bookworm's riddle is written with
  the short *o* the metre needs (Lewis & Short and the lexicon have *prō-*): 35 departures in all, on 29 lines
  of 23 riddles. Each is declared in the riddle's `scansion` (`{line, word, dictionary, why}`) and said once
  in its note in a plain sentence ("The metre has *pando*, *claudo*, and *servo* with a short final o, as later
  verse often does; the dictionary's forms are *pandō*, *claudō*, and *servō*."). The test checks that every
  line scans as written, and that every departure is needed: with the dictionary's spelling put back, the
  line does not scan. A `licence` is now only what no spelling can show (a syllable lengthened in arsis at
  the caesura, hiatus); none of the 44 riddles needs one.
- **Links of the words written as scanned**: the builder links such a word by its dictionary spelling, which
  the linker reads, and prints it as the line has it (`aenigmata_pieces`); the linker is unchanged. 29 of the
  35 are linked, as many as with the dictionary's spelling (the other six, *claudo*, *servo*,
  *mālo*, *vīvo* twice, *respuo*, were not linked with it either).
- **mihī, tibī.** Where the metre needs the final *i* of *mihi* or *tibi* long (a common syllable in Lewis
  & Short), it is written long: *mihī* seven times, *tibī* once. Elsewhere it is *mihi*, as the house writes
  it. This is the house rule "in verse the metre decides"; *mihi* and *tibi* have a common final syllable in the dictionary, so these are not counted as departures.
- **No spaced repetition**: a riddle solved once is solved. Progress is one object, `lexicon-aenigmata`,
  `{"16": "s"}` for solved and `"h"` for shown; a solved riddle is never set back to shown. *Iterum temptā*
  lets a reader try a riddle again without changing what is kept. *Dēnuō incipe* clears the progress after a
  second press (no dialog box).
- **Order**: the riddles not yet done come first, in the edition's order; the page opens on the first
  riddle neither solved nor shown, unless the address names one. No shuffle switch.
- **The links in the lines** were shown only after the riddle was answered or shown, as the brief asked,
  and made by the builder's own rules alone; 797 of the 928 words of the 132 lines were linked. Since
  3 December 2026 every word is linked, before the answer as after: see `aenigmata-links-2026-12-03.md`.
- **The interface's Latin**, marked in `src/aenigmata.js` as Claude's, for Jack's review: *Quid sum?*,
  *Respōnsum*, *Adjuvā*, *Anglicē*, *Sententia*, *Nota*, *Omnia aenigmata*, *Dēnuō incipe*, *Iterum preme ut
  omnia dēleās*, *Textus*, *Solūta: 3 ex 44*, *Rēctē!*, *Nōndum. Iterum temptā.*, *Verbum rēctum est, apicēs
  dēsunt.*, *Respōnsum ostēnsum est.*, *Prīma littera.*, *Prīma littera et numerus litterārum.*, *solūtum*,
  *ostēnsum*, *nōndum solūtum*, *Aenigma XVI*. Reused: *Probā*, *Ostende*, *Perge*, *Apicēs*, *Apicēs exigere*,
  *Optiōnēs*, *Lingua*, *Ad exercitātiōnem*, *Vocābulōrum exercitātiō* (the gap games and the clock), and *In
  lexicō aperī* and *Iterum temptā*, which Jack approved on his own page.
- **The layout** (the card, the verse with a hanging indent, the list as a grid of numbered buttons, the
  solution under a rule) is Claude's.

## Sources, counts, and how the Latin was checked

- **Base text**: Symphosius, *Aenigmata*, the text of Musisque Deoque, as the LatinISE corpus gives it:
  `BarbaraMcG/latinise`, `christianity_semantic_change/data/non_lemmatized_texts/lat_0450.0_MQDQ-482.txt`
  (shallow sparse clone into `/home/claude/refs/symph_mqdq/`, 29 November 2026). Neither the file, the
  repository's READMEs, nor its metadata (`latinise_metadata_2026.csv`: id MQDQ-482, *aenigmata*,
  Symphosius, date 368–500) names the edition MQDQ reproduces, so it is cited as "the text of Musisque
  Deoque". The file runs the verses together; they were split at their capitals by script, with a list
  of proper names (*Mūsīs, Cynthia, Mārtis, Rōmae, Jovis* …) that do not begin a line, and each verse was
  assigned to a riddle by its words' overlap with Migne's riddles. The result is exactly 100 riddles of
  three lines, the preface (17 lines) before them, and one extra line at the end (*Mater me genuit, eadem
  mox gignitur ex me*), left out.
- **Second witness**: Caelius Symphosius, *Aenigmata*, J.-P. Migne, *Patrologia Latina* 7, cols. 289–298,
  as transcribed in `antstratfordlol-bit/migne-patrologia`,
  `Patrologia_Latina/pl-007/caelius-symphosius_enigmas.la.md` (clone in `/home/claude/refs/symph_migne/`).
  Its titles were taken, and the two texts were compared word for word by script (difflib on words with
  spelling normalised: u/v, i/j, ae/oe/e, y/i, h, doubled letters); every difference beyond spelling in the
  44 riddles is in the riddle's note.
- The Latin Library's page was not used as a third witness.
- **Licence of the texts**: neither repository has a licence file. So the base text is not copied into the
  repository: `tests/fixtures/aenigmata-mqdq-lines.json` keeps a SHA-256 of each of its 300 lines (lower case,
  punctuation dropped, v as u, j as i), and `tests/test_aenigmata.py` hashes each line of the data the same
  way, macrons taken off. All 132 lines match the base text word for word.
- **Macrons**: every line was written with every macron and checked by `scripts/check_hexameter.py`; all
  132 scan as written, 29 of them with a vowel written short against the dictionary (declared, and each needed). The hidden quantities (vowels in syllables long by position,
  which the metre cannot show) were taken from the lexicon's own records first (every word of the lines was
  looked up in the forms of `data/concepts/`: *rūrsus, fōrma, fōrmōsus, nāscor, lāpsus, sūmptū, vīnctus,
  ōrdō, ānser, cōnsul, cīnctus, cōmptus, scrīptus, Mārtis, vīctus, frūstrā, quamvīs, nūllus, ūllus, stēlla,
  ēsca, flūctus, vīscera*, and short *vinciō, vincō, poscō, custōs, maximus, pressus, mersum, ingressus,
  ductus, littera, furtīvus, profundō, frondis*), then Lewis & Short's headwords (*cōnexus*, *vestīgium*,
  *prīmordium*, *exīlis*, *līcium*, *umerus*), then the house rulings (*-nct-* long, Lachmann's law: *tēctum*;
  *magnus, signum* short; *frūstrā*). The lexicon's forms were compared with every word of the data by
  script; the differences left are forms the lexicon does not have, and the two corrections it found
  (*prōducta*, not *prōdūcta*; *furtīvā*, as the lexicon writes it) were made.
- `python3 scripts/consonantal_j.py --check` and `python3 scripts/check_quantities.py` pass.

## Doubtful or unverified

- **cēspite** (the well, 71): the base text spells *cespite*; it is written with a long *ē*, the length of the
  diphthong of *caespes* (Lewis & Short *caespĕs*, the lexicon *caespite*). Lewis & Short's *cespes* does not
  mark it.
- **furtīvā** (the mouse, 25): the lexicon writes *furtīvā* with a short *u* (and *fūrtum* with a long one);
  the lexicon was followed. Bennett was not consulted.
- **profēcī** (16): written as it scans, against Lewis & Short's and the lexicon's *prōficiō*; worth Jack's eye.
- **gressū** (the goat, 35) and **mersa** (the well): short, as the lexicon's *ingressus* and *mersum*; the
  metre cannot show them.
- **vīctūs** (the wolf, 33): food, from *vīvō*, long as the lexicon's *vīctus*; the lexicon also has *victus*
  short (the participle of *vincō*), which is another word.
- **convītia** (the crow, 27) keeps the base text's spelling (Migne and the lexicon have *convīcia*).
- **The translations** are Claude's own, from the Latin, and plain; the readings of a few riddles are
  interpretations (the snail's *concilium*, the broom's *mundī*, the bridge's last line).
- The scansion checker has no synizesis: a line that needs one (Migne's and MQDQ's *Papāver*, 40, line 3,
  *propriō nec dormiō somnō*) was left out rather than forced.

## Still to do: the other 56

Migne's titles, as he prints them, without macrons (each needs its macrons, and its text, proved before
it goes in): 1 Graphium sive stylus; 2 Arundo; 3 Annullus cum gemma; 12 Flumen et piscis; 15 Vipera; 24
Curculio; 30 Pediculi; 31 Phaenix; 32 Taurus; 36 Porcus; 37 Mula; 38 Tigris; 39 Centaurus; 40 Papaver
(needs synizesis); 42 Beta; 47 Thus; 48 Myrrha; 49 Ebur; 51 Mola; 53 Vitis; 56 Caliga; 57 Clavus caligaris;
58 Capillus; 61 Ancora; 64 Tridens; 65 Sagitta; 66 Flagellum; 67 Laterna; 68 Specular; 70 Clepsydra; 72
Tubus; 73 Follis; 74 Lapis; 75 Calx; 76 Silex; 77 Rotae; 78 Scalae; 81 Lagena; 82 Conditus potus; 83 Vinum
conversum in acetum; 84 Malum; 85 Perna; 87 Pistillus; 88 Strigilis; 89 Balneum; 90 Tessera; 91 Pecunia; 92
Mulier geminos pariens; 93 Miles podagricus; 94 Luscus allium vendens; 95 Funambulus; 96 (untitled in
Migne: the numbers on the fingers); 97 Umbra; 98 Echo; 99 Somnus; 100 Monumentum. The scripts used to split and compare the
witnesses lived outside the repository (`/home/claude/scratch/aen/`); a future pass can redo them from the
two clones in a few minutes.

## For AGENTS.md (the Practice section)

- `aenigmata.html` (`src/aenigmata.html`, `src/aenigmata.js`, `data/aenigmata.json`, `aenigmata_data` in
  `scripts/build.py`, the scansion checker `scripts/check_hexameter.py`) is *Aenigmata*, the riddles of
  Symphosius (29 November 2026, from Jack's request for other games than the flash cards; the game and its
  design are the coordinating session's and Claude's, for Jack to judge). One riddle at a time, guessed and
  typed, judged as the gap games judge a gap; once answered or shown, the solution and the words of the lines
  linked to their pages (never before: a link would give the answer away). What to keep:
  - **The text is the base witness word for word**: the text of Musisque Deoque in the LatinISE corpus, its
    numbering, with Migne's titles (it has none) and Migne's variants in the notes. Its repository has no
    licence, so only hashes of its lines are kept (`tests/fixtures/aenigmata-mqdq-lines.json`); a test
    compares every line. The punctuation is ours.
  - **Every macron is proved by the metre**: `scripts/check_hexameter.py` scans every line with the quantities
    written. In verse the metre decides: a vowel the metre has short against the dictionary (mostly a final
    *-ō*: *pando* for *pandō*) is written as it scans, declared under `scansion` with the dictionary's form, and
    said in the note; a test checks that each is needed (with the dictionary's spelling the line does not
    scan). A `licence` is only what no spelling shows (arsis at the caesura, hiatus). Never change a quantity
    that the metre does not demand. Such words are linked by their dictionary spelling (`aenigmata_pieces`). Hidden quantities come from the lexicon's records first.
  - The builder refuses a malformed riddle and a `record` that does not exist or is of another word.
  - Storage keys `lexicon-aenigmata` (`{"16": "s" | "h"}`) and `lexicon-aenigmata-strict`; never rename them.
  - The strings composed for the page are marked in `src/aenigmata.js` as Claude's, for Jack's review.
  - 44 of the 100 riddles are in; the rest are listed in `notes/aenigmata-2026-11-29.md`.

## For README.md (the Practice section)

*Aenigmata* (`aenigmata.html`) gives the riddles of Symphosius, a late antique poet who wrote a hundred
riddles of three hexameters each, nearly all on everyday things: the key, the chain, smoke, snow, the
mouse, the onion, the needle, the sponge, the mirror, the broom. Read the riddle, type the thing it
describes in Latin (macrons optional unless you ask for them), and ask for a letter or two if you are stuck.
Once a riddle is answered or shown you get the dictionary form, the English, a translation, and the lines
with every word linked to the lexicon. Progress (which riddles are solved or shown) stays on the device. The
text is that of Musisque Deoque, with the titles and variants of Migne's *Patrologia Latina* 7; the macrons
are ours, every one checked against the metre by `scripts/check_hexameter.py`, and where the metre shortens a vowel the dictionary has long (Symphosius's short final *o*: *pando*, *claudo*), the line is marked as it sounds and the note gives the dictionary's form. 44 of the hundred are in so far.

## Wants from the coordinator

- `PAGE_GAMES`' English line ("The riddles of Symphosius, three hexameters each, on everyday things: guess
  the word") is right as it stands.
- The other two games' placeholders make `test_practice_cards_are_one_per_record_with_kind_and_sources` fail
  in this branch for `verbum-deest.html` and `praelectio.html`; `aenigmata.html` passes it.
- `tests/fixtures/` is new in this branch (one file); nothing else outside my files was touched.
- The foot links of the gap games come from `page_game_links`; my page lists the other two games by hand,
  as the brief asks.

## After the checks (the coordinating session, 29 November 2026)

- An independent checker read all 44 riddles against both witnesses and scanned every line with a scanner
  of its own: the text and the scansion held; two errors (the translation of riddle 29, in the wrong
  person; the note on Migne's line in riddle 33), four smaller faults, and ten optional improvements
  were applied; *fūrtīvā* now has the long vowel the lexicon gives *fūrtum* and *fūrtim* (the metre cannot
  show it; Lewis & Short leaves it unmarked; de Vaan s.v. *fūr* reports the view that *furtum* was
  short): for Jack to rule. *mersa* stays short after the lexicon's *mersum*; no authority at hand marks it.
- A second checker played the page at phone size. Put right: the notes' Latin is set in italic as Latin
  (the asterisks of the data had been printed); the buttons and the macron keys stand directly under the
  field; a macron key replaces a selection; the list of riddles has two columns at 320 pixels; a riddle
  that was only shown is asked again when the rest are solved, and the page says when all are solved; the
  hint is *Indicium*, as in Verbum deest; the page's line of sources no longer names files and addresses
  (they are here, above). Left for Jack to judge: at 390 pixels most verses wrap onto a second line
  (the hanging indent shows it); a smaller face would keep more lines whole.

## The breve (30 November 2026)

Jack, on riddle 4 as the page showed it (*affero*, *Pando*, *claudo*, *Servo* with no mark): "Apices desunt
in verbis". The bare short vowels read as slips, since the note that explains them is shown only after the
answer. Offered the macrons back (with the note saying that the metre shortens), a breve, or a warning
under the riddle, he chose the breve: "mālō brevēs signīs indicātās". All 35 departures now carry one
(34 a final *-ŏ*, and *prŏfēcī* in riddle 16), in the lines, in `scansion`, and in the notes; the checker
reads a breve as the bare short vowel; the builder refuses a breve in a word that is not declared and a
declared word without one. The lexicon's face has the breve letters.
