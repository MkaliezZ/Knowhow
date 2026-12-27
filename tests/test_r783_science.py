"""Review the nine pupil books separately from the former transmission catalogue."""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

from r761_placements import before_r783


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R783'
CACHE = os.environ.get('R783_EVIDENCE')
BOOKS = json.loads((HERE / 'books.json').read_bytes())
ROWS = json.loads((HERE / 'science.json').read_bytes())
EXPECTED = {
    '1u': (15, 15, 11), '1l': (14, 13, 12),
    '2u': (14, 14, 11), '2l': (11, 11, 9),
    '3u': (27, 22, 17), '3l': (30, 23, 18),
    '4u': (21, 21, 16), '5u': (19, 18, 15), '6u': (19, 17, 15),
}
# Image-only books. These are the folios actually visible in the footer strips.
SCANS = {
    '1l': [4, 7, 11, 16, 19, 23, 28, 29, 32, 33, 39, 42, 45],
    '2l': [4, 8, 10, 14, 15, 17, 22, 25, 26, 31, 39],
    '3l': [4, 7, 8, 10, 17, 19, 22, 24, 27, 31, 32, 38, 41, 42, 44, 45, 48, 51, 53, 54, 57, 58, 60],
}


class ScienceLocations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        cls.topics = {row['id']: row for row in data['topics']}

    def test_all_old_entries_and_only_them(self):
        expected = {(topic['id'], i) for topic in self.topics.values()
                    for i, ed in enumerate(before_r783(topic))
                    if ed['reference'].split('#')[0] == BOOKS['index']['url']}
        self.assertEqual({(r['topic'], r['index']) for r in ROWS}, expected)
        self.assertEqual(len(expected), 170)
        self.assertEqual(len({r['topic'] for r in ROWS}), 140)
        self.assertEqual(len({(r['key'], r['topic']) for r in ROWS}), 149)
        self.assertEqual(len({(r['key'], r['printed']) for r in ROWS}), 154)
        self.assertEqual(Counter(r['scope'] for r in ROWS), dict(direct=102, context=66, conflict=2))
        for r in ROWS:
            topic = self.topics[r['topic']]
            entry = topic['editions'][r['index']]
            self.assertEqual(entry, r['current'])
            self.assertEqual(before_r783(topic)[r['index']], r['previous'])
            self.assertEqual(entry.get('grade', topic['grade']), int(r['key'][0]))
            self.assertNotIn('diagnostic_questions', entry)
            self.assertTrue(entry['location'].startswith(f"印刷第{r['printed']}页（PDF第{r['pdf']}页）"))
            for value in (r['unit'], r['chapter'], r['note']):
                self.assertIn(value, entry['location'])
            self.assertEqual(r['scope'] == 'context', '课堂背景。' in entry['location'])
            self.assertEqual(r['scope'] == 'conflict', r['chapter'] != r['old_chapter'])
            self.assertEqual(r['previous']['location'].split(' · ')[1], r['old_chapter'].split()[0])

    def test_reversed_breathing_lessons(self):
        changed = {r['topic']: (r['old_chapter'], r['chapter'], r['printed'], r['pdf'])
                   for r in ROWS if r['scope'] == 'conflict'}
        self.assertEqual(changed, {
            'science.breathing-rate-fair-count': ('第13课 呼吸器官', '第12课 呼吸与空气', 43, 46),
            'science.lungs-to-blood-to-tissues-route': ('第12课 呼吸与空气', '第13课 呼吸器官', 46, 49),
        })

    def test_per_book_page_sets(self):
        self.assertEqual(set(BOOKS), set(EXPECTED) | {'index'})
        for key, counts in EXPECTED.items():
            book = BOOKS[key]
            rows = [r for r in ROWS if r['key'] == key]
            printed = sorted({r['printed'] for r in rows})
            self.assertEqual((len(rows), len(printed), len({r['chapter'] for r in rows})), counts)
            self.assertEqual((book['placements'], len(book['printed_pages']), book['lessons']), counts)
            self.assertEqual(printed, book['printed_pages'])
            counts_by_role = Counter(r['scope'] for r in rows)
            self.assertEqual([counts_by_role[k] for k in ('direct', 'context', 'conflict')],
                             [book[k] for k in ('direct', 'context', 'corrected')])
            if key in SCANS:
                self.assertEqual(printed, SCANS[key])
            for r in rows:
                self.assertEqual(r['current']['volume'], book['volume'])
                self.assertEqual(r['current']['reference'], book['url'] + '#page=' + str(r['pdf']))
                self.assertLessEqual(r['pdf'], book['pdf_pages'])
                self.assertEqual(r['pdf'] - r['printed'], 2 if key in SCANS else 3)

    @unittest.skipUnless(CACHE, 'Set R783_EVIDENCE to verify the original books and catalogue.')
    def test_files_and_visible_folios(self):
        import pypdfium2 as pdf
        for key, book in BOOKS.items():
            path = Path(CACHE) / book['file']
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), book['sha256'])
            with pdf.PdfDocument(path) as doc:
                self.assertEqual(len(doc), book['pdf_pages'])
                if key == 'index':
                    extracts = {n: ' '.join(doc[n-1].get_textpage().get_text_bounded().split())
                                for n in book['index_pages']}
                    for row in ROWS:
                        old = row['previous']
                        leaf = int(old['reference'].split('#page=')[1])
                        lesson, title = row['old_chapter'].split(' ', 1)
                        self.assertIn(f"{old['volume']} {row['unit']} {lesson[1:-1]} {title} ", extracts[leaf])
                    continue
                for leaf, folio in {(r['pdf'], r['printed']) for r in ROWS if r['key'] == key}:
                    page = doc[leaf - 1]
                    if key in SCANS:
                        self.assertTrue(list(page.get_objects(filter=[pdf.raw.FPDF_PAGEOBJ_IMAGE])))
                        self.assertIn(folio, SCANS[key])
                    else:
                        text = page.get_textpage().get_text_bounded().strip()
                        self.assertRegex(text, rf'(?<!\d){folio}$')


if __name__ == '__main__':
    unittest.main()
