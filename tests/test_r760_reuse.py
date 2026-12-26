"""R760 same-grade textbook reuse, separate from the curriculum page numbers."""
import json
from pathlib import Path
import unittest

from page_reference import has_page


ROOT = Path(__file__).resolve().parents[1]
BOOK_FIELDS = ('name', 'volume', 'grade', 'chapter', 'location', 'reference', 'reader')
EVIDENCE = {
    'handoff/R747/books.json': (170, 176),
    'handoff/R750/alternates.json': (148, 151, 175, 177),
    'handoff/R755/alternates.json': (149,),
    'handoff/R756/alternates.json': (150, 152, 153, 154, 155, 156),
    'handoff/R757/alternates.json': (159, 160, 165, 169, 171, 172, 173, 174),
}
PATHS = {f'V{n}': path for path, numbers in EVIDENCE.items() for n in numbers}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def index(rows):
    return {r['id']: r for r in rows}


class ReusedSciencePairs(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read('handoff/R760/reuse.json')
        cls.archives = {path: index(read(path)) for path in EVIDENCE}
        cls.originals = index(read('handoff/R754/remaining.json'))
        cls.curriculum = index(read('handoff/R747/standards.json'))
        cls.pages = {p['printed']: p for p in read('handoff/R759/standard-summary.json')['pages']}
        cls.prior = index(read('handoff/R745/science/alternates.json'))
        cls.clauses = read('content/standards/science.json')['moe-science-2025']
        bank = read('content/subjects/science.json')
        cls.topics = index(bank['topics'])
        cls.questions = index(bank['questions'])

    def test_archived_book_source_and_pair(self):
        self.assertEqual([r['id'] for r in self.rows], sorted(PATHS))
        self.assertEqual(len({q for r in self.rows for q in r['questions']}), 42)
        for r in self.rows:
            code = r['id']
            with self.subTest(code=code):
                self.assertEqual(r['evidence'], PATHS[code])
                old = self.archives[PATHS[code]][code]
                if code in ('V170', 'V176'):
                    # R750 used different grades. Take the pre-existing R745 pair
                    # and the corresponding textbook file checked in R747.
                    book = self.prior[code]['edition']
                    self.assertEqual(r['questions'], book['diagnostic_questions'])
                    self.assertEqual((old['edition'], old['volume'], old['grade']),
                                     (r['name'], r['volume'], r['grade']))
                    source = old
                else:
                    book = old
                    self.assertEqual(r['questions'], old['questions'])
                    source = old['sources'][0]
                for field in BOOK_FIELDS:
                    self.assertEqual(r[field], book[field], field)
                for key in ('printed', 'sha256'):
                    self.assertEqual(r[key], source[key])
                self.assertRegex(r['sha256'], r'^[0-9a-f]{64}$')
                self.assertEqual(r['reference'], source['url'])
                self.assertTrue(has_page(r))
                self.assertGreater(r['printed'], 0)
                self.assertRegex(r['location'].replace(' ', ''), rf"印刷第{r['printed']}[页、]")
                if source.get('pdf'):
                    self.assertEqual((r['format'], r['leaf']), ('PDF', source['pdf']))
                    self.assertTrue(r['reference'].endswith(f"#page={r['leaf']}"))
                else:
                    self.assertEqual((r['format'], r['leaf']), ('平台原图', source['image']))
                    self.assertTrue(r['reference'].endswith(f"/transcode/image/{r['leaf']}.jpg"))

    def test_book_and_curriculum_match_grade_and_questions(self):
        for r in self.rows:
            code = r['id']
            with self.subTest(code=code):
                gap, standard = self.originals[code], self.curriculum[code]
                self.assertEqual((gap['kind'], gap['topic']), ('standard', r['topic']))
                topic = self.topics[r['topic']]
                original, = [e for e in topic['editions']
                             if (e['name'], e['volume']) == (gap['edition'], gap['volume'])]
                self.assertEqual((original['grade'], topic['grade'], standard['grade']),
                                 (r['grade'],) * 3)
                self.assertTrue(r['volume'].startswith(' 一二三四五六'[r['grade']] + '年级'))
                self.assertNotEqual(r['reference'], original['reference'])
                book, = [e for e in topic['editions']
                         if all(e.get(k) == r[k] for k in BOOK_FIELDS)]
                self.assertEqual(book['diagnostic_questions'], r['questions'])
                clause, = [c for c in self.clauses if c['section'] == r['section']]
                self.assertEqual(clause['reference'], standard['url'])
                self.assertEqual(clause['printed_pages'], [standard['printed']])
                page = self.pages[standard['printed']]
                self.assertEqual((page['url'], page['sha256']), (standard['url'], standard['sha256']))
                self.assertEqual(clause['topics'].count(topic['id']), 1)
                for qid, transfer in zip(r['questions'], (False, True), strict=True):
                    q = self.questions[qid]
                    self.assertEqual(clause['questions'].count(qid), 1)
                    self.assertEqual((q['topic'], q['type']), (topic['id'], 'choice'))
                    self.assertIs(q['transfer'], transfer)
                    self.assertFalse(q.get('preview'))
                    self.assertIn(q['correct'], range(len(q['options'])))

    def test_special_cases(self):
        rows = index(self.rows)
        plan = rows['V159']
        self.assertEqual(plan['section'], '第二学段 · 印刷第12页 · 学段目标：探究实践（5）')
        prior = self.archives[PATHS['V159']]['V159']
        earlier, = [s for s in self.clauses if s['section'] == prior['section']]
        self.assertEqual(earlier['printed_pages'], [113])
        self.assertTrue(set(plan['questions']) <= set(earlier['questions']))
        self.assertTrue(self.questions[rows['V170']['questions'][0]]['figure'])
        for code, pages in {'V153': [(28, 33), (30, 35)], 'V160': [(35, 40), (37, 42)],
                            'V171': [(36, 39), (37, 40), (38, 41)]}.items():
            with self.subTest(code=code):
                sources = self.archives[PATHS[code]][code]['sources']
                self.assertEqual([(s['printed'], s['pdf']) for s in sources], pages)
                for s in sources:
                    self.assertEqual(s['sha256'], rows[code]['sha256'])
                    self.assertEqual(s['url'], rows[code]['reference'].split('#')[0]
                                     + f"#page={s['pdf']}")


if __name__ == '__main__':
    unittest.main()
