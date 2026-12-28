"""R756 reuses eight science pairs while the curriculum-only entries stay separate."""
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r786


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-science-2025'
# Topic grade, book grade, placement, primary and supporting print/PDF pages, clause page.
BOOKS = {
    'V150': (2, 2, 3, [(18, 25)], 35),
    'V152': (2, 2, 2, [(8, 13)], 11),
    'V153': (1, 1, 3, [(28, 33), (30, 35)], 49),
    'V154': (2, 2, 2, [(56, 63), (55, 62)], 84),
    'V155': (2, 2, 2, [(12, 17), (13, 18)], 79),
    'V156': (2, 2, 2, [(23, 28), (24, 29)], 29),
    'V157': (6, 5, 2, [(50, 53), (49, 52)], 43),
    'V158': (5, 5, 3, [(76, 81)], 36),
}
# V150 and V156 use a different pair from R747. V152 now also has the PDF.
NEW_FILES = {
    'V150': 'b0f3aa8f1bcff985a7fba9255597ad277bf0093d4e4d0c22647f7e6c4c2255ac',
    'V152': 'a92cd2a8d32c22cea434209ba03c9cf3c01f693e8ac95037bf9341deabbc3322',
}
ANSWERS = {
    'V150': ('①条形，②蹄形，③环形', '内孔比杆粗'),
    'V152': ('实际测试得到的时间', '先留编号格'),
    'V153': ('不用脏手揉眼睛', '请眼科医生检查'),
    'V154': ('植物和动物提供生长或活动场所', '保留人行小路'),
    'V155': ('土壤能为植物扎根', '同一个洞口进出'),
    'V156': ('沙没有像糖那样溶解', '静置'),
    'V157': ('大手轮边缘', '更多'),
    'V158': ('更低的一侧', '相应图像消失'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ScienceReadingsR756(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = [r for r in read('handoff/R756/alternates.json') if r['id'] in BOOKS]
        cls.gaps = {r['id']: r for r in read('handoff/R754/remaining.json')}
        cls.books = {r['id']: r for r in read('handoff/R747/books.json')}
        cls.clauses = {r['id']: r for r in read('handoff/R747/clauses.json')}
        cls.standards = read('content/standards/science.json')[STANDARD]
        bank = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in bank['topics']}
        cls.questions = {q['id']: q for q in bank['questions']}

    def test_curriculum_only_original_and_exact_alternate(self):
        self.assertCountEqual([r['id'] for r in self.rows], BOOKS)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, grade, index, positions, _ = BOOKS[code]
                gap = self.gaps[code]
                topic = self.topics[gap['topic']]
                self.assertEqual((row['subject'], row['topic'], row['title']), ('科学', topic['id'], topic['title']))
                self.assertEqual((topic['grade'], row['topic_grade'], row['grade'], row['end_grade']),
                                 (main, main, grade, grade))
                self.assertEqual((gap['kind'], gap['edition']), ('standard', 'Knowhow 义教科学课标补充'))
                self.assertEqual(gap['volume'], '七至九年级' if grade == 5 else '一至二年级')
                prior = before_r786(topic)
                old, = [e for e in prior if e['name'] == gap['edition'] and e['volume'] == gap['volume']]
                self.assertEqual(old['reference'], gap['reference'])
                self.assertFalse(old.get('diagnostic_questions'))
                self.assertNotEqual(old['reference'], row['reference'])
                self.assertEqual(row['index'], index)
                book = topic['editions'][index]
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(positions[0][0]), ''))
                self.assertEqual((row['band'], row['format']), ('小学', 'PDF'))
                for field in ('name', 'volume', 'grade', 'band', 'chapter', 'unit', 'location', 'reader', 'reference'):
                    self.assertEqual(book[field], row[field], field)
                # R786 also links the V156 lesson opening to the same PDF and pair.
                candidates = [e for e in prior if e.get('reference') == row['reference']
                              and e.get('diagnostic_questions') == row['questions']]
                self.assertEqual(candidates, [book])

    def test_printed_pages_pdf_leaves_and_same_edition(self):
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                prior = self.books[code]
                positions = BOOKS[code][3]
                self.assertEqual((row['printed'], row['leaf']), positions[0])
                self.assertEqual(row['sources'][0]['url'], row['reference'])
                pdfs = [s for s in row['sources'] if s.get('pdf') is not None]
                self.assertEqual([(s['printed'], s['pdf']) for s in pdfs], positions)
                base = row['reference'].split('#')[0]
                self.assertIn(base.rsplit('/', 1)[-1], row['reader'])
                self.assertEqual([s['pdf'] for s in row['cover_sources']], [1, 3])
                for source in pdfs + row['cover_sources']:
                    self.assertEqual(source['url'], base + '#page=' + str(source['pdf']))
                    self.assertEqual(source['sha256'], NEW_FILES.get(code, prior['sha256']))
                    self.assertTrue(source['locator'].strip())
                if code == 'V152':
                    self.assertEqual(row['reference'], prior['original_reference'])
                    scan, = [s for s in row['sources'] if s.get('image')]
                    for key in ('printed', 'image', 'sha256', 'url'):
                        self.assertEqual(scan[key], prior[key])
                elif code == 'V150':
                    self.assertIn('苏教版', row['name'])
                    self.assertIn('2026年7月第2次印刷', row['cover'])
                elif code == 'V156':
                    self.assertIn('第5课', row['chapter'])
                else:
                    self.assertEqual(row['reference'], prior['url'])

    def test_existing_question_pairs_share_an_age_appropriate_standard(self):
        self.assertEqual(len({qid for row in self.rows for qid in row['questions']}), 16)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                self.assertIs(row['new'], False)
                clause = self.clauses[code]
                self.assertEqual((row['standard'], row['section']), (STANDARD, clause['section']))
                self.assertEqual(row['standard_kind'], 'page')
                self.assertEqual(clause['grade_band'], '5—6年级' if row['grade'] == 5 else '1—2年级')
                source, = row['standard_sources']
                self.assertEqual(source['printed'], BOOKS[code][4])
                for key in ('url', 'sha256', 'printed', 'locator'):
                    self.assertEqual(source[key], clause[key])
                entry, = [s for s in self.standards if s['section'] == row['section']]
                self.assertEqual(entry['reference'], source['url'])
                self.assertIn(row['topic'], entry['topics'])
                expected = clause['questions']
                if code in ('V150', 'V156'):
                    expected = [row['topic'] + '.z-first-stage-0' + str(i) for i in (1, 2)]
                self.assertEqual(row['questions'], expected)
                for role, (qid, clue) in enumerate(zip(expected, ANSWERS[code], strict=True)):
                    self.assertEqual(entry['questions'].count(qid), 1)
                    q = self.questions[qid]
                    self.assertEqual((q['type'], q['topic']), ('choice', row['topic']))
                    self.assertIs(q['transfer'], bool(role))
                    self.assertFalse(q.get('preview') or q.get('textbook_only'))
                    self.assertIn(clue, q['options'][q['correct']])

    def test_lesson_uses_the_selected_pair_and_review_grade(self):
        lessons = read('handoff/R756/lessons.json')
        self.assertCountEqual([r['id'] for r in lessons], BOOKS)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                plan, = [r for r in lessons if r['id'] == code]
                for field in ('topic', 'reference', 'questions', 'grade', 'topic_grade'):
                    self.assertEqual(plan[field], row[field], field)
                self.assertEqual(plan['review_grade'], max(row['grade'], row['topic_grade']))
                self.assertEqual(plan['boundary'], row['reason'])
                for field in ('goal', 'lead', 'basic', 'transfer', 'check', 'prior'):
                    self.assertTrue(plan[field].strip(), field)


if __name__ == '__main__':
    unittest.main()
