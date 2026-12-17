"""Check five-four lesson boundaries and the evidence behind reused exercises."""
from collections import Counter
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
# First printed page of each lesson, checked against the three tables of contents.
BOOKS = {
    1: ('f3aae044-a6fe-4141-a778-7f57df62673f', 5,
        [2, 6, 10, 14, 18, 22, 25, 29, 34, 37, 41, 44, 48, 52, 55, 58, 61]),
    3: ('feed11fe-4e18-4ff0-9567-9df9eb5314db', 5,
        [2, 9, 14, 20, 25, 32, 37, 42, 50, 56, 62, 70, 78]),
    5: ('2b637f8b-046b-449f-be01-16f26e4a8c64', 3,
        [2, 8, 14, 24, 34, 44, 54, 64, 74, 84, 94, 104, 115]),
}


class ReusedCivicsPractice(unittest.TestCase):
    def test_grade_lesson_and_question_pair(self):
        pages = json.loads((ROOT / 'handoff/R652/pages.json').read_bytes())
        pack = json.loads((ROOT / 'content/subjects/civics.json').read_bytes())
        standards = json.loads((ROOT / 'content/standards/civics.json').read_bytes())['moe-civics-2025']
        topics = {t['id']: t for t in pack['topics']}
        questions = {q['id']: q for q in pack['questions']}
        self.assertEqual(Counter(p['grade'] for p in pages), {1: 22, 3: 56, 5: 3})
        self.assertEqual(len({(p['topic'], p['reference']) for p in pages}), len(pages))
        for grade in (1, 3):
            self.assertEqual({p['lesson'] for p in pages if p['grade'] == grade},
                             set(range(1, len(BOOKS[grade][2]))))
        for p in pages:
            grade, lesson, printed = p['grade'], p['lesson'], p['printed']
            with self.subTest(grade=grade, lesson=lesson, page=printed):
                book, offset, starts = BOOKS[grade]
                self.assertTrue(starts[lesson - 1] <= printed < starts[lesson])
                self.assertEqual(p['pdf'], printed + offset)
                self.assertEqual(p['reference'], f"https://jks-ai.bdfz.net/pdf/{book}#page={p['pdf']}")
                t = topics[p['topic']]
                self.assertEqual(t['grade'], grade)
                new, = [e for e in t['editions'] if e.get('reference') == p['reference']]
                self.assertEqual(new['grade'], grade)
                self.assertIn(book, new['reader'])
                self.assertTrue(new['chapter'].startswith(f'第{lesson}课 '))
                self.assertTrue(new['location'].startswith(f"印刷第 {printed} 页（PDF 第 {p['pdf']} 页）"))
                ids = p['questions']
                self.assertEqual(new['diagnostic_questions'], ids)
                self.assertTrue(any(e.get('reference') == p['comparison'] and e.get('diagnostic_questions') == ids
                                    for e in t['editions']))
                self.assertCountEqual([questions[q]['transfer'] for q in ids], [False, True])
                self.assertTrue(all(questions[q]['topic'] == t['id'] for q in ids))
                self.assertTrue(any(r['section'] == p['standard'] and r['stage'] == (grade + 1) // 2
                                    and t['id'] in r['topics'] and set(ids) <= set(r['questions'])
                                    for r in standards))
