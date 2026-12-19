import csv
import io
import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeSixFiveFour(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R667/pages.json')
        cls.standards, cls.topics, cls.questions, cls.links = {}, {}, {}, []
        for file in ('geography', 'english-primary', 'chinese'):
            pack = read(f'content/subjects/{file}.json')
            cls.topics.update((a['id'], a) for a in pack['topics'])
            if file != 'chinese':
                cls.questions.update((a['id'], a) for a in pack['questions'])
                cls.links.extend(pack['links'])
                cls.standards.update(read(f"content/standards/{file.split('-')[0]}.json"))

    def test_review_and_previous_export(self):
        original = {r['book']: r for r in read('handoff/R666/review.json') if '五•四' in r['stage']}
        with ZipFile(ROOT / 'handoff/R665/Knowhow-R665-handoff.zip') as z:
            with z.open('review/smartedu.csv') as f:
                pending = {r[0] for r in csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig'))
                           if r[2] == '初中（五•四学制）' and r[4] == '六年级' and r[7] == '0'}
        self.assertEqual(pending, original.keys())
        self.assertEqual(len(self.pages), 11)
        self.assertEqual({p['book'] for p in self.pages}, pending)
        for p in self.pages:
            for k, v in original[p['book']].items():
                self.assertEqual(p[k], '六年级' + v if k == 'volume' else v)

    def test_canonical_and_textbook_grades(self):
        for p in self.pages:
            with self.subTest(book=p['book']):
                a = self.topics[p['topic']]
                geo = p['subject'].startswith('地理')
                self.assertEqual(a['subject'], '地理' if geo else '英语')
                self.assertEqual(a['grade'], 7 if geo else 6)
                self.assertEqual(p['canonical_grade'], a['grade'])
                entry, = [v for v in a['editions'] if v['reference'] == p['reference']]
                self.assertEqual((entry['grade'], entry['band']), (6, '初中'))
                self.assertEqual((entry['name'], entry['volume']), (p['name'], p['volume']))
                self.assertIn('五四学制', entry['name'])
                self.assertIn(p['edition'], entry['name'])
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                self.assertEqual(entry['diagnostic_questions'], p['questions'])
                self.assertEqual(p['standard'], 'moe-junior-geography-2025' if geo else 'en-comp-2025')
                if not geo:
                    self.assertTrue(p['section'].startswith('二级 '))
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(p['questions']) <= set(r['questions'])
                                    for r in self.standards[p['standard']]))
                pair = [self.questions[k] for k in p['questions']]
                self.assertEqual([(q['topic'], q.get('transfer', False)) for q in pair],
                                 [(p['topic'], False), (p['topic'], True)])
                for q in pair:
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(q['feedback'] and q['hint'])

    def test_same_and_cross_subject_links_with_eligible_sources(self):
        self.assertEqual(len({q for p in self.pages for q in p['questions']}), 16)
        new = {q for p in self.pages if p['new'] for q in p['questions']}
        self.assertEqual(new, {q for q in self.questions if '.r667.' in q})
        self.assertEqual(len(new), 14)
        for topic in {self.questions[k]['topic'] for k in new}:
            peers = [self.topics[l['prerequisite']] for l in self.links if l['unlocks'] == topic]
            subjects = {a['subject'] for a in peers if any(
                '五四' in v['name'] and v.get('grade', 10) <= 6 and v.get('diagnostic_questions')
                for v in a['editions'])}
            self.assertTrue({self.topics[topic]['subject'], '语文'} <= subjects)
