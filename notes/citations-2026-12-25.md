# The older citations of Lewis & Short, 25 December 2026

Jack asked for it: «Faciāmus … locōs veterēs ex Lewis & Short.» The pass of 23 December had checked only the evidence lines it had itself added (`quality-pass-2026-12-23.md`). This one takes the older lines, which `scripts/check_ls_citations.py` failed.

## Count

| | Lines marked | Pass | Fail | Name the article only |
| --- | --- | --- | --- | --- |
| Before | 17,276 | 14,525 | 2,510 | 241 |
| After the first batch | 17,276 | 15,888 | 1,058 | 330 |

## First batch: the place stands in the article of another word

- **1,317 lines** in 886 files now name the article: "(Lewis & Short s.v. *fugiō*)" for *mē fugit*, "s.v. *cōpia*" for *cōpiae*, "s.v. *superus*" for *summus*. Each article was found by searching the whole dictionary for the reference, and taken only if the quoted words stand beside the reference there, or, where the line gives a bare place, if the term's own word stands before it. Seventy bare places that passed the search only by the number were read one by one, and 60 were not taken: another article cites the place for another word.
- The place and the words are unchanged, so no reviewed record went back to draft.

## What the script has learnt

- The headword after "s.v." ends before a division of the article ("classis I B 2"), a colon, or a remark in brackets, and two articles may be named ("ōs and sublinō").
- *Dējiciō, conjiciō, trājiciō* are looked up under the dictionary's *deicio, conicio, traicio* too, and *carduus* under the misprinted key of its article.
- "Cael. in Cic. Fam. 8.12.2" is the dictionary's "Cael. ap. Cic. Fam. 8, 12, 2".
- Stricter than before: where the mark stands before the quotation ("Cic. Rep. 1.16 (Lewis & Short): …"), the words are now checked too; they were not looked at. Nine lines that had passed failed by this.

`tests/test_check_ls_citations.py` has these cases.
