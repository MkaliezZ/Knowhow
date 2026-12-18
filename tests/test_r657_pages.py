import json
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((ROOT / path).read_bytes())


class GradeThreePages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R657/pages.json')
        cls.topics, cls.questions, cls.links, cls.standards = {}, {}, [], {}
        for subject in ('math', 'english'):
            cls.standards.update(read(f'content/standards/{subject}.json'))
        for filename in ('math', 'english-primary'):
            pack = read(f'content/subjects/{filename}.json')
            cls.topics.update((t['id'], t) for t in pack['topics'])
            cls.questions.update((q['id'], q) for q in pack['questions'])
            cls.links.extend(pack['links'])

    def test_sources_and_grade(self):
        original = {r['book']: r for r in read('handoff/R656/grade3-review.json')}
        self.assertEqual({p['book'] for p in self.pages}, set(original))
        self.assertEqual(len(self.pages), 17)
        self.assertEqual(len({q for p in self.pages for q in p['questions']}), 24)
        for p in self.pages:
            with self.subTest(book=p['book']):
                for field, value in original[p['book']].items():
                    if field != 'status':
                        self.assertEqual(p[field], value)
                t = self.topics[p['topic']]
                self.assertEqual((t['grade'], t['band'], t['subject']), (3, '小学', p['subject']))
                entry, = [e for e in t['editions'] if e['reference'] == p['reference']]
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
                self.assertTrue(p['section'].startswith('第二学段' if p['subject'] == '数学' else '一级'))
                self.assertTrue(any(r['section'] == p['section'] and p['topic'] in r['topics']
                                    and set(ids) <= set(r['questions']) for r in self.standards[p['standard']]))

    def test_new_pairs_and_links(self):
        new = {q for p in self.pages if p['new'] for q in p['questions']}
        self.assertEqual(len(new), 12)
        self.assertEqual(new, {q for q in self.questions if '.r657.' in q})
        topics = {self.questions[q]['topic'] for q in new}
        for key in topics - {'math.partial-products-two-digit-place-value'}:
            peers = {l['prerequisite'].split('.')[0] for l in self.links if l['unlocks'] == key}
            self.assertTrue({key.split('.')[0], 'chinese'} <= peers)
        math = [p for p in self.pages if p['subject'] == '数学' and p['edition'] == '北京版']
        self.assertEqual(len(math), 2)
        self.assertEqual(len({p['topic'] for p in math}), 1)
        self.assertTrue(set(math[0]['questions']).isdisjoint(math[1]['questions']))

    def test_english_activity_titles_and_pairs(self):
        for term, count in [('三年级上册', 3), ('三年级下册', 2)]:
            pages = [p for p in self.pages if p['subject'] == '英语' and p['volume'] == term]
            self.assertEqual(len(pages), count)
            self.assertEqual(len({tuple(p['questions']) for p in pages}), 1)
            for p in pages:
                activity = p['observation'].split('为 ')[1]
                self.assertTrue(any(e['reference'] == p['reference'] and activity in e['chapter']
                                    for e in self.topics[p['topic']]['editions']))
