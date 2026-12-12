#!/usr/bin/env python3
"""Run the unit tests in shares, so that they finish sooner.

    python3 scripts/run_tests.py                  every test, in one process (as unittest discover does)
    python3 scripts/run_tests.py --jobs 2         every test, in two processes at once
    python3 scripts/run_tests.py --shard 3/8      the third of eight shares (what each CI job runs)

Most of the time goes to the tests that build the site from changed data, one build each. The
tests are sorted by name and dealt out in turn, so that tests of one kind, which stand together,
fall to different shares. Every test is in exactly one share.
"""
import argparse
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def tests_of(suite):
    for item in suite:
        if isinstance(item, unittest.TestSuite):
            yield from tests_of(item)
        else:
            yield item


def share(index, count):
    """The tests of share index (from 1) of count."""
    every = sorted(tests_of(unittest.defaultTestLoader.discover(str(ROOT / 'tests'))), key=lambda test: test.id())
    failed = [test.id() for test in every if test.__class__.__name__ == '_FailedTest']
    if failed:
        # A test file that cannot be imported must fail every share, not hide in one.
        raise SystemExit('Could not load: ' + ', '.join(failed))
    return unittest.TestSuite(every[index - 1::count])


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--shard', default='1/1', help='which share to run, as INDEX/COUNT (default 1/1: every test)')
    parser.add_argument('--jobs', type=int, default=1, help='run every test, in this many processes at once')
    parser.add_argument('-v', '--verbose', action='store_true')
    args = parser.parse_args()
    if args.jobs > 1:
        command = [sys.executable, __file__] + (['-v'] if args.verbose else [])
        running = [subprocess.Popen(command + ['--shard', f'{n}/{args.jobs}'], cwd=ROOT) for n in range(1, args.jobs + 1)]
        raise SystemExit(max(process.wait() for process in running))
    index, count = (int(part) for part in args.shard.split('/'))
    if not 1 <= index <= count:
        raise SystemExit(f'--shard {args.shard}: the index must be between 1 and the count')
    result = unittest.TextTestRunner(verbosity=2 if args.verbose else 1).run(share(index, count))
    raise SystemExit(0 if result.wasSuccessful() else 1)


if __name__ == '__main__':
    main()
