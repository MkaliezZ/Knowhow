"""R767 textbook readings, classroom scenarios and annual-report exercises."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.environ.get('R767_EVIDENCE')
# Bank, placement, topic grade, assigned grades, two book references, clause, standard page.
CASES = {
    'V098': ('politics', 5, 12, (11, 11), [(11, 16), (90, 95)], '3.2', (34, 37)),
    'V217': ('arts-senior', 4, 10, (10, 12), [(93, 98), (89, 94)], '7.2', (27, 35)),
    'V220': ('arts-senior', 5, 11, (11, 12), [(62, 67), (71, 76)], '5.4', (22, 30)),
    'V206': ('science', 5, 6, (6, 6), [(16, 16), (126, 126)], '探究实践（2）', (12, None)),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class Pages(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = read('handoff/R767/pages.json')
        cls.extra = read('handoff/R767/alternates.json')
        cls.rows = {r['id']: r for r in cls.pages + cls.extra}
        cls.old = {r['id']: r for r in read('handoff/R766/remaining.json')}
        cls.topics = {}
        cls.questions = {}
        cls.standards = {}
        for name in {v[0] for v in CASES.values()}:
            bank = read(f'content/subjects/{name}.json')
            cls.questions.update({q['id']: q for q in bank['questions'] if '.r767-' in q['id']})
            cls.standards[name] = read(f'content/standards/{name}.json')
            for code, row in cls.rows.items():
                if CASES[code][0] == name:
                    cls.topics[code], = [t for t in bank['topics'] if t['id'] == row['topic']]

    def test_three_same_volumes_and_one_supplement(self):
        resolved = {'V098', 'V217', 'V220'}
        self.assertCountEqual([r['id'] for r in self.pages], resolved)
        self.assertEqual([r['id'] for r in self.extra], ['V206'])
        self.assertEqual(read('handoff/R767/remaining.json'),
                         [r for code, r in self.old.items() if code not in resolved])
        for code in resolved:
            row, gap = self.rows[code], self.old[code]
            self.assertEqual((row['name'], row['volume']), (gap['edition'], gap['volume']))
            self.assertEqual(row['reference'].split('#')[0], gap['reference'].split('#')[0])
            self.assertEqual(row['reader'], self.topics[code]['editions'][0]['reader'])
            self.assertEqual({src['sha256'] for src in gap['sources']}, {row['sources'][0]['sha256']})
        row, gap = self.rows['V206'], self.old['V206']
        self.assertEqual((gap['kind'], row['name'], row['volume']),
                         ('data', '香港天文台（小学科学拓展阅读）', '《香港氣象及潮水觀測摘要》2023'))
        raw = self.topics['V206']['editions'][2]
        self.assertEqual(raw['reference'], gap['reference'])
        self.assertNotIn('#page=', raw['reference'])
        self.assertEqual(raw['diagnostic_questions'],
                         [row['topic'] + '.quarry-bay-hourly-0' + i for i in '12'])
        self.assertIn('未逐行刊出6月1日的13个读数', row['reason'])

    def test_grade_placement_and_bank(self):
        self.assertCountEqual([q for row in self.rows.values() for q in row['questions']], self.questions)
        self.assertEqual(len(self.questions), 8)
        for code, (_, index, grade, limits, pages, _, _) in CASES.items():
            with self.subTest(code=code):
                row, topic, gap = self.rows[code], self.topics[code], self.old[code]
                self.assertEqual((row['topic'], row['subject']), (gap['topic'], gap['subject']))
                self.assertEqual((row['index'], row['topic_grade'], topic['grade']), (index, grade, grade))
                self.assertEqual((row['grade'], row['end_grade']), limits)
                self.assertEqual(topic['title'], row['title'])
                self.assertIs(row['new'], True)
                book = topic['editions'][index]
                self.assertEqual(book['band'], '小学' if code == 'V206' else '高中')
                if limits[0] == limits[1]:
                    self.assertEqual(book['grade'], limits[0])
                else:
                    self.assertEqual(book['grade_range'], list(limits))
                    self.assertEqual(topic['editions'][0]['grade_range'], [10, 12])
                for field in ('unit', 'chapter', 'location', 'reference', 'reader', 'name', 'volume'):
                    self.assertEqual(book[field], row[field])
                stem = f"{topic['id']}.r767-p{pages[0][0]}-"
                ids = [stem + role for role in ('basic', 'transfer')]
                self.assertEqual(row['questions'], ids)
                self.assertEqual(book['diagnostic_questions'], ids)
                for transfer, key in enumerate(ids):
                    q = self.questions[key]
                    self.assertEqual((q['topic'], q['type'], q['textbook_only'], bool(q.get('transfer'))),
                                     (topic['id'], 'choice', True, bool(transfer)))
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertIn(q['correct'], range(3))
                    self.assertTrue(all(q[field].strip() for field in ('prompt', 'feedback', 'hint')))

    def test_book_and_standard_pages(self):
        for code, (bank, _, _, _, pages, clause, std_pages) in CASES.items():
            with self.subTest(code=code):
                row = self.rows[code]
                self.assertEqual((row['format'], row['printed'], row['leaf']), ('PDF', *pages[0]))
                self.assertIn(f'印刷第{row["printed"]}页', row['chapter'])
                self.assertEqual([(x['printed'], x['pdf']) for x in row['sources']], pages)
                self.assertEqual(row['sources'][0]['url'], row['reference'])
                base = row['reference'].split('#')[0]
                for src in row['sources'] + row['cover_sources']:
                    self.assertEqual(src['url'], f"{base}#page={src['pdf']}")
                    self.assertEqual(src['sha256'], row['sources'][0]['sha256'])
                    self.assertTrue(src['locator'].strip())
                for printed, leaf in pages:
                    self.assertIn(f'第{printed}页（PDF第{leaf}页）', row['location'])
                self.assertEqual(row['standard_kind'], 'page')
                ref, = row['standard_sources']
                self.assertEqual((ref['printed'], ref['pdf']), std_pages)
                entries = self.standards[bank][row['standard']]
                entry, = [s for s in entries if s['section'] == row['section']]
                self.assertIn(clause, entry['section'])
                self.assertEqual((entry['reference'], entry['printed_pages']), (ref['url'], [ref['printed']]))
                self.assertIn(row['topic'], entry['topics'])
                for qid in row['questions']:
                    self.assertEqual([s['section'] for s in entries for key in s['questions'] if key == qid],
                                     [row['section']])
                if bank == 'arts-senior':
                    self.assertEqual(row['standard'], 'moe-senior-arts-2020')
                    self.assertIn('2021年8月第1版，2021年12月第2次印刷', row['cover'])
                    self.assertEqual([s['pdf'] for s in row['cover_sources']], [1, 3])
                    self.assertEqual(entry['pdf_pages'], [ref['pdf']])
                    self.assertIn(entry['archive_member'], ref['locator'])
                    self.assertTrue(ref['url'].endswith('.zip'))
                elif bank == 'science':
                    self.assertEqual((row['standard'], entry['stage_goal']), ('moe-science-2025', 'S3-P2'))
                    self.assertTrue(ref['url'].endswith('.webp'))

    def pair(self, code):
        return [self.questions[key] for key in self.rows[code]['questions']]

    def answer(self, question, *markers):
        matches = [i for i, opt in enumerate(question['options']) if all(m in opt for m in markers)]
        self.assertEqual(matches, [question['correct']])

    def test_privacy_of_teaching_materials(self):
        basic, transfer = self.pair('V098')
        self.answer(basic, '办案笔记', '家庭私事', '真名')
        self.answer(transfer, '虚构人物和情节', '不带入原案中的私事和身份线索')
        self.assertIn('不说明同案双方代理限制', self.rows['V098']['reason'])

    def test_dramatic_space_and_time(self):
        row = self.rows['V217']
        self.assertEqual(row['unit'], '剧场相聚')
        self.assertIn('第二课 生活镜像', row['chapter'])
        self.assertIn('昆曲《牡丹亭》', row['sources'][0]['locator'])
        self.assertIn('黄梅戏', row['sources'][1]['locator'])
        self.assertIn('排演记录均为虚构', row['reason'])
        self.assertIn('原页没有给剧照配上声音或时间标记', row['reason'])
        basic, transfer = self.pair('V217')
        self.assertRegex(basic['prompt'], '排演记录.*握桨慢摇.*锣鼓突然加快.*收桨.*岸')
        self.answer(basic, '舟中', '岸上', '锣鼓转急', '张望')
        self.assertIn('不同地点', basic['feedback'])
        self.assertRegex(transfer['prompt'], '校园戏.*半分钟.*黄昏.*清晨.*保留原词和总时长')
        self.answer(transfer, '鼓声', '动作', '两组初看者', '原版和改版', '多久及依据')
        self.assertIn('不能只把效果归于鼓声', transfer['feedback'])

    def test_entrance_cues_belong_to_the_exercise(self):
        row = self.rows['V220']
        self.assertEqual(row['unit'], '戏曲表演')
        self.assertIn('第一课 唱', row['chapter'])
        self.assertIn('先听唱段，再跟唱', row['sources'][0]['locator'])
        self.assertIn('动作、韵律和气息', row['sources'][1]['locator'])
        self.assertIn('拍点和动作由课堂设例提供', row['reason'])
        self.assertIn('没有从剧照推定起腔时刻', row['reason'])
        self.assertNotRegex(row['location'], r'第[234]拍')
        basic, transfer = self.pair('V220')
        self.assertRegex(basic['prompt'], '先听.*伴奏末一声.*第一个字.*照片')
        self.answer(basic, '甲的记录', '这次演出的录音', '伴奏末一声与第一字')
        self.assertIn('单张照片没有声音的时间顺序', basic['feedback'])
        self.assertIn('排练约定', transfer['prompt'])
        cue, turn, voice = map(int, re.findall(r'第(\d+)拍', transfer['prompt']))
        self.assertEqual((cue, turn, voice), (2, 3, 4))
        self.assertIn('第一字却和转身同时', transfer['prompt'])
        self.answer(transfer, '保留提示和转身的位置', f'第一字落在第{turn + 1}拍')
        self.assertIn('整体平移仍会同时发生', transfer['feedback'])

    def test_hourly_average_and_minute_extreme(self):
        row = self.rows['V206']
        report = read('handoff/R767/tide.json')
        for src in row['sources']:
            old, = [s for s in report['sources'] if s.get('printed') == src['printed']]
            self.assertEqual((src['url'], src['sha256']), (old['url'], old['sha256']))
        self.assertIn('最后五分钟的平均', row['sources'][0]['locator'])
        self.assertRegex(row['sources'][1]['locator'], r'表26\(a\).*719.*香港时间.*6日08时48分.*2\.60米')
        basic, transfer = self.pair('V206')
        self.assertRegex(basic['prompt'], '每分钟记录一次.*最后五分钟.*除以5')
        self.answer(basic, '五次读数的平均值')
        self.assertEqual(report['annual']['june_valid'], 719)
        self.assertLess(report['annual']['june_hourly_high_mm'], 2600)
        self.assertRegex(transfer['prompt'], r'鲗鱼涌站.*719个小时值.*2\.60米.*6日8时48分')
        self.answer(transfer, '同一站六月每分钟的记录', '最高读数的日期和时刻')
        self.assertIn('相同的时间标准', transfer['feedback'])

    @unittest.skipUnless(LOCAL, 'Optional local textbook and standard files')
    def test_cached_originals(self):
        for path, code, key in [
                ('main/V217.pdf', 'V217', 'sources'), ('main/V220.pdf', 'V220', 'sources'),
                ('tide/smo.pdf', 'V206', 'sources'), ('main/std.webp', 'V206', 'standard_sources'),
                ('main/arts.pdf', 'V217', 'standard_sources')]:
            with (Path(LOCAL) / path).open('rb') as raw:
                digest = hashlib.file_digest(raw, 'sha256').hexdigest()
            self.assertEqual(digest, self.rows[code][key][0]['sha256'], path)
        self.assertEqual(self.rows['V217']['standard_sources'][0]['sha256'],
                         self.rows['V220']['standard_sources'][0]['sha256'])


if __name__ == '__main__':
    unittest.main()
