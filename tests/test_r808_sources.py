"""Offline checks for the three non-science subjects in the R808 page register."""
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
from runpy import run_path
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R808'
BOOKS = ROOT / 'content/textbooks'
EVIDENCE = os.environ.get('R808_EVIDENCE')


def read(path):
    return json.loads(path.read_bytes())


class R808Sources(unittest.TestCase):
    def check_spans(self, stem, subject, rows, expected, documents=None):
        """Derive expected rows from the roster and the live editions, independently of links.py."""
        topics = {t['id']: t for t in read(ROOT / 'content/subjects' / (stem + '.json'))['topics']}
        spans = {(tid, i): s for tid, group in read(BOOKS / 'book-spans.json').items()
                 for i, s in group.items() if tid in topics or s['subject'] == subject}
        self.assertEqual((len(rows), len({r['topic'] for r in rows}),
                          sum(bool(r['questions']) for r in rows),
                          len({q for r in rows for q in r['questions']})), expected)
        self.assertCountEqual(spans.keys(), [(r['topic'], str(r['index'])) for r in rows])
        for r in rows:
            key = r['topic'], str(r['index'])
            topic = topics[r['topic']]
            entry = topic['editions'][r['index']]
            self.assertEqual((topic['subject'], topic['grade'], entry['reference'],
                              entry.get('diagnostic_questions', [])),
                             (subject, r['topic_grade'], r['reference'], r['questions']), key)
            want = dict(subject=subject, previous=entry)
            if documents is not None:
                doc = documents[r['document']]
                numbers = {p['pdf']: p['printed'] for p in doc['pages']}
                want.update(base=doc['url'], pages=[[numbers[n], n] for n in r['source_pages']])
            else:
                leaves = [r, *r['continuation']]
                want.update(base=r['url'].partition('#')[0], note=r['note'],
                            pages=[[p['printed'], p['pdf']] for p in leaves])
                for p in leaves:
                    self.assertEqual(p['url'], want['base'] + '#page=' + str(p['pdf']), key)
                if subject == '生物':
                    want['book_grade'] = r['book_grade']
            self.assertEqual(spans[key], want, key)

    def test_cross_grade_biology_and_existing_chapter_openers(self):
        rows = run_path(str(HERE / 'biology.py'))['verify'](EVIDENCE)
        senior = read(BOOKS / 'biology-senior-pages.json')
        self.assertEqual(Counter(r['grade'] for r in rows), {11: 10, 12: 12})
        for r in rows:
            if r['grade'] == 11:
                page = senior[r['reference']]
                self.assertEqual({k: page[k] for k in ('printed', 'pdf', 'url', 'scan')},
                                 {k: r[k] for k in ('printed', 'pdf', 'url', 'scan')})
                self.assertIn('未印页码', page['note'])
            else:
                self.assertNotIn(r['reference'], senior)
        cross = [r for r in rows if r['grade'] == 12]
        self.assertEqual(Counter(r['book_grade'] for r in cross), {7: 4, 8: 8})
        self.check_spans('biology', '生物', cross, (12, 6, 6, 12))

    def test_chemistry_fixed_revision_and_continuations(self):
        report = read(HERE / 'chemistry.json')
        run_path(str(HERE / 'chemistry.py'))['verify'](report)
        rows = report['entries']
        self.check_spans('chemistry', '化学', rows, (71, 25, 57, 50))
        self.assertEqual(Counter((r['book'], r['pdf'], c['pdf']) for r in rows
                                 for c in r['continuation']), {('2', 15, 16): 4})
        self.check_pdfs(report['books'].values())

    def test_it_nonconsecutive_pages_and_unnumbered_handouts(self):
        run_path(str(HERE / 'it.py'))['verify']()
        report = read(HERE / 'it.json')
        docs = {doc['key']: doc for doc in report['documents']}
        rows = report['entries']
        self.check_spans('information-technology-senior', '信息科技', rows, (27, 13, 20, 40), docs)
        self.assertCountEqual([(r['document'], r['pdf']) for r in rows if r['printed'] is None],
                              [('connection', 1), ('data-map', 9), ('clicker', 7)])
        self.assertCountEqual([(r['pdf'], r['source_pages']) for r in rows if len(r['source_pages']) > 1],
                              [(120, [120, 121, 128]), (158, [158, 159]),
                               (193, [191, 192, 193]), (61, [59, 60, 61])])
        self.check_pdfs(docs.values())

    def check_pdfs(self, documents):
        for doc in documents:
            self.assertRegex(doc['sha256'], r'^[0-9a-f]{64}$')
            if EVIDENCE:
                path = Path(EVIDENCE) / doc['file']
                self.assertEqual(path.stat().st_size, doc['bytes'], path)
                with path.open('rb') as stream:
                    self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), doc['sha256'], path)


if __name__ == '__main__':
    unittest.main()
