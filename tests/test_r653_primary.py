"""Check the priority five-four books and the three English and maths placements."""
from collections import defaultdict
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
BOOKS = {
    1: ('f3aae044-a6fe-4141-a778-7f57df62673f', '一年级上册', 5,
        [2, 6, 10, 14, 18, 22, 25, 29, 34, 37, 41, 44, 48, 52, 55, 58, 61]),
    3: ('feed11fe-4e18-4ff0-9567-9df9eb5314db', '三年级下册', 5,
        [2, 9, 14, 20, 25, 32, 37, 42, 50, 56, 62, 70, 78]),
    5: ('2b637f8b-046b-449f-be01-16f26e4a8c64', '五年级下册', 3,
        [2, 8, 14, 24, 34, 44, 54, 64, 74, 84, 94, 104, 115]),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class PrimaryPractice(unittest.TestCase):
    def check_pair(self, questions, key, ids):
        self.assertEqual([questions[q]['transfer'] for q in ids], [False, True])
        for q in ids:
            item = questions[q]
            self.assertEqual(item['topic'], key)
            if item['type'] == 'choice':
                self.assertIn(item['correct'], range(len(item['options'])))
                self.assertEqual(len(set(item['options'])), len(item['options']))

    def test_all_three_books(self):
        pack = read('content/subjects/civics.json')
        standards = read('content/standards/civics.json')['moe-civics-2025']
        questions = {q['id']: q for q in pack['questions']}
        pages = {r['topic']: r for r in read('handoff/R653/pages.json') if r['grade'] == 5}
        self.assertEqual({r['lesson']: r['printed'] for r in pages.values()},
                         dict(enumerate([25, 35, 45, 56, 64, 80, 90, 96, 114], 4)))
        lessons = defaultdict(set)
        seen = set()
        for topic in pack['topics']:
            key = topic['id']
            for e in topic['editions']:
                for grade, (book, volume, offset, starts) in BOOKS.items():
                    if book not in (e.get('reader') or ''):
                        continue
                    with self.subTest(topic=key, volume=volume):
                        self.assertEqual((e['volume'], e['grade'], e['band']), (volume, grade, '小学'))
                        self.assertIn('五四学制', e['name'])
                        lesson = int(re.match(r'第(\d+)课', e['chapter'])[1])
                        printed = int(re.match(r'印刷第 (\d+) 页', e['location'])[1])
                        self.assertTrue(starts[lesson - 1] <= printed < starts[lesson])
                        self.assertEqual(e['reference'], f'https://jks-ai.bdfz.net/pdf/{book}#page={printed + offset}')
                        self.assertIn(f'PDF 第 {printed + offset} 页', e['location'])
                        ids = e['diagnostic_questions']
                        self.check_pair(questions, key, ids)
                        rows = [r for r in standards if r['stage'] == (grade + 1) // 2
                                and key in r['topics'] and set(ids) <= set(r['questions'])]
                        self.assertTrue(rows)
                        lessons[grade].add(lesson)
                        if key in pages:
                            r = pages[key]
                            self.assertIn(r['section'], {row['section'] for row in rows})
                            self.assertEqual((r['reference'], r['questions'], r['lesson']),
                                             (e['reference'], ids, lesson))
                            seen.add(key)
        self.assertEqual(seen, set(pages))
        for grade, (_, _, _, starts) in BOOKS.items():
            self.assertEqual(lessons[grade], set(range(1, len(starts))))

    def test_declared_sources_match_each_civics_requirement(self):
        pack = read('content/subjects/civics.json')
        packs = [pack, read('content/curriculum.json')]
        by_topic = {t['id']: t['source'] for data in packs for t in data['topics']}
        by_question = {q['id']: by_topic[q['topic']] for data in packs for q in data['questions']}
        sections = {r['section'] for r in read('handoff/R653/pages.json') if r['grade'] == 5}
        standards = read('content/standards/civics.json')['moe-civics-2025']
        for r in standards:
            if r['section'] in sections:
                actual = {by_question[q] for q in r['questions']}
                declared = r.get('evidence_sources', ['moe-civics-2025'])
                self.assertCountEqual(declared, actual, r['section'])

    def test_other_placements(self):
        pages = read('handoff/R653/pages.json')
        for grade, name, subject, anchors in [
            (4, 'english-primary', 'english', [(1, 10)]),
            (7, 'math', 'math', [(3, 8), (6, 11)]),
        ]:
            group = [r for r in pages if r['grade'] == grade]
            self.assertCountEqual([(r['printed'], r['slide']) for r in group], anchors)
            pack = read(f'content/subjects/{name}.json')
            standards = read(f'content/standards/{subject}.json')
            topics = {t['id']: t for t in pack['topics']}
            questions = {q['id']: q for q in pack['questions']}
            for r in group:
                key = r['topic']
                e, = [e for e in topics[key]['editions'] if e.get('reference') == r['reference']]
                self.assertEqual(e['grade'], grade)
                self.assertIn(r['book'], e['reader'])
                self.assertTrue(e['reference'].endswith(f"/{r['slide']}.jpg"))
                self.assertIn(f"印刷第{r['printed']}页", e['location'].replace(' ', ''))
                self.assertEqual(e['diagnostic_questions'], r['questions'])
                self.check_pair(questions, key, r['questions'])
                self.assertTrue(any(x['section'] == r['section'] and set(r['questions']) <= set(x['questions'])
                                    for x in standards[r['standard']]))
