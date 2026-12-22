# Quality pass, 23 December 2026

The audit of 22 December listed what was thin, doubled, or inconsistent in the records; the editor asked for all of it to be put right. This note says, class by class, what was looked at, what was changed, and what was left. What is still open in class F is listed line by line in `quality-pass-2026-12-23-left.tsv`.

A change of form (an abbreviation, a link, a punctuation mark of our English) left a reviewed record reviewed. A change of substance sent it back to draft: 13 records. They are `apple`, `burrito`, and `coffee-pot` (class E); `perhaps`, `a-hundred-times`, `bay-sea`, `capture-catch`, `hundred`, `school`, `step`, `tap-screen`, and `undo` (class F); `pepper-relish` (class H).

## A. Form only

- **Candidates:** 381 citations in the audit's list.
- **Changed:** 2,229 citations in 1,408 files, more than the list, because for several works Lewis & Short's abbreviation was the rarer one here. About 72 remarks taken out of the source lines, and 119 doubled dictionary links removed. The abbreviations are now in `docs/records.md`.
- **Left:** four doubled links (`breakfast`, `duvet`, `probably`, `remember`), and nine source lines the script flags that are citations.

## B. Macrons

- **Candidates:** 64 slips.
- **Changed:** all of them, in 63 records, and about 20 more of the same kind found on the way (*chēmīa, ūncia, incōnstāns, immō, corrēctor*).

## C. Principal parts, genitives, and genders

- **Changed:** 151 terms in 144 records, from Lewis & Short.
- **Left:** words with no such forms (adverbs, impersonal verbs, *GPS*) and *Carpates*, whose declension was not established.

## D. One English for one quotation

- **Changed:** 671 sentences now have one translation wherever they stand (844 examples in 677 records); 92 longer and shorter quotations of one sentence were brought into line; 21 doubled examples inside one record were merged.
- **Left:** about 163 sentences whose place is written in two ways, nearly all with and without “(Lewis & Short)”.

## E. Periods and examples

- **Classical words used of modern things:** 394 candidates; 348 changed. They are `classical`, with both senses in the gloss and a comment that the use is modern. 46 were left as modern: the word is itself late (*nūntiātor, programma*), a scientific or proper name (*medūsa*), or a chance likeness (*eurus*, euro).
- **Plain made-up sentences on names of things:** 284 candidates; 198 removed from 181 records; 86 kept, because they show a verb or a construction. 69 of the records now have no example.
- Household games and the name *Theodōrus* were not touched, as ruled.

## F. Evidence

- **916 evidence lines without a place:** 668 have one now, 2 doubled lines were dropped, and 246 are left (among them 25 “Vatican lexicon” and 6 “Mir, morning routine”).
- **Terms with a period and no evidence line (624), and classical answers resting on a handbook alone (933):** 1,181 of them now cite Lewis & Short. A script proposed each place from the article, by the English of the record; the places were then checked again, as the next section says. They were not looked up in the authors. 214 terms and 162 answers are left. A word was left when the passage found was for another sense or for a word spelt alike, when the article gave no place, or when the phrase was not found in the dictionary at all. No period was changed among the words left.
- Places are as Lewis & Short prints them. A few were not usable, because the number printed does not exist in the work.

### The citations checked against the whole article

`scripts/check_ls_citations.py` looks up every evidence line marked “(Lewis & Short)” in the full article of its headword (or of the word after “s.v.”) and passes it only if the author, the work, and all the numbers stand there in that order, with the words beside them where the line quotes any. It resolves *id.* and *ib.*, and allows the chapter that our references leave out before a section. Terence, cited here by the line and there by act and scene, can be checked only for the play. `--since` and `--until` choose the lines added between two commits; it needs the Latinitas `refs/` folder.

- **Class F and the classical words of class E, 1,934 lines:** 1,702 passed as written, 231 failed, and one names the article only. Of the 231, 229 are corrected and 2 removed (*seorsum* under `aside`, *prūriēns* under `itch`; both stand again as before the pass). In most the place was real but stood in the article of another word, which the line now names; others lacked a letter, a page, or “prol.”, or had a wrong place.
- **Class C, 65 lines, 6 corrected; the twelve records of pull request 209, 22 lines, 4 corrected; classes G and H, 85 lines, 3 corrected.** The other failures there were ways of printing that the script did not know yet.
- **Sense:** 194 of the 1,939 passing lines were drawn by lot (seed 23) and read in the article. Ten cited a place for another sense or only for a form (5%). That is above the 2% allowed, so all the others were read too, in the extract around the place, and 57 more were changed: 67 in all (3.5%). So `exam` had cited a swarm of bees for *exāmen*, and `arrest` the atoms that catch hold of one another. Where a modern sense rests on a classical word, the place shows the classical sense that the comment names.
- **Not done:** the older lines of the lexicon, written before this pass. The script fails about 2,500 of all 17,241 lines, many because an older line does not say under which headword it stands or cites in another way. They have not been looked at.

## G. Findings of the sample, double entries, and narrow words

- **Substantive:** `its-too-early` now leads with *Nimis māne est* (ours), with Plautus's *Nimis paene māne est*, “it's almost too early”, after it. `youve-hit-a-sore-spot` no longer says that its phrase has no ancient source.
- **Structural:** the verbs of blaming moved from `responsible-to-blame` to `blame`; `mean-intend` keeps “intend”, and “on purpose” and “by accident” have records of their own; `catch-with-a-hook` is under `hook`, and `youre-stone` under `freeze-game`.
- **Double entries:** 17 merged, their old addresses kept: `measure-verb` into `measure`, `floor-storey` into `storey`, `water-pipe` into `pipe-plumbing`, `high-rise` into `skyscraper`, `whats-new` into `any-news`, `pole-stick` into `pole`, `upward` into `up`, `downward` into `down`, `barbershop` into `barbers-shop`, `linden` into `lime-tree`, `peel` into `peel-verb`, `water-spring` into `spring`, `stroke-caress` into `stroke`, `slope-hill` into `slope`, `furlough` into `leave-military`, `pharmacist` into `chemist`, `intend` into `mean-intend`.
- **Left for the editor:** `grab` / `grasp`, `dismantle` / `take-apart`, and `distribute` / `hand-out`, which overlap but were not on the audit's list.
- **Narrow words:** 21 on the list; *faciō* had been done. The other 20 now have a table of senses after Lewis & Short, as drafts: *ferō, petō, crēdō, referō, dūcō, lēgātus, dignus, mūnus, ferrum, sūmō, cēdō, orbis, dēferō, invītus, īnferus, condō, pateō, gignō, agitō, obstō*.

## H. Prose

- About 80 records: references to “the … entry” or “record” became references by headword, glosses with “here,” were rewritten, and the minor findings of the sample were put right (*ūnus* has its three genders and its genitive).
- **Left:** remarks that no reference work has a word for a thing, where they explain a coinage or a modern use.

## The editor's answers, 23 December 2026

1. *R. R., L. L., Matt., Marc., Luc.* stay as Lewis & Short has them.
2. *jejūnus, bajulus, ejulō* and their families lose the long mark before *j*, by the house rule: 35 places in 11 files. The ruling is `short-before-j`. De Vaan prints *bāiulus* and says only that it could go back to *\*bagjelos*; that this makes the vowel short is our reading of him. *jentāculum* and *jentāre* had a short *e* already.
3. *ardeliō* keeps its short *a*; no record had to change. The ruling is `ardelio`. Lewis & Short leaves the *a* unmarked, and derives the word from *ārdeō*; de Vaan does not have it. No source we hold derives it from Greek ἄρδαλος, so the ruling does not say so.
4. Late words used of modern things have their own period: of the 46 left in class E, 25 are now `post-classical` or `late`, and *praesidēns* is `classical` (Tac. A. 3.40), each with its place and the note that the use is modern. The others are not late words: names, scientific names, modern formations, and chance likenesses.
5. The other composed sentences on nouns were all judged by the rule of class E: 1,138 on nouns and 113 on words that are a noun and something else. 569 were removed from 455 records (`composed-sentences-removed-2026-12-23.tsv`), and 682 stay, because they show a verb, a phrase, or a construction. About 200 of the records now have no example.
6. The lines of the Vatican lexicon name its Italian headword, looked up in the list on the Vatican's site: 24 lines. One line was dropped: the list has *itinerum prōcūrātrīx* (s.v. *agenzia viaggi*) and not *itinerum prōcūrātor*. “Mir, morning routine” stands.
7. `take-apart` is merged into `dismantle` and `hand-out` into `distribute`, their addresses kept; `grab` and `grasp` stay two.

The same day the character of the examples became Theo in English again (76 sentences), an example about a café (`restaurant`) and one about school next year (`pupil`) were removed, and *Bis bīna* took the English title “How many, how often?”.
