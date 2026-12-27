"""R754 revisits two pages of the original grade-one science book."""
from hashlib import sha256
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r783


ROOT = Path(__file__).resolve().parents[1]
BOOK_SHA = 'ce8f3ffb9b6658191b40dbb5c3c975d49bafa88c865f61b7dcf24667cba67ef6'
STANDARD = 'moe-science-2025'
SCANS = {
    84: 'd3610e746a056dd88ed81a843caf96b8de7cfa6bddf2a695d54827d0afe21594',
    9: '46b88fa34ec65f1a7f13101b8a34693a67258b79dfa48f6f6685255c115687f1',
    10: '05875e3ccebb7ce252e95162eadee580f4db7131f65793d4e7db02fa2be91a8a',
}
# Topic grade, textbook folio, PDF leaf, lesson, curriculum folios.
LESSONS = {
    'V178': (2, 42, 45, '第11课 制作笔筒', [84]),
    'V179': (1, 23, 26, '第6课 常见的家养动物', [9, 10]),
}
# R753 (e62e3252) first four placements and all existing questions per topic.
PREVIOUS = {
    'V178': (7, 'aa5060dc24903715ed5f77e142f548f37ade1bcc26d767c0dac7b5351e4afa56'),
    'V179': (6, '05eb680246c970e5f5a6b991da30fa7bedd346b8b67e07b124f2850385ced914'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class PrimaryScienceR754(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.primary = read('handoff/R754/primary.json')
        cls.rows = [r for r in read('handoff/R754/pages.json') if r['subject'] == '科学']
        cls.gaps = {r['id']: r for r in read('handoff/R751/remaining.json') if r['id'] in LESSONS}
        cls.standards = read('content/standards/science.json')[STANDARD]
        pack = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.questions = pack['questions']
        cls.pairs = {r['id']: [f"{r['topic']}.r754-p{LESSONS[r['id']][1]}-{role}"
                               for role in ('basic', 'transfer')] for r in cls.rows}

    def test_same_book_preserves_previous_questions_and_other_gaps(self):
        self.assertCountEqual([r['id'] for r in self.rows], LESSONS)
        remaining = {r['id'] for r in read('handoff/R754/remaining.json')}
        self.assertTrue(remaining.isdisjoint(LESSONS))
        excluded = self.primary['excluded']
        self.assertEqual(len({r['id'] for r in excluded}), 15)
        self.assertTrue(all(r['id'] in remaining and not r['counts_as_textbook_page'] for r in excluded))
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                gap = self.gaps[code]
                editions = before_r783(self.topics[gap['topic']])
                self.assertEqual((row['topic'], row['name'], row['volume']),
                                 (gap['topic'], gap['edition'], gap['volume']))
                self.assertEqual(editions[0]['reference'], gap['reference'])
                self.assertFalse(editions[0].get('diagnostic_questions'))
                count, previous = PREVIOUS[code]
                old = [q for q in self.questions if q['topic'] == gap['topic']][:count]
                snapshot = json.dumps([editions[:4], old], sort_keys=True, ensure_ascii=False, separators=(',', ':'))
                self.assertEqual(sha256(snapshot.encode()).hexdigest(), previous)
                pair = self.pairs[code]
                for qid in pair:
                    self.assertEqual([i for i, e in enumerate(editions)
                                      if qid in e.get('diagnostic_questions', [])], [4])

    def test_folios_and_two_different_grade_fields(self):
        self.assertCountEqual([r['id'] for r in self.primary['pages']], LESSONS)
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, page, leaf, lesson, _ = LESSONS[code]
                proof, = [r for r in self.primary['pages'] if r['id'] == code]
                topic = self.topics[row['topic']]
                book = topic['editions'][4]
                self.assertEqual((row['index'], book['band'], book['grade'], topic['grade']), (4, '小学', 1, main))
                self.assertEqual((topic['subject'], topic['title']), ('科学', row['title']))
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(book[key], row[key], key)
                self.assertEqual((book['name'], book['volume']), ('人教/鄂教版（2017课标）', '一年级上册'))
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(page), ''))
                self.assertIn(f'印刷第{page}页（PDF文件第{leaf}页）', book['location'])
                self.assertTrue(book['chapter'].startswith(f'{lesson} · 印刷第{page}页'))
                self.assertEqual((proof['isbn'], proof['approval_year'], proof['print_date']),
                                 ('978-7-107-31969-3', 2017, None))
                self.assertIn(proof['isbn'], row['cover'])
                self.assertEqual([s['pdf'] for s in row['cover_sources']], [1, 2, 4, 50])
                url = self.gaps[code]['sources'][0]['url'].split('#')[0]
                for record in (proof, row):
                    self.assertEqual((record['grade'], record['end_grade'], record['topic_grade']), (1, 1, main))
                    self.assertEqual((record['format'], record['printed'], record['leaf']), ('PDF', page, leaf))
                    self.assertEqual((record['reader'], record['reference']), (url, f'{url}#page={leaf}'))
                    src, = record['sources']
                    self.assertEqual((src['printed'], src['pdf']), (page, leaf))
                for src in self.primary['front'] + row['cover_sources'] + proof['sources'] + row['sources']:
                    self.assertEqual((src['sha256'], src['url']), (BOOK_SHA, f"{url}#page={src['pdf']}"))

    def test_first_stage_and_exclusive_question_pairs(self):
        new = [q for q in self.questions if '.r754-' in q['id']]
        self.assertCountEqual([q['id'] for q in new], sum(self.pairs.values(), []))
        bank = {q['id']: q for q in new}
        for row in self.rows:
            code = row['id']
            pair = self.pairs[code]
            proof, = [r for r in self.primary['pages'] if r['id'] == code]
            self.assertEqual(row['questions'], pair)
            self.assertEqual(self.topics[row['topic']]['editions'][4]['diagnostic_questions'], pair)
            self.assertEqual((row['standard'], row['standard_kind'], row['section']), (STANDARD, 'page', proof['section']))
            self.assertTrue(row['section'].startswith('第一学段 · '))
            clause, = [c for c in self.standards if c['section'] == row['section']]
            self.assertIn(row['topic'], clause['topics'])
            self.assertEqual(clause['outcome'], proof['outcome'])
            self.assertEqual(clause['reference'], row['standard_sources'][0]['url'])
            self.assertEqual([s['printed'] for s in row['standard_sources']], LESSONS[code][4])
            self.assertEqual(row['standard_sources'], proof['standard_sources'])
            for scan in row['standard_sources']:
                self.assertEqual(scan['sha256'], SCANS[scan['printed']])
            for transfer, qid in zip((False, True), pair):
                q = bank[qid]
                self.assertEqual(clause['questions'].count(qid), 1)
                self.assertEqual((q['topic'], q['type']), (row['topic'], 'choice'))
                self.assertIs(q['transfer'], transfer)
                self.assertIs(q['textbook_only'], True)
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(q['options'])), 3)
                self.assertTrue(all(v.strip() for v in [q['prompt'], *q['options'], q['hint'], q['feedback']]))
                self.assertIs(type(q['correct']), int)
                self.assertIn(q['correct'], range(3))

    def test_answer_evidence_and_distractors(self):
        def check_options(q, answer, *others):
            self.assertCountEqual(q['options'], [answer, *others])
            self.assertEqual(q['options'][q['correct']], answer)

        bank = {q['id']: q for q in self.questions if '.r754-' in q['id']}
        basic, transfer = (bank[k] for k in self.pairs['V178'])
        self.assertIn('三个筒口', basic['prompt'])
        check_options(basic, '还在里面，能分开装笔', '都变成了底下的一块纸板', '都打成了纸浆，做成了花纸')
        self.assertTrue(transfer['prompt'].startswith('甲组把三个旧纸筒包在一起'))
        self.assertIn('把旧纸打成浆', transfer['prompt'])
        check_options(transfer, '乙组把纸浆铺开，晾成一张纸', '甲组做好后有三个格', '乙组把新纸卷成了筒')
        self.assertIn('纸纤维', transfer['feedback'])
        basic, transfer = (bank[k] for k in self.pairs['V179'])
        self.assertIn('只看画鸡窝的那一格', basic['prompt'])
        self.assertIn('只读画鸡窝这一格的记录', basic['hint'])
        check_options(basic, '画了一个鸡窝', '窝里有两只鸡', '一只鸡刚刚出窝了')
        self.assertIn('空鸡窝', transfer['prompt'])
        self.assertIn('今天有鸡来过', transfer['prompt'])
        check_options(transfer, '今天在这个窝旁看见一只鸡走进窝里', '今天画了一只小鸡', '昨天在别的院子听见鸡叫')


if __name__ == '__main__':
    unittest.main()
