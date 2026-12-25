# What the daily update of the saved lexicon costs, and why (25 December 2026)

A reader who keeps the whole lexicon on the device (`src/offline.js`) gets a new version of it about once a
day, quietly, on mobile data too. This note measures what that costs, says why, and sets out ways to make it
cheaper. Nothing of the behaviour was changed with it: whether the update stays as it is, is Jack's to say.

## Measured

Sites built in the worktrees on 25 December, each compared with the one before (a megabyte is a million bytes;
"pages" counts the changed and the new). All the bundles together were 20.1 MB at night and 21.2 MB in the afternoon.

| From, to | Pages | Bundles to fetch | MB |
|---|---|---|---|
| the same data, built again | 0 | 0 of 291 | 0 |
| offline, versiones-lexicon | 1,005 | 152 of 291 | 11.9 |
| versiones-lexicon, parva-lexicon | 237 | 130 of 291 | 10.3 |
| parva-lexicon, cotidiana | 2,246 | 281 of 291 | 19.9 |
| cotidiana, desiderata | 1,096 | 276 of 291 | 19.7 |
| desiderata, citationes | 1,203 | 258 of 291 | 18.5 |
| citationes, exempla | 2,994 | 281 of 296 | 20.3 |
| the whole day (offline, exempla) | 6,256 | 296 of 296 | 21.2 |

The device looks once in about 20 hours, so the last line is what one update after such a day costs, not the
sum of the lines above. On a day without changes it is the manifest alone, 15 kB.

## Why

**Not because of anything that every page shares.** That was the suspicion, and comparing the pages line by line
does not bear it out. Of 17,782 pages, 11,911 were the same to the byte after the day's work. No date, version,
count, or hashed address stands on the pages; the same data built again changes no bundle. Of the 5,871 old pages
that changed, one differed only in an attribute that no reader sees (`data-rev`, the hash of a record, which the
editor's review uses), and 70 only in numbers of the text (places in citations, "5 more"). So there is no cheap
fix of that kind to be had.

There are two causes:

1. **An edit shows on many pages.** A page whose own entry did not change still shows parts of others. The day's
   work touched 1,809 files in `data/concepts/` and 14 in `data/loci/`, and changed or added 6,256 pages. The new
   lines of authors changed the section "Quotations" on word pages (1,717 pages changed in that section alone);
   a corrected citation changed the entry's page and the pages of its words (654 word pages in "uses" alone); a new
   word changed the lines of related words, of other senses, and the links from other pages.
2. **The pages are shared out by a hash of their path**, some 60 to a bundle, so that a new page moves no other. So
   changes fall evenly over the bundles: with a thousand changed pages of `c/` and `l/`, a bundle has on the
   average four of them, and hardly any has none. One changed line then costs its bundle, about 70 kB. (The 1,005
   pages of the second line are 979 in `l/`, 26 in `loci/`, and none in `c/`, and so half of the bundles were spared.)

## Ways to send only what changed

The site is static files, so whatever is sent must be made by the builder, which must then know what was
published before (it would fetch the published `offline/` when it builds, or keep it between builds).

| Way | Requests | Bytes on the days above | Risk |
|---|---|---|---|
| A. Smaller bundles: four or eight times as many | up to 1,070 or 1,960 | 5.4 or 3.9 MB for 237 pages, but 19.5 or 18.8 for 2,994, and 23.3 or 25.4 for the whole day | Small in the code (a number), but the first saving grows from 21.2 to 23.5 or 26.5 MB, every device fetches all of it once, and the days that hurt cost as much as now, or more. |
| B. One file of the changed pages for each publication | 1 for each publication missed | 1.4 to 7.3 MB each; 11.5 for the whole day in one file, more as a chain of files | The device must unpack, change, and pack again nearly all its bundles, or keep the files beside them and look there first; a device that missed more publications than are kept needs the bundles. |
| C. For each changed bundle a file of the changed lines, from the version the device holds (`<name>.<old hash>.json.gz`) | as many as now, at most 296 | 1.2 MB for 1,005 pages, 1.4 for 2,246, 0.7 for 1,203, 3.1 for 2,994, about 6 for the whole day | The builder must keep the older versions and make the files for each of them: some 250 small files for a publication, so that ten days of many publications need a limit. On the device it proves itself: the patched text must have the hash that the manifest gives, and where the file is missing or the hash is wrong, the whole bundle is fetched as now. |

(Measured by comparing the pages line by line and compressing the result. The files of the last build were made
again while this was being measured, so the last two figures for C stand for slightly more pages than the table gives, 3,162 and 6,284.)

**C is what I would choose**, if the cost matters: between a twenty-fifth and three tenths of the bytes, no change in what is kept on
the device or in how a page is opened, and at worst the present behaviour. A is not worth it. The patches would be
made from the last version of each of the past seven days or so and from the most recent publications. It is a
new design with its own tests, not a small change; until then a limit above which the update asks first ("A newer version:
19 MB") would be the cheap remedy, if Jack wants one.

## Beside it: the core

The bundles are not the only cost. When the search data or any other file of the core changes, the service worker
fetches all of its 74 files again (20.3 MB, about 7.3 MB compressed as a host sends them), and it does so at the first visit
after **every** publication, not once a day, for every reader and not only for one who keeps the lexicon. On a day of many
publications that can come to more than the bundles. It was measured from the built files, not from the live host.
To fetch only the core files whose own content changed would need a hash for each in the worker, and copying the
others from the older cache; this too was left alone here.
