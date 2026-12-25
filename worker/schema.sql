-- The database of the corrections and the missed searches (Cloudflare D1, SQLite). Applying it twice does no harm.
CREATE TABLE IF NOT EXISTS corrections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  received_at TEXT NOT NULL,              -- UTC, ISO 8601, to the millisecond
  entry TEXT NOT NULL,                    -- the record's id
  revision TEXT NOT NULL,                 -- the record's revision, as the page showed it
  url TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('wrong', 'unclear', 'missing', 'other')),
  note TEXT NOT NULL DEFAULT '',
  contact TEXT NOT NULL DEFAULT '',
  lang TEXT NOT NULL CHECK (lang IN ('en', 'la')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'handled', 'spam')),
  handled_at TEXT,                        -- when it was first marked handled or spam; null while it is new
  cleared INTEGER NOT NULL DEFAULT 0      -- 1 once the reader's address is gone, CONTACT_KEPT days after that
);
CREATE INDEX IF NOT EXISTS corrections_by_status ON corrections (status, id);
CREATE INDEX IF NOT EXISTS corrections_by_entry ON corrections (entry, received_at);

-- What the lexicon lacks: the words of searches that found no entry, how many times on each day. Counts,
-- not requests: no row for a sender, no hour, and nothing that leads to one. Kept for a year (MISSED_KEPT).
CREATE TABLE IF NOT EXISTS missed (
  day TEXT NOT NULL,                      -- UTC, 2026-12-24
  words TEXT NOT NULL,                    -- lower case, 2 to 60 letters, spaces, apostrophes, and hyphens
  n INTEGER NOT NULL,
  PRIMARY KEY (day, words)
) WITHOUT ROWID;

-- How many corrections a sender has sent today, and, under another mark, how many missed searches. `who`
-- is a keyed hash that changes every day, never an address, and for IPv6 one of the /64 and one of the /48; '*' and 'missed *' count everyone together.
-- Nothing links it to a correction or to a search; the rows go the next day.
CREATE TABLE IF NOT EXISTS senders (
  day TEXT NOT NULL,
  who TEXT NOT NULL,
  n INTEGER NOT NULL,
  PRIMARY KEY (day, who)
) WITHOUT ROWID;
