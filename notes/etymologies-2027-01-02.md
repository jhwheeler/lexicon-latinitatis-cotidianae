# Etymologies: the first words, and what the whole would take (2 January 2027)

Jack's request: go through every word, check every source (Wiktionary, de Vaan, Lewis & Short), and put the origin on the word's page, without a fold and not in the first place.

## Done

295 words (301 entries): the 240 commonest of `refs/latin-frequency.tsv` and the words Varro explains in the quotations. Each was drafted by one agent from the printed pages of de Vaan, Lewis & Short, and Wiktionary (`docs/etymologies-brief.md`), then compared with the same sources by another, whose corrections were applied: 26 errors and 111 lesser changes. They are drafts: Jack has not read them. 59 make questions in *Vērē an falsō?*; *via*, *hordeum*, and *prātum* are left out as disputed.

Varro's *arātrum* (from *arruere*) and *pānis* (from *pānus*) were left for later: the first needs his text read again, and on the second de Vaan and Wiktionary leave the question open. His quotation LL V 134 has *sariendō* in the editor's file, where the house writes *sāriendō*.

The commonest mistake was `kin` for words that share an ending and not a root. A batch of 40 took about 250,000 tokens to draft and half as many again and more to check.

## What each source has

Of the 11,290 Latin word pages (words counted without their macrons, so homographs are counted together):

| Source | Pages |
|---|---|
| Wiktionary, an etymology in the Latin section | 9,396 |
| Lewis & Short: a derivation, a Greek source, or a compound divided by a hyphen | 7,714 |
| de Vaan: the word occurs in the book, as a headword or a derivative (a rough count: the OCR hides some and adds others) | about 4,200 |
| At least one of the three | about 10,000 |
| None | about 1,300: sayings, forms of other words, modern names, and modern words |

The builder's word families add a base and an affix for about 4,600 words.

- Wiktionary's data: `https://kaikki.org/dictionary/Latin/kaikki.org-dictionary-Latin.jsonl` (1.25 GB, one entry to a line, `etymology_text`), made by Wiktextract from Wiktionary, CC BY-SA. Not in the repository.
- de Vaan and Lewis & Short: `refs/` of the latinitas repository. De Vaan's printed page is the PDF's page less twelve.

## Disagreements met

- *hordeum*: Wiktionary, from a root "bristle", with *horreō*; de Vaan, probably an old loanword.
- *via*: Wiktionary gives de Vaan's root "pursue" first, and that of *vehō* as the alternative he rejects.
- *prātum*: Wiktionary, from a root "bend", with *prāvus*; de Vaan, perhaps "allotted". The line follows de Vaan.

## Proposed order

1. The commonest thousand words, and every word with a root of its own: read in all three, one by one.
2. Derivatives and compounds: the base and the affix from the builder's families, compared with Wiktionary and Lewis & Short; read where they differ.
3. Loanwords: the source word from Lewis & Short and Wiktionary.
4. Modern words: what they were made from, and when.

Each batch is drafted, then read by a second reader against the sources, and the disagreements between de Vaan and Wiktionary are listed for Jack.
