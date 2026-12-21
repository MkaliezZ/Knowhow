import csv
import io
import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

from historical_editions import historical_edition

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeFiveMath(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R661/pages.json')
        cls.review = read('handoff/R661/english-review.json')
        pack = read('content/subjects/math.json')
        cls.topics = {a['id']: a for a in pack['topics']}
        cls.questions = {q['id']: q for q in pack['questions']}
        cls.links = pack['links']
        cls.standards = read('content/standards/math.json')['moe-math-2025']

    def test_previous_catalog(self):
        with ZipFile(ROOT / 'handoff/R660/Knowhow-R660-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                rows = list(csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig')))
        for records, subject, grade, label, count in (
                (self.pages, '数学', 5, '五年级', 12),
                (self.review, '英语', 4, '四年级', 52)):
            pending = {r[0]: r for r in rows if r[1] == subject and r[4] == label and r[7] == '0'}
            self.assertEqual({p['book'] for p in records}, pending.keys())
            self.assertEqual(len(records), count)
            self.assertEqual(len({p['reference'] for p in records}), count)
            for p in records:
                row = pending[p['book']]
                self.assertEqual((p['subject'], p['stage'], p['edition'], p['grade'], p['volume']),
                                 (subject, row[2], row[3], grade, label + row[5]))
                self.assertEqual(('questions' in p), subject == '数学')
                self.assertEqual((p['first_slide'], p['slide']), (1, 10))
                self.assertTrue(p['printed'] > 0 and p['observation'].strip())
                for field in ('sha256', 'first_sha256'):
                    self.assertRegex(p[field], r'^[a-f0-9]{64}$')

    def test_edition_question_and_standard(self):
        self.assertEqual(sum('五四' in p['name'] for p in self.pages), 2)
        for p in self.pages:
            with self.subTest(book=p['book']):
                topic = self.topics[p['topic']]
                self.assertEqual(topic['grade'], 5)
                entry = historical_edition(self.topics, p)
                for k in ('grade', 'volume', 'name'):
                    self.assertEqual(entry[k], p[k])
                self.assertEqual('五四' in entry['name'], '五•四' in p['stage'])
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 10 图，本册原图）"))
                self.assertEqual(entry['diagnostic_questions'], p['questions'])
                pair = [self.questions[k] for k in p['questions']]
                self.assertEqual([(q['topic'], q.get('transfer', False)) for q in pair],
                                 [(topic['id'], False), (topic['id'], True)])
                self.assertEqual(p['standard'], 'moe-math-2025')
                self.assertTrue(p['section'].startswith('第三学段'))
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(p['questions']) <= set(r['questions']) for r in self.standards))

    def test_new_questions_and_links(self):
        self.assertEqual(len({k for p in self.pages for k in p['questions']}), 20)
        new = {k for p in self.pages if p['new'] for k in p['questions']}
        self.assertEqual(len(new), 10)
        self.assertEqual(new, {k for k in self.questions if '.r661.' in k})
        for topic in {self.questions[k]['topic'] for k in new}:
            sources = {l['prerequisite'].split('.')[0] for l in self.links if l['unlocks'] == topic}
            self.assertTrue({'math', 'chinese'} <= sources)
