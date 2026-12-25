"""Run with python3 -m unittest discover -s tests -v."""
import contextlib
import http.server
import importlib.util
import io
import json
import os
from pathlib import Path
import tempfile
import threading
import unittest
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('fetch_missed', ROOT / 'scripts/fetch_missed.py')
missed = importlib.util.module_from_spec(spec)
spec.loader.exec_module(missed)


def row(words, times):
    return {'words': words, 'times': times, 'first': '2026-12-24', 'last': '2026-12-25'}


class Worker(http.server.BaseHTTPRequestHandler):
    """A stand-in for the Worker: two pages of counts."""
    asked = []

    def do_GET(self):
        self.asked.append(self.path)
        allowed = self.headers['Authorization'] == 'Bearer secret'
        first = self.path.endswith('skip=0')
        rows = [row('hot-water bottle', 3), row("cat's cradle", 2)] if first else [row('perendinō', 1), row('x\n1\t\x1b[2J', 1)]
        self.send_response(200 if allowed else 401)
        self.end_headers()
        self.wfile.write(json.dumps({'ok': allowed, 'missed': rows, 'more': first} if allowed else {'ok': False}).encode())

    def log_message(self, *args):
        pass


class FetchMissedTests(unittest.TestCase):
    def run_script(self, *args, token='secret'):
        server = http.server.HTTPServer(('127.0.0.1', 0), Worker)
        Worker.asked = []
        threading.Thread(target=server.serve_forever, daemon=True).start()
        out, err = io.StringIO(), io.StringIO()
        try:
            with mock.patch.dict(os.environ, {'LEXICON_ADMIN_TOKEN': token, 'no_proxy': '127.0.0.1'}), \
                    contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                code = missed.main(['--endpoint', f'http://127.0.0.1:{server.server_port}/v1/missed', *args])
        finally:
            server.shutdown()
            server.server_close()
        return code, out.getvalue(), err.getvalue()

    def test_a_plain_list_by_count_with_nothing_but_words(self):
        code, out, err = self.run_script('--since', '2026-12-24')
        self.assertEqual(code, 0)
        self.assertEqual(Worker.asked, ['/v1/missed?since=2026-12-24&least=1&skip=0', '/v1/missed?since=2026-12-24&least=1&skip=2'])
        self.assertEqual(out, "3\t2026-12-25\thot-water bottle\n2\t2026-12-25\tcat's cradle\n1\t2026-12-25\tperendinō\n")
        self.assertIn('3 words', err)
        self.assertEqual(self.run_script('--least', '3')[1], '3\t2026-12-25\thot-water bottle\n')
        self.assertIn('&least=3&', Worker.asked[0], 'the Worker leaves out the rest itself')

    def test_it_is_written_outside_the_repository_or_not_at_all(self):
        with tempfile.TemporaryDirectory() as folder:
            self.assertEqual(self.run_script('--out', f'{folder}/missed.txt')[:2], (0, ''))
            self.assertIn('perendinō', (Path(folder) / 'missed.txt').read_text(encoding='utf-8'))
        with self.assertRaises(SystemExit):
            self.run_script('--out', str(ROOT / 'notes/missed.txt'))
        self.assertFalse((ROOT / 'notes/missed.txt').exists())

    def test_without_the_right_token_nothing_is_printed(self):
        for token in ('wrong', ''):
            self.assertEqual(self.run_script(token=token)[:2], (1, ''))
        with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            missed.main(['--endpoint', 'http://example.com/v1/missed'])


if __name__ == '__main__':
    unittest.main()
