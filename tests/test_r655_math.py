import csv
import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class GradeOneMath(unittest.TestCase):
    def test_catalog_and_question_pairs(self):
        pages = json.loads((ROOT / 'handoff/R655/pages.json').read_bytes())
        pack = json.loads((ROOT / 'content/subjects/math.json').read_bytes())
        standards = json.loads((ROOT / 'content/standards/math.json').read_bytes())
        topics = {t['id']: t for t in pack['topics']}
        questions = {q['id']: q for q in pack['questions']}
        with (ROOT / 'content/textbooks/smartedu-core-493379552.csv').open(
                encoding='utf-8-sig', newline='') as f:
            books = {r[0]: r for r in csv.reader(f) if r[1] == '数学' and r[4] == '一年级'}
        self.assertEqual(len(books), 18)
        self.assertEqual(len(pages), 14)
        self.assertEqual({p['book'] for p in pages},
                         {k for k, r in books.items() if r[3] not in ('人教版', '沪教版')})
        self.assertEqual(len({q for p in pages for q in p['questions']}), 26)
        self.assertEqual(len({p['topic'] for p in pages if p['new']}), 3)
        for p in pages:
            with self.subTest(book=p['book']):
                book = books[p['book']]
                self.assertTrue(p['name'].startswith(book[3]))
                self.assertEqual('五四学制' in p['name'], '五•四学制' in book[2])
                self.assertEqual(p['volume'], book[4] + book[5])
                self.assertEqual(p['grade'], 1)
                for field in ('cover_sha256', 'sha256'):
                    self.assertRegex(p[field], r'^[a-f0-9]{64}$')
                if p['topic'] in ('math.mental-subtract-bridge-through-ten',
                                  'math.sh54-1b-subtraction-column'):
                    self.assertEqual(p['volume'], '一年级下册')
                t = topics[p['topic']]
                self.assertEqual((t['grade'], t['band']), (1, '小学'))
                e, = [e for e in t['editions'] if e['reference'] == p['reference']]
                self.assertEqual(parse_qs(urlsplit(e['reader']).query)['contentId'], [p['book']])
                for key in ('grade', 'volume', 'name'):
                    self.assertEqual(e[key], p[key])
                self.assertTrue(e['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                ids = p['questions']
                self.assertEqual(e['diagnostic_questions'], ids)
                self.assertEqual([(questions[k]['topic'], questions[k].get('transfer', False))
                                  for k in ids], [(t['id'], False), (t['id'], True)])
                self.assertTrue(p['section'].startswith('第一学段'))
                self.assertTrue(any(r['section'] == p['section'] and t['id'] in r['topics']
                                    and set(ids) <= set(r['questions'])
                                    for r in standards[p['standard']]))
                if p['new']:
                    peers = {edge['prerequisite'].split('.')[0] for edge in pack['links']
                             if edge['unlocks'] == p['topic']}
                    self.assertTrue({'math', 'chinese'} <= peers)
        for term, same in [('上册', True), ('下册', False)]:
            a, b = [p for p in pages if p['name'].startswith('青岛版') and p['volume'].endswith(term)]
            self.assertEqual(a['slide'], b['slide'])
            self.assertNotEqual(a['cover_sha256'], b['cover_sha256'])
            for field in ('sha256', 'topic', 'questions'):
                self.assertEqual(a[field] == b[field], same)
