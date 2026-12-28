"""R787. Check each new reading, its own question pair and the assigned curriculum pages."""
from collections import defaultdict
import hashlib
from importlib.util import find_spec
import json
import os
from pathlib import Path
import unittest
from urllib.parse import urldefrag

from r761_placements import before_r792


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R787'
EVIDENCE = os.environ.get('R787_EVIDENCE')
IT = 'moe-senior-information-technology-2025'
SCIENCE = 'moe-science-2025'
# Edition index, topic grade, reading grade, printed page, PDF leaf, clause pages.
CASES = {
    'V016': (3, 12, 12, 10, 13, [34, 35]),
    'V157': (5, 6, 8, 59, 66, [43]),
    'V158': (7, 5, 8, 23, 30, [36]),
    'V159': (3, 4, 4, 56, 61, [12]),
    'V160': (3, 4, 4, 12, 17, [49]),
    'V161': (7, 4, 4, 29, 36, [49]),
    'V162': (4, 4, 4, 57, 62, [62]),
    'V163': (7, 4, 4, 36, 41, [93]),
    'V164': (5, 4, 4, 54, 61, [43]),
    'V165': (3, 4, 4, 97, 102, [36]),
    'V166': (6, 4, 4, 80, 85, [85]),
    'V167': (6, 4, 4, 77, 82, [85]),
    'V168': (8, 4, 4, 76, 81, [85]),
    'V169': (3, 3, 4, 3, 10, [29]),
    'V170': (4, 4, 4, 79, 84, [79]),
}
# The original catalogue entry and the clause for the new pair use different pages here.
REGISTRATION = {'V157': 44, 'V158': 38, 'V162': 49, 'V163': 91}
# Source signatures refer to the whole files. A page number has meaning only in this edition.
BOOKS = {
    's02': ('b1b6b8ae-e465-4072-b355-e8d42e89c7a5',
            'd7faf621d4629aa36fcbbe0a5759d0934721733d2c189c13fe596ffd7cfe417f'),
    's10': ('b0e2c52d-8d3d-49d0-a6bd-057d03a56d35',
            '708db526d3fc8a21b21dc5a6cce9f25608d1b97f079b0b6f91de062cae8d7594'),
    's12': ('a6abc204-e747-498a-bd3e-d1bac687d306',
            '563d05eeca94e5767fb49956fea3fbc3782d9e4c00557644bf8c917f16bd5f92'),
    's20': ('750548ab-df89-4eba-889d-c7900607a4df',
            'ef920ca4139fe2fa27b139ae73beb987da97d6e132f897a5fc789202232edd43'),
    's23': ('4fe1b58b-39b7-31f8-ce8a-1bab871f3a1f',
            'd8851ad09fc69e948eb0786a5357a0f35109184f98e52d601735ecfe14a7267b'),
}
# A short string visible on each original page, independent of any classroom scenario.
SCIENCE_PAGES = {
    'V157': ('s20', '杠杆的平衡条件'),
    'V158': ('s20', '光是沿直线传播的'),
    'V159': ('s02', '大雁繁殖地和越冬地调查表'),
    'V160': ('s12', '鸟类的共同特征'),
    'V161': ('s10', '认识呼吸器官'),
    'V162': ('s02', '适应季节变化'),
    'V163': ('s23', '红绿灯模型的选材'),
    'V164': ('s10', '小木块被撞开的距离'),
    'V165': ('s02', '社会生活噪声'),
    'V166': ('s23', '保护水资源'),
    'V167': ('s23', '保护矿产资源'),
    'V168': ('s23', '矿产资源'),
    'V169': ('s10', '捏陶泥'),
    'V170': ('s23', '地球上的淡水资源'),
}
# Markers in the correct choices, in basic / transfer order, not just option positions.
SCIENCE_ANSWERS = {
    'V157': ('大轮边缘', '同一重物始终挂在小轴上'),
    'V158': ('蓝点在上，红点在下', '只遮下灯，屏上方亮点消失'),
    'V159': ('到达和离开月份', '保留原话并标出缺项'),
    'V160': ('身体表面长有羽毛', '乙归鱼类，丙归鸟类'),
    'V161': ('鼻腔→气管→支气管→肺', '交换两个标签'),
    'V162': ('迁徙可能帮助候鸟', '同一地点五年秋季每周'),
    'V163': ('能演示预定的切换次序', '只评价这套模型'),
    'V164': ('木块被推开', '较快时推动纸杯更远'),
    'V165': ('从声源传到走廊的途中', '隔壁同一位置重复测量'),
    'V166': ('擦洗时关水', '分别量两种洗法的用水量'),
    'V167': ('旧闹钟交服务台', '交换台、材料台、专人处理处'),
    'V168': ('铜矿石→铜→电线', '少用 6 千克新提取的铜'),
    'V169': ('材料仍是陶泥', '同一块陶泥做记号'),
    'V170': ('河流、湖泊、地下水', '汇入小河后成为河水的一部分'),
}


def load(path):
    return json.loads(path.read_bytes())


class ReadingSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load(HERE / 'pages.json')
        cls.entries = {r['id']: r for r in cls.rows}
        cls.originals = {r['id']: r for r in load(HERE.parent / 'R785/remaining.json')}
        cls.topics, cls.questions, cls.rules = {}, {}, {}
        cls.assignments, cls.bindings = defaultdict(list), defaultdict(list)
        cls.additions = []
        for stem in ('science', 'information-technology-senior'):
            bank = load(ROOT / 'content/subjects' / f'{stem}.json')
            for t in bank['topics']:
                cls.topics[t['id']] = t
                for i, e in enumerate(t['editions']):
                    for qid in e.get('diagnostic_questions', []):
                        if '.r787-' in qid:
                            cls.bindings[qid].append((t['id'], i))
            for q in bank['questions']:
                if '.r787-' in q['id']:
                    cls.additions.append(q['id'])
                cls.questions[q['id']] = q
            for standard, clauses in load(ROOT / 'content/standards' / f'{stem}.json').items():
                for clause in clauses:
                    key = standard, clause['section']
                    cls.rules[key] = clause
                    for qid in clause['questions']:
                        if '.r787-' in qid:
                            cls.assignments[qid].append(key)

    def test_distinct_readings_do_not_replace_the_original_entry(self):
        self.assertEqual([r['id'] for r in self.rows], list(CASES))
        fields = ('name', 'volume', 'band', 'grade', 'unit', 'chapter', 'location', 'reference', 'reader')
        for code, row in self.entries.items():
            with self.subTest(code=code):
                i, topic_grade, grade, printed, pdf, _ = CASES[code]
                gap = self.originals[code]
                topic = self.topics[gap['topic']]
                self.assertEqual((row['original'], row['topic'], row['subject'], row['title']),
                                 (code, topic['id'], topic['subject'], topic['title']))
                self.assertEqual((row['topic_grade'], topic['grade']), (topic_grade, topic_grade))
                self.assertEqual((row['index'], row['grade'], row['end_grade']), (i, grade, grade))
                self.assertEqual(row['band'], '高中' if grade > 9 else '初中' if grade > 6 else '小学')
                self.assertIs(row['counts_as_original_page'], False)
                self.assertIs(row['new'], True)
                self.assertNotIn('items', row)
                self.assertNotEqual(row['reference'], gap['reference'])
                old, = [e for e in before_r792(topic)[:i] if e['reference'] == gap['reference']]
                self.assertEqual((old['name'], old['volume']), (gap['edition'], gap['volume']))
                if code == 'V016':
                    self.assertEqual(row['reader'], old['reference'])
                    self.assertEqual(old['diagnostic_questions'], [topic['id'] + s for s in ('.q1', '.q2')])
                else:
                    self.assertEqual(gap['kind'], 'standard')
                    self.assertFalse(old.get('diagnostic_questions'))
                    self.assertEqual(old['grade'], 3 if code == 'V169' else grade)
                    self.assertIn(f"印刷第{REGISTRATION.get(code, CASES[code][-1][0])}页", old['location'])
                    self.assertEqual(old['reference'] != row['standard_reference'], code in REGISTRATION)
                    stem, _ = SCIENCE_PAGES[code]
                    book_id, digest = BOOKS[stem]
                    self.assertEqual((row['file'], row['sha256']), (f'main/{stem}.pdf', digest))
                    self.assertIn(book_id, row['reference'])
                    self.assertIn(book_id, row['reader'])
                    self.assertEqual('五四学制' in row['name'], stem == 's23')
                    self.assertEqual([(s['printed'], s['pdf']) for s in row['cover_sources']], [(None, 1)])
                    extra = {'V161': [(19, 26)], 'V162': [(56, 61)]}.get(code, [])
                    self.assertEqual([(s['printed'], s['pdf']) for s in row['sources'][1:]], extra)
                actual = topic['editions'][i]
                self.assertEqual(actual, {**{k: row[k] for k in fields}, 'diagnostic_questions': row['questions']})
                self.assertEqual((row['printed'], row['pdf'], row['leaf'], row['format']),
                                 (printed, pdf, pdf, 'PDF'))
                self.assertIn(f'印刷第{printed}页', row['location'])
                self.assertIn(f'PDF第{pdf}页', row['location'])
                self.assertTrue(row['reason'].strip())
                primary = row['sources'][0]
                self.assertEqual((primary['printed'], primary['pdf'], primary['url']),
                                 (printed, pdf, row['reference']))
                base = urldefrag(row['reference']).url
                self.assertTrue(base.startswith('https://'))
                self.assertRegex(row['sha256'], r'^[0-9a-f]{64}$')
                self.assertTrue(row['cover_sources'])
                for source in row['sources'] + row['cover_sources']:
                    self.assertEqual(source['sha256'], row['sha256'])
                    self.assertGreater(source['pdf'], 0)
                    self.assertEqual(source['url'], f"{base}#page={source['pdf']}")
                    self.assertTrue(source['locator'].strip())

    def test_assigned_clause_pages(self):
        # Use the numbered image inventory and the PDF edition already reviewed in R759.
        photos = {s['printed']: s for s in load(HERE.parent / 'R759/standard-summary.json')['pages']}
        it, = [s for s in load(HERE.parent / 'R759/standards.json')['pdfs'] if s['standard'] == IT]
        for code, row in self.entries.items():
            with self.subTest(code=code):
                standard = IT if code == 'V016' else SCIENCE
                self.assertEqual(row['standard'], standard)
                key = standard, row['section']
                rule = self.rules[key]
                self.assertIn(row['topic'], rule['topics'])
                self.assertEqual(row['standard_pages'], CASES[code][-1])
                self.assertEqual(row['standard_pages'], rule['printed_pages'])
                self.assertEqual(row['standard_reference'], rule['reference'])
                self.assertEqual(row['standard_sources'][0]['url'], rule['reference'])
                self.assertEqual([s['printed'] for s in row['standard_sources']], rule['printed_pages'])
                for src in row['standard_sources']:
                    self.assertTrue(src['locator'].strip())
                    printed = src['printed']
                    if standard == IT:
                        self.assertIn('普通高中信息科技课程标准', src['locator'])
                        leaf = printed + it['offset']
                        self.assertEqual(src['pdf'], leaf)
                        self.assertEqual(src['url'], f"{it['url']}#page={leaf}")
                        self.assertEqual(src['sha256'], it['sha256'])
                    else:
                        self.assertIsNone(src.get('pdf'))
                        for field in ('url', 'sha256'):
                            self.assertEqual(src[field], photos[printed][field])

    def test_only_the_new_pairs_are_bound_here(self):
        expected = [qid for row in self.rows for qid in row['questions']]
        self.assertEqual(len(set(expected)), 2 * len(CASES))
        self.assertCountEqual(self.additions, expected)
        self.assertEqual(self.bindings.keys(), set(expected))
        self.assertEqual(self.assignments.keys(), set(expected))
        for row in self.rows:
            topic = row['topic']
            self.assertEqual(len(row['questions']), 2)
            for transfer, qid in enumerate(row['questions']):
                with self.subTest(qid=qid):
                    q = self.questions[qid]
                    role = 'transfer' if transfer else 'basic'
                    self.assertEqual(qid, f"{topic}.r787-{row['id'].lower()}-{role}")
                    self.assertEqual(self.bindings[qid], [(topic, row['index'])])
                    self.assertEqual(self.assignments[qid], [(row['standard'], row['section'])])
                    self.assertEqual((q['topic'], q['type']), (topic, 'choice'))
                    self.assertIs(q['transfer'], bool(transfer))
                    self.assertIs(q['textbook_only'], True)
                    self.assertTrue(all(q[f].strip() for f in ('prompt', 'hint', 'feedback')))
                    self.assertEqual(len(q['options']), 3)
                    self.assertEqual(len({s.strip() for s in q['options'] if s.strip()}), 3)
                    self.assertIs(type(q['correct']), int)
                    self.assertIn(q['correct'], range(len(q['options'])))

    def test_course_guide_is_not_the_student_web_lesson(self):
        row = self.entries['V016']
        self.assertEqual(row['file'], 'it/apcentral.pdf')
        self.assertEqual(row['reference'],
                         'https://apcentral.collegeboard.org/media/pdf/ap-comp-sci-principles-cppg-uche.pdf#page=13')
        self.assertEqual(row['sha256'], '6a3d97bba54fa8b00105288ec89cf508f5c6fb0f68083b41270bb740b9b4b5c7')
        self.assertEqual([(s['printed'], s['pdf']) for s in row['cover_sources'] + row['sources']],
                         [(None, 1), (10, 13), (47, 50)])
        self.assertIn('Chinma Uche', row['cover_sources'][0]['locator'])
        self.assertIn('2015年6月9日', row['sources'][1]['locator'])
        self.assertIn('App Inventor Setup', row['chapter'])
        self.assertIn('课堂设例', row['location'])
        self.assertIn('未写测试应用名称', row['reason'])
        self.assertIn('内容要求 2.3', row['section'])
        basic, transfer = [self.questions[qid] for qid in row['questions']]
        self.assertIn('模拟器首页显示“校展 2”', basic['options'][basic['correct']])
        self.assertIn('两端分别从初始状态运行', transfer['options'][transfer['correct']])
        self.assertIn('0、1、2、0', transfer['feedback'])

    def test_science_choices_and_model_scope(self):
        for code, answers in SCIENCE_ANSWERS.items():
            with self.subTest(code=code):
                for key, marker in zip(self.entries[code]['questions'], answers, strict=True):
                    q = self.questions[key]
                    self.assertIn(marker, q['options'][q['correct']])
        self.assertIn('轮轴为课堂模型', self.entries['V157']['sources'][0]['locator'])
        self.assertIn('针孔与光屏为课堂模型', self.entries['V158']['sources'][0]['locator'])
        self.assertIn('调查背景', self.entries['V167']['sources'][0]['locator'])
        self.assertIn('课堂另设', self.entries['V167']['sources'][0]['locator'])

    @unittest.skipUnless(EVIDENCE, 'Set R787_EVIDENCE to replay the original PDFs and standard images')
    def test_original_file_digests(self):
        files = {}
        for row in self.rows:
            for src in row['sources'] + row['cover_sources']:
                self.assertEqual(files.setdefault(row['file'], src['sha256']), src['sha256'])
            for src in row['standard_sources']:
                name = 'main/itstd.pdf' if row['standard'] == IT else f"main/std{src['printed']}.webp"
                self.assertEqual(files.setdefault(name, src['sha256']), src['sha256'])
        for name, digest in files.items():
            with self.subTest(name=name), (Path(EVIDENCE) / name).open('rb') as stream:
                header = stream.read(12)
                if name.endswith('.webp'):
                    self.assertEqual((header[:4], header[8:]), (b'RIFF', b'WEBP'))
                else:
                    self.assertTrue(header.startswith(b'%PDF-'))
                stream.seek(0)
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), digest)

    @unittest.skipUnless(EVIDENCE and find_spec('pypdfium2'), 'Optional original-page text replay with PDFium')
    def test_printed_numbers_and_page_evidence(self):
        import pypdfium2 as pdf

        def page_text(book, leaf):
            page = book[leaf - 1]
            return page.get_textpage().get_text_bounded()

        source = Path(EVIDENCE)
        for stem in BOOKS:
            doc = pdf.PdfDocument(source / f'main/{stem}.pdf')
            try:
                for code, (book, words) in SCIENCE_PAGES.items():
                    if book != stem:
                        continue
                    with self.subTest(code=code):
                        row = self.entries[code]
                        raw = page_text(doc, row['pdf'])
                        # The Wuhan books print the number on the side, others at the foot.
                        self.assertIn(str(row['printed']), [line.strip() for line in raw.splitlines()])
                        self.assertIn(words, ''.join(raw.split()))
                        if code == 'V161':
                            digestive = page_text(doc, 26)
                            self.assertIn('19', digestive.splitlines())
                            self.assertIn('食管', digestive)
            finally:
                doc.close()
        guide = pdf.PdfDocument(source / 'it/apcentral.pdf')
        try:
            self.assertIn('Chinma Uche', page_text(guide, 1))
            lesson = ' '.join(page_text(guide, 13).split())
            for token in ('College Board. 10', 'Mobile CSP section 1.4', 'the emulator', 'displayed the test app'):
                self.assertIn(token, lesson)
            references = ' '.join(page_text(guide, 50).split())
            self.assertIn('College Board. 47', references)
            self.assertIn('Mobile CSP. Accessed June 9, 2015', references)
        finally:
            guide.close()
        syllabus = pdf.PdfDocument(source / 'main/itstd.pdf')
        try:
            start, end = [''.join(page_text(syllabus, i).split()) for i in (37, 38)]
            self.assertIn('34普通高中信息科技课程标准', start)
            self.assertIn('2.3在具体的移动应用设计实践中', start)
            self.assertIn('35解基于图形化开发工具', end)
            self.assertIn('能利用模拟器测试移动应用程序', end.split('2.4')[0])
        finally:
            syllabus.close()


if __name__ == '__main__':
    unittest.main()
