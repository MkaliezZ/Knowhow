"""Keep nine R750 science pairs in their own books, separate from the original gaps."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import unittest

from page_reference import has_page, page_numbers
from r761_placements import before_r783


ROOT = Path(__file__).resolve().parents[1]
STANDARD = 'moe-science-2025'

# Main grade, book grade, folio, platform image or PDF leaf, edition, volume, ISBN, lesson.
BOOKS = {
    'V147': (2, 1, 13, 21, '青岛版（2022课标）', '一年级下册', '978-7-5736-2056-9', '第3课 金属'),
    'V148': (2, 2, 31, 39, '青岛版（2022课标）', '二年级下册', '978-7-5736-2058-3', '第7课 天气与动物'),
    'V151': (2, 2, 61, 69, '青岛版（2022课标）', '二年级上册', '978-7-5736-2057-6', '第13课 月亮升起来了'),
    'V166': (4, 3, 46, 51, '苏教版（2022课标）', '三年级上册', '978-7-5743-1750-5', '第12课 珍惜水资源'),
    'V170': (4, 3, 36, 41, '苏教版（2022课标）', '三年级上册', '978-7-5743-1750-5', '第10课 地下水'),
    'V175': (6, 6, 35, 42, '青岛版（2017课标）', '六年级下册', '978-7-5552-8252-5', '第11课 海洋资源'),
    'V176': (5, 6, 32, 39, '青岛版（2017课标）', '六年级下册', '978-7-5552-8252-5', '第10课 能源的开发与利用'),
    'V177': (6, 6, 56, 61, '教科版（2017课标）', '六年级下册', '978-7-5191-2437-3', '第7课 探索宇宙'),
    'V178': (2, 2, 14, 17, '冀人版（2017课标）', '二年级上册', '978-7-202-13293-7', '第6课 体验造纸'),
}
# Curriculum folio and distinctive answer text, independent of option order.
LESSONS = {
    'V147': (20, '只有钹片', '铝锅和指甲剪'),
    'V148': (79, '鸟飞起的次数少了', '蛙游动的地方变大了'),
    'V151': (73, '从细弯变宽，后来超过半圆', '二十一的亮部比十五小'),
    'V166': (85, '少用了三桶', '七十桶'),
    'V170': (79, '甲取地表水，乙取地下水', '甲段在地表，乙段在地下'),
    'V175': (85, '甲区、丙区', '污水可能随海水到达淡化厂取水区'),
    'V176': (44, '风能、风力发电机组', '甲站仍填地热能，乙站仍填风能'),
    'V177': (74, '嫦娥探月卫星', '乙和丙'),
    'V178': (84, '打成浆的旧纸', '旧纸浆铺在纱布上'),
}
# Ordered URL and SHA-256 pairs for the lesson, book identification and standard scans.
EVIDENCE = {
    'V147': '6fa78ad65f494a10705728d6df1a18b441ccde592d7f82f31dbddca23ccd12e0',
    'V148': '2379d27c5dbf023fe49d0c07e6ddf47c4f0e74aef11471ab8214870755da6d99',
    'V151': '1b9f08aac1678052a1bddc577cf7e80b1cbb1940f0d5f3be93a3212138591450',
    'V166': 'f1d96fa96759e8ba807d0f4bb0f0a7cd5c20fcdfd03c463c97f85a1caf6626ea',
    'V170': '5adc42d95d41dbf6f5506aeb856c5b42853eea47cfed0e0290df6fd6e854abc2',
    'V175': '09f89738034ace51e33554ebb5d41f2eabe168c4e62e5d6cd02b71e68d9b0f21',
    'V176': '071f3ef1fc5c6aa6d70261119ab61c2e930ded69832958a6d90657db6bdc071e',
    'V177': '91d7ebf1547b400b5be038600d1b83b132b61a2f58dc332b4c3c7f250b3e4ff0',
    'V178': 'f6d5649175bf66e7318b278b593a61b24f95318b129013d6a87421822e47f893',
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ScienceAlternates(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = [r for r in read('handoff/R750/alternates.json') if r['subject'] == '科学']
        pack = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.questions = [q for q in pack['questions'] if '.r750-' in q['id']]
        cls.clauses = read('content/standards/science.json')[STANDARD]

    def test_original_gaps_and_earlier_pairs_are_preserved(self):
        self.assertCountEqual([row['id'] for row in self.rows], BOOKS)
        self.assertEqual(len({row['topic'] for row in self.rows}), 9)
        gaps = {r['id']: r for r in read('handoff/R749/remaining.json') if r['id'] in BOOKS}
        self.assertEqual(gaps.keys(), BOOKS.keys())
        earlier = {r['id']: r for r in read('handoff/R747/clauses.json')}
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                gap = gaps[code]
                self.assertEqual(gap['topic'], row['topic'])
                books = before_r783(self.topics[gap['topic']])
                self.assertNotEqual((gap['edition'], gap['volume']), (row['name'], row['volume']))
                matches = [b for b in books if (b['name'], b['volume']) == (gap['edition'], gap['volume'])]
                if code == 'V178':
                    original, added = matches
                    later, = [r for r in read('handoff/R754/pages.json') if r['id'] == code]
                    self.assertEqual(added['reference'], later['reference'])
                    self.assertEqual(added['diagnostic_questions'], later['questions'])
                    self.assertTrue(set(row['questions']).isdisjoint(later['questions']))
                else:
                    original, = matches
                self.assertEqual(original['reference'], gap['reference'])
                self.assertFalse(original.get('diagnostic_questions'))
                if code != 'V178':
                    prior = earlier[code]
                    self.assertEqual(prior['topic'], gap['topic'])
                    self.assertTrue(set(prior['questions']).isdisjoint(row['questions']))
                    self.assertTrue(any(has_page(b) and b.get('diagnostic_questions') == prior['questions']
                                        for b in books))

    def test_chapters_and_reviewed_pages(self):
        for row in self.rows:
            code = row['id']
            with self.subTest(code=code):
                main, grade, page, leaf, name, volume, isbn, lesson = BOOKS[code]
                topic = self.topics[row['topic']]
                self.assertEqual((topic['subject'], topic['grade'], topic['title']), ('科学', main, row['title']))
                self.assertEqual((row['topic_grade'], row['grade'], row['end_grade']), (main, grade, grade))
                self.assertEqual((row['name'], row['volume'], row['printed'], row['leaf']), (name, volume, page, leaf))
                self.assertIn(isbn, row['cover'])
                self.assertTrue(row['chapter'].startswith(f'{lesson} · 印刷第{page}页 · '))
                book = topic['editions'][row['index']]
                for key in ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reader', 'reference'):
                    self.assertEqual(book[key], row[key], key)
                self.assertEqual(book['band'], '小学')
                self.assertEqual(book['diagnostic_questions'], row['questions'])
                self.assertTrue(has_page(book))
                self.assertFalse({'file', 'items'} & row.keys())
                src, = row['sources']
                self.assertEqual((src['printed'], src['url']), (page, book['reference']))
                pages = row['sources'] + row['cover_sources']
                if code == 'V178':
                    self.assertEqual(row['format'], 'PDF')
                    self.assertIn('2018', row['cover'])
                    self.assertEqual(page_numbers(book), (str(page), ''))
                    self.assertEqual(src['pdf'], leaf)
                    self.assertIn(f'PDF文件第{leaf}页', book['location'])
                    for s in pages:
                        self.assertEqual(s['url'], f"{book['reader']}#page={s['pdf']}")
                        self.assertEqual(s['sha256'], src['sha256'])
                else:
                    self.assertEqual(row['format'], '平台原图')
                    self.assertIn('2024' if '2022' in name else '2019', row['cover'])
                    self.assertEqual(page_numbers(book), (str(page), str(leaf)))
                    self.assertEqual(src['image'], leaf)
                    self.assertIn(f'平台图{leaf}）', book['location'])
                    uid = src['url'].split('/assets/')[1].split('.t/')[0]
                    self.assertIn(f'contentId={uid}&', book['reader'])
                    for s in pages:
                        self.assertIsNone(s['pdf'])
                        self.assertIn(f'/assets/{uid}.t/', s['url'])
                        self.assertTrue(s['url'].endswith(f"/transcode/image/{s['image']}.jpg"))
                sources = pages + row['standard_sources']
                for s in sources:
                    self.assertNotIn('file', s)
                    self.assertTrue(s['locator'].strip())
                refs = [(s['url'], s['sha256']) for s in sources]
                self.assertEqual(hashlib.sha256(json.dumps(refs).encode()).hexdigest(), EVIDENCE[code])

    def test_pairs_and_grade_appropriate_standards(self):
        ids = [qid for r in self.rows for qid in r['questions']]
        self.assertEqual(len(set(ids)), 18)
        self.assertCountEqual([q['id'] for q in self.questions], ids)
        bank = {q['id']: q for q in self.questions}
        self.assertEqual(len({q['prompt'] for q in self.questions}), 18)
        uses = Counter(qid for t in self.topics.values() for b in t['editions']
                       for qid in b.get('diagnostic_questions', []) if qid in bank)
        self.assertEqual(uses, Counter(ids))
        for row in self.rows:
            with self.subTest(code=row['id']):
                page, basic, transfer = LESSONS[row['id']]
                self.assertIs(row['new'], True)
                self.assertEqual((row['standard'], row['standard_kind']), (STANDARD, 'page'))
                clause, = [c for c in self.clauses if c['section'] == row['section']]
                self.assertIn(row['topic'], clause['topics'])
                self.assertTrue(clause['outcome'].strip() and row['standard_note'].strip())
                for grade in (row['topic_grade'], row['grade']):
                    stage = '一二三'[(grade - 1) // 2]
                    self.assertTrue(row['section'].startswith(f'第{stage}学段 · 印刷第{page}页 · '))
                proof, = row['standard_sources']
                self.assertEqual((proof['printed'], proof['pdf'], proof['url']), (page, None, clause['reference']))
                self.assertIn(row['section'], proof['locator'])
                for role, qid, meaning in zip(('basic', 'transfer'), row['questions'], (basic, transfer), strict=True):
                    self.assertEqual(qid, f"{row['topic']}.r750-p{row['printed']}-{role}")
                    linked = [c['section'] for c in self.clauses for q in c['questions'] if q == qid]
                    self.assertEqual(linked, [row['section']])
                    q = bank[qid]
                    self.assertEqual((q['topic'], q['type']), (row['topic'], 'choice'))
                    self.assertIs(q['transfer'], role == 'transfer')
                    self.assertIs(q['textbook_only'], True)
                    self.assertFalse(q.get('preview'))
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len(set(q['options'])), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(3))
                    self.assertIn(meaning, q['options'][q['correct']])
                    self.assertTrue(all(s.strip() for s in [q['prompt'], q['hint'], q['feedback'], *q['options']]))


if __name__ == '__main__':
    unittest.main()
