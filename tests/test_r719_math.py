"""Check R719's mathematics page audit and the exercises derived from those pages offline."""
from collections import Counter
import csv
import hashlib
import json
import unittest

from export_grade_practice import standard_rows, volume_page
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff' / 'R719'
OLD_PEP = ['人教版（旧版）', '人教版（2011课标）']
SHANGHAI = '沪教版（五四学制，2022课标）'
GUIDED = {1, 5, 9, 11, 13, 18, 20, 23, 27, 32, 34, 40, 45, 52, 61, 62,
          63, 67, 69, 76, 77, 81, 83, 84, 85, 88, 91, 93}

# Keys are the original review indices. Check the selected text after any option shuffle.
REVISED = {
    2: ('向右移 4 格', '屋顶尖朝上，门在右边。'),
    6: ('长 8 厘米、宽 5 厘米的长方形', '戊面'),
    26: ('向上', '在圆心右边，叶尖朝右。'),
    38: ('8 倍', '24 立方厘米'),
    42: ('12 颗星、8 格', '共 12 颗星、9 格，格数超了'),
    51: ('0÷（−6）', '（−12）÷4 和 15÷（−3）'),
    58: ('从 A 点向 BC 画垂线，取 A 点到垂足的线段', 'AC'),
    82: ('−5', '−4'),
}
NEW = {
    12: ('4 平方米', '25 平方米'),
    13: ('24', '平均每月 30 元，每包 6 元。'),
    23: ('甲绳更长。', '1/8 米在前，0.13 米在后。'),
    35: ('第四年比第一年多，中间有一年比上一年少。', '只有艺术节。'),
    61: ('红 4 面，蓝 2 面。', '4 面、5 面。'),
}


def editions(row):
    return row['editions'] if 'editions' in row else [row['edition']]


class MathReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.audit = read(RECORD / 'audit.json')
        cls.new = read(RECORD / 'math.json')
        cls.rows = cls.audit + cls.new
        cls.review = {r['index']: r for r in cls.audit}
        graph = read('subjects/math.json')
        cls.topics = {t['id']: t for t in graph['topics']}
        cls.questions = {q['id']: q for q in graph['questions']}
        selected = {qid: cls.questions[qid] for r in cls.rows for qid in r['diagnostic_questions']}
        cls.evidence = standard_rows(selected, {r['topic']: ('数学',) for r in cls.rows})
        cls.sections = {r['section']: r for r in read('standards/math.json')['moe-math-2025']}
        with (CONTENT / 'textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            cls.books = {r[0]: r[1:6] for r in csv.reader(f)}

        peers = {r['cross'] for r in cls.rows if 'cross' in r}
        wanted = {frozenset((r['topic'], r[k])) for r in cls.rows for k in ('same', 'cross') if k in r}
        cls.links = set()

        def collect(data):
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in peers)
            for edge in data['links']:
                pair = frozenset((edge['prerequisite'], edge['unlocks']))
                if pair in wanted and edge['reason'].strip():
                    cls.links.add(pair)

        collect(graph)
        # Most peers are in these two subjects. Read other banks only if required.
        primary = [CONTENT / 'subjects' / name for name in ('chinese.json', 'english-primary.json')]
        banks = [*primary, CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]
        for path in dict.fromkeys(banks):
            if peers <= cls.topics.keys() and cls.links == wanted:
                break
            if path.name != 'math.json':
                collect(read(path))

    def test_audit_scope_and_page_fingerprints(self):
        self.assertEqual((len(self.audit), len(self.review)), (74, 74))
        self.assertEqual(len({r['topic'] for r in self.audit}), 70)
        self.assertEqual(sum(len(r['editions']) for r in self.audit), 87)
        self.assertEqual(len({r['reference'] for r in self.audit}), 74)
        self.assertEqual(len({r['sha256'] for r in self.audit}), 74)
        self.assertEqual(Counter((r['grade'], r['topic_grade']) for r in self.audit), {
            (3, 4): 14, (3, 5): 1, (4, 5): 8, (4, 6): 5, (4, 7): 2, (4, 8): 1,
            (5, 6): 7, (5, 9): 1, (6, 7): 35,
        })
        # Pin only this batch's original page identities, scan hashes and verified curriculum rows.
        fields = ('index', 'topic', 'grade', 'topic_grade', 'printed', 'reference', 'sha256', 'section')
        sources = [[self.review[i][k] for k in fields] for i in sorted(self.review)]
        self.assertEqual(hashlib.sha256(json.dumps(sources, ensure_ascii=False).encode()).hexdigest(),
                         '45eec66ad33570d7ddbdd2da714b993ea67baf4229372d7e1a56e0b067320e2c')

    def test_actions_and_grade_boundaries(self):
        self.assertEqual({i for i, r in self.review.items() if r['action'] == '改题'}, REVISED.keys())
        self.assertEqual({i for i, r in self.review.items() if r['action'] == '引导'}, GUIDED)
        self.assertEqual(Counter(r['action'] for r in self.audit), {'保留': 38, '引导': 28, '改题': 8})
        for r in self.audit:
            with self.subTest(index=r['index']):
                for field in ('proof', 'fit', 'evidence', 'guide'):
                    self.assertTrue(r[field].strip(), field)
                self.assertLess(r['grade'], r['topic_grade'])
                topic = self.topics[r['topic']]
                self.assertTrue(any(e.get('grade', topic['grade']) == topic['grade']
                                    and e.get('diagnostic_questions') for e in topic['editions']))
        six = [r for r in self.audit if r['volume'] == '六年级上册']
        self.assertEqual(len(six), 34)
        for r in six:
            self.assertEqual(r['editions'], [SHANGHAI])
            self.assertIn('五四制初中六上', r['proof'])
            self.assertRegex(r['section'], r'^第四学段 .*有理数[①②③④⑤] · 印刷第54页$')
        self.assertIn('小学六下', self.review[45]['proof'])
        self.assertIn('铺垫', self.review[58]['proof'])
        self.assertIn('三步以内', self.review[52]['proof'])
        self.assertIn('分段', self.review[52]['proof'])
        self.assertIn('印刷第39页', self.review[35]['section'])

    def test_catalog_and_all_textbook_names(self):
        for r in self.rows:
            with self.subTest(topic=r['topic'], index=r['index']):
                topic = self.topics[r['topic']]
                self.assertEqual((r['subject'], r['title']), ('数学', topic['title']))
                self.assertEqual(topic['subject'], r['subject'])
                self.assertEqual(topic['grade'], r.get('topic_grade', r['grade']))
                names, volume, page = editions(r), r['volume'], r['printed']
                self.assertEqual(volume[:3], '一二三四五六'[r['grade'] - 1] + '年级')
                uid = r['reference'].split('/assets/')[1].split('.t/')[0]
                shanghai = SHANGHAI in names
                band = '初中' if shanghai and r['grade'] == 6 else '小学'
                catalog_band = band + '（五•四学制）' if shanghai else band
                self.assertEqual(self.books[uid], ['数学', catalog_band, '沪教版' if shanghai else '人教版',
                                                   volume[:3], volume[3:]])
                old = volume in ('四年级下册', '五年级下册', '六年级下册')
                expected = [SHANGHAI] if shanghai else OLD_PEP if old else ['人教版（2022课标）']
                self.assertCountEqual(names, expected)
                self.assertTrue(r['reference'].endswith(f'/image/{page + (7 if shanghai else 5)}.jpg'))
                matches = [e for e in topic['editions'] if e.get('reference') == r['reference']
                           and e.get('diagnostic_questions') == r['diagnostic_questions']]
                self.assertCountEqual([e['name'] for e in matches], names)
                fields = ('unit', 'chapter', 'location')
                self.assertTrue(any(all(e[k] == r[k] for k in fields) for e in matches))
                for e in matches:
                    self.assertEqual((e['volume'], e['band'], e['grade']), (volume, band, r['grade']))
                    self.assertIn(f'印刷第 {page} 页', e['location'])
                    self.assertIn('contentId=' + uid, e['reader'])

    def test_question_modes_and_curriculum_registration(self):
        self.assertEqual(len({qid for r in self.rows for qid in r['diagnostic_questions']}), 158)
        for r in self.rows:
            with self.subTest(topic=r['topic'], index=r['index']):
                ids = r['diagnostic_questions']
                self.assertEqual((len(ids), len(set(ids))), (2, 2))
                requirement = self.sections[r['section']]
                self.assertIn('moe-math-2025', requirement['evidence_sources'])
                self.assertIn(r['topic'], requirement['topics'])
                self.assertTrue(set(ids) <= set(requirement['questions']))
                for n, qid in enumerate(ids):
                    q = self.questions[qid]
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (r['topic'], bool(n)))
                    self.assertTrue(all(q[field].strip() for field in ('prompt', 'feedback', 'hint')))
                    self.assertFalse(q.get('preview'))
                    if q['type'] == 'number':
                        self.assertEqual((q['value'], q['unit']), {
                            1: (300, '平方分米'), 32: (39, '元'), 34: (40, '厘米'),
                        }[r['index']])
                    else:
                        self.assertEqual(q['type'], 'choice')
                        self.assertIn(q['correct'], range(len(q['options'])))
                        self.assertEqual(len(set(q['options'])), len(q['options']))

    def test_links_are_explained_for_the_practice_grade(self):
        for r in self.rows:
            for relation in ('same', 'cross'):
                with self.subTest(topic=r['topic'], index=r['index'], relation=relation):
                    self.assertIn(relation, r)
                    peer = self.topics[r[relation]]
                    self.assertNotEqual(peer['id'], r['topic'])
                    self.assertEqual(peer['subject'] == '数学', relation == 'same')
                    self.assertLessEqual(peer['grade'], r['grade'])
                    self.assertIn(frozenset((peer['id'], r['topic'])), self.links)

    def test_eight_revised_worksheets_and_five_new_topics(self):
        revised = [self.review[i] for i in REVISED]
        self.assertCountEqual(read(RECORD / 'pairs.json'), revised)
        worksheets = read('practice/volume-pairs.json')[42:50]
        fields = ('topic', 'grade', 'subject', 'section', 'diagnostic_questions', 'same', 'cross')
        self.assertCountEqual(worksheets, [{k: r[k] for k in fields} for r in revised])
        self.assertCountEqual([r['index'] for r in self.new], NEW.keys())
        self.assertEqual(len({r['topic'] for r in self.new}), 5)
        for r in self.new:
            source = self.review[r['index']]
            self.assertNotEqual(source['topic'], r['topic'])
            self.assertTrue(r['follow_up'].strip())
            self.assertCountEqual(editions(r), editions(source))
            for field in ('printed', 'grade', 'volume', 'reference', 'sha256'):
                self.assertEqual(r[field], source[field])
            self.assertTrue(r['section'].startswith('第二学段' if r['grade'] == 3 else '第三学段'))
        ids = set()
        for records, answers in ((revised, REVISED), (self.new, NEW)):
            for r in records:
                page = volume_page(r, self.topics[r['topic']], self.questions, self.evidence)
                self.assertCountEqual(page['name'].split('／'), editions(r))
                if 'location' in r:
                    self.assertEqual(page['location'], r['location'])
                for qid, answer in zip(r['diagnostic_questions'], answers[r['index']], strict=True):
                    q = self.questions[qid]
                    self.assertNotIn(qid, ids)
                    ids.add(qid)
                    self.assertEqual(bool(q.get('textbook_only')), records is revised)
                    self.assertFalse(q.get('audio') or q.get('figure'))
                    self.assertEqual(q['options'][q['correct']], answer, qid)


if __name__ == '__main__':
    unittest.main()
