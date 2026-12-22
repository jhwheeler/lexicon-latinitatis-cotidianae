-- The database of the corrections (Cloudflare D1, SQLite). Applying it twice does no harm.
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
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'handled', 'spam'))
);
CREATE INDEX IF NOT EXISTS corrections_by_status ON corrections (status, id);

-- How many corrections a sender has sent today. `who` is a keyed hash that changes every day, never an
-- address, and '*' counts everyone together. Nothing links it to a correction; the rows go the next day.
CREATE TABLE IF NOT EXISTS senders (
  day TEXT NOT NULL,
  who TEXT NOT NULL,
  n INTEGER NOT NULL,
  PRIMARY KEY (day, who)
) WITHOUT ROWID;
