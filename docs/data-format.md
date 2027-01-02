# Structured lexicon data

> Every grouped entry (this document) was converted to concept records, one per sense, with their own pages, notes, and rulings, by 9 November 2026: see [records.md](records.md). The catalog below still applies; the entry format and the history are kept for reference. Since 9 November the site is generated as many pages (a front page, a page per category, A–Z lists, a page per record and per Latin word) rather than one; the reasons below for generating before publication still hold.

## Architecture decision

The repository previously combined dictionary content, layout, CSS, and search in one manually maintained page. The source of truth is now topic JSON plus a page template; a small Python script produces the same kind of self-contained HTML as before.

Options considered:

- **Fetch JSON in the browser:** a small initial HTML file and no generation step, but the dictionary depends on JavaScript and successful loading of the data. Opening a downloaded HTML file directly also encounters browser restrictions on fetching local files. Search, empty states, and failure handling would need asynchronous initialization.
- **Generate HTML before publication (chosen):** separates content and presentation, keeps the full dictionary readable without JavaScript, preserves direct-file/offline use, and works with the existing branch-based GitHub Pages configuration. The tradeoff is committing a generated page alongside its source; CI checks that they agree.
- **Introduce a site framework or database:** potentially useful for a much larger application, but adds dependencies, configuration, and migration work without an immediate benefit for this lexicon.

JSON uses standard parsers, requires no third-party Python library, preserves Unicode, and can be consumed by other tools. YAML or TOML would require an additional parser for this builder; a custom compact format would require custom escaping and tooling. Pretty-printed JSON and one file per topic favor reviewable edits over minimal source-file bytes. The browser still receives a single generated page: this refactor improves authoring and data reuse, not page download size.

The existing rich explanatory prose is preserved in block-level HTML fragments. Entry identity, headings, evidence tags, category membership, and block structure are separate fields; entries are not stored as opaque whole HTML cards. Individual lemmas, grammatical information, definitions, and citations within the prose are not yet separate database records. Doing that reliably would require an editorial migration, especially because a grouped entry often covers several related words and qualifications.

References:

- [MDN: local-file restrictions on fetch](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors/CORSRequestNotHttp)
- [GitHub: publishing a Pages site from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Catalog

`data/catalog.json` has three fields:

- `version`: currently `1`.
- `categories`: ordered objects with `id`, `english`, `short` (a word or two of English, for the lists of topics), and `latin`. IDs are lowercase letters, digits, and hyphens, beginning with a letter. Each category has a matching `data/entries/<id>.json` file containing an array of entries.
- `filters`: the category IDs plus `all`, each exactly once, in the order of the contents and the category menu. `all` stands for the front page (the contents, and a search of every category); it is listed first.

Category headings, filter labels, per-category counts, and the hero entry total are generated. Dates and review notes are editorial text in `src/page.html`; rebuilding does not invent a new review date.

## Sense tables

`data/senses/<name>.json` holds the table of senses of one Latin word (Jack, 1 December 2026; the editorial rules are in [records.md](records.md), "Sense tables"). `<name>` is free: lower-case ASCII letters, digits, and hyphens (`deprehendo`, `incido-cado`). The word is found by `head` and `forms`.

```json
{
  "head": "dēprehendō",
  "forms": "dēprehendō (dēprendō), dēprehendere, dēprehendī, dēprehēnsum",
  "senses": [
    {
      "gloss": "catch (someone in the act), find out; take by surprise",
      "label": "chiefly post-Augustan",
      "construction": "<span lang=\"la\">in</span> + abl. (<span lang=\"la\">in adulteriō, in scelere</span>)",
      "ls": "II.A",
      "example": {"latin": "…", "english": "…", "source": "Liv. 22.33.1"},
      "concepts": ["catch-red-handed", "surprise"]
    }
  ],
  "other": [{"gloss": "overtake, equal, imitate (a parent)", "ls": "II.B.2", "note": "Statius only"}],
  "notes": ["The contracted forms <span lang=\"la\">dēprendō</span> and …"],
  "review": {"status": "draft", "date": "2026-12-01", "by": "Claude"}
}
```

- `head`, `forms`, and `senses` (at least one) are required; a sense needs `gloss`, and an other sense `gloss`. Everything else is optional.
- English prose that may quote Latin, marked `<span lang="la">…</span>` and validated as the records' comments are: the `gloss` of a sense and of an other sense, `label`, `construction`, an other sense's `note`, each line of `notes`, and the example's `source`, a citation in the form the records' examples use. Plain text without a span is fine; where a gloss is used as plain text (the page's description), its tags are taken out.
- Plain text, without markup: `ls`, and the example's `latin` and `english`. The example's Latin is linked word by word on the page, as the examples of the records are.
- `concepts`: ids of records; the builder refuses one that is not a record.
- `head` must be a word that has a page (`l/<word>.html`). Where a head has several words (`volō, velle` beside `volō, volāre`), the table belongs to the one whose dictionary form agrees with the first two items of `forms`, brackets left out; the builder refuses a table that fits none of them or more than one, and two tables for one word. A word whose records give no dictionary form (an adverb, a particle) takes the table of its head.
- `review` is as a record's; a table without it is shown as not yet reviewed.
- Unknown fields are refused. `scripts/consonantal_j.py` reads the tables' Latin, and `scripts/check_quantities.py` their heads.

## Quotations

`data/quotation-cards/` keeps readers' progress safe when a quotation is corrected (`ids.txt`, written by `scripts/quotation_ids.py`, and `gone.json`; see AGENTS.md, Quotations). `data/loci/` has the quotations (*Locī*): `index.json` and one `<slug>.json` for each collection. The files are exported from the editor's own files; put a new export in whole and never edit one here. `scripts/loci.py` checks them before anything else is built and refuses what does not fit.

- `index.json`: `groups`, in reading order, each with `latin`, `english`, and `collections` (`slug`, `title`, `rows`: the number of quotations, which must be right); and `occasions` (`id`, `latin`, `english`). A file that is not listed, and a collection without a line in `COLLECTIONS` in `scripts/loci.py` (its English name and its author), are refused.
- `<slug>.json`: `slug`, `title`, `rows`, an optional `child`, and `blocks`, in order:
  - `heading`: `level` (1 to 4) and `text`, Latin with an English gloss or not;
  - `prose`: `md`, a paragraph or a list in light Markdown (`**bold**`, `*italic*`, `[text](https://…)`, `\*` for an asterisk; all else is escaped). A paragraph `# …` alone is a heading of level 1;
  - `loci`: `columns`, `roles` (the index of the column of the `work`, the `locus`, the `latin`, the `use`, and the `child` mark; the last two may be null), and `rows`, each with an `id` unique in its collection, `cite` (the citation as it is printed), `cells`, and optionally `occ` (ids of occasions) and `rate` (1 to 3, how commonly the line can be used). A column that no role names is shown under the quotation with its name;
  - `table`: `columns` and `rows`, any other small table.

## Whole texts

`data/texts/<slug>.json` is a prayer, a psalm, a hymn, a poem, or a passage, entire (Jack, 28 December 2026, asking that «omnēs precēs et carmina» be in the lexicon, and agreeing that they stand apart and not in the entries). The files are exported from the editor's own (`tools/export_texts.py` in the latinitas repository) and are never edited here: a correction goes there, and a new export is put in whole. `scripts/texts.py` checks them, and draws `texts.html` and `texts/<slug>.html`.

- `slug`, the name of the file; `kind`: `prayer`, `psalm`, `hymn`, `poem`, or `passage`; `order`, its place; `title` in Latin; `author`; `citation`, in the form the entries use, since the author is known by it; `metre`; `english`, a title; `about`, a line or two for a reader; `glosses`, words explained in Latin.
- `lines`: `n` (its number as the editions count, or a psalm's verse), `text`, and where they hold `indent`, `stanza` (a gap before it), and `speaker`.
- `version` (prayers and psalms): the English, a line to each line, and `translation`, which says whose it is; the page prints it. Jack's choice (28 December 2026): the King James Version for Scripture, the Book of Common Prayer (1662) where it has the prayer, and for the rest our own in the manner of the King James Version. The psalms have the King James Version too, divided by the Vulgate's verses.
- `beside`: `{line: text}`, where the English and the Latin say different things (Jack, 28 December 2026: the King James Version is the default, and where the Latin needs an English of its own, both are shown and the difference is marked). It is an English made from the Latin, printed beneath and marked Latin: the Douay–Rheims in a psalm, our own in a prayer. Which verses differ enough is Claude's choice, for Jack to correct.
- `occasions`: ids of the occasions of `data/loci/index.json`. `concepts`: the entries that name it; their pages list it under "Whole texts".
- A short final *o* in verse is printed *ŏ*, as in the riddles. Other vowels that the verse makes long or short are printed as the verse has them, and the page says so.
- A quotation, or an example in an entry, that shares four consecutive words with a text of its author leads to it ("The whole text: …"), found by the builder. Nothing is linked by hand.
- The psalms are the Clementine Vulgate's. Jerome's version from the Hebrew is not here: its text is a modern edition's.

## Read a text

`reader.html` (`scripts/reader.py`, `src/reader.js`) reads a Latin text of the reader's own on his device: at a tap a word shows the words it may be of, the likeliest first, what each means, and the form it stands in. `assets/reader-data.js` (1.1 MB, 0.4 MB gzipped; saved when the service worker installs) is generated and has no source file: the heads, their stems and endings (the linker's), and their glosses. The form is read from the table on the word's own page. A form without macrons is offered with them, and one typed with macrons is held to them. The text is kept under `lexicon-reader` on the device and is never sent.

## Through the day

`data/day.json` has the moments of a day, from waking to bedtime (Jack, 28 December 2026: «optimē», to Claude's proposal). Each names the entries whose sentences are said then (`say`), its words (`words`), and the occasions of `data/loci/index.json` (`occasions`) whose quotations and whole texts belong to it. `scripts/day.py` draws `day.html` and `day/<id>.html`: under a word it puts the shortest example of the entry that has the word in it and can be said in a breath; of the quotations the eight most usable, no more than two of one author, those for small children first. The builder refuses an entry or an occasion that is not there, so an entry renamed or merged must be renamed here too. Look at the first term of an entry before naming it: *well-done* is the meat, and *well-done-praise* the praise.

## The words after Try

`data/try.json` has the words offered under the front page's search. `src/mine.js` takes three English ones and a Latin one from it at each opening; what kind of word belongs in it is said in AGENTS.md, "The front page".

- `first`: the four that stand in the page as it is built, three of `english` and then one of `latin`.
- `english`: each the headword of an entry, or one of its other English names (`also`), written as the link shows it.
- `latin`: each the first Latin word of an entry, with its macrons, one at least.

No word stands twice in a list, and no entry answers two of the words. The builder (`try_pool`) checks all of this, and that the search finds the entry first, and stops with a message that names the word. After a change run `python3 -m unittest tests.test_try` and `tests/front.browser.test.mjs`, which searches for every word.

## Entry example

This abbreviated example illustrates the shape; it is not an additional vocabulary entry:

```json
{
  "id": "entry-999",
  "english": "Doll",
  "latin": "pūpa, pūpae f.",
  "tags": ["Ancient Latin"],
  "keywords": "doll dolls",
  "blocks": [
    {
      "type": "list",
      "items": [
        {"html": "<strong lang=\"la\">pūpa, pūpae f.</strong> — doll."}
      ]
    },
    {
      "type": "sources",
      "summary": "Sources & evidence",
      "paragraphs": [
        "<a href=\"https://logeion.org/pupa\">Lewis &amp; Short: pupa</a>"
      ]
    }
  ]
}
```

Fields:

- `id`: globally unique, stable `entry-N` identifier. Choose an unused number; do not renumber existing entries when moving them between topics.
- `anchor` (optional): existing public HTML anchor, such as `daily-159` or `play-176`. Keep these when moving or editing entries so links continue working. `id` preserves the original `data-entry-id`; it does not silently introduce a new HTML anchor.
- `english`, `latin`: plain-text headings. The generator escapes these; retain macrons, genitives, and genders as appropriate.
- `tags`: evidence-label strings. The migration retains empty tag lists where the original card had none; this is not an attestation claim.
- `keywords` (optional): extra searchable text. The migration preserves the original search attributes, including historical full-text indexes, to avoid changing existing matches. New entries normally need only aliases absent from their displayed text: the browser searches entry text too. Cleaning up old redundant keywords can be a separate change.
- `blocks`: ordered content blocks. Source notes and examples keep their current placement and wording.

Block types:

- `list`: `items`, each with `html` and an optional `class: "note"`.
- `paragraph`: `html` and an optional `class: "source-note"`.
- `sources`: plain-text `summary` and a list of rich-text `paragraphs`.

Rich-text fragments retain existing inline emphasis, Latin language markers, and citation links. The builder checks balanced tags and supported markup, rejects script/event-handler markup and unsupported URL schemes, and validates local fragment targets after assembly. These are repository-authored fragments, not an interface for untrusted public submissions.

Unknown fields, unsupported block types, duplicate entry IDs or HTML anchors, unlisted topic files, invalid category paths, incomplete filters, and broken internal links fail the build. The generator has no runtime package dependencies and does not fetch sources from the internet.

## Workflow

1. Fetch current `main` and read `AGENTS.md`.
2. Edit the relevant topic JSON. Add a catalog category and filter only when necessary.
3. Keep attested words, later technical uses, and our working formations clearly distinguished; preserve citations and macrons. Write consonantal i as j (`python3 scripts/consonantal_j.py --list`, then `--write`; rules in `AGENTS.md`).
4. Run `python3 scripts/build.py` and `python3 -m unittest discover -s tests -v`.
5. Open the affected pages in a browser (the category page, the entry's page) and check the search.
6. Commit the sources only; the site is not kept in the repository (since 15 November 2026). Open a PR; on `main` the workflow `.github/workflows/pages.yml` builds the site and publishes it.

## Converting a hand-edited page

Until November 2026 `scripts/html_to_data.py` read a hand-edited lexicon page and wrote the catalog and the entries, for porting branches that still edited `index.html` directly (PRs #1 and #5 were ported this way, below). It was removed once every card was a record and the site was no longer one page; it remains in the repository's history.

## Migration verification

Against main commit `da9364bcb61a476709c96f44249bd1147c7039c5`:

- All 189 original cards have equivalent parsed DOM, including headings, evidence labels, body prose, source links, search attributes, category attributes, and existing anchors. Comparison ignores only insignificant inter-element whitespace and HTML entity serialization.
- All 13 categories and 14 filter buttons retain their order and labels.
- CSS and search JavaScript are unchanged byte-for-byte.
- 231 search queries (including every original English heading), all 14 filters, Clear, Escape, and the empty state match the original page in a DOM harness executing the actual search script.
- All 12 builder tests pass, and `--check` confirmed the committed output matched its sources (the output was committed until 15 November 2026).
- A real-browser layout check could not be run: the Chromium download returned an invalid archive. CSS is byte-identical, but DOM checks do not substitute for visual QA.
- No vocabulary corrections or additions are bundled with this structural migration.

The larger open vocabulary PR (#1) still edits the old page directly. When integrating that branch, migrate its intended content changes into the appropriate JSON files and regenerate; do not resolve it by replacing the generated page with the old HTML. Existing overlapping entry numbers will need fresh unique IDs. This PR does not alter or close #1.

PR #5 and the rebased PR #1 (`fabulae-vocab-rebased`) were later ported this way, each converted with `html_to_data.py` and merged entry by entry into the j-orthography data: #5's new cards became entry-194 and entry-195, and #1's 76 cards became entry-196 to entry-270 (its adze card was folded into entry-194).

## Etymologies: `data/etymologies/<letter>.json`

Where a word comes from, written once (Jack, 2 January 2027). `scripts/etymologies.py` reads it for the section "Etymology" on the word's page and for the questions of *Vērē an falsō?*. Each file is `{"version": 1, "words": […]}`, the words in alphabetical order under their first letter without its macron. A word:

- `word`: its head, as the lexicon writes it. Where a head is two words (*volō, velle* and *volō, volāre*), one entry for each, with `form`, which heads its part of the section.
- `type`: `inherited`, `borrowed`, `derived`, `compound`, `imitative`, `name`, `form` (only a form of another word), or `unknown`.
- `origin`: one or two short sentences for a reader without linguistics, in our own words. Latin in `*asterisks*` (a link where the lexicon has the word), another language in Roman letters or a reconstruction in `_underscores_`, Greek as it is.
- `stages`: the earlier forms of the word itself, oldest first, each with `lang` (`PIE`, `PIt`, or a language's name), `form`, and perhaps `gloss`. `root`: the Indo-European root, `form` and `gloss`. `cognates`: three to six, `lang`, `form`, and `gloss`, English first.
- `discussion`: up to three short sentences on what is difficult or disputed, and who holds what.
- `from`: what the word is made from or comes from. `kin`: words of the same root that it does not come from (a shared ending is not kinship). `not`: what it does not come from, though someone has said so. `disputed`: what scholars are divided about. A name stands in one list only, and those of `from`, `kin`, and `disputed` must be named in `origin` or `discussion`, so that the lists and the text cannot drift apart.
- `probable`: `true` where the sources give `from` as likely and no more.
- `sources`: citations: `de Vaan 616` is the printed page (twelve less than the page of the PDF), with the article in brackets if it is another word's.
- `ancient`: explanations by ancient authors: `quotation` (`varro/ll-v-21`, a row of `data/loci/`), `from` (the words he names, each of which must be in one of the lists), and `claim` (what he says, in English).

Notation: PIE with h₁ h₂ h₃, ḱ ǵ, kʷ gʷ, ʰ, r̥ l̥ m̥ n̥, and y and w for de Vaan's i̯ and u̯; Proto-Italic as de Vaan prints it.

**The verdict on an ancient explanation is never written.** It is right if everything he names is in `from`, wrong if everything is in `not`, partly right otherwise, and not asked if anything is `disputed`. Change the lists and the game follows. After an export of `data/loci/`, a row whose id has shifted is refused only if it is gone: read the questions of that place again.

De Vaan takes precedence over Lewis & Short. Where Wiktionary differs from him, `origin` gives his view and `discussion` the difference; where the question is open, the word goes under `disputed`.
