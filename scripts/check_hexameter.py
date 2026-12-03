#!/usr/bin/env python3
"""Does a line of Latin, with its macrons, scan as a dactylic hexameter?

Written for the riddles of Symphosius (data/aenigmata.json, 29 November 2026), whose every line is
a hexameter, to prove the macrons written into them: a slip of quantity (a long vowel left unmarked,
a macron on a short one) almost always breaks the line. The checker takes the quantities the line
gives and nothing else:

- a vowel with a macron, and the diphthongs ae, au, oe, are long by nature; every other vowel is
  short by nature (so a missing macron is a short vowel, as the house writes it);
- a syllable is heavy if its vowel is long, or if two or more consonants follow it, in the word or
  across the space to the next word; a mute (p b t d c g f) followed by a liquid (l r) in the same
  word, or both at the start of the next word, makes it either;
- x and z count as two consonants; qu, and the consonantal j and v, as one; an intervocalic j inside
  a word makes the syllable before it heavy (major, ejus: the house writes no macron there); h does
  not count; ngu before a vowel and su in suāv-, suād-, suēsc- have a consonantal u;
- a final vowel, or vowel and m, is elided before a word that begins with a vowel or h;
- the last syllable of the line may be either.

The hexameter is five feet, each a dactyl (heavy light light) or a spondee (heavy heavy), and a
sixth of two syllables, the first heavy. In verse the metre decides (the house rule): where the metre
has a vowel short that the dictionary has long (the final -ō that later verse shortens: pando for
pandō), the line is written as it scans, and the riddle declares the departure under `scansion`
({"line", "word" as written, "dictionary", "why"}); the unit test checks that the line does not scan
with the dictionary's spelling. What no spelling can show is declared as a `licence` ({"line", "word",
"kind": "lengthening" | "hiatus", "why", and "syllable" where it is not the last}): a syllable
lengthened in arsis at the caesura may count either way, and a word under hiatus keeps its final vowel
from elision. (The kind "shortening" is still understood, for trying a line out.)

    python3 scripts/check_hexameter.py "Pando domōs clausās, iterum sed claudo patentēs;"
    python3 scripts/check_hexameter.py --data      # every line of data/aenigmata.json
"""
import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MACRON = '̄'
DIAERESIS = '̈'
VOWELS = set('aeiouy')
MUTES = set('pbtdcgf')
LIQUIDS = set('lr')
# The breve letters are short vowels marked as short: the house writes them where the metre shortens a vowel the
# dictionary has long (afferŏ for afferō; Jack, 30 November 2026). They scan as the bare vowel does.
WORD = re.compile(r"[A-Za-zĀāĒēĪīŌōŪūȲȳËëÏïĂăĔĕĬĭŎŏŬŭ]+")
MONOSYLLABLES = {'cui': [('ui', True)], 'huic': [('ui', True)]}   # cui, huic: one long syllable in verse


def letters(word):
    """[(letter, long, diaeresis)] in lower case."""
    out = []
    for ch in unicodedata.normalize('NFD', word):
        if ch == MACRON and out:
            out[-1] = (out[-1][0], True, out[-1][2])
        elif ch == DIAERESIS and out:
            out[-1] = (out[-1][0], out[-1][1], True)
        elif not unicodedata.combining(ch):
            out.append((ch.lower(), False, False))
    return out


def word_units(word):
    """The word as a list of units: ('V', nucleus, long) for a vowel or diphthong, ('C', letters,
    count) for a consonant (count 2 for x, z, and an intervocalic j), in order. h is dropped."""
    ls = letters(word)
    bare = ''.join(c for c, _, _ in ls)
    units, i = [], 0
    while i < len(ls):
        c, long_, dia = ls[i]
        nxt = ls[i + 1] if i + 1 < len(ls) else None
        if c == 'h':
            i += 1
            continue
        if c == 'q' and nxt and nxt[0] == 'u':
            units.append(('C', 'qu', 1))
            i += 2
            continue
        if c == 'u' and i > 0 and ls[i - 1][0] == 'g' and i > 1 and ls[i - 2][0] == 'n' and nxt and nxt[0] in VOWELS and not long_:
            units.append(('C', 'u', 1))
            i += 1
            continue
        if c == 'u' and i == 1 and ls[0][0] == 's' and re.match(r'su(āv|ād|ēsc)', unicodedata.normalize('NFC', word.lower())):
            units.append(('C', 'u', 1))
            i += 1
            continue
        if c in VOWELS:
            if nxt and not long_ and not nxt[1] and not nxt[2] and c + nxt[0] in ('ae', 'au', 'oe'):
                units.append(('V', c + nxt[0], True))
                i += 2
                continue
            units.append(('V', c, long_))
            i += 1
            continue
        if c == 'j':
            inner = i > 0 and units and units[-1][0] == 'V' and nxt and nxt[0] in VOWELS
            units.append(('C', 'j', 2 if inner else 1))
            i += 1
            continue
        units.append(('C', c, 2 if c in 'xz' else 1))
        i += 1
    return units, bare


def syllables(line, licences=()):
    """The line's syllables after elision: [(text, weight)] with weight 'H', 'L' or 'X' (either),
    or raises ValueError."""
    words = WORD.findall(line)
    if not words:
        raise ValueError('no words')
    lic, lic_syllable = {}, {}
    for item in licences:
        lic.setdefault(item['word'], set()).add(item['kind'])
        if item.get('syllable'):
            lic_syllable.setdefault(item['word'], set()).add(item['syllable'])
    parsed = []
    for w in words:
        key = unicodedata.normalize('NFC', w.lower())
        if key in MONOSYLLABLES:
            parsed.append((w, [('C', 'c' if key == 'cui' else 'h', 1), ('V', 'ui', True)] + ([('C', 'c', 1)] if key == 'huic' else [])))
            continue
        parsed.append((w, word_units(w)[0]))
    # elision: a final vowel (or vowel + m) before a word that begins with a vowel (h is dropped already)
    stream = []      # (unit, word index)
    for k, (w, units) in enumerate(parsed):
        units = list(units)
        if k + 1 < len(parsed) and 'hiatus' not in lic.get(w, ()):
            nxt = parsed[k + 1][1]
            if nxt and nxt[0][0] == 'V':
                if units and units[-1][0] == 'V':
                    units = units[:-1]
                elif len(units) >= 2 and units[-1] == ('C', 'm', 1) and units[-2][0] == 'V':
                    units = units[:-2]
        for u in units:
            stream.append((u, k))
    out, seen = [], {}
    positions = [i for i, (u, _) in enumerate(stream) if u[0] == 'V']
    for n, i in enumerate(positions):
        (_, nucleus, long_), k = stream[i]
        end = positions[n + 1] if n + 1 < len(positions) else len(stream)
        cons = [stream[j] for j in range(i + 1, end)]
        count = sum(u[2] for u, _ in cons)
        if long_:
            weight = 'H'
        elif count >= 2:
            weight = 'H'
            if count == 2 and len(cons) == 2 and cons[0][0][1] in MUTES and cons[1][0][1] in LIQUIDS:
                if cons[0][1] == cons[1][1]:      # both in one word: inside it, or at the start of the next
                    weight = 'X'
        else:
            weight = 'L'
        w = parsed[k][0]
        seen[k] = seen.get(k, 0) + 1
        last_of_word = not any(stream[j][1] == k for j in positions[n + 1:])
        if lic.get(w, set()) & {'lengthening', 'shortening'}:
            if (w in lic_syllable and seen[k] in lic_syllable[w]) or (w not in lic_syllable and last_of_word):
                weight = 'X'
        out.append((nucleus, weight, w))
    if not out:
        raise ValueError('no syllables')
    out[-1] = (out[-1][0], 'X', out[-1][2])
    return out


def scan(weights):
    """The feet (a list of 'D' and 'S') if the weights make a hexameter, else None."""
    def fits(w, want):
        return w == 'X' or w == want

    def go(i, feet):
        if len(feet) == 5:
            if len(weights) - i == 2 and fits(weights[i], 'H'):
                return feet + ['6']
            return None
        if i < len(weights) and fits(weights[i], 'H'):
            if i + 2 < len(weights) and fits(weights[i + 1], 'L') and fits(weights[i + 2], 'L'):
                r = go(i + 3, feet + ['D'])
                if r:
                    return r
            if i + 1 < len(weights) and fits(weights[i + 1], 'H'):
                r = go(i + 2, feet + ['S'])
                if r:
                    return r
        return None
    return go(0, [])


def check(line, licences=()):
    """(ok, message)."""
    try:
        syl = syllables(line, licences)
    except ValueError as e:
        return False, str(e)
    weights = [w for _, w, _ in syl]
    feet = scan(weights)
    pattern = ' '.join(f'{n}{"¯" if w == "H" else "˘" if w == "L" else "×"}' for n, w, _ in syl)
    if feet:
        return True, ''.join(feet[:5]) + ' | ' + pattern
    # where it fails: the longest start that makes whole feet
    def whole(i, nfeet, cut):
        if i == cut:
            return True
        if nfeet >= 5 or weights[i] not in 'HX':
            return False
        if i + 3 <= cut and weights[i + 1] in 'LX' and weights[i + 2] in 'LX' and whole(i + 3, nfeet + 1, cut):
            return True
        return i + 2 <= cut and weights[i + 1] in 'HX' and whole(i + 2, nfeet + 1, cut)
    best = max(cut for cut in range(len(weights) + 1) if whole(0, 0, cut))
    at = syl[best] if best < len(syl) else syl[-1]
    return False, f'does not scan after syllable {best} (at "{at[0]}" of {at[2]}): {pattern}'


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('line', nargs='?')
    parser.add_argument('--data', action='store_true', help='check every line of data/aenigmata.json')
    args = parser.parse_args()
    if args.line:
        ok, message = check(args.line)
        print(('scans: ' if ok else 'FAILS: ') + message)
        return 0 if ok else 1
    data = json.loads((ROOT / 'data/aenigmata.json').read_text(encoding='utf-8'))
    bad = 0
    for riddle in data['riddles']:
        for i, line in enumerate(riddle['lines'], 1):
            lic = [item for item in riddle.get('licence', []) if item['line'] == i]
            ok, message = check(line, lic)
            if not ok:
                bad += 1
                print(f'{riddle["n"]}.{i} {line}\n    {message}')
    print(f'{bad} lines fail' if bad else 'every line scans')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
