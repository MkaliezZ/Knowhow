import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit

from historical_editions import historical_edition

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeFourMathAndFiveFourEnglish(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R659/pages.json')
        cls.topics, cls.questions, cls.links, cls.standards = {}, {}, [], {}
        for subject in ('math', 'english'):
            cls.standards.update(read(f'content/standards/{subject}.json'))
        for filename in ('math', 'english-primary'):
            pack = read(f'content/subjects/{filename}.json')
            cls.topics.update((t['id'], t) for t in pack['topics'])
            cls.questions.update((q['id'], q) for q in pack['questions'])
            cls.links.extend(pack['links'])

    def test_sources_and_grade(self):
        original = {r['book']: r for r in read('handoff/R658/review.json') if r['subject'] == '数学' or '五•四' in r['stage']}
        self.assertEqual({p['book'] for p in self.pages}, set(original))
        self.assertEqual(len(self.pages), 12)
        self.assertEqual(len({q for p in self.pages for q in p['questions']}), 24)
        for p in self.pages:
            with self.subTest(book=p['book']):
                for field, value in original[p['book']].items():
                    if field == 'volume':
                        self.assertEqual(p[field], {3: '三年级', 4: '四年级'}[p['grade']] + value)
                    else:
                        self.assertEqual(p[field], value)
                t = self.topics[p['topic']]
                self.assertEqual((t['grade'], t['band'], t['subject']), (p['grade'], '小学', p['subject']))
                entry = historical_edition(self.topics, p)
                self.assertEqual(parse_qs(urlsplit(entry['reader']).query)['contentId'], [p['book']])
                self.assertEqual('五四' in entry['name'], '五•四' in p['stage'])
                for field in ('name', 'volume', 'grade'):
                    self.assertEqual(entry[field], p[field])
                self.assertTrue(entry['location'].startswith(
                    f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图，本册原图）"))
                ids = p['questions']
                self.assertEqual(entry['diagnostic_questions'], ids)
                self.assertEqual([(self.questions[q]['topic'], self.questions[q].get('transfer', False))
                                  for q in ids], [(p['topic'], False), (p['topic'], True)])
                stage = '一级' if p['subject'] == '英语' else '第二学段'
                if p['topic'] in ('math.bnu-four-lower-repeated-letter',
                                  'math.preserve-balance-by-equal-additions'):
                    stage = '第三学段'
                self.assertTrue(p['section'].startswith(stage))
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(ids) <= set(r['questions']) for r in self.standards[p['standard']]))

    def test_new_pairs_and_links(self):
        new = {q for p in self.pages if p['new'] for q in p['questions']}
        self.assertEqual(len(new), 12)
        self.assertEqual(new, {q for q in self.questions if '.r659.' in q})
        topics = {self.questions[q]['topic'] for q in new}
        for key in topics - {'math.mixed-operations-priority-and-parentheses'}:
            peers = {l['prerequisite'].split('.')[0] for l in self.links if l['unlocks'] == key}
            self.assertTrue({key.split('.')[0], 'chinese'} <= peers)

    def test_distinct_pairs(self):
        for key in ('math.mixed-operations-priority-and-parentheses', '鲁科版'):
            pair = [p for p in self.pages if key in (p['topic'], p['edition'])]
            self.assertEqual(len(pair), 2)
            self.assertTrue(set(pair[0]['questions']).isdisjoint(pair[1]['questions']))
