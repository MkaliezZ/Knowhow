"""Offline checks for the Grade 6 five-four English interview and past-event exercises."""
from collections import Counter
import csv
import unittest

from export_core_practice import question_rows
from export_grade_practice import page_pair, shared_rows, standard_rows
from grade_nine_routes import CONTENT, read
from grade_stage import english_use
from page_reference import page_numbers


BOOK = '外研版初中英语（五四学制·新教材）'
VOLUME = '六年级下册'
UNIT = 'Unit 4 Lost and found'
ASSET = '99cfbf74-fae2-cbd7-a2fb-5939f99646d5'
IMAGES = f'https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{ASSET}.t/zh-CN/1772117953626/transcode/image'
SOURCE = 'en-comp-2025'
RECORD = CONTENT.parent / 'handoff/R720'
# Original 2026 printing, platform image number = printed page + 6.
SCANS = {
    55: '305edd9ef92adcf82d6a9407ea905157369ceec92c265cb49af81f81c635fdf6',
    56: '0ad5e9b77b5960ef1090f02bc6706c1d788498c4bf8df0fd3ef8705b574ee4e4',
    57: '22f97a3a7ac5753c7b7076847f63e254a444dab9334ff0ce250bcdded006e41a',
    58: '5e512288b03c017ea51d70435b51bb7166030d9a837828930c2186b3aad7df30',
    62: '3f4d895c8e54fc0540c16993da48d3382e8970c732419f50287d56b0ce110ebe',
}
# Task, curriculum label and printed page, then the two answer letters and their texts.
PAGES = {
    55: ('Language in action 1', '二级 表10 词汇知识 2', 20, 'BC',
         ('discovered', 'discover / discovery')),
    56: ('Listen up', '二级 表16 理解性技能 5', 26, 'AB',
         ('Ben dug out 10 stars.', 'Lia found more than 20 shells.')),
    57: ('Language in action 2', '二级 表16 理解性技能 3', 26, 'CA',
         ('主持广播节目的人', '家中待客的主人和广播主持人')),
    58: ('Language in action 2', '二级 表11 语法知识 2', 21, 'BC',
         ('cost / cost', 'They cost £8.')),
    62: ('Project', '二级 表16 理解性技能 1', 26, 'AB',
         ('Prepare three questions for the gardener.', '② → ③ → ①')),
}


class FiveFourEnglish(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(RECORD / 'six.json')
        cls.guide = (RECORD / 'six.md').read_text()
        cls.book = (CONTENT / 'textbooks/english-junior-fltrp-54-grade6-lower.md').read_text()
        cls.rules = {s['section']: s for s in read('standards/english.json')[SOURCE]}
        inventory = read('standards/english-inventory.json')[SOURCE]
        cls.original = {s['section']: s for s in inventory['items']}
        cls.pdf = inventory['reference']
        cls.topics, cls.questions, cls.links = {}, {}, {}
        new = {r['topic'] for r in cls.rows}
        peers = {r[k] for r in cls.rows for k in ('same', 'cross')}
        for name in ('english-primary', 'chinese', 'math'):
            data = read(f'subjects/{name}.json')
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in new | peers)
            cls.questions.update((q['id'], q) for q in data['questions'] if q['topic'] in new)
            cls.links.update(((e['prerequisite'], e['unlocks']), e) for e in data['links']
                             if e['unlocks'] in new)

    def test_book_printing_and_teacher_guide(self):
        with (CONTENT / 'textbooks/smartedu-core-493379552.csv').open(encoding='utf-8-sig') as f:
            row, = [row for row in csv.reader(f) if row[0] == ASSET]
        # This printing is jointly published. The national catalog uses the other publisher.
        self.assertEqual(row[1:6], ['英语', '初中（五•四学制）', '教科版', '六年级', '下册'])
        self.assertIn('978-7-5191-4269-8', self.guide)
        self.assertCountEqual([r['printed'] for r in self.rows], PAGES.keys())
        self.assertEqual({r['printed']: r['sha256'] for r in self.rows}, SCANS)
        self.assertEqual(len({r['topic'] for r in self.rows}), 5)
        self.assertEqual(len({q for r in self.rows for q in r['diagnostic_questions']}), 10)
        for r in self.rows:
            page = r['printed']
            part, _, _, letters, _ = PAGES[page]
            t = self.topics[r['topic']]
            self.assertEqual((t['subject'], t['grade'], t['band'], t['source']), ('英语', 6, '初中', SOURCE))
            self.assertEqual((r['subject'], r['grade'], r['title']), ('英语', 6, t['title']))
            self.assertEqual((t['unit'], t['section']), (UNIT, part))
            self.assertEqual((r['edition'], r['volume'], r['unit']), (BOOK, VOLUME, UNIT))
            self.assertEqual(r['reference'], f'{IMAGES}/{page + 6}.jpg')
            e, = [e for e in t['editions'] if e.get('reference') == r['reference']]
            self.assertEqual((e['name'], e['grade'], e['band']), (BOOK, 6, '初中'))
            self.assertEqual(page_numbers(e), (str(page), str(page + 6)))
            self.assertIn('contentId=' + ASSET, e['reader'])
            for k in ('volume', 'unit', 'location', 'chapter', 'diagnostic_questions'):
                self.assertEqual(e[k], r[k])
            self.assertIn(f' · {part} · ', r['chapter'])
            self.assertTrue(r['location'].startswith(f'印刷第 {page} 页 · {part} · '))
            self.assertTrue(t['goal'].strip() and t['explanation'].strip() and r['follow_up'].strip())
            self.assertIn(f"| {t['title']} | [第 {page} 页]({r['reference']})", self.book)
            line, = [s for s in self.guide.splitlines() if t['title'] in s]
            for word in (r['reference'], r['section'], r['follow_up'], '、'.join(letters)):
                self.assertIn(word, line)

    def test_curriculum_and_worksheet_answers(self):
        routes = {r['topic']: ['英语', 6, r['topic'], r['title'], '', r['section'],
                               *r['diagnostic_questions'], r['same'], r['cross'], '', *r['diagnostic_questions']]
                  for r in self.rows}
        evidence = standard_rows(self.questions, routes)
        for r in self.rows:
            _, section, printed, letters, answers = PAGES[r['printed']]
            key, ids = r['topic'], r['diagnostic_questions']
            self.assertEqual(r['section'], section)
            item, rule = self.original[section], self.rules[section]
            self.assertEqual((item['printed_page'], item['grade_range']), (printed, [5, 6]))
            self.assertEqual(rule['printed_pages'], [printed])
            self.assertEqual(rule['reference'], f'{self.pdf}#page={printed + 3}')
            self.assertIn(rule['reference'], self.guide)
            self.assertIn(SOURCE, rule['evidence_sources'])
            self.assertIn(self.topics[key]['goal'], rule['outcome'])
            self.assertIn(section, [label for _, label in shared_rows(evidence, *ids)])
            self.assertEqual(english_use(6, section)[0], '同级选练')
            e, selected = page_pair(self.topics[key], self.questions, routes[key], evidence)
            self.assertEqual((e['reference'], selected), (r['reference'], ids))
            for i, (qid, letter, answer) in enumerate(zip(ids, letters, answers, strict=True)):
                q = self.questions[qid]
                self.assertEqual((q['topic'], q['type'], q['transfer']), (key, 'choice', bool(i)))
                self.assertEqual(len(q['options']), 3)
                self.assertEqual(len(set(q['options'])), 3)
                self.assertTrue(all(q[field].strip() for field in ('prompt', 'hint', 'feedback')))
                self.assertFalse(any(q.get(k) for k in ('audio', 'figure', 'textbook_only', 'preview')))
                task, solution = question_rows(q, 6, r['title'], '', '')
                self.assertEqual(task[4:6], ['迁移' if i else '基础', '否'])
                self.assertEqual(solution[3:5], [letter, answer])

    def test_interview_evidence_and_glossary(self):
        index = read('textbooks/english-junior-fltrp-54-grade6-lower-vocabulary.json')
        self.assertEqual(index['pages']['111'], f'{IMAGES}/117.jpg')
        self.assertIn(index['pages']['111'], self.guide)
        for word in ('discover', 'discovery', 'dig', 'host', 'cost'):
            self.assertEqual(index['words'][word]['pages'], [111])
        self.assertIn('600 是待判断的比较界限', self.guide)
        self.assertIn('待核', self.guide)
        row, = [r for r in self.rows if r['printed'] == 56]
        self.assertIn('活动 3 第 4 条', row['location'])
        for qid in row['diagnostic_questions']:
            q = self.questions[qid]
            for text in [q['prompt'], q['feedback'], q['hint'], *q['options']]:
                self.assertNotRegex(text, r'Andrew|600|gold coins')
            self.assertIn('dug out', q['prompt'])

    def test_direct_review_links(self):
        counts = Counter()
        for r in self.rows:
            for kind in ('same', 'cross'):
                peer = self.topics[r[kind]]
                self.assertNotEqual(r['topic'], peer['id'])
                self.assertTrue(1 <= peer['grade'] <= 6)
                self.assertEqual(peer['subject'] == '英语', kind == 'same')
                counts[peer['subject']] += 1
                link = self.links[peer['id'], r['topic']]
                self.assertEqual(link['strength'], 'helpful')
                self.assertTrue(link['reason'].strip())
        self.assertEqual(counts, {'英语': 5, '数学': 2, '语文': 3})


if __name__ == '__main__':
    unittest.main()
