import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class PagePractice(unittest.TestCase):
    def test_edition_grade_and_evidence(self):
        pages = json.loads((ROOT / 'handoff/R651/pages.json').read_bytes())
        self.assertEqual(len({p['book'] for p in pages}), 9)
        expected = {
            'geography': [(7, 6, 10), (7, 4, 11), (7, 6, 12), (7, 5, 12), (7, 8, 12)],
            'civics': [(3, 9, 16), (5, 4, 11), (8, 5, 15)],
            'politics': [(10, 2, 12)],
        }
        for subject, anchors in expected.items():
            group = [p for p in pages if p['topic'].startswith(subject + '.')]
            self.assertCountEqual([(p['grade'], p['printed'], p['slide']) for p in group], anchors)
            pack = json.loads((ROOT / f'content/subjects/{subject}.json').read_bytes())
            standards = json.loads((ROOT / f'content/standards/{subject}.json').read_bytes())
            topics = {t['id']: t for t in pack['topics']}
            questions = {q['id']: q for q in pack['questions']}
            for p in group:
                with self.subTest(book=p['book']):
                    topic = topics[p['topic']]
                    edition, = [e for e in topic['editions'] if e.get('reference') == p['reference']]
                    self.assertEqual(edition['grade'], p['grade'])
                    self.assertIn(p['book'], edition['reader'])
                    self.assertIn(f"印刷第 {p['printed']} 页", edition['location'])
                    self.assertTrue(p['reference'].endswith(f"/{p['slide']}.jpg"))
                    ids = p['questions']
                    self.assertEqual(edition['diagnostic_questions'], ids)
                    self.assertEqual([questions[q]['transfer'] for q in ids], [False, True])
                    for key in ids:
                        q = questions[key]
                        self.assertEqual(q['topic'], topic['id'])
                        self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertTrue(any(r['section'] == p['section'] and set(ids) <= set(r['questions'])
                                        for r in standards[p['standard']]))
