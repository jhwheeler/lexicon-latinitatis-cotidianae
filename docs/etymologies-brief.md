# Brief: drafting etymologies for a Latin lexicon

You draft the etymology of each word in one batch. You write ONE file of JSON and nothing else: never edit a repository. Someone else checks your draft against the sources, so accuracy and honest doubt matter more than polish.

## Your evidence
`<work>/dossiers/<batch>.json`: for each word its dictionary form(s), meanings, the base the builder guessed (`base`, may be wrong or empty), `devaan_pages` (printed pages where the word seems to occur; `headword: true` = probably its own article), the head of its Lewis & Short article(s), and Wiktionary's etymologies.

De Vaan, *Etymological Dictionary of Latin* (2008), is the leading authority. **Read the page as an image**, since the OCR destroys macrons, laryngeals, and Greek:
`<work>/page.sh 616` prints the path of a PNG of printed page 616; open it with the Read tool. An article may run on to the next page: read that too. Pages are alphabetical with a running head, so if the suggested pages are wrong, search the OCR (`grep -n` in `<latinitas>/refs/devaan-2008-etymological-dictionary-of-latin.txt`; printed page = form-feed count + 1 - 12) or step through by running heads. Derivatives and compounds stand under "Derivatives:" in the article of the base word. De Vaan leaves out most loanwords and later words; then use Lewis & Short and Wiktionary.

## What to write
`<work>/drafts/<batch>.json`: `{"words": [ … ]}`, one record for every word in the dossier, in its order:

```json
{"word": "terra", "type": "inherited",
 "origin": "“Dry land”: from the root of *torreō*, “dry, parch”.",
 "stages": [{"lang": "PIE", "form": "*ters-h₂-", "gloss": "dry land"}, {"lang": "PIt", "form": "*tersā-", "gloss": "earth"}],
 "root": {"form": "*ters-", "gloss": "dry out"},
 "cognates": [{"lang": "Old Irish", "form": "tír", "gloss": "territory"}],
 "discussion": ["The long vowel of the Irish word points to a different formation from the same root."],
 "kin": ["torreō"],
 "sources": ["de Vaan 616", "Wiktionary"]}
```

- `word`: exactly as in the dossier. If its `forms` are of two different words (*volō, velle* and *volō, volāre*), write one record for each and add `"form"` with the dictionary form it is about. Forms that only differ in gender or spelling are one word.
- `type`: `inherited`, `borrowed`, `derived` (made in Latin with an affix, or a form that became a word), `compound`, `imitative`, `name`, `form` (only a form or a saying of another word: then just `origin` and `from`), or `unknown`.
- `origin`: one or two short sentences (under about 160 characters) that a reader without linguistics understands. Latin in `*asterisks*` with full macrons and j for consonantal i, other languages and reconstructions in `_underscores_` (`_*ters-_`), Greek bare. Meanings in curly double quotes. Start with the plain fact: "From *lac*, “milk”…", "Inherited: the old word for the dog, like Greek κύων and English _hound_.", "From Greek ἐλαία.", "Unknown."
- `stages`: reconstructed or earlier forms of this very word, oldest first; `lang` is `PIE`, `PIt` (Proto-Italic), `Old Latin`, `Greek`, or a language's name. Only for inherited words and for loans (the source word). Give the form de Vaan gives. Leave it out for words made in Latin.
- `root`: the Indo-European root, if there is one and it is not simply the PIE stage again.
- `cognates`: three to six, the ones a reader learns most from: English first where there is a real English cognate (the modern word if it survives), then Greek, German or Gothic, Sanskrit, Slavic, Celtic, Italic. Language names in full ("Old Church Slavonic", "Gothic"). Only cognates that de Vaan or Wiktionary gives.
- `discussion`: none to three short sentences, for what an etymological dictionary discusses: a difficulty of sound or form, a rival explanation and who holds it, where de Vaan and Wiktionary or Lewis & Short differ. Name who says what. Leave it out if there is nothing to say.
- `from`: Latin or Greek words it is made from. `kin`: words of the same root it is not made from. `not`: an old explanation that is rejected. `disputed`: a word scholars are divided about. Dictionary headwords (verbs as *torreō*), each in one list only; those in `from`, `kin`, and `disputed` must be named in `origin` or `discussion`. Keep `kin` to one to three words worth knowing.
- `probable`: `true` where the sources call `from` likely and no more.
- `sources`: `de Vaan 616` (printed page; add the article if it is another word's: `de Vaan 616 (<span lang="la">terō</span>)`), `Lewis &amp; Short`, `Wiktionary`. Only what you actually used.

## Mistakes the first batches made
- `kin` is for words of the same **root**. A shared ending or pattern (*quam* beside *jam*, *noster* beside *vester*) is not kinship. Look at the word's own article in de Vaan before you list it: he may give it another origin.
- When de Vaan reports someone's argument, name that person ("Beekes doubts"), and do not give it to de Vaan.
- "may", "might be", "can be", and "probably" in the source stay as doubt in the record. Bracketed letters in a reconstruction (_*tu(H)_) stay too.
- Put in `not` only an explanation that someone has given, and say in `discussion` why it is excluded.
- Look for the modern English cognate behind the Old English and Gothic forms, also in the articles of related words.
- "Lewis & Short", never "Lewis and Short".
- Where a name in `from` or `kin` is one of two words spelled alike (*cum* "with" and *cum* "when"), say which in the text.
- De Vaan's verdicts and glosses creep in word for word. Put them differently.

## Rules
1. **Facts, never wording.** De Vaan is in copyright and Wiktionary has a share-alike licence. Write every sentence yourself; do not paraphrase sentence by sentence, and do not copy de Vaan's whole list of cognates.
2. De Vaan leads. Where Wiktionary differs in substance, give de Vaan's view in `origin` and the difference in `discussion`. Where they are really divided, say "Uncertain" and use `disputed`.
3. Never make doubt sound like certainty: de Vaan's "maybe", "probably", and question marks survive as "perhaps" and "probably". "Unknown." is a good answer. Nothing from memory that no source here has, except the modern English or German form of a cognate that a source gives in an older one.
4. Lewis & Short (1879) compares freely with Sanskrit and Greek and is often out of date. Trust it for derivation within Latin and for loans, not for roots.
5. Notation: PIE with h₁ h₂ h₃, ḱ ǵ, kʷ gʷ, ʰ, syllabic r̥ l̥ m̥ n̥, and **y and w** for de Vaan's i̯ and u̯; Proto-Italic as de Vaan prints it (j, w, χ). Every reconstruction has its asterisk. Accent marks only where the source has them.
6. Our English has the serial comma and no admiration ("fascinating", "the famous"). No dash before a punchline.
7. Nothing about how you worked inside the records.

When done, validate with `python3 <work>/validate.py <batch>` and correct what it reports. Your final message, under 200 words: how many records, the words you are unsure of and why, and the words where de Vaan and Wiktionary really disagree.
