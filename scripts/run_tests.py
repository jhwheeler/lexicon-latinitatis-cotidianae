#!/usr/bin/env python3
"""Run the unit tests in shares, so that they finish sooner.

    python3 scripts/run_tests.py                  every test, in one process (as unittest discover does)
    python3 scripts/run_tests.py --jobs 2         every test, in two processes at once (one for each processor)
    python3 scripts/run_tests.py --shard 3/8      the third of eight shares (what each CI job runs)

Most of the time goes to the tests that build the site from changed data, one build each. The
tests are sorted by name and dealt out in turn, so that tests of one kind, which stand together,
fall to different shares. Every test is in exactly one share.
"""
import argparse
import os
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
    verbosity = 2 if args.verbose else 1
    if args.jobs > 1:
        # The two builds that many tests share are made once, here, and every process begins with them.
        shares = [share(n, args.jobs) for n in range(1, args.jobs + 1)]
        sys.modules['test_build'].prewarm()
        children = []
        for suite in shares:
            child = os.fork()
            if child == 0:
                os._exit(0 if unittest.TextTestRunner(verbosity=verbosity).run(suite).wasSuccessful() else 1)
            children.append(child)
        raise SystemExit(max(os.waitstatus_to_exitcode(os.waitpid(child, 0)[1]) for child in children))
    index, count = (int(part) for part in args.shard.split('/'))
    if not 1 <= index <= count:
        raise SystemExit(f'--shard {args.shard}: the index must be between 1 and the count')
    result = unittest.TextTestRunner(verbosity=verbosity).run(share(index, count))
    raise SystemExit(0 if result.wasSuccessful() else 1)


if __name__ == '__main__':
    main()
