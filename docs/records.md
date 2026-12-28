# Concept records, notes, and rulings

The lexicon has **one record per concept**: one sense of an English word, with every Latin form for it. The first 23 records (8 November 2026) were a pilot converted from four grouped entries; by 9 November every grouped topic card (`data/entries/`, see `data-format.md`) had been converted, batch by batch, into records that stay drafts until a person has read them. New words go in as records.

The builder renders each record as a page of its own at `c/<id>.html`; lists it, with its leading Latin, on its category's page (`k/<domain>.html`, and on the pages of any categories in `also_under`) and in `words.html`; indexes it for the search (`assets/search-data.js`); shows it on `rulings.html` under each ruling its notes cite; and lists it on the page of each Latin word it uses (`l/<word>.html`, below), which `latin.html` lists in turn. `how-we-decide.html` states the general rules and links to the rulings page, and back. `sitemap.xml` lists every page but those left at the addresses of replaced IDs (see `replaces`, below).

## A record: `data/concepts/<id>.json`

```json
{
  "id": "perhaps",
  "english": "perhaps",
  "pos": "adverb",
  "also": ["maybe", "perchance"],
  "domain": "sermo",
  "terms": [
    {"latin": "fortasse", "status": "recommended", "period": "classical", "gloss": "maybe, perhaps",
     "evidence": ["Cic. Div. Caec. 40: <span lang=\"la\">fortasse dīcēs</span>"],
     "comment": "The everyday word of Cicero’s prose, with the indicative.", "notes": ["short-e"]},
    {"latin": "forsan", "status": "alternative", "period": "classical", "register": "vōx plērumque poētica: Verg., Hor."}
  ],
  "phrases": [{"latin": "Fortasse pluet; paenulam indue.", "english": "Maybe it’ll rain; put your coat on.", "source": "composed"}],
  "notes": {"short-e": {"form": "fortasse", "claim": "short final e",
                         "against": "Lewis &amp; Short <span lang=\"la\">fortassē</span>, without evidence",
                         "html": "Catull. 85.1, … the fifth foot, <span lang=\"la\">-tasse re-</span>, is a dactyl. …",
                         "ruling": "fortasse"}},
  "related": ["entry-300"],
  "sources": ["<a href=\"https://logeion.org/fortasse\" rel=\"noopener noreferrer\" target=\"_blank\">Lewis &amp; Short: fortasse</a>"],
  "review": {"status": "draft", "date": "2026-11-08", "by": "Claude"},
  "replaces": ["entry-550"]
}
```

| Field | Required | Holds |
| --- | --- | --- |
| `id` | yes | a slug (`a-z`, digits, hyphens), the same as the file name; the page is `c/<id>.html` (old links to `index.html#c-<id>` lead there) |
| `english` | yes | the English headword, one sense |
| `sense` | no | a short disambiguation, shown after the headword (“the activity”) |
| `pos` | no | the headword’s part of speech, shown after it: `noun`, `verb`, `adjective`, `adverb`, `pronoun`, `preposition`, `conjunction`, `interjection`, `numeral`, `phrase`, or a list of them (`["verb", "noun"]`) |
| `also` | no | other English words that should find this concept in search |
| `domain` | yes | a category ID from `data/catalog.json`: the record's own category |
| `also_under` | no | other categories whose pages list the record too (soap is a kitchen record listed under the household); the search counts it in each |
| `wikidata` | no | the Wikidata item (`Q…`) for the sense |
| `audience` | no | `child` (default) or `adult` |
| `terms` | yes | the Latin forms; at least one `recommended` |
| `phrases` | no | examples: `latin`, `english`, and `source` (`composed`, or a citation in rich text) |
| `notes` | no | footnotes, by key: `html` (rich text); for a note on a form, `form`, `claim`, and optionally `against` (below); optionally `ruling` (an ID in `data/rulings.json`) |
| `related` | no | other concept IDs (or the ID of a grouped card, should one remain) |
| `sources` | yes | the lines of “Sources”, in rich text: citations only, each work once, no standing notes (see below); an empty list where there is nothing to cite |
| `review` | yes | `status` (`draft` or `reviewed`), `date` (YYYY-MM-DD), `by` |
| `replaces` | no | IDs and anchors of grouped entries, or IDs of records merged into this one or renamed, that this record absorbs; they stay valid links. For each that was a record's ID (the IDs and anchors of the old grouped cards end in a number and never had a page), the builder writes `c/<old id>.html`, a page marked noindex that leads to this record's page without needing scripts (a refresh, the canonical link, and a sentence with the link) and is listed nowhere; it refuses an ID that is still a record's or that two records claim |

A **term** has `latin` (lemma with genitive and gender, or principal parts), `status` (`recommended`, `alternative`, `avoid`), `period` (`classical`, `post-classical`, `late`, `medieval`, `renaissance`, `modern`, `ours`), and optionally `gloss` (English, if narrower than the headword), `grammar` (see below), `register` (rich text, in the house’s Latin labels), `evidence` (a list of citations in rich text: “Traupman 50”, “M-O s.v. swimming”, “Plin. NH 7.78”, with a quotation where it helps), `comment` (rich text), and `notes` (footnote keys).

`gloss`, `grammar`, and an example's `latin` and `english` are plain text: no tags and no entities (the builder refuses them, since they would be printed as written). Rich text follows the rules of `data-format.md`: `<strong lang="la">`, `<span lang="la">`, `<em>`, external `<a>` links; macrons and j as everywhere else.

### Coinages only where needed

A word or phrase we made ourselves (a term whose `period` is `ours`) belongs in the lexicon only when it is needed: when no author of any period has a word for the concept, or when a circumlocution has a really good reason (Jack, 13 November 2026). Otherwise the word is taken from earlier authors. They need not be classical, though the closer to Cicero the more weight, and the modern reference works count as sources (Traupman's *Conversational Latin*, Morgan–Owens, Levi–Bini, Andresian). In practice:

- **Look before marking a term `ours`.** Search the English in the reference works and the Latin in Lewis & Short (`scripts/lookup.py`). Several terms once marked ours had a source after all: *bēta rubra* is Mattioli's (in Morgan–Owens), *minūtātim concīdere* Apicius's, *lac acidum* Pliny's.
- **A coinage that says what an attested word says is not entered.** Under *shoelace*, our *vincula calceōrum* stood as the recommended term beside Cicero's *corrigia*; it was deleted and *corrigia* recommended.
- **An ordinary combination of attested words is not a coinage, and not a term.** *Crēta colōrāta* (coloured chalk), *pīsa viridia* (green peas), *grūs lūsōria* (a toy crane) go among the record's `phrases`, as examples with the source `composed`.
- **A coinage that is needed says why**, in its `comment`: what was searched and what was found wanting ("No reference work has a word for a phone's notification", "Traupman has only the adjective"). Follow "Saying that something is not attested" in [drafting.md](drafting.md).
- **Words the editor has ruled on stay** (*vestis nocturna*, *lūsōrium*), and their comments say "our choice", with the reason.
- **A classical word used of a modern thing keeps its period.** It is labelled `classical`, not `ours`: the gloss gives the classical sense and then the new one (*cubus*: "a cube: a building block"), the evidence is Lewis & Short's citations of the word, and the comment says what the word is classically and that its use here is modern, and ours. The editor ruled so for *mendum* and *ēmendāre* (14 November 2026) and for *aestimātor*, *statiō*, *sellula*, and *cubus* (Jack, 16 November 2026); *folliculus*, *alveolus*, *pertica*, and *ācroāma* were entered the same way that day. Other classical words stretched further (*ānsa* for a climbing hold, *cōdex* for code) are still marked ours: whether the ruling reaches them has not been asked.
- **So does a later word** (Jack, 23 December 2026: "Notanda, ita"). A post-classical or late word that the handbooks use of a modern thing (*programma*, *portārius*, *vorātrīna*) is labelled by its own period, with its place, and the comment says that the use is modern. What stays `modern` is a name (*medūsa*, *Sophia*), a zoologist's or an anatomist's name (*bombus*, *carpus*), a form made in modern times (*centimetrum*), and a chance likeness (*eurus*, euro).

The builder enforces one part of this: a record may not have a `recommended` term of period `ours` when it also has a `recommended` term of another period. It does not yet require a stated reason on every `ours` term. The pass of 13 November 2026 went through the 153 coinages that stood beside an attested term, and the editor ruled on the doubtful ones the next day (`notes/coinages-2026-11-13.md` lists each, with what was done and why); the records with no attested term at all were gone through on 15 November 2026, and the editor ruled on the doubtful ones on 16 November (`notes/coinages-2026-11-15-a.md`, `-b.md`).

### The answer answers the headword

A record's first recommended term is its answer: the page prints it first, and the practice cards ask the English headword and show it. So it must be the kind of word the headword is (Jack, 14 November 2026, after *mountain range*, a noun, was answered only by the verb phrase *perpetuīs jugīs tendere*, "stretch in an unbroken range", and looked broken):

- **A noun headword is answered by a noun, a verb by a verb, an adjective by an adjective**, wherever the sources have one that truly answers it: confirmed in Lewis & Short, or cited from Traupman or Morgan–Owens by page or headword. *Mountain range* is now *montēs perpetuī* (Traupman 205), with *jugum* beside it; the verb phrase, which is Pliny's, is an alternative with its own gloss.
- **Where Latin really says the thing with a verb** (*accountability* is *ratiōnem reddere*), the verb stays, and the record is honest about it: the gloss reads as the verbal phrase ("give an account"), and the comment says that Latin uses a verb here. The same holds for an adverb or a genitive that does an English adjective's work.
- **Where the headword is truthfully two parts of speech** (*balance*, *gallop*), `pos` lists both; put the other English wording in `also`.
- **Never make up a noun to make the card neat.** A word of the right kind that is rare, late, or technical may stay below the classical idiom when the comment says why.

`python3 scripts/answer_kinds.py` lists the records whose answer does not look like their headword's kind. It is a list to read, not a check: most of what it still reports are records of the second kind. The pass of 14 November 2026 is written up in `notes/answers-2026-11-14.md`.

### Sources are citations

A line of `sources` is a citation as a book would print it: the author, the work, the place (Jack, 13 November 2026). It does not say how the book was read or checked ("checked against the searchable text", "supplied PDF", "printed page numbers"): that belongs in the commit or the session notes, and the builder rejects it. A work is cited once in a record, with all its pages together and in order: `John C. Traupman, <em>Conversational Latin for Oral Proficiency</em>, pp. 211, 219, 294.` When a later pass adds a page, add it to that line; never add a second line for the same work. The builder rejects a repeated line and a second citation of Traupman.

**The standing notes are said once** (Jack, 15 November 2026: "We can just say it once"). Until then the same sentences stood under Sources in record after record: that quotations marked "Lewis & Short" are given as Lewis & Short cites them, that the example sentences marked "composed" are ours, that the quotations come from the Latinitas loci collections or were checked against the Perseus or Latin Library texts, how Graesse was read. They are notes on how to read the lexicon, not citations. What a reader needs of them stands in one place, the section "How to read the sources" of `src/how-we-decide.html` (`how-we-decide.html#sources`), and the builder draws one link to it under the sources of every entry that has any. So:

- Do not write such a sentence in a record.
- A citation joined to such a note keeps the citation: `Cicero, <em>De officiis</em> 1.124.`, not "Cicero, *De officiis* 1.124, checked against the Perseus Latin texts"; `J. G. Th. Graesse, <em>Orbis Latinus</em>, ed. F. Benedict (1909).`, not "…, read in the digitization at columbia.edu". A link to where a work can be read belongs below, not in each record.
- The builder refuses a record that carries one, and its message gives the line as it should stand or says to delete it. The sentences it knows are the patterns `STANDING_NOTES`, `CITED_WITH_A_NOTE`, and `READ_IN` beside `SOURCE_METHOD` in `scripts/build.py`; `without_standing_notes()` is the test. The three that stood in the most records (the Lewis & Short mark, "composed", Graesse's "read in the …") are refused in any wording (`STANDING_PHRASE`).
- What is true of one record only is not a standing note and may stand, as a sentence of its own: "Quintilian keeps his edition's spelling *adfectūs*", "No source has a word for a podcast". Better still, put it where it belongs: a mark on the example, a comment on the term.
- `sources` may be an empty list. A record whose only line was a standing note or a link to a working note has none left (8 on 16 November 2026, all of them words or descriptions of ours); its page then has no "Sources" and no link. A record with an attested term should not stay so: give it its dictionary line.

**The section on the site is short** (Jack, 16 November 2026: "cut it to the essentials"). It has four points and under 150 words, and a test holds it to that: what "Lewis & Short" after a quotation means, what "composed" means, how the reference works are cited, and where the other quotations were checked. Do not add to it what only an editor needs: that goes in "How the sources were read", below.

**The mark belongs on the quotation** (Jack, 16 November 2026: "do the pass: mark the quotation, delete the line"). A line such as "Cicero as Lewis & Short quotes him", "Plautus as cited by L&S", or "the other passages as Lewis & Short quotes them" says under Sources what belongs beside the quotation. Put "(Lewis & Short)" after the quotation itself and write no such line:

- in an example, at the end of its `source`: `Cic. Leg. 1.5 (Lewis &amp; Short)`;
- in a term's `evidence`, at the end of the line: `Hor. A. P. 159: <span lang="la">(puer) gestit paribus collūdere</span> (Lewis &amp; Short)`;
- where the quotation comes from the article of another word than the record's own, name it: `(Lewis &amp; Short s.v. <span lang="la">reclīnō</span>)`.

The mark says that the words and the reference are the dictionary's and were not checked against an edition. So it does not go on a quotation that was read in a text: one found in the loci collections, or a line of Plautus or Terence cited by the line of the play and not by Lewis & Short's act and scene. The builder refuses the line (`AS_LEWIS_AND_SHORT_QUOTES` in `scripts/build.py`), and `python3 scripts/standing_notes.py` lists it and fails, since no script can know which quotation is meant. A record may keep such a line until the editor has looked at it (`LEFT_FOR_THE_EDITOR` in the builder); none has since 22 December 2026.

**A source line does not cite our working notes** (Jack, 16 November 2026: "a public entry should not cite a working note: remove them"). No line of `sources` links to a file of this repository (`notes/`, `docs/`) or of the latinitas repository, or names one (`AGENTS.md`). If such a note names the published source a word was taken from, cite that source, after reading it; if it names none, there is nothing to cite. The builder refuses the line (`OUR_WORKING_NOTES`).

`notes/standing-notes-2026-11-15.md` lists each sentence that was taken out, with its count, what was left in the records on purpose, and what was done on 16 November 2026.

#### How the sources were read

This is the fuller account that stood on the site until 16 November 2026. It is for an editor who needs to know how a quotation or a citation came into a record; add to it when a new mark, edition, or digital text comes into use.

- **Quotations marked "Lewis & Short"** are given as Lewis & Short's dictionary cites them, with the dictionary's reference, in the house spelling (macrons, consonantal j). They have not been checked against a modern edition.
- **"Composed"** marks a sentence of ours. The descriptions and prompts marked as ours were likewise composed for conversation in a family, with a child.
- **Quotations with only an author's reference** were checked against a text of the author and are given in the house spelling; where that was not done, the record's own sources say so. Many come from the Latinitas loci collections (`loci-<author>.md` in the latinitas repository) and from two notes kept with them, on words of quantity and on suppletive verbs; each collection names the edition its quotations were checked against, or, for Vives, the transcription. Prayers come from the *Precēs* (`preces.md`), checked against the sources it names. The quotations that are not in Lewis & Short or in those collections were checked against the Perseus Latin texts (the Perseus Digital Library's *canonical-latinLit*, https://github.com/PerseusDL/canonical-latinLit) or the Latin Library texts (the CLTK's mirror, https://github.com/cltk/lat_text_latin_library), on 9, 11, and 12 November 2026. Which of the three a given quotation was checked against, and on which day, is in the history of its record (`git log -p data/concepts/<id>.json`): the records said so line by line until 15 November 2026.
- **Editions and numbering.** The Perseus texts are these editions: Plautus, Leo (1896), cited by his line numbers; Terence, the Oxford text (Kauer and Lindsay), read in the Latin Library and cited by its lines (Jack, 2 December 2026; until then Parry (1857), the Perseus text, which reads differently in places: *obsōnat* for *scortātur* at Ad. 117, *cui* for *quoi*). The Oxford text's spellings stand (*quoi*, *quom*), with its run-together *est* and *es* (*officiumst*, *homō's*), and its dropped final *s* is written out (*ejus* for *eiu'*). Every quotation with words was compared with it on 3 December 2026, and every bare place in Lewis & Short's act, scene, and line was found in it and given its line (`notes/follow-ups-2026-12-03.md`). The Latin Library's Adelphoe prints no line numbers: its lines are numbered as Sloman (1892) numbers them, which is Parry's number to 609 and one less from 618 on; Cicero's letters, Purser, with his sections; *De oratore*, Wilkins; the *Tusculans*, Pohlenz; *De officiis*, Miller; *De natura deorum*, Plasberg; the *Philippics*, Clark; Caesar, Rice Holmes (1914); Vergil, Greenough (1881); Horace, Fairclough (1929); Pliny's *Natural History*, Mayhoff (Teubner, 1906), read in the Perseus Digital Library, with his section numbers. Quintilian is cited by the numbering of the Perseus text. Some passages checked against the Latin Library's text take their section numbers from the Perseus text; the Latin Library's Terence follows the Oxford text. For the names of places, ancient passages that Lewis & Short does not quote were read in the Latin Library's texts (thelatinlibrary.com), in a local copy, and are cited by book and section. On 25 December 2026 the older quotations of Lewis & Short that the check failed were read in the same copy and in local copies of the Tesserae project's texts (https://github.com/cltk/lat_text_tesserae) and of Perseus.
- **The Vulgate.** Verses are quoted from the Clementine Vulgate, in its spelling, and cited by book, chapter, and verse. They were checked against the CrossWire *VulgClementine* text, through the scrollmapper *bible_databases* repository (https://github.com/scrollmapper/bible_databases; the text the loci collection of Vulgate quotations uses), and against Hetzenauer's edition; a few against the Clementine text at Bible Study Tools and the Latin Library's text. For the names of places the Vulgate was read in the Latin Library's text.
- **Publilius Syrus** is cited as the loci collection numbers him: by position under each initial letter in the Latin Library's text. From N onwards that numbering differs from Meyer's. "Ps.-Publ. Syr." marks lines from the later collections printed with him.
- **Abbreviations of works.** A work is cited under one abbreviation throughout, and where two had come into use it is Lewis & Short's (Jack, 2 December 2026): *Cic. Lael.* (not *Amic.*), *Ter. Heaut.* (not *Haut.*), *Publ. Syr.* (not *Publil.* or *Publil. Sent.*), *Cic. Q. Fr.* (not *Q. fr.*), *Verg. E.* (not *Ecl.*), and *Cic. Fl.* (not *Flacc.*). So too, the same day, *Cic. N. D.* (not *N.D.* or *ND*), *Sall. C.* and *Sall. J.* (not *Cat.*, *Jug.*), *Tac. A.* and *Tac. H.* (not *Ann.*, *Hist.*), *Ov. M.* (not *Met.*), *Ter. Ph.* (not *Phorm.*), and *Hor. A. P.* (not *Ars*, *AP*). Caesar is the exception, at Jack's word: *Caes. BG* and *Caes. BC*, as nearly every record already had them, not Lewis & Short's *B. G.* and *B. C.* The two passes brought 447 and 1,088 files into line. When another work turns up cited two ways, the same rule decides: on 23 December 2026 it gave *Plaut. Am.*, *As.*, *Ep.*, and *Pers.* (not *Amph.*, *Asin.*, *Epid.*, *Persa*), *Cato R. R.* (not *Agr.*), *Varr. R. R.* and *L. L.* (not *RR*, *LL*), *Suet. Caes.* and *Calig.* (not *Jul.*, *Cal.*), *Ov. A. A.*, *F.*, *H.*, *P.*, *R. Am.*, and *Tr.* (not *Ars*, *Fast.*, *Her.*, *Pont.*, *Rem.*, *Trist.*), *Cic. Quint.*, *Caecin.*, *Vat.*, *Part.*, *Par.*, *Ac.*, *Univ.*, *Marc.*, and *Agr.* (not *Quinct.*, *Caec.*, *Vatin.*, *Part. Or.*, *Parad.*, *Acad.*, *Tim.*, *Marcell.*, *Leg. Agr.*), *Tac. G.* (not *Germ.*), *Sen. Q. N.*, *Brev. Vit.*, and *Hippol.* (not *NQ* or *QN*, *Brev.*, *Phaedr.*), *Hor. C.*, *Ep.*, and *S.* (not *Carm.*, *Epist.*, *Serm.*), *Apul. M.* (not *Met.*), *Petr.* alone (not *Petr. Sat.*), *Nep. Pelop.* and *Iphicr.*, *Cod. Th.*, *Macr. S.*, and in the Vulgate *Matt.*, *Marc.*, *Luc.*, *Johan.*, *Exod.*, and *Isa.* (not *Mt.*, *Mc.*, *Lc.*, *Jo.*, *Ex.*, *Is.*). Lewis & Short cites Pliny's *Natural History* by number alone; it is *Plin. NH* throughout. Jack confirmed *R. R.*, *L. L.*, *Matt.*, and *Luc.* on 23 December 2026 ("Maneant"). The Vatican lexicon is cited by its Italian headword (*Vatican lexicon s.v. lavagna*), and "Mir, morning routine" stands without a place, as reported from the speaker (the same day). A reference without its author's name ("Ann. 12.4" in a comment that has just named Tacitus) was left as it stood.
- **The reference works.** Beside a word, Traupman's *Conversational Latin for Oral Proficiency* is cited by its printed page ("Traupman 103"), Morgan–Owens by headword ("M-O s.v. sieve"), with the authorities it cites, Levi and Bini by printed page ("Levi–Bini p. 23"), Andresian's *Vocabula Picta* by printed page ("Andresian p. 24"), and Graesse by headword ("Graesse, *Orbis Latinus* s.v."). Under Sources each work has one line, with all its pages.
- **Morgan–Owens** is the "old" *Adumbratio* at neolatinlexicon.org, read in the copy saved on 4 November 2026 (`refs/morgan-owens-adumbratio.txt` in the latinitas repository). The names of places are from its geographical section, with the authorities it cites.
- **Graesse's *Orbis Latinus*.** The names of places are taken from two editions: Benedict's of 1909, Latin–German, read in the digitisation at columbia.edu, and that of Dresden 1861, in its German–Latin index, read in the scan at archive.org. Where the 1909 edition could not be reached page by page, the 1861 edition stands alone; where a record cites both, the 1861 edition is cited only for what differs. Graesse's forms are post-classical unless Lewis & Short has them.
- **Links to a dictionary.** A link to a dictionary article supports the word it names. Where a record gives a modern expression built from such words, or a sentence of ours that uses them, the link documents the words, not the expression or the sentence; those are marked as ours. A word recorded for a modern or technical thing, in computing or climbing as anywhere else, is not thereby a settled technical standard.

### How a page shows a record

- A term whose period is `ours` is printed with an asterisk before it, on the record's page and in the word lists (Jack, 11 November 2026): the linguist's sign for an unattested form, chosen because it needs no colour and no icon to learn.
- The headword line is the English word in bold with its part of speech (`perhaps` *adverb*), then `sense` and `also`.
- Under it, **Other senses**: the other entries that answer to the same English headword, each a link with its leading Latin (Jack, 16 November 2026, on "charge", whose entry is the battery's: "it's as if you only charge batteries"). First the records with the same `english`, named by their `sense`; then the records that list the headword under `also`, named by the sense in brackets there ("charge (in battle)" under attack reads "in battle") or, when it is bare, as "see price". The builder works this out (`other_senses`); nothing is written in the records. So give a record a `sense` whenever its headword has more than one, and list a headword under `also` with its sense in brackets where the record covers one sense of it.
- The first recommended term is the answer: its headword is bold and links to the word's page, and its grammar line follows. The builder reads the grammar from the dictionary form: `caccabī m.` gives "noun, second declension" and `tītillāre` gives "verb, first conjugation". A term's own `grammar` overrides it, as in "verb, first conjugation, transitive". The term's `gloss` is shown only when it differs from the headword.
- **The forms of a word** stand on its page in a folded table, "Declension" or "Conjugation" (Jack, 28 December 2026: «Volō», to Claude's proposal; until then, by his ruling of 13 November, the lexicon printed none and linked to Wiktionary, which cannot be read without a connection). In the grammar of a one-word term that inflects, the words that name its declension or conjugation ("third declension", "first conjugation") are the link to the table, on the record's page and on the word's; there is no separate label. Where the grammar names neither ("noun", "verb", or none given), the word "declension" or "conjugation" is added and linked. Adverbs, particles, participles, sayings, forms of other words, and terms of several words have no such link; a one-word term that inflects but has no table links to Wiktionary, and every word page lists Wiktionary among its dictionaries.
  - `scripts/paradigms.py` makes the table by rule from the dictionary form, and gives none where the dictionary form does not say enough: no table is better than a wrong one. So the dictionary form must be complete and rightly marked. The words that keep no rule are written out there, with the lists of nouns in *-ium* and *-um*, of peoples (other names have no plural), and of verbs without an object, whose passive is only impersonal. The rules, those lists, and the layout are Claude's, for Jack to correct.
  - The tables give what is regular; not every form in them is found in an author. The perfect subjunctive has *-erīs, -erīmus, -erītis* and the future perfect *-eris, -erimus, -eritis*, as the house writes them.
  - `python3 scripts/paradigm_check.py` compares the tables with the words of the examples and the quotations: read it after changing a rule. On 28 December 2026 it compared 115,633 words; what it left was old spellings, enclitics, and forms the tables do not mean to give.
- The period and the evidence of the answer stand in the margin. So do the notes, each beside the line that cites it. On a phone they fold under that line.
- The other terms come next, under "Other words", each with its gloss, grammar, status, period, and evidence. They stand before the examples because the examples illustrate every term of the record, not only the first (Jack, 11 November 2026).
- Examples come last, each with its source. When a record has both quotations and composed sentences, a filter offers All, From authors, and Composed.
- The sources close the page: the lines of `sources` (without the lines that name the readers), then the review state, then one quiet link, "How to read the sources", to that section of How we decide, drawn only when the entry has sources to show. The practice cards and the search results have no such link.

## Latin word pages: `l/<word>.html`

Every Latin word that heads a one-word term (`caccabus` in `caccabus (cacabus), caccabī m.`) gets a page. It lists every record that uses the word, and the longer terms it appears in (`ōlla` in `ōlla ānsāta`, once `ōlla` has a term of its own). It also gives the words of its family (below, "Word families"), the notes on the word, the rulings whose `forms` include it, and the examples from the entries where it is the recommended word or that contain it. The page name drops macrons (`l/tyrocnestis.html`). Two words that differ only in macrons get `-2` and so on, in sorted order. A plain word is named before a one-word saying of it, so the word keeps the plain address and the saying takes the number (*sānē* at `l/sane.html`, *Sānē.* at `l/sane-2.html`; Jack, 22 November 2026, after a new saying, *Volō.*, had moved the page of *volō*). A new saying therefore never moves the page of a word.

### Every Latin word linked

Jack's request (13 November 2026): every word of the lexicon's Latin should lead to its entry. Wherever a term is shown, and in every example sentence on an entry's page and on a word's page, each word is a link to the page of the word it is a form of: *potest* to *possum*, *exīre* to *exeō*, *casā* to *casa*. A head of one word leads to its own page, as before. In a term the links are underlined in red like any link; in an example they are quiet (the class `tap` on the sentence: the same ink, underlined only under the pointer or the keyboard's focus), so that a page of examples is not a web of red lines. A word is never linked to the page it stands on. Latin quoted inside comments and notes is not linked, nor anything in the search results, the practice game, or the indexes.

How a word is found (`FormIndex` in `scripts/build.py`):

- **The forms.** The stems the search computes for each term (`search_stems`) with the endings of their class, a table of the commonest irregular forms (`IRREGULAR_FORMS`: the pronouns' cases, *domī*, *vim*, *dīc*) and of stems the dictionary form does not show (`IRREGULAR_STEMS`: *melior*, *optimus*, *stetī*), the other words a term gives (*ac* in `atque (ac)`), and three things tried when a word is not found as written: a question clipped of its *-ne* (*satin’*), an enclitic *-que*, *-ne*, or *-ve*, and the spellings of early Latin (*servos*, *vortit*, *optumus*).
- **Macrons decide.** Each stem keeps the marked spelling of the dictionary form it was cut from, and the endings are compared with their quantities: *mālus* is not *malus*, *ēst* is *edō* and *est* is *sum*, *cūra* is the noun and not the imperative *cūrā*. So a term's dictionary form must be complete and correctly marked for its forms to be found: a verb given without its perfect is not found in the perfect. A word that would be found only without its macrons is not linked; the report lists it, since a macron is then probably missing or wrong.
- **One word or none.** A form that could belong to several words is linked only when the choice is safe. Entries that are the same word are no ambiguity: a one-word saying yields to the word it is made of (*tacē* is *taceō*), an entry made of a form to the word that has the form (*est*, *illa*, *omnia*), an entry for a plural to its singular (*litterae*, *mōrēs*), an adjective to the adverb made from it when the adverb has an entry (*certē*, *minus*). Of words that really differ, the commonest is taken only if it is twenty times as frequent in `refs/latin-frequency.tsv` as each of the others (`LINK_RATIO`), never in place of a word that stands in the text in its own dictionary form (*eō* the verb, *vīs*, *amor*), and never a verb for its participle against a noun or adjective of the same form (*lāta*). Everything else is left unlinked: *canis*, *quod*, *quam*, *prīmum*. A wrong link is worse than none.

The builder prints the totals on every build. `python3 scripts/latin_unlinked.py` writes `notes/coverage/unlinked.md`: the words without an entry by likely lemma (the list for new records), the forms not reached although the word has an entry, the words found only without their macrons, the names, and the ambiguous forms. Run it after adding records.

### Sense tables

The lexicon runs English → Latin, so a Latin word's page used to show as its meaning only the glosses of the entries it happens to be filed under (*dēprehendō*: "catch (in the act)"). Jack's decision (1 December 2026): a Latin word may have a short table of its main senses, drawn from Lewis & Short and written in our own words; the senses left out are listed too, under "Other senses"; and notes useful to a reader are shown. The format is in [data-format.md](data-format.md), "Sense tables"; a table stands on the word's page in place of the line of glosses, with "After Lewis & Short" and the review state under it.

- **One to seven senses** (most words three to six), ordered as a learner needs them: the concrete, basic sense first, then the common extended ones. A table is a reader's summary of Lewis & Short, not a copy of it. A plain noun whose article is long only because it lists phrases (*aqua*, *equus*) may honestly have two or three senses; do not pad.
- **Keep** a sense that is classical and common: one of Lewis & Short's main divisions, or a subdivision with many citations from Cicero, Caesar, Livy, Terence, Plautus, Vergil, Horace, Ovid, Seneca, Pliny, or Quintilian. **Merge** divisions an English speaker would not tell apart ("Lit." and "Transf. of inanimate subjects" are usually one sense).
- **Other senses**: everything real that is not kept goes under `other`, each with a short gloss, its division, and a note of why it stands apart ("Statius only", "poetic", "late Latin", "legal", "rare"). Fixed phrases worth knowing (*aquā et ignī interdīcere*) may go there too. Leave out only grammatical remarks and bare lists of forms.
- **Label** a kept sense where Lewis & Short does (`poetic`, `post-Augustan`, `chiefly passive`, `comedy`, `legal`, `impersonal`), and only from what the article says or plainly shows by its citations.
- **Construction**, where it matters for using the word: `+ acc. and inf.`, `+ dat.`, `ut + subj.`, `in + abl.`.
- **Latin in the English** of a gloss, label, construction, note, or other sense is marked `<span lang="la">…</span>`, so that the display options reach it and it is set in italic.
- **Gloss**: short, plain modern English in our own words, not the dictionary's Victorian wording and not lifted from Wiktionary: two to five near-synonyms or a brief phrase, saying what kind of object where that fixes the sense ("catch (someone in the act)", "weigh out, pay (money)").
- **One example per sense**, from Lewis & Short's citations for that sense: a short one from Cicero, Caesar, Terence, Plautus, or Livy that shows the construction, by preference. The Latin is given as Lewis & Short prints it (complete enough to make sense, with no words added and none of its bracketed explanations kept; a fragment stays a fragment), in house macrons and j, with our own English, and the citation in the records' style (`Cic. Clu. 20`, `Caes. BC 1.24.4`, `Ter. And. 226`), marked "(Lewis &amp; Short)" as any quotation taken from its citations is. A good example of the sense from an ancient author that a record already has may be used instead, copied exactly as the record has it. Never an example from the readers, or one that is composed. Where there is no usable citation, there is no example.
- **`ls`**: the division or divisions the sense rests on, e.g. `II.A`.
- **`concepts`**: the records in which this word is a term answering this sense, not those where it stands only in an example.
- **Notes** are for a reader of the lexicon, written as the site writes: what helps someone use or recognise the word. A homograph and how to tell the two apart; a false friend (*comprehendō* is not everyday "understand"); a form shared with another verb (*cōnstitī* is also the perfect of *cōnsistō*); a participle that belongs elsewhere (*contentus* "satisfied" is from *contineō*); a quantity Lewis & Short leaves unmarked and what we write; a variant form (*dēprendō*). One or two sentences each, at most four; none is fine. A note never mentions how the table was made, the records, their ids, or our tools: what an editor should act on goes to the editor, not into the table.

A table is a draft until the editor has read it, as a record is; it is not yet in his review page (README, "To do").

## Word families

The page for *acrobat* gave *petaurista* and did not lead to *petaurum*, which the lexicon has under *trampoline* (Jack, 13 November 2026). A word's **family** is the other headwords of the lexicon made from the same root: *petaurum, petaurista, petauristārius*. The builder works the families out from the dictionary forms alone, with the stems the linker reads from them, and shows them in two places:

- on a Latin word's page, after "In this lexicon": a line "Same family:" with the words, each a link to its page, each with the English it is entered under: *petaurum* (trampoline), *petauristārius* (acrobat). A head that is two words (*volō, velle* and *volō, volāre*) has a line for each, named by its dictionary form;
- on a concept's page, under its answer: the family of that word, each with links to the concepts where it is entered (*acrobat* leads to *trampoline*). A word entered only on that page is not repeated, and of a large family the nearest eight are shown, with a link to the word's own page for the rest. "See also" stays as it is, at the foot of the entry; the labels tell the two lines apart.

A phrase has no family, a word is not listed in its own, and a word alone has no line. The words are in the order of nearness: those a word is made from or that are made from it, then theirs.

**A wrong family is worse than none**, as a wrong link is. Latin is full of look-alikes (*malus, mālum, mālus*; *os, ōs*; *populus, pōpulus*; *aurum, auris, aura*), so the method (`family_edges` and `join_families` in `scripts/build.py`) is narrow on purpose:

- **Stems are compared with their vowel lengths**, never folded: *populāris* is of *populus*, and *mālum* is no kin of *malus*.
- **A word B is joined to a word A** when a stem of B is a stem of A with a suffix of the list, or with a prefix of the list before it, or is A's supine stem in another kind of word (*cursus* from *currō, cursum*; the frequentative *cantō* from *canō, cantum*). The stems are a noun's or adjective's (from the genitive), a verb's present stem without its vowel (*am-, mon-, reg-, aud-*), and its supine stem (*amāt-, āct-*).
- **The suffixes** (`FAMILY_SUFFIXES`), each only on the kind of word it is mostly made from. On a noun: *-ārius, -ālis, -āris, -ōsus, -ulus/-olus, -iculus, -ista, -īnus, -eus, -āceus, -icus, -āticus, -īlis, -ānus, -iānus, -ēnsis, -ātus, -ētum, -īvus, -fer, -ger, -igāre*. On an adjective: *-ulus, -tūdō, -itia, -ēscere*, and the adverbs in *-ē, -iter, -er*. On either: *-ia, -ium, -tās*, the verbs in *-āre* and *-īre* (*cūrō* from *cūra*), *-icāre, -ificāre, -itus, -ātim*. On a present stem: *-bilis, -mentum, -men, -culum, -bulum, -āx, -āns/-ēns, -antia/-entia*, the gerundive, *-idus* and *-or* (of the second conjugation only), *-ulus, -ium, -ēla, -ilis, -uus, -ēscere, -itāre*. On a supine stem: *-tor, -trīx, -tiō, -tūra, -tōrius, -tīvus, -tilis, -tīcius, -turīre*. On a nominative: *-culus* (*jūsculum*).
- **The prefixes** (`FAMILY_PREFIXES`), each in its assimilated forms and only before the letters that form stands before: *ad-, con-, dē-, ex-, in-, ob-, per-, prae-, prō-, re-, sub-, trāns-, ab-, dis-, inter-, intrō-, circum-, sē-, super-, ante-, post-, praeter-, subter-*. A compound verb must be of the same conjugation as its simple verb, and where both give a supine the supines must agree too (*dēserō, dēsertum* is not from *serō, satum*). After a prefix the first vowel of a verb may be weakened (*faciō, cōnficiō, cōnfectum*; *caedō, occīdō*; *claudō, inclūdō*); a noun or adjective must stand as it is.
- **The root has at least three letters** (`FAMILY_MIN_ROOT`). A shorter root joins nothing, but it counts against another derivation: *redoleō* could be *re-* before *doleō* only if it could not also be *red-* before *oleō*.
- **A word the rules would derive from words of several families is joined to none**: *crēta* looks like the participle of *crēscō* and of *cernō*, and is neither.
- **A name is joined only to names** and a common word to common words: *Crētēnsis* is of *Crēta*, not of *crēta*.
- **One word under two heads is one word**: the same stem in the same declension or conjugation (*fīnēs* beside *fīnis*, *vincor* beside *vincō*), the same stem in two words entered under one concept (*cerva, cervus*), an adjective used as a noun under the same head (*amīcus*).

### `data/families.json`

What the method cannot see is kept by hand, each entry with a `note` of its authority (Lewis & Short's derivation, or de Vaan where Lewis & Short is silent). The builder refuses a word the lexicon does not have, an entry without a note, and a family joined by hand against a pair listed apart.

- `apart`: `{"words": [a, b], "note": …}`: two words never to be in one family (*calamitās* and *calamus*, *lātus*, wide, and *ferō, lātum*). The derivation of one from the other is not made, and no later join brings them together.
- `together`: `{"words": [a, b, …], "note": …}`: a family the method cannot see, because the form is irregular or the root too short (*absēns* with *absum*, *nōlō* and *mālō* with *volō*, *inimīcus* with *amīcus*, the compounds of *dō*).
- `homographs`: `{"word": head, "concepts": […], "note": …}`: the terms of these concepts are another word than the rest under the same head with the same forms (*jūs*, broth, beside *jūs*, law). The two are never joined, and a word made from *jūs* is joined to neither until a `together` says which.

A word is named by its head; where the head is several words, by the head and a concept it is entered under: `volō@fly`, `jūs@soup`.

The pairs and families in the file came out of reading every family the method proposed against Lewis & Short, and two seeded samples checked pair by pair (`notes/families-2026-11-15.md`). `python3 scripts/family_sample.py` draws such a sample again, with Lewis & Short's bracketed derivation beside each word; `--list` prints every family, `--ambiguous` the words left out because their bases are in several families, and `--word petaurista` one family with the derivations that made it. After adding many records, read the new families (`--list`, compared with the last run) before publishing: a new look-alike goes into `apart`.

The request is the editor's (13 and 15 November 2026); the method, the lists, the minimum, and the number of words a concept's page shows (`FAMILY_SHOWN`) are Claude's, for him to judge. Nearby concepts (acrobat, juggler, circus), which "See also" lists by hand, are a separate thing and still to do.

## Notes (footnotes)

Wherever a record departs from Lewis & Short or from one of its sources, a note says so, with the evidence. Terms and phrases cite notes by key; the builder numbers them in reading order and prints them beside the line that cites them (on a card, under it). Every note must be cited, and every cited key must exist. A note that applies a ruling names it, and the note links to the ruling.

A note on a form (a vowel length, a spelling) has a fixed shape, so that hundreds of them read alike and none opens with “Why *abc*, not *ābc*?” (Jack, 9 November 2026). The builder prints

> **fortasse**: short final e (Lewis & Short *fortassē*, without evidence). Catull. 85.1, … the fifth foot, *-tasse re-*, is a dactyl. Also Hor. S. 1.3.20, 1.6.98. De Vaan 236, s.v. *fors*: “short final vowel”.

from four fields:

- `form`: the form as we write it (rich text).
- `claim`: what we write, in a few words: `short final e`, `long o`, `short a, double c`, `long a before ns`. No full stop.
- `against` (optional): the authority we depart from and its form, with a word on why it fails if that is short: `Lewis &amp; Short <span lang="la">fortassē</span>, without evidence`; `Lewis &amp; Short leaves it unmarked`.
- `html`: the evidence only, in citation style: the passage and what it proves, the etymology, the dictionary and page. It doesn't repeat the claim. Latin in it is marked `<span lang="la">` and prints in italic.

A note on anything else (usage, a sense, a source's error) is plain `html`, written the same way: the point first, then the evidence. A ruling keeps the full argument; the note gives the reader what they need on the spot.

A note cites a ruling only when that ruling decides the form in question (`re-s` for *restō*, `lachmann` for *āctus*). It does not cite the general rule `macrons`: the entry would end "Ruling: Macrons are spelling.", which tells the reader nothing about the word (Jack, 16 November 2026, on *cīnctūra*: "this is unnecessary fluff"). The note's own sentence gives the reason.

The notes answer the reader who asks why we differ from a dictionary, and they let us trace a mistake to the decision that caused it.

## Rulings: `data/rulings.json`

A ruling is a recorded decision: a rule for many words (consonantal j, which authority settles a vowel), or a choice on one word where we depart from a dictionary or a source (*lutra*, *fortasse*). Each has `id`, `kind` (`orthography`, `quantity`, `usage`, `word`), `title`, `decision` and `html` (the reasons, with citations), `date` (YYYY-MM or YYYY-MM-DD), `by`, `status` (`current`, `provisional` until confirmed, `withdrawn`), and optionally `forms` and `history` (dated changes). `rulings.html` lists them by kind, with the records that cite each one; `how-we-decide.html` links to it.

Change a ruling by editing it and adding a `history` line; withdraw it rather than deleting it, so that its trace remains.

## Checks

`python3 scripts/build.py` validates records and rulings (fields, slugs, statuses, periods, no coinage of ours recommended beside an attested recommended term, notes cited and defined, rulings and related targets that exist, replaced entries that are really gone) and `data/families.json` (every word named is a word of the lexicon, every entry has its note), and checks every link between the generated pages. A renamed category keeps its old ID in `aliases` in `data/catalog.json`, so old links still land on it. `--check` also fails on a stale or leftover page in `c/` or `l/`, or a leftover font in `assets/fonts/`. `scripts/consonantal_j.py` covers records, rulings, and the tables of senses; `scripts/check_quantities.py` reads the head of each table beside the records' terms. The tests include records, notes, pages, and the rulings page.

## Converting a grouped entry

Batches of cards are converted with `scripts/convert_cards.py` from a spec in `notes/conversions/`; `docs/converting.md` gives the rules for splitting a card and filling the fields, and the checks the script makes. The converted records are drafts until a person has read them against the old card.
