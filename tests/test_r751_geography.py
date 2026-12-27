"""Protect V057's separate FAO report, measures, curriculum and review links."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r777


ROOT = Path(__file__).resolve().parents[1]
TOPIC = 'geography.migratory-insect-crop-damage-area-and-verification'
PAIR = [f'{TOPIC}.r751-p10-{role}' for role in ('basic', 'transfer')]
STANDARD = 'moe-senior-geography-2025'
SECTION = '高中选修3 · 自然灾害与防治 · 3.4'
REPORT = ('https://www.fao.org/fileadmin/user_upload/emergencies/docs/'
          'Greater%20Horn%20of%20Africa%20and%20Yemen%20%20Desert%20locust%20crisis%20appeal%20%20May%202020.pdf')
REPORT_SHA = '19ad800eb9c404dd06c68c27eb1b0853562cc3ed2ee1242b84def017d8fc93d7'
CURRICULUM_SHA = '1f3df5aca5c8d55e8528c6496ab76a7c8c8546424b80402c1f62d2ee88f8df9e'
PREVIOUS = '9a041e605d3b7cca0b6c1e6892938ad7c5d48178a84e51891e048ed4b1101fb7'


def read(name):
    return json.loads((ROOT / name).read_bytes())


def entry(name):
    row, = [r for r in read(f'handoff/R751/{name}.json') if r['id'] == 'V057']
    return row


class GeographyR751(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.geo = read('content/subjects/geography.json')
        cls.topic, = [t for t in cls.geo['topics'] if t['id'] == TOPIC]
        cls.row = entry('alternates')
        cls.questions = {q['id']: q for q in cls.geo['questions'] if q['id'] in PAIR}

    def test_separate_report_and_original_faq(self):
        row, old = self.row, entry('remaining')
        self.assertEqual((old['topic'], old['kind'], old['volume']), (TOPIC, 'web', 'Locust Watch'))
        self.assertEqual(old['reference'], 'https://www.fao.org/locusts/faqs/en/#c729281')
        archive, = old['sources']
        self.assertIsNone(archive['printed'])
        self.assertIsNone(archive['pdf'])
        previous = before_r777(self.topic)[:5]
        snapshot = json.dumps(previous, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
        self.assertEqual(sha256(snapshot.encode()).hexdigest(), PREVIOUS)
        self.assertEqual((previous[4]['reference'], previous[4]['reader']), (old['reference'], archive['url']))
        self.assertFalse(has_page(previous[4]))
        self.assertEqual((row['topic'], row['index'], row['new']), (TOPIC, 5, True))
        self.assertEqual((row['title'], row['subject']), (self.topic['title'], '地理'))
        self.assertEqual((self.topic['grade'], row['topic_grade'], row['grade'], row['end_grade']), (12,) * 4)
        book = self.topic['editions'][5]
        for field in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
            self.assertEqual(book[field], row[field], field)
        self.assertEqual(book['diagnostic_questions'], PAIR)
        self.assertEqual(row['questions'], PAIR)
        self.assertTrue(has_page(book))
        self.assertEqual(page_numbers(book), ('10', ''))
        self.assertEqual((row['printed'], row['leaf'], row['format']), (10, 16, 'PDF'))
        self.assertEqual((row['reader'], row['reference']), (REPORT, REPORT + '#page=16'))
        self.assertIn('印刷第10页（PDF文件第16页）', book['location'])
        self.assertIn('Rapid response and sustained action', row['cover'])
        source, = row['sources']
        self.assertEqual((source['url'], source['sha256'], source['printed'], source['pdf']),
                         (row['reference'], REPORT_SHA, 10, 16))
        self.assertIn('脚注1列2020年4月联合评估', source['locator'])

    def test_curriculum_and_exclusive_pair(self):
        self.assertEqual((self.row['standard'], self.row['section'], self.row['standard_kind']),
                         (STANDARD, SECTION, 'page'))
        source, = self.row['standard_sources']
        self.assertEqual((source['printed'], source['pdf'], source['sha256']), (20, 23, CURRICULUM_SHA))
        self.assertTrue(source['url'].endswith('#page=23'))
        self.assertIn(SECTION, source['locator'])
        clauses = read('content/standards/geography.json')[STANDARD]
        clause, = [c for c in clauses if c['section'] == SECTION]
        self.assertIn(TOPIC, clause['topics'])
        self.assertFalse(clause.get('preparation_only'))
        self.assertIn('虫灾', clause['outcome'])
        self.assertTrue(set(PAIR) <= set(clause['questions']))
        placements = Counter(k for t in self.geo['topics'] for e in t['editions']
                             for k in e.get('diagnostic_questions', []) if k in PAIR)
        self.assertEqual(placements, Counter(PAIR))
        bank = self.geo['questions']
        self.assertCountEqual([q['id'] for q in bank if '.r751-' in q['id']], PAIR)
        for index, uid in enumerate(PAIR):
            q = self.questions[uid]
            self.assertEqual((q['topic'], q['type'], q['transfer']), (TOPIC, 'choice', bool(index)))
            self.assertIs(q['textbook_only'], True)
            self.assertEqual(len(q['options']), 4)
            self.assertEqual(len(set(q['options'])), 4)
            self.assertTrue(all(s.strip() for s in [q['prompt'], *q['options'], q['hint'], q['feedback']]))
            self.assertEqual(sum(x['prompt'] == q['prompt'] for x in bank), 1)

    def test_affected_area_cereal_loss_and_projected_need(self):
        # FAO, p. 10, Ethiopia assessment and the subsequent household economy analysis.
        basic, transfer = (self.questions[uid] for uid in PAIR)
        areas = {'耕地': 197163, '牧场': 1350000}
        for land, hectares in areas.items():
            self.assertIn(f'{land}为{hectares}公顷', basic['prompt'])
        self.assertIn('谷物损失为356286吨', basic['prompt'])
        self.assertEqual((basic['correct'], transfer['correct']), (2, 0))
        self.assertEqual(basic['options'][basic['correct']],
                         f'{max(areas, key=areas.get)}受影响面积较大，谷物损失量为356286吨')
        self.assertIn('受影响农户806400户', transfer['prompt'])
        self.assertIn('估计可能新增976381人需要紧急粮食援助', transfer['prompt'])
        self.assertEqual(transfer['options'][transfer['correct']],
                         '受影响农户806400户，预计需紧急粮食援助的人数新增976381人')
        self.assertIn('没有记录实际领到援助', transfer['feedback'])

    def test_direct_reviews_and_published_question_pairs(self):
        route = entry('routes')
        self.assertEqual((route['topic'], route['questions'], route['review_grade']), (TOPIC, PAIR, 12))
        for kind, key, printed in [
            ('same', 'geography.grain-cropland-sown-area-multiple-cropping-and-yield', 39),
            ('cross', 'biology.ecology-community-membership-versus-habitat-factors', 22),
        ]:
            with self.subTest(kind=kind):
                review = route[kind]
                link = review['link']
                self.assertEqual((link['prerequisite'], link['unlocks'], link['strength']), (key, TOPIC, 'helpful'))
                self.assertIn(link, self.geo['links'])
                subject = key.split('.')[0]
                pack = self.geo if kind == 'same' else read('content/subjects/biology.json')
                topic, = [t for t in pack['topics'] if t['id'] == key]
                self.assertEqual((review['topic'], review['subject'], review['topic_grade']),
                                 (key, topic['subject'], topic['grade']))
                ids = [key + '.q1', key + '.q3']
                self.assertEqual(review['questions'], ids)
                book, = [e for e in topic['editions'] if e.get('diagnostic_questions') == ids
                         and e['reference'] == review['reference']]
                self.assertEqual((book['grade'], review['grade'], review['end_grade']), (11, 11, 11))
                self.assertEqual((review['printed'], page_numbers(book)), (printed, (str(printed), '')))
                selected = {q['id']: q for q in pack['questions'] if q['id'] in ids}
                self.assertEqual([(selected[k]['topic'], selected[k].get('transfer', False)) for k in ids],
                                 [(key, False), (key, True)])
                clauses = read(f'content/standards/{subject}.json')[review['standard']]
                self.assertTrue(any(c['section'] == review['section'] and key in c['topics']
                                    and set(ids) <= set(c['questions']) for c in clauses))


if __name__ == '__main__':
    unittest.main()
