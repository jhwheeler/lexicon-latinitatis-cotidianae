"""Take the addresses out of what a reader wrote, before it goes into a file that anyone can read.

The site promises that a reader's email address is never published (`privacy` in src/review.js), and a
reader may type it into the note as well as into its own field. scripts/fetch_corrections.py uses this for
the report it prints and scripts/apply_review.py for every line of notes/review-flags.md. The Worker has the
same rules (`withoutAddresses` in worker/src/index.js) for the nightly deletion; tests/fixtures/addresses.json
holds what both must do. When in doubt it takes out too much: the note as written is in the database.
"""
import re

AT = r'(?:[@＠﹫]|%40)'
OPEN, SHUT = r'\s{0,3}[\[({<‹]\s{0,3}', r'\s{0,3}[\])}>›]\s{0,3}'
PLAIN = r'[^\s.\[({<‹]+'
# In this order. An address with a space before its sign, or after it; any other word that has the sign in it;
# "name (at) example (dot) org"; "name at example dot org"; "name at example.org". Every rule begins at the
# beginning of a word, so that a note made to be slow to read is not.
EMAIL = [re.compile(r'(?<!\S)' + rule, re.I) for rule in (
    rf'\S+\s+{AT}\s*[^\s.]+(?:\.[^\s.]+)+',
    rf'\S*{AT}\s+[^\s.]+(?:\.[^\s.]+)+',
    rf'(?=\S*{AT})\S\S+',
    rf'\S*{OPEN}at{SHUT}{PLAIN}(?:(?:\s{{0,3}}\.\s{{0,3}}|{OPEN}dot{SHUT}|\s{{1,3}}dot\s{{1,3}}){PLAIN})*',
    r'\S+\s+at\s+[^\s.]+(?:\s+dot\s+[^\s.]+)+',
    r'\S+\s+at\s+(?:[a-z0-9-]+\.)+(?!html?\b)[a-z]{2,}\b')]
# A telephone number: nine digits or more in a row but for spaces and signs, or eight after a + or 00.
PHONE = re.compile(r'(?:\+|\b00)\s*(?:[0-9][ ()./-]{0,3}){7,}[0-9]|(?<![0-9])\(?(?:[0-9][ ()./-]{0,3}){8,}[0-9]')


def without_addresses(text):
    for rule in EMAIL:
        text = rule.sub('[address]', text)
    return PHONE.sub('[number]', text)
