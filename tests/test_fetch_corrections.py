"""Run with python3 -m unittest discover -s tests -v."""
import contextlib
import http.server
import importlib.util
import io
import json
import os
from pathlib import Path
import shutil
import tempfile
import threading
import time
import unittest
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / f'scripts/{name}.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


corrections, review = load('fetch_corrections'), load('apply_review')


def row(key, entry='soap', **more):
    return {'id': key, 'received_at': f'2026-12-23T10:00:00.{key:03d}Z', 'entry': entry, 'revision': 'b5539a9e',
            'url': f'https://latinedicitur.com/c/{entry}.html', 'kind': 'missing', 'note': 'a  note\nof two lines',
            'contact': '', 'lang': 'en', 'status': 'new', **more}


class Worker(http.server.BaseHTTPRequestHandler):
    """A stand-in for the Worker: two pages of corrections, and a record of what was asked."""
    asked = []

    def answer(self, status, body):
        self.send_response(status)
        self.end_headers()
        self.wfile.write(json.dumps(body).encode())

    def do_GET(self):
        self.asked.append((self.path, self.headers['Authorization']))
        if self.headers['Authorization'] != 'Bearer secret':
            return self.answer(401, {'ok': False})
        first = self.path.endswith('after=0')
        self.answer(200, {'ok': True, 'more': first, 'corrections': [row(1, contact='a@b.example')] if first else [row(2, 'no-such-entry')]})

    def do_POST(self):
        self.asked.append((self.path, json.loads(self.rfile.read(int(self.headers['Content-Length'])))))
        self.answer(200, {'ok': True})

    def log_message(self, *args):
        pass


class FetchCorrectionsTests(unittest.TestCase):
    def run_script(self, *args, token='secret'):
        server = http.server.HTTPServer(('127.0.0.1', 0), Worker)
        Worker.asked = []
        threading.Thread(target=server.serve_forever, daemon=True).start()
        out, err = io.StringIO(), io.StringIO()
        try:
            with mock.patch.dict(os.environ, {'LEXICON_ADMIN_TOKEN': token, 'no_proxy': '127.0.0.1'}), \
                    contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                code = corrections.main(['--endpoint', f'http://127.0.0.1:{server.server_port}/v1/corrections', *args])
        finally:
            server.shutdown()
            server.server_close()
        return code, out.getvalue(), err.getvalue()

    def test_the_new_corrections_become_a_report_that_apply_review_takes(self):
        code, out, err = self.run_script()
        self.assertEqual(code, 0)
        self.assertEqual([path for path, _ in Worker.asked],
                         ['/v1/corrections?status=new&after=0', '/v1/corrections?status=new&after=1'])
        # The reader's address is for the agent, never for the public file.
        self.assertNotIn('a@b.example', out)
        self.assertIn('2 new: 1 2', err)
        self.assertIn('1 (soap) wants an answer: a@b.example', err)
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / 'data/concepts').mkdir(parents=True)
            shutil.copy(ROOT / 'data/concepts/soap.json', root / 'data/concepts')
            done = review.apply(review.read_report(out), root, flags_only=True)
            self.assertEqual((done['flagged'], done['unknown']), (['soap'], ['no-such-entry']))
            self.assertIn('· other · “[missing] a note of two lines” <!-- soap 1766484000001 -->'.replace('1766484000001', str(corrections.verdict(row(1))['t'])),
                          (root / 'notes/review-flags.md').read_text(encoding='utf-8'))
            # Fetched twice, written once.
            self.assertEqual(review.apply(review.read_report(out), root, flags_only=True)['repeated'], ['soap'])

    def test_a_note_cannot_write_the_marks_of_the_flags_file(self):
        self.assertEqual(corrections.verdict(row(1, note='x <!-- flags -->', kind='odd'))['note'], '[other] x ‹!-- flags --›')
        self.assertEqual(corrections.verdict(row(1, note=''))['note'], '[missing]')

    def test_an_address_in_the_note_is_in_no_file(self):
        for text, public in json.loads((ROOT / 'tests/fixtures/addresses.json').read_text(encoding='utf-8')):
            self.assertEqual(corrections.without_addresses(text), public)
        note = 'Write to me: maria.petrova@example.org,\nor +359 888 123 456'
        out = corrections.report([row(1, note=note, contact='maria.petrova@example.org')])
        self.assertIn('[missing] Write to me: [address] or [number]', out)
        self.assertNotRegex(out, 'petrova|888')
        # A report that came another way (review.html, an issue) is written to the file without it too.
        verdict = {**corrections.verdict(row(1)), 'note': note}
        record = json.loads((ROOT / 'data/concepts/soap.json').read_text(encoding='utf-8'))
        self.assertNotRegex(review.flag_line(verdict, record, False), 'petrova|888')

    def test_a_note_made_to_be_slow_to_read_is_not(self):
        start = time.monotonic()
        for part in ('a', 'a ', 'a.', '@', '1 ', 'a at ', '(at)', 'a dot ', '%40', '(', ' '):
            corrections.without_addresses((part * 2000)[:2000])
        self.assertLess(time.monotonic() - start, 5)

    def test_corrections_are_marked_by_their_numbers(self):
        self.assertEqual(self.run_script('--mark', 'handled', '1', '2')[0], 0)
        self.assertEqual(Worker.asked, [('/v1/corrections/1/status', {'status': 'handled'}), ('/v1/corrections/2/status', {'status': 'handled'})])

    def test_without_the_right_token_nothing_is_printed(self):
        for token in ('wrong', ''):
            code, out, _ = self.run_script(token=token)
            self.assertEqual((code, out), (1, ''))
        with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            corrections.main(['--endpoint', 'http://example.com/v1/corrections'])


if __name__ == '__main__':
    unittest.main()
