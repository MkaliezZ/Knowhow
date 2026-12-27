"""Check V205's tide graph, separate textbook evidence and grade-six questions."""
from collections import Counter
from datetime import datetime, timedelta
from hashlib import sha256
import json
from pathlib import Path
import re
import unittest

from r761_placements import before_r767

from page_reference import has_page, page_numbers


ROOT = Path(__file__).resolve().parents[1]
TOPIC = 'science.ephemeral-tide-repeat-record'
PAIR = [f'{TOPIC}.r753-p255-{role}' for role in ('basic', 'transfer')]
STANDARD = 'moe-science-2025'
SECTION = '第三学段 · 印刷第12页 · 学段目标：探究实践（2）'
HKO = 'https://www.hko.gov.hk/en/publica/'
CHAPTER = HKO + 'gen_pub/files/WeatheringTheStorm-4.pdf'
PREVIOUS = '5e13fff4e0ad47b288dbc069033b29c8e2e1fc572d11328ee96c8e61bd6b8d7a'
FIGURE_SHA = 'f573c525583e53de021160067098803cc4bdcc425742ae3fd4237e3fb762acc4'
TITLE_SHA = '96be5118dc5aceb26aab941e9029cea71377b8b8c23c9656aa1184005296695e'
INDEX_SHA = '2529acae11a76e1c20a04da69461efa5127c35d4dfb91d838f4fb429e510f682'
STANDARD_SHA = '084226a2f30ab147e9f920b21d0a83cbc206ea484b9ba3f52621d0f71eeef0e5'


def read(name):
    return json.loads((ROOT / name).read_bytes())


class TideGraphR753(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.row, = [r for r in read('handoff/R753/alternates.json') if r['id'] == 'V205']
        cls.bank = read('content/subjects/science.json')
        cls.topic, = [t for t in cls.bank['topics'] if t['id'] == TOPIC]
        cls.questions = {q['id']: q for q in cls.bank['questions'] if q['id'] in PAIR}

    def test_keep_old_diagram_separate(self):
        old, = [r for r in read('handoff/R751/remaining.json') if r['id'] == 'V205']
        self.assertEqual((old['topic'], old['kind']), (TOPIC, 'pending'))
        self.assertTrue(old['reference'].endswith('/rjxx1/59.jpg'))
        self.assertIsNone(old['sources'][0]['printed'])
        # The earlier four placements include the unpaginated high-school diagram.
        previous = before_r767('V206', self.topic)[:4]
        snapshot = json.dumps(previous, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
        self.assertEqual(sha256(snapshot.encode()).hexdigest(), PREVIOUS)
        diagram, = [b for b in previous if b['reference'] == old['reference']]
        self.assertFalse(has_page(diagram))
        self.assertEqual((diagram['name'], diagram['volume'], diagram['grade']),
                         (old['edition'], old['volume'], 12))
        self.assertIn('图 2.28', diagram['location'])
        self.assertNotEqual(self.row['volume'], diagram['volume'])

    def test_observatory_double_page_and_publication(self):
        row = self.row
        self.assertEqual((row['topic'], row['index'], row['title']), (TOPIC, 4, self.topic['title']))
        self.assertEqual((row['subject'], row['band'], row['format']), ('科学', '小学', 'PDF'))
        self.assertEqual((row['grade'], row['end_grade'], row['topic_grade'], self.topic['grade']), (6,) * 4)
        book = self.topic['editions'][4]
        for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader'):
            self.assertEqual(book[key], row[key], key)
        self.assertTrue(has_page(book))
        self.assertEqual(page_numbers(book), ('255', ''))
        self.assertEqual((row['printed'], row['leaf']), (255, 12))
        self.assertEqual((row['reader'], row['reference']), (CHAPTER, CHAPTER + '#page=12'))
        self.assertIn('图4.10', row['chapter'])
        self.assertIn('PDF文件第12页', row['location'])
        figure, title, index = row['sources']
        self.assertEqual((figure['url'], figure['printed'], figure['pdf'], figure['sha256']),
                         (row['reference'], 255, 12, FIGURE_SHA))
        for detail in ('254–255', '图4.10', '实测潮位', '理论潮位', '3.6米'):
            self.assertIn(detail, figure['locator'])
        self.assertEqual((title['url'], title['printed'], title['pdf'], title['sha256']),
                         (HKO + 'gen_pub/files/WeatheringTheStorm-1.pdf#page=2', None, 2, TITLE_SHA))
        self.assertIn('9622097014', re.sub(r'[- ]', '', title['locator']))
        self.assertIn('2003', title['locator'])
        self.assertEqual((index['url'], index['printed'], index['pdf'], index['sha256']),
                         (HKO + 'pubgen.htm', None, None, INDEX_SHA))
        self.assertIn('2004', index['locator'])

    def test_science_clause_and_question_ownership(self):
        row = self.row
        self.assertIs(row['new'], True)
        self.assertEqual((row['standard'], row['section'], row['standard_kind']), (STANDARD, SECTION, 'page'))
        source, = row['standard_sources']
        self.assertEqual((source['printed'], source['pdf'], source['sha256']), (12, None, STANDARD_SHA))
        self.assertEqual(source['url'], 'https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743118762894.webp')
        self.assertIn(SECTION, source['locator'])
        clauses = read('content/standards/science.json')[STANDARD]
        clause, = [c for c in clauses if c['section'] == SECTION]
        self.assertIn(TOPIC, clause['topics'])
        self.assertFalse(clause.get('preparation_only'))
        self.assertCountEqual([k for k in clause['questions'] if k in PAIR], PAIR)
        self.assertEqual(row['questions'], PAIR)
        self.assertEqual(self.topic['editions'][4]['diagnostic_questions'], PAIR)
        uses = Counter(k for t in self.bank['topics'] for b in t['editions']
                       for k in b.get('diagnostic_questions', []) if k in PAIR)
        self.assertEqual(uses, Counter(PAIR))
        bank = self.bank['questions']
        self.assertCountEqual([q['id'] for q in bank if q['id'].startswith(TOPIC + '.r753-')], PAIR)
        for transfer, key in zip((False, True), PAIR, strict=True):
            q = self.questions[key]
            self.assertEqual((q['topic'], q['type'], q['transfer']), (TOPIC, 'choice', transfer))
            self.assertIs(q['textbook_only'], True)
            self.assertEqual(len(q['options']), 4)
            self.assertEqual(len(set(q['options'])), 4)
            self.assertTrue(all(x.strip() for x in [q['prompt'], *q['options'], q['hint'], q['feedback']]))
            self.assertEqual(sum(x['prompt'] == q['prompt'] for x in bank), 1)

    def test_reading_and_elapsed_time_across_midnight(self):
        basic, transfer = (self.questions[k] for k in PAIR)
        for phrase in ('蓝线', '实测潮位', '风暴潮', '2001年7月6日', '10时', '约3.6米'):
            self.assertIn(phrase, basic['prompt'])
        self.assertEqual((basic['correct'], transfer['correct']), (0, 2))
        self.assertEqual(basic['options'][basic['correct']], '清晨过后潮位回升，10时实测潮位约为3.6米')
        self.assertIn('约', transfer['prompt'])
        times = [(int(d), int(h)) for d, h in re.findall(r'(\d+)日(\d+)时', transfer['prompt'])]
        self.assertEqual(times, [(5, 4), (5, 18), (6, 5)])
        lows = [datetime(2001, 7, day, hour) for day, hour in times]
        first, second = [(b - a) // timedelta(hours=1) for a, b in zip(lows, lows[1:])]
        expected = f'前一段约隔{first}小时，后一段约隔{second}小时，不支持每次都恰好隔12小时'
        self.assertEqual(transfer['options'][transfer['correct']], expected)
        for hours in (first, second):
            self.assertIn(f'{hours}小时', transfer['feedback'])


if __name__ == '__main__':
    unittest.main()
