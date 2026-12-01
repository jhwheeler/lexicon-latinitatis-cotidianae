#!/usr/bin/env python3
"""Run the unit tests, shared out among the machine's processors.

    python3 scripts/run_tests.py              every test, on every processor (eight at most)
    python3 scripts/run_tests.py -j 2         on two
    python3 scripts/run_tests.py -k picture   only the tests with "picture" in their name
    python3 scripts/run_tests.py -v           a line for each test as it ends
    python3 scripts/run_tests.py --times 15   and the fifteen slowest at the end

These are the tests of `python3 -m unittest discover -s tests`, which still works and gives the same
verdict, one test after another. Most of them build the whole site from a copy of the data in which
one thing was changed, and a build takes about half a minute, so one after another they take a long
time. Here each test runs in one of several processes:

- A test class with nothing of its own to set up once (no setUpClass, no setUpModule) is shared out
  test by test; a class or module that sets something up once stays together in one process.
- The tests that build most often are begun first, so that the longest is not the last to start. How
  often a test builds is read from its source: a guess, good enough to order by.
- A test module may have a function `prewarm`. It is called once, before the processes are started,
  so that what all of them need (the build of the untouched site) is made once and inherited, not
  made again in each. Where processes cannot be forked (Windows), each makes its own.

The exit status is 0 when every test passed.
"""
import argparse
import concurrent.futures
import inspect
import io
import multiprocessing
import os
from pathlib import Path
import re
import sys
import time
import unittest

ROOT = Path(__file__).resolve().parents[1]
TESTS = ROOT / 'tests'
BAD = ('FAIL', 'ERROR', 'UNEXPECTED SUCCESS')
# A process that is building holds about 0.7 GB, so no more than this many unless -j asks for them.
MOST = 8
# What a test calls when it builds the site or reads all the data: the more of these in its source,
# the sooner it is begun.
HEAVY = re.compile(r'\b(?:build_site|build|load_site|main)\(')


def flatten(suite):
    for item in suite:
        if isinstance(item, unittest.TestSuite):
            yield from flatten(item)
        else:
            yield item


def discover():
    sys.path.insert(0, str(TESTS))
    return list(flatten(unittest.defaultTestLoader.discover(str(TESTS), top_level_dir=str(TESTS))))


def kept_together(case):
    """Whether a test's class or module sets something up once for all its tests."""
    cls = type(case)
    module = sys.modules[cls.__module__]
    own = lambda name: getattr(cls, name).__func__ is not getattr(unittest.TestCase, name).__func__
    return own('setUpClass') or own('tearDownClass') or hasattr(module, 'setUpModule') or hasattr(module, 'tearDownModule')


def weight(case):
    try:
        return len(HEAVY.findall(inspect.getsource(getattr(case, case._testMethodName))))
    except (OSError, TypeError, AttributeError):
        return 0


def units(cases):
    """The tests in the groups they are run in: [(weight, [test id, ...])], the heaviest first."""
    groups, classes = [], {}
    for case in cases:
        if kept_together(case):
            name = f'{type(case).__module__}.{type(case).__qualname__}'
            if name not in classes:
                classes[name] = [0, []]
                groups.append(classes[name])
            classes[name][0] += weight(case)
            classes[name][1].append(case.id())
        else:
            groups.append([weight(case), [case.id()]])
    return sorted(groups, key=lambda group: -group[0])


class Result(unittest.TextTestResult):
    """A result that keeps each test's verdict and time, to be sent back to the first process."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rows = []

    def startTest(self, test):
        self._began = time.perf_counter()
        self._verdict = 'ok'
        # What a test prints is kept, and shown only if the test fails.
        self._printed = io.StringIO()
        self._streams = sys.stdout, sys.stderr
        sys.stdout = sys.stderr = self._printed
        super().startTest(test)

    def addError(self, test, err):
        super().addError(test, err)
        self._verdict = 'ERROR'
        # An error outside a test (in setUpClass, say) has no stopTest: it is reported here.
        if not isinstance(test, unittest.TestCase):
            self.rows.append((str(test), 'ERROR', 0.0, self.errors[-1][1]))

    def addFailure(self, test, err):
        super().addFailure(test, err)
        self._verdict = 'FAIL'

    def addSkip(self, test, reason):
        super().addSkip(test, reason)
        self._verdict = f'skipped: {reason}'

    def addExpectedFailure(self, test, err):
        super().addExpectedFailure(test, err)
        self._verdict = 'expected failure'

    def addUnexpectedSuccess(self, test):
        super().addUnexpectedSuccess(test)
        self._verdict = 'UNEXPECTED SUCCESS'

    def addSubTest(self, test, subtest, err):
        super().addSubTest(test, subtest, err)
        if err is not None:
            self._verdict = 'FAIL' if issubclass(err[0], test.failureException) else 'ERROR'

    def stopTest(self, test):
        super().stopTest(test)
        sys.stdout, sys.stderr = self._streams
        told = [text for case, text in self.failures + self.errors if case is test or getattr(case, 'test_case', None) is test]
        if told and self._printed.getvalue():
            told.append('What the test printed:\n' + self._printed.getvalue())
        self.rows.append((test.id(), self._verdict, time.perf_counter() - self._began, '\n'.join(told)))


def ready():
    """What a process does when it starts: where processes are not forked, it finds the tests itself."""
    if str(TESTS) not in sys.path:
        sys.path.insert(0, str(TESTS))


def run(ids):
    """Run these tests in this process: [(test id, verdict, seconds, what went wrong)]."""
    suite = unittest.defaultTestLoader.loadTestsFromNames(ids)
    result = Result(io.StringIO(), descriptions=False, verbosity=0)
    suite.run(result)
    return result.rows


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('-j', '--jobs', type=int, default=min(os.cpu_count() or 1, MOST), metavar='N', help=f'How many processes (default: one for each processor, {MOST} at most)')
    parser.add_argument('-k', dest='pattern', action='append', default=[], metavar='TEXT', help='Only the tests whose name contains this (may be given more than once)')
    parser.add_argument('-v', '--verbose', action='store_true', help='A line for each test as it ends')
    parser.add_argument('--times', type=int, default=0, metavar='N', help='List the N slowest tests at the end')
    args = parser.parse_args()
    began = time.perf_counter()
    cases = discover()
    # A module that could not be read comes back as a test that fails: it is run here and now, since
    # another process could not find it by name.
    broken = [case for case in cases if type(case).__module__ == 'unittest.loader']
    if broken:
        result = unittest.TextTestRunner(verbosity=2).run(unittest.TestSuite(broken))
        print(f'FAILED ({len(result.errors)} test file{"" if len(result.errors) == 1 else "s"} could not be read)')
        return 1
    if args.pattern:
        cases = [case for case in cases if any(text in case.id() for text in args.pattern)]
    if not cases:
        print('No tests found.', file=sys.stderr)
        return 1
    groups = units(cases)
    jobs = max(1, min(args.jobs, len(groups)))
    forked = 'fork' in multiprocessing.get_all_start_methods()
    context = multiprocessing.get_context('fork' if forked else None)
    if forked and jobs > 1:
        for name in sorted({type(case).__module__ for case in cases}):
            # Only worth it where the module's tests go to several processes.
            if hasattr(sys.modules[name], 'prewarm') and sum(1 for _, ids in groups if ids[0].startswith(name + '.')) > 1:
                sys.modules[name].prewarm()
    print(f'{len(cases)} test{"" if len(cases) == 1 else "s"} in {len(groups)} group{"" if len(groups) == 1 else "s"} on {jobs} process{"" if jobs == 1 else "es"}.', flush=True)
    rows = []
    with concurrent.futures.ProcessPoolExecutor(jobs, mp_context=context, initializer=ready) as pool:
        pending = {pool.submit(run, ids): ids for _, ids in groups}
        for future in concurrent.futures.as_completed(pending):
            try:
                done = future.result()
            except Exception as error:      # a process that died: its tests are failures, not silence
                done = [(name, 'ERROR', 0.0, f'The process running this test stopped: {error!r}') for name in pending[future]]
            rows.extend(done)
            for name, verdict, seconds, _ in done:
                if args.verbose or verdict in BAD:
                    print(f'{verdict:>5}  {seconds:6.1f}s  {name}', flush=True)
            # On a terminal, a count that is written over as it grows; in a log, nothing.
            if not args.verbose and sys.stdout.isatty():
                print(f'  {len(rows)} of {len(cases)}', end='\r', flush=True)
    bad = [row for row in rows if row[1] in BAD]
    for name, verdict, _, told in sorted(bad):
        print(f'\n{"=" * 70}\n{verdict}: {name}\n{"-" * 70}\n{told}')
    if args.times:
        print(f'\nThe {args.times} slowest:')
        for name, _, seconds, _ in sorted(rows, key=lambda row: -row[2])[:args.times]:
            print(f'{seconds:7.1f}s  {name}')
    skipped = sum(1 for row in rows if row[1].startswith('skipped'))
    # A group that failed before its tests began (in setUpClass) leaves tests that never ran: say so.
    ran = {row[0] for row in rows}
    unrun = sum(1 for case in cases if case.id() not in ran)
    work = sum(row[2] for row in rows)
    print(f'\nRan {len(cases) - unrun} test{"" if len(cases) - unrun == 1 else "s"} in {time.perf_counter() - began:.0f}s ({work:.0f}s of work on {jobs} process{"" if jobs == 1 else "es"}).')
    if bad or unrun > 0:
        print(f'FAILED ({len(bad)} failed{f", {unrun} not run" if unrun > 0 else ""}{f", {skipped} skipped" if skipped else ""})')
        return 1
    print('OK' + (f' ({skipped} skipped)' if skipped else ''))
    return 0


if __name__ == '__main__':
    sys.exit(main())
