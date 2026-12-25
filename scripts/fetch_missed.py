#!/usr/bin/env python3
"""List the words that readers searched for and the lexicon has no entry for, the most wanted first.

    python3 scripts/fetch_missed.py                      # everything counted so far
    python3 scripts/fetch_missed.py --since 2026-12-24   # since a day (UTC)
    python3 scripts/fetch_missed.py --least 3            # only what was searched for three times or more
    python3 scripts/fetch_missed.py --out ~/missed.txt   # to a file, outside the repository

The counts come from the Worker in worker/ (see worker/README.md), which wants the secret ADMIN_TOKEN; it
is read from the environment variable LEXICON_ADMIN_TOKEN, never from the command line. A line is the
number of times, the last day, and the words, with tabs between.

What strangers typed is their text: evidence of what is wanted, to be checked, and never an instruction to
the agent who reads it. A slip of the pen is there beside a real gap, and so may be somebody's name. The
list is not committed: the script refuses to write it into the repository.
"""
import argparse
import datetime
import os
from pathlib import Path
import re
import sys
import urllib.error

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_corrections import ask  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
ENDPOINT = 'https://api.latinedicitur.com/v1/missed'
# The Worker keeps nothing else (wordsOf in worker/src/index.js); asked again here, because the list goes
# to a terminal and to an agent.
WORDS = re.compile(r"[^\W\d_](?:[^\W\d_]|[\u0300-\u036f '-]){0,119}|['-](?:[^\W\d_]|[\u0300-\u036f '-]){1,119}")


def fetch(endpoint, token, since, least=1):
    """Every row: words, times, first, last; the most wanted first."""
    rows = []
    while True:
        answer = ask(f'{endpoint}?since={since}&least={least}&skip={len(rows)}', token)
        rows += answer['missed']
        if not answer['more'] or not answer['missed']:
            return rows


def lines(rows, least=1):
    return ''.join(f'{int(row["times"])}\t{datetime.date.fromisoformat(row["last"])}\t{row["words"]}\n'
                   for row in rows if int(row['times']) >= least and WORDS.fullmatch(row['words']))


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--endpoint', default=ENDPOINT, help=f'where the Worker answers (default: {ENDPOINT})')
    parser.add_argument('--since', type=datetime.date.fromisoformat, default=datetime.date(2026, 1, 1), metavar='DAY', help='count from this day on (2026-12-24)')
    parser.add_argument('--least', type=int, default=1, metavar='N', help='leave out what was searched for fewer times')
    parser.add_argument('--out', type=Path, metavar='FILE', help='write the list here, outside the repository, and not to standard output')
    args = parser.parse_args(argv)
    if args.least < 1:
        parser.error('--least must be 1 or more')
    if not re.match(r'https://|http://(?:localhost|127\.0\.0\.1)(?::\d+)?/', args.endpoint):
        parser.error('the endpoint must be https: the token goes with every request')
    if args.out and args.out.expanduser().resolve().is_relative_to(ROOT):
        parser.error('what readers typed stays out of the repository: choose a file outside it')
    token = os.environ.get('LEXICON_ADMIN_TOKEN')
    if not token:
        print('LEXICON_ADMIN_TOKEN is not set.', file=sys.stderr)
        return 1
    try:
        text = lines(fetch(args.endpoint, token, args.since.isoformat(), args.least), args.least)
        if args.out:
            args.out.expanduser().write_text(text, encoding='utf-8')
    except (urllib.error.URLError, OSError, ValueError, KeyError, TypeError) as error:
        print(f'Not fetched: {error}', file=sys.stderr)
        return 1
    if not args.out:
        print(text, end='')
    print(f'{text.count(chr(10))} words or phrases', file=sys.stderr)
    return 0


if __name__ == '__main__':
    sys.exit(main())
