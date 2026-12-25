# The Worker for readers' corrections and missed searches

A small Cloudflare Worker at api.latinedicitur.com that receives what a reader sends with the flag (*Notā*) on an entry or a practice card, so that no account is needed (Jack, 16 November 2026: "GitHub issues isn't going to work"; the Worker approved on 23 December 2026). It runs in the site owner's own Cloudflare account and keeps the corrections in his own D1 database. Since 24 December 2026 it also counts the words of searches that found no entry, as the list of what the lexicon lacks (Jack: "Quod ad quaesīta irrita pertinet, hoc quoque facere volō: age, quaesō"). Until `CORRECTIONS_ENDPOINT` in `scripts/build.py` is set, the site does not know of it; setting it turns on both.

- `src/index.js`: the whole Worker, one ES module with no dependencies and nothing to build; `schema.sql`: the database; `wrangler.jsonc`: the configuration; `test/`: the tests, under Node alone (`npm run test:worker` at the root of the repository).
- `POST /v1/corrections` takes `{entry, revision, url, kind, note, contact, lang, website}` as JSON. `kind` is `wrong`, `unclear`, `missing`, or `other`; `website` is the trap for machines and must be empty.
- `GET /v1/corrections?status=new` (200 at a time, `&after=<id>` for the next) and `POST /v1/corrections/<id>/status` with `{"status": "handled"}` (or `spam`, `new`) want the header `Authorization: Bearer <ADMIN_TOKEN>`. `scripts/fetch_corrections.py` uses both; see "Corrections from the form" in `docs/review.md`.

- `POST /v1/missed` takes `{words}` as JSON, and nothing else.
- `GET /v1/missed?since=2026-12-24` gives the words counted since that day (all of them without `since`), each with `times`, `first`, and `last`, the most wanted first (1,000 at a time, `&skip=<n>` for the next), and wants the same header. `&least=<n>` leaves out what was sent fewer times. `scripts/fetch_missed.py` uses it; see "Missed searches" in `docs/review.md`.

`GET /` and `GET /v1` say what routes there are; every other path answers 404, in JSON.

## Room for a public API

Jack means to build a public API for the dictionary on the same host (23 December 2026). Nothing of it is here yet, and the corrections leave room for it: every path has a version in front (`/v1/`), and the Worker is a table of routes (`ROUTES` in `src/index.js`), so that a route that only reads, such as `/v1/entries/:id` or `/v1/search`, is a line in the table and a handler of its own, and the code of the corrections is not touched. (`:id` in a path is a number so far; the id of a record will want a pattern of its own.) Which other origins a browser may ask from is said route by route (`cors`): the corrections stay closed to all but the site, while a public route that only reads may well want to be open to everyone (`Access-Control-Allow-Origin: *`), which must never be given to the corrections.

## What it keeps, and what it refuses

It keeps the entry and its revision, the page without its query, the kind, the note, the address if one was given, the language, the time, and when the correction was handled. It sets no cookie and asks no other service for anything. The same correction sent twice within a day (the answer was lost on the way) is stored once. What nobody can see in a note (control characters, zero-width signs, tag characters) is taken out, since a text for the agent who reads it could hide there.

**A reader's address is not kept for ever.** The nightly job deletes it 90 days after the correction was marked `handled`, from its own column and from the note (`withoutAddresses`, the same rules as `scripts/addresses.py`), and deletes every correction marked `spam` the night after. The 90 days are provisional, until Jack rules on them: `CONTACT_KEPT` in `src/index.js`, and `CONTACT_KEPT` in the site's `src/review.js`, which tells the reader; a test compares them. A correction that is never marked keeps its address, so mark each one when it is done with. To delete one sooner, or at its writer's request, mark it `spam`.

"Deleted" is said of the database as it stands. D1's Time Travel lets the owner of the account restore a state of the last 7 or 30 days, according to the plan, so what was deleted could be brought back by him for that long; nobody else can.

It does not keep an IP address: to hold one sender to 20 corrections a day (and everyone together to 500) it counts under a keyed hash of the address and the day, in a table that nothing links to the corrections, and deletes the marks of past days every night. One sender is one IPv4 address, or one /64 of IPv6, which is what a household has; a /48 of IPv6, which one customer of a hosting company can have, is held to 60. The counts are read before anything is written, and nothing is written for whoever is refused, so that the table never has more rows than the day's limits let in. Somebody with many networks could still use up the day: if that happens, put a rate-limiting rule of Cloudflare's on the host api.latinedicitur.com (Security, WAF, in the dashboard). Workers Logs is off on purpose, since its records can hold the address; use `npx wrangler@4 tail` to see errors as they happen.

Of a missed search it keeps a count, not the request: the words, the day, and how many times that day (the table `missed`). There is no row for a sender, no hour, and nothing that says who searched or what else was searched for. The counts are kept for a year: every night the ones whose day is more than 365 days past are deleted (`MISSED_KEPT` in `src/index.js`), by the same job that deletes the senders' marks. One sender is held to 60 a day (a /48 of IPv6 to 180, and everyone together to 3,000) in the same way as above, under a mark of its own, so that a sender's corrections and searches cannot be put together.

It refuses words that are not a word or a phrase: after they are put into lower case and their spaces and quotes made one kind, 2 to 60 characters, only Latin letters with their marks, spaces, apostrophes, and hyphens, with two letters at least. A digit, an @, a dot, or a slash means an address, a number, or something pasted by mistake. The site applies the same rule before it sends (`wordsOf`, the same function in `src/index.js` and in the site's `src/missed.js`; a test compares them). Somebody's name is made of letters too, and so is a private sentence, and either can be among the words: that is why the list is not public and is not committed, and why the site says so before it sends. The site is stricter than the Worker: it sends no search of more than five words, and only what the reader typed and finished (`src/missed.js`).

It refuses a correction that does not come from the site's own pages (CORS, and the `Origin` header), is not JSON, is longer than 8 KB, has a field it does not know or a value of the wrong kind or length, or fills the trap. The rules on origin, JSON, size, and unknown fields hold for a missed search too. `Origin` keeps other sites' pages out; a program can write any `Origin` it likes, and the daily limits are what holds it.

Turnstile, Cloudflare's check for machines, is used only if the secret `TURNSTILE_SECRET` is set. **Do not set it as things stand**: the form has no Turnstile box, so every correction would be refused, and the box would load a script from another site, which the site's rules forbid.

## What the deployment consists of

| | |
| --- | --- |
| Worker | `lexicon-corrections`, main module `worker/src/index.js`, uploaded as it is (`application/javascript+module`) |
| Compatibility date | `2026-12-17`, no flags |
| D1 database | `lexicon-corrections`, bound as `DB`; its tables from `worker/schema.sql` |
| Variable | `ALLOWED_ORIGINS` = `https://latinedicitur.com,https://www.latinedicitur.com` |
| Secrets | `ADMIN_TOKEN` (reads and marks the corrections, reads the missed searches), `IP_SALT` (the key of the senders' marks) |
| Address | the Custom Domain `api.latinedicitur.com`; no workers.dev address, no preview addresses |
| Cron trigger | `10 0 * * *` (deletes the marks of past days, the counts older than a year, spam, and readers' addresses 90 days after their corrections were handled) |
| Observability | logs and traces off |

## To deploy it

With Wrangler, on a computer with Node 22 or later, signed in to the Cloudflare account that has latinedicitur.com. Through the dashboard or the API the order is the same, with the values above.

1. In a checkout of this repository: `cd worker`, then `npx wrangler@4 login`.
2. Create the database: `npx wrangler@4 d1 create lexicon-corrections --jurisdiction eu` (the jurisdiction, which keeps the data in the European Union, can be chosen only now). If it offers to change the configuration, say no. Put the `database_id` it prints into `wrangler.jsonc`, in place of the zeros.
3. Make the tables: `npx wrangler@4 d1 execute lexicon-corrections --remote --file schema.sql`. Every statement is `IF NOT EXISTS`: on a database made before the missed searches, the same command adds their table and touches nothing else, and it must be run before the new Worker is deployed. It adds no column to a table that is there: a database made before 25 December 2026 (there was none) would want `ALTER TABLE corrections ADD COLUMN handled_at TEXT` and `… ADD COLUMN cleared INTEGER NOT NULL DEFAULT 0`.
4. Set the two secrets. If it asks whether to create the Worker, say yes. Neither belongs in a chat, a commit, or a file of the repository.
   - `openssl rand -hex 32` prints a token: save it in the password manager, then `npx wrangler@4 secret put ADMIN_TOKEN` and paste it.
   - `openssl rand -hex 32 | npx wrangler@4 secret put IP_SALT` (nobody needs to know this one).
5. Deploy: `npx wrangler@4 deploy`. This also makes the domain api.latinedicitur.com, with its DNS record and certificate, and the nightly deletion. The site's own DNS records are not touched.
6. Wait a few minutes for the certificate, then try it:
   - `curl -i https://api.latinedicitur.com/v1/corrections` answers 401 and `{"ok":false,"error":"token"}`;
   - the same for `/v1/missed`;
   - `curl -i -X OPTIONS -H 'Origin: https://latinedicitur.com' https://api.latinedicitur.com/v1/corrections` answers 204 with `Access-Control-Allow-Origin: https://latinedicitur.com`.
7. In the repository, set `CORRECTIONS_ENDPOINT = CORRECTIONS_API` in `scripts/build.py`, change the tests that say it is empty (`tests/test_build.py`; `EMPTY` in `tests/corrections.browser.test.mjs`; in `tests/missed.browser.test.mjs` the first test, and the address in `before`, which then stands in the built files as well), commit that with the `database_id`, and merge. Nothing on the site needs rewording: `privacy` in `src/review.js`, the form, and About's sentence on missed searches (marked `{{missed}}` in `src/page.html`) come with the endpoint, and so does Jack's "flag it: you don’t need an account", in the place of the sentence that says that a flag is kept on the device only. Read them once as a reader would, and see that they still say what the code does.
8. When the site is published, send a correction from an entry, then fetch it: `LEXICON_ADMIN_TOKEN` in the environment, `python3 scripts/fetch_corrections.py`. Type a word that is not there into the front page's search and press Enter; on a device that has not seen it before, the notice comes first and stands for ten seconds. Wait for the line that says that the words were sent, and see it with `python3 scripts/fetch_missed.py`.

If the account has no workers.dev subdomain, Cloudflare may ask for one to be chosen before it takes a Worker or its cron trigger; the Worker stays off it. Without the trigger the marks of past days, the old counts, and the readers' addresses would not be deleted, and the review page says that they are: do not go on without it.

To take it away, set `CORRECTIONS_ENDPOINT` back to `''` and publish; the corrections and the counts stay in the database, and the site has neither the form nor anything of the missed searches.
