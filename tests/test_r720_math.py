"""Offline checks for the Qingdao seventh-grade mathematics unit in R720."""

import csv
import hashlib
import unittest
from collections import defaultdict

from export_grade_practice import page_pair, shared_rows, standard_rows, volume_page
from grade_nine_routes import CONTENT, read


BOOK = '67602aeb-e6d9-40ee-a3c6-428ef2818da2'
IMAGE_BASE = f'https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{BOOK}.t/zh-CN/1772437538289/transcode/image/'
RECORD = CONTENT.parent / 'handoff/R720/math.json'
# Keyed by printed textbook page. Check the standard item and both answers by text.
CASES = {
    5: (1, '2 倍', '每个学号保留一行'),
    7: (2, '每种尺码下再分蓝、白列出双数', '蓝鞋都放大码，或都放小码，其余放白鞋'),
    11: (3, '126°', '20%'),
    12: (3, '38°', '改为 38°，原始本数算得 38.4°'),
    19: (2, '12 球', '2/3'),
    20: (10, '1.2 万元', '减少 0.3 万元'),
    21: (7, '144°', '57.6°'),
    22: (3, '横轴用活动名，图例用班名', '乙班这一簇的阅读柱'),
}


class QingdaoStatistics(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = sorted(read(RECORD), key=lambda x: x['printed'])
        keys = {r[field] for r in cls.rows for field in ('topic', 'same', 'cross')}
        ids = {qid for r in cls.rows for qid in r['diagnostic_questions']}
        cls.topics, cls.questions = {}, {}
        cls.modes, cls.edges = defaultdict(set), defaultdict(list)
        for name in ('math', 'chinese', 'english-junior-grade7', 'information-technology'):
            bank = read(f'subjects/{name}.json')
            cls.topics.update((t['id'], t) for t in bank['topics'] if t['id'] in keys)
            for q in bank['questions']:
                if q['id'] in ids:
                    cls.questions[q['id']] = q
                if q['topic'] in keys and not q.get('preview') and not q.get('textbook_only'):
                    cls.modes[q['topic']].add(bool(q.get('transfer')))
            for e in bank['links']:
                pair = frozenset((e['prerequisite'], e['unlocks']))
                if pair <= keys:
                    cls.edges[pair].append(e)
        cls.evidence = standard_rows(cls.questions, {r['topic']: ('数学',) for r in cls.rows})

    def test_book_images_and_chapter(self):
        self.assertEqual([r['printed'] for r in self.rows], sorted(CASES))
        self.assertEqual(len({r['topic'] for r in self.rows}), 8)
        with (CONTENT / 'textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            book = next(row for row in csv.reader(f) if row[0] == BOOK)
        self.assertEqual(book[1:6], ['数学', '初中', '青岛版', '七年级', '下册'])
        fingerprints = ''.join(r['sha256'] for r in self.rows)
        self.assertEqual(hashlib.sha256(fingerprints.encode()).hexdigest(),
                         'c28de435c32ba098dd6e3e039bd3a143ee8a403eef6348bbc9cd153a51f9f7ff')
        for r in self.rows:
            p = r['printed']
            with self.subTest(page=p):
                t = self.topics[r['topic']]
                self.assertEqual((t['subject'], t['grade'], t['band'], t['source']),
                                 ('数学', 7, '初中', 'moe-math-2025'))
                self.assertEqual((t['title'], r['subject'], r['grade']), (r['title'], '数学', 7))
                self.assertEqual((r['edition'], r['volume']), ('青岛版（平台教材）', '七年级下册'))
                self.assertEqual(r['unit'], '第7章 数据的收集、整理与描述')
                section = '7.1 数据的收集' if p == 5 else '7.2 数据的整理' if p == 7 else '7.3 数据的描述'
                self.assertTrue(r['chapter'].startswith(f'{section} · 第{p}页 · '))
                self.assertIn(f'印刷第 {p} 页（国家平台第 {p + 7} 图）', r['location'])
                self.assertEqual(r['reference'], f'{IMAGE_BASE}{p + 7}.jpg')
                self.assertTrue(r['follow_up'].strip())

    def test_standard_and_exported_pairs(self):
        self.assertEqual(len(self.questions), 16)
        for r in self.rows:
            key, p, ids = r['topic'], r['printed'], r['diagnostic_questions']
            with self.subTest(page=p):
                item, *answers = CASES[p]
                std_page = 73 if item <= 3 else 74
                self.assertEqual(r['section'], '第四学段 · 统计与概率 · 内容要求 1. '
                                 f'抽样与数据分析（{item}） · 印刷第{std_page}页')
                self.assertIn(r['section'], [s for _, s in shared_rows(self.evidence, *ids)])
                t = self.topics[key]
                entry = volume_page(r, t, self.questions, self.evidence)
                self.assertEqual(entry['name'], r['edition'])
                self.assertIn('contentId=' + BOOK, entry['reader'])
                for f in ('grade', 'volume', 'unit', 'chapter', 'location', 'reference'):
                    self.assertEqual(entry[f], r[f])
                # Mirror both the evidence and ordinary pair positions used by the grade exporter.
                route = ['数学', 7, key, t['title'], '普通题组', r['section'], *ids, '', '', '', *ids]
                self.assertEqual(page_pair(t, self.questions, route, self.evidence), (entry, ids))
                for i, qid in enumerate(ids):
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], q['type'], q['transfer']), (key, 'choice', bool(i)))
                    self.assertFalse(q.get('preview') or q.get('textbook_only'))
                    self.assertEqual(len(q['options']), len(set(q['options'])))
                    self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertEqual(q['options'][q['correct']], answers[i])
                    self.assertTrue(all(q[f].strip() for f in ('prompt', 'hint', 'feedback')))

    def test_explained_links_to_practised_peers(self):
        for r in self.rows:
            for field in ('same', 'cross'):
                key, peer = r['topic'], r[field]
                with self.subTest(page=r['printed'], relation=field):
                    t = self.topics[peer]
                    self.assertEqual(t['subject'] == '数学', field == 'same')
                    self.assertIn(t['grade'], range(1, 8))
                    self.assertEqual(self.modes[peer], {False, True})
                    edges = self.edges[frozenset((key, peer))]
                    self.assertEqual(len(edges), 1)
                    edge = edges[0]
                    self.assertEqual((edge['prerequisite'], edge['unlocks'], edge['strength']),
                                     (peer, key, 'helpful'))
                    self.assertTrue(edge['reason'].strip())


if __name__ == '__main__':
    unittest.main()
