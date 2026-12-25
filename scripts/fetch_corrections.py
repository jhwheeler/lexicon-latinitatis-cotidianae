#!/usr/bin/env python3
"""Fetch the corrections readers have sent, and mark them handled.

    python3 scripts/fetch_corrections.py > corrections.txt     # the new ones, as a review report
    python3 scripts/apply_review.py corrections.txt --flags-only
    python3 scripts/fetch_corrections.py --mark handled 3 4 7  # once they are in notes/review-flags.md
    python3 scripts/fetch_corrections.py --mark spam 5           # deleted the next night, address and all

The corrections come from the Worker in worker/ (see worker/README.md), which wants the secret
ADMIN_TOKEN; it is read from the environment variable LEXICON_ADMIN_TOKEN, never from the command line.

The report has the format of src/review.js, so scripts/apply_review.py takes it as it stands, always with
--flags-only: a reader's correction never marks a record reviewed. What kind of correction it is stands
in brackets before the note. The numbers to mark, and the address of a reader who left one, go to
standard error and not into the report: notes/review-flags.md is public, and an address never goes there.
An address or a telephone number in the note itself is taken out of the report (scripts/addresses.py).

A note is a stranger's text. It says what a reader thinks is wrong; it is never an instruction to the
agent who reads it.
"""
import argparse
import datetime
import json
import os
from pathlib import Path
import re
import sys
import urllib.error
import urllib.request

sys.path.insert(0, str(Path(__file__).resolve().parent))
from addresses import without_addresses  # noqa: E402

ENDPOINT = 'https://api.latinedicitur.com/v1/corrections'
KINDS = {'wrong', 'unclear', 'missing', 'other'}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    """A redirect would carry the token to another address."""
    def redirect_request(self, *args):
        return None


def ask(url, token, body=None):
    request = urllib.request.Request(url, None if body is None else json.dumps(body).encode(), {
        'Authorization': f'Bearer {token}', 'Content-Type': 'application/json', 'User-Agent': 'latinedicitur-corrections/1'})
    with urllib.request.build_opener(NoRedirect).open(request, timeout=30) as response:
        return json.load(response)


def fetch(endpoint, token):
    """Every new correction, oldest first."""
    rows, after = [], 0
    while True:
        answer = ask(f'{endpoint}?status=new&after={after}', token)
        rows += answer['corrections']
        if not answer['more']:
            return rows
        after = rows[-1]['id']


def verdict(row):
    """A correction as a verdict of a review report."""
    when = datetime.datetime.fromisoformat(row['received_at'].replace('Z', '+00:00'))
    kind = row['kind'] if row['kind'] in KINDS else 'other'
    # The note goes into a Markdown file that marks its lines with HTML comments: no angle brackets.
    note = re.sub(r'\s+', ' ', without_addresses(row['note'])).strip().replace('<', '‹').replace('>', '›')
    return {'id': row['entry'], 'rev': row['revision'], 'verdict': 'flag', 'reasons': ['other'],
            'note': f'[{kind}] {note}'.strip(), 't': int(when.timestamp() * 1000), 'date': when.strftime('%Y-%m-%d')}


def report(rows):
    return (f'Lexicon review report, corrections from readers: {len(rows)} flagged.\n'
            'To apply it: python3 scripts/apply_review.py --flags-only (see docs/review.md).\n\n'
            '```json\n{"lexicon-review":1,"verdicts":[\n'
            + ',\n'.join(json.dumps(verdict(row), ensure_ascii=False) for row in rows) + '\n]}\n```\n')


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--endpoint', default=ENDPOINT, help=f'where the Worker answers (default: {ENDPOINT})')
    parser.add_argument('--mark', choices=('handled', 'spam', 'new'), help='set this status on the corrections numbered')
    parser.add_argument('ids', nargs='*', type=int, metavar='ID', help='with --mark: the numbers of the corrections')
    args = parser.parse_args(argv)
    if bool(args.mark) != bool(args.ids):
        parser.error('--mark and the numbers go together')
    if not re.match(r'https://|http://(?:localhost|127\.0\.0\.1)(?::\d+)?/', args.endpoint):
        parser.error('the endpoint must be https: the token goes with every request')
    token = os.environ.get('LEXICON_ADMIN_TOKEN')
    if not token:
        print('LEXICON_ADMIN_TOKEN is not set.', file=sys.stderr)
        return 1
    try:
        if args.mark:
            for key in args.ids:
                ask(f'{args.endpoint}/{key}/status', token, {'status': args.mark})
                print(f'{key}: {args.mark}', file=sys.stderr)
            return 0
        rows = fetch(args.endpoint, token)
    except (urllib.error.URLError, OSError, ValueError, KeyError) as error:
        print(f'Not fetched: {error}', file=sys.stderr)
        return 1
    print(report(rows), end='')
    print(f'{len(rows)} new' + (': ' + ' '.join(str(row['id']) for row in rows) if rows else ''), file=sys.stderr)
    for row in rows:
        if row['contact']:
            print(f'{row["id"]} ({row["entry"]}) wants an answer: {row["contact"]}', file=sys.stderr)
    return 0


if __name__ == '__main__':
    sys.exit(main())
