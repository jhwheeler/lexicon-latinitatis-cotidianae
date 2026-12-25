# The older citations of Lewis & Short, 25 December 2026

> **Corrected the same day after two independent auditors had read this work** (the corrections are in `examples-2026-12-25.md`, "What the auditors found"). What was untrue here: evidence that was right had been removed without a word (`shirt`, `abridge`, `fir`, `secretary`), and is back; some right places had been changed (`tyrrhenian-sea`, `plait`, `channel-water`), or a wrong number left standing without the mark (`immigrant`, `instructions`, `policy`, `resign`); about 60 sections had been dropped to match the dictionary, and are back where the text confirms them. The auditor who read the lines whose words or place had changed puts the errors among them at about 1 to 3%, not the 0.5% of the sample below. The script had become looser in two ways that the test below could not see, and has been mended.

Jack asked for it: «Faciāmus … locōs veterēs ex Lewis & Short.» The pass of 23 December had checked only the evidence lines it had itself added (`quality-pass-2026-12-23.md`). This one takes the older lines, which `scripts/check_ls_citations.py` failed.

## Count

| | Lines marked | Pass | Fail | Name the article only |
| --- | --- | --- | --- | --- |
| Before | 17,276 | 14,525 | 2,510 | 241 |
| After the first batch | 17,276 | 15,888 | 1,058 | 330 |
| After the second | 16,811 | 16,470 | 9 | 332 |
| After the third (with the records others added that day) | 17,057 | 16,704 | 9 | 344 |

The lines marked are fewer because a line that was read in the author's text no longer bears the mark. The nine that are left stand in `citations-2026-12-25-left.tsv`, each with its reason.

## The 2,510 failures by what was wrong and what was done

| Lines | What was wrong | What was done |
| --- | --- | --- |
| 1,365 | The place is real but stands in the article of another word (*mē fugit* under *fugiō*, *cōpiae* under *cōpia*) | The line names the article, "s.v." |
| 485 | The script could not read the dictionary's way of citing, or ours | The script learnt it; the line is unchanged |
| 299 | The words, or the bare place, are not in the article so, but stand in the author at that place | Read in the text; the line keeps its place and words, and the mark is gone |
| 160 | A reference that differs from the dictionary's: a section it does not give, a letter, a page, "prol.", a wrong number, another form of the title | The reference is the dictionary's |
| 112 | A quotation that neither the article nor the edition has in those words | The words are the edition's, and the mark is gone |
| 53 | A chapter of the dictionary taken for a section (*Cic. Rosc. Am. 40* for 117), or a wrong place | The place is the edition's, with its words, and the mark is gone |
| 25 | A quotation that differs from the article's | The words are the article's |
| 2 | The place could not be confirmed for the word | One removed (Pliny under `babylon`, where Propertius stays), one replaced |
| 9 | | Left |

- **The first group** was found by searching the whole dictionary for the reference. An article was taken only if the quoted words stand beside the reference there, or, where the line gives a bare place, if the term's own word stands before it. The 112 bare places that passed only by the number, or by an article whose headword is not the term's, were read one by one, and 60 were not taken: another article cites the place for another word. They were read in the author instead.
- **"Read in the text"** means the Latin Library's texts in the local copy: the words were found in the book named, and the number of the section, chapter, or verse there agrees. Where that copy numbers only chapters (Caesar, Livy, Quintilian) and the dictionary gives the chapter only, the line now gives the chapter; where another article gives the section too, the section stays. Letters were found by book and section; the number of the letter was not checked where the copy does not give it.
- Quotations keep the edition's spelling, as the house rule has it (*adlectat*, *omnīs tēlās*).
- One reviewed record, `remember`, went back to draft: its quotation had followed the edition while bearing the dictionary's mark, and the mark is gone.
- No term's period or status was changed.

## Sense

- Of the 2,032 lines this pass had written or changed, 200 were drawn by lot (seed 25) and read in the article or the text. One cited a place for another use of the word (0.5%), below the 2% at which all must be read.
- The bare places, which only the article can judge, were read all the same (384 more). Eight in all were wrong and are put right. In `doctor`, `ghost`, `cheer-up`, `parliament`, and `steep` the place was right, but the first batch had named an article that cites it for another word; under `nun` this pass had put a wrong place for a right one; under `mile` and `monosyllable` the place shows another use of the word, and the line is gone (others stay).

## Chapters taken for sections

Lewis & Short often cites Cicero by the chapter alone, and a line that copied the number passed the check while a reader would look in the wrong section: *Cic. Brut. 79* is section 275. This was not among the failures; it showed when the places were read in the text.

- 289 passing lines have a number that the dictionary gives alone in a work that is cited by sections. For each, the dictionary's other citations, which give both numbers, show which sections the chapter holds; the words were then looked for in those sections.
- **131 lines** by the count of this pass (an auditor finds about 110 in the changes themselves) had the chapter and now have the section. The script knows the pairs (`SECTIONS_OF_CICERO`), so the lines keep the mark and pass.
- In 33 the chapter and the section are the same number or nearly, and in 85 nothing shows whether the number is a chapter. In 40 it is a chapter, but the words were not found, mostly because the copy lacks the work (*Univ., Quint.*) or the line has only a single word. These 40 are in `citations-2026-12-25-chapters.tsv`.
- Not looked at: the same thing in other authors.

## Not done: the examples

The script reads the evidence of the terms and the tables of senses, not the examples of the records (`phrases`), of which 1,833 bear the mark. Tried on them, against the articles of the record's terms, it passes 1,350, fails 396, and finds no reference to check in 87. They are of the same kind as the lines above (the article not named, a section the dictionary does not give) and want the same work.

## What the script has learnt

What a line must have is what it was: the author, the work, all the numbers in order, and the quoted words beside them. To see that the new rules did not loosen it, the last number of passing lines was made false by one, in the same sample of 2,500 lines: 78 of 2,450 still passed (3.2%, because the article also cites the next line or section), against 71 of 2,388 (3.0%) with the script as it was.

- The headword after "s.v." ends before a division of the article ("classis I B 2"), a colon, or a remark in brackets, and two articles may be named ("ōs and sublinō").
- *Dējiciō, conjiciō, trājiciō* are looked up under the dictionary's *deicio, conicio, traicio* too, and *carduus* under the misprinted key of its article.
- Letters quoted among Cicero's: "Cael. in Cic. Fam. 8.12.2" is "Cael. ap. Cic. Fam. 8, 12, 2".
- The dictionary's other names for a work (*Alcib., Epid., Quinct., Cons. ad Helv.*, and so on).
- What the XML has spoilt: a number, a "prol.", or a letter left outside the citation's element, a work taken for an author ("Cic. <author>Cat.</author> 3, 10, 25"), "id." after an author who has fallen out (a *de Oratore* given to Quintilian is Cicero's).
- Places that follow without a name: "Liv. 3, 26, 3; 5, 11, 5; 22, 51, 11".
- The dictionary leaves its headword out of a quotation: "res, Cic. de Or. 1, 16, 69" under *rusticus* is *rēs rūstica*. All the other words must stand together directly before the reference.
- Old spellings (*literas, convitium, epistola, intelligo*) and assimilation are no difference. Neither are the speakers between two lines of a dialogue.
- Stricter than before: where the mark stands before the quotation ("Cic. Rep. 1.16 (Lewis & Short): …"), the words are now checked too. Nine lines that had passed failed by this.

`tests/test_check_ls_citations.py` has these cases.
