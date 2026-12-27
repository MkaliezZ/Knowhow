"""The course handout is a separate teacher source, not a student folio."""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R782'
CACHE = os.getenv('R782_EVIDENCE')
DOC = json.loads((HERE / 'mobile.json').read_bytes())
PAGE, = json.loads((HERE / 'pages.json').read_bytes())
STUDENT, TEACHER, HANDOUT = DOC['sources']


class MobileSource(unittest.TestCase):
    def test_provenance(self):
        old = json.loads((HERE.parent / 'R767/mobile.json').read_bytes())['checks'][-1]
        for role, src, repo in zip(('original', 'teacher'), [STUDENT, TEACHER], DOC['repositories'], strict=True):
            self.assertEqual(src['sha256'], old[role]['sha256'])
            self.assertEqual(src['url'], old[role]['source_url'])
            self.assertIn(repo['commit'], src['url'])
            self.assertIsNone(src['pdf'])
            self.assertIsNone(src['printed'])
        self.assertEqual([x['rst_files'] for x in DOC['repositories']], [138, 130])
        self.assertEqual(DOC['reference'], old['original']['url'])
        self.assertEqual(DOC['id'], 'V016')
        self.assertEqual(PAGE['topic'], DOC['topic'])
        self.assertEqual(PAGE['reader'], TEACHER['url'].replace('raw.githubusercontent.com', 'github.com')
                         .replace('/teach-mobilecsp/', '/teach-mobilecsp/blob/') + '#L28')
        self.assertEqual(HANDOUT['url'], DOC['source_doc'].split('/edit')[0] + '/export?format=pdf#page=1')
        self.assertEqual(PAGE['reference'], HANDOUT['url'])
        self.assertEqual(PAGE['sha256'], HANDOUT['sha256'])
        for record in (PAGE, DOC, HANDOUT):
            self.assertIsNone(record['printed'])
            self.assertEqual(record['pdf'], 1)
        self.assertFalse(PAGE['counts_as_original_page'])
        self.assertFalse(DOC['counts_as_original_page'])

    def test_placement(self):
        bank = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        topic, = [t for t in bank['topics'] if t['id'] == DOC['topic']]
        web, book, supplement = topic['editions'][:3]
        self.assertEqual(web['reference'], DOC['reference'])
        self.assertTrue(book['reference'].endswith('.pdf#page=8'))
        self.assertEqual(supplement['reference'], DOC['primary'])
        self.assertEqual(supplement['diagnostic_questions'], PAGE['questions'])
        qs = [q for q in bank['questions'] if '.r782-' in q['id']]
        self.assertEqual([q['id'] for q in qs], PAGE['questions'])
        self.assertEqual([q['correct'] for q in qs], [0, 2])
        self.assertEqual([q['transfer'] for q in qs], [False, True])
        for q in qs:
            self.assertEqual(q['topic'], topic['id'])
            self.assertTrue(q['textbook_only'])
            self.assertEqual(len(set(q['options'])), 3)
        self.assertIn('补测', qs[0]['options'][0])
        self.assertIn('逐步', qs[1]['options'][2])
        self.assertEqual(PAGE['standard_pages'], [34, 35])
        self.assertIn('内容要求 2.3', PAGE['section'])

    @unittest.skipUnless(CACHE, 'Set R782_EVIDENCE to replay the lesson sources and PDF.')
    def test_files(self):
        import pypdfium2 as pdf
        paths = [Path(CACHE) / s['file'] for s in DOC['sources']]
        for src, path in zip(DOC['sources'], paths, strict=True):
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), src['sha256'])
        student, teacher = [p.read_text(encoding='utf8').splitlines() for p in paths[:2]]
        self.assertIn('WelcomeApp.asc', student[53])
        self.assertIn('Emulator', student[91])
        for word in ('Welcome', 'logo', 'hear', 'clicking'):
            self.assertIn(word, student[103])
        for number in (18, 21):
            self.assertIn(DOC['reference'].replace('/ns/', '/runestone/'), teacher[number - 1])
        self.assertIn(DOC['source_doc'], teacher[27])
        self.assertIn('Troubleshooting Connection Problems', teacher[27])
        with pdf.PdfDocument(paths[2]) as document:
            self.assertEqual(document.get_metadata_dict()['Title'], PAGE['volume'])
            self.assertEqual(len(document), 1)
            page = document[0]
            body = ' '.join(page.get_textpage().get_text_bounded().split())
            self.assertIn('appetize.io', body)
            self.assertIn('sound does not work on this', body)
            self.assertNotIn('Welcome App', body)

    @unittest.skipUnless(CACHE, 'Supply both pinned Mobile CSP repository archives.')
    def test_link_scope(self):
        doc_id = DOC['source_doc'].split('/')[-2].encode()
        for stem, source, repo in zip(('s', 't'), (STUDENT, TEACHER), DOC['repositories'], strict=True):
            with ZipFile(Path(CACHE) / 'main' / (stem + '.zip')) as archive:
                files = [f for f in archive.namelist() if f.endswith('.rst')]
                self.assertEqual(len(files), repo['rst_files'])
                lesson, = [f for f in files if f.endswith(source['url'].split(repo['commit'])[1])]
                self.assertIn(repo['commit'], lesson)
                self.assertEqual(sha256(archive.read(lesson)).hexdigest(), source['sha256'])
                hits = [(f, i) for f in files for i, line in enumerate(archive.read(f).splitlines(), 1)
                        if doc_id in line]
                self.assertEqual(hits, [(lesson, i) for i in repo['linked_lines']])
                self.assertEqual(repo['linked_lines'], [28] if stem == 't' else [])


if __name__ == '__main__':
    unittest.main()
