"""Check R758 science references. Set R758_SCIENCE_EVIDENCE to replay 11 books and teacher.html."""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urlsplit

from page_reference import has_page, page_numbers
from r761_placements import before_r761


ROOT = Path(__file__).resolve().parents[1]
# Edition index, contents leaf, unit, lesson, (printed page, PDF leaf, page cue), scope, missing evidence.
LESSONS = {
    'V180': (0, 3, '第一单元 校园里的植物', '第3课 观察校园里的植物',
             [(11, 13, '认识更多周围的植物')], '紫玉兰、蒲公英', '根在土中的位置和形态'),
    'V181': (0, 4, '第二单元 溶解与分离', '第7课 把它们分离',
             [(24, 27, '滤纸的折法')], '过滤装置', '孔径与粒径'),
    'V182': (0, 4, '第一单元 食物与消化', '第3课 食物的消化',
             [(11, 14, '了解消化器官的功能')], '食物的路径', '内壁平滑或带褶'),
    'V183': (1, 4, '第五单元 小小建筑师', '第15课 建筑中的材料',
             [(53, 56, '建筑材料')], '钢材、砖和水泥', '背面的水迹'),
    'V186': (0, 4, '第二单元 水和空气', '第5课 把它们放进水里',
             [(18, 21, '酸梅晶和食盐')], '食盐、酸梅晶', '等体积的实心样品'),
    'V187': (0, 4, '第二单元 水和空气', '第4课 水',
             [(16, 19, '水的用途')], '喷灌、饮用、清洗和发电', '两端的高度'),
    'V188': (0, 3, '第二单元 太阳月亮四季', '第5课 月亮',
             [(18, 20, '观察和记录'), (19, 21, '月相的名称')], '月相名称', '月面反射'),
    'V189': (0, 4, '第二单元 后代与亲代', '第7课 灭绝的远古动物',
             [(25, 28, '恐龙化石与地层')], '牙齿推测食性', '岩层没有倒转'),
    'V191': (0, 4, '第四单元 光', '第13课 光的反射',
             [(50, 53, '反射光')], '传播方向', '镜面的垂直距离'),
    'V194': (1, 4, '第四单元 自然资源', '第12课 各种各样的自然资源',
             [(45, 48, '了解海洋中的自然资源')], '航运、海洋生物和制盐', '地球总水量和淡水总量'),
    'V195': (0, 4, '第一单元 生物与环境', '第3课 保护生物与环境',
             [(11, 14, '红树林'), (10, 13, '保护生物与环境')], '前一页以草原为例', '取样格的位置'),
    'V199': (1, 5, '第四单元 消化与呼吸', '第13课 消化器官',
             [(65, 70, '消化器官示意图'), (66, 71, '消化器官简易模型')], '消化器官简易模型', '内壁平滑或带褶'),
    'V200': (1, 5, '第五单元 运动和能量', '第16课 运动中的能量',
             [(86, 91, '简易过山车')], '抬高起点有助于小球通过回环', '提升高度相同'),
    'V201': (0, 5, '第五单元 建造“植物工厂”', '第19课 建造微型“植物工厂”',
             [(94, 99, '水泵'), (95, 100, '模型与评议'), (96, 101, '评估报告单')], '水泵、管线和滴箭', '双向测试'),
    'V204': (1, 5, '第五单元 制作简易乐器', '第19课 制作与展示',
             [(99, 104, '自制乐器展演')], '自制乐器', '小船的载重和稳定性'),
}
SHARED = {'V182': 'V181', 'V183': 'V181', 'V187': 'V186', 'V191': 'V189'}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class ScienceR758(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read('handoff/R758/science.json')
        cls.prior = {p['id']: p for p in read('handoff/R754/primary.json')['excluded']}
        cls.pending = {p['id']: p for p in read('handoff/R754/remaining.json')}
        data = read('content/subjects/science.json')
        cls.topics = {t['id']: t for t in data['topics']}
        cls.bank = {q['id']: q for q in data['questions']}

    def test_original_placements(self):
        self.assertCountEqual([r['id'] for r in self.rows], LESSONS)
        self.assertEqual(self.prior.keys(), LESSONS.keys())
        for row in self.rows:
            code, old, book = row['id'], row['before'], row['after']
            with self.subTest(code=code):
                prior, gap, topic = self.prior[code], self.pending[code], self.topics[row['topic']]
                self.assertFalse(prior['counts_as_textbook_page'])
                self.assertEqual((row['topic'], old['name'], old['volume'], old['reference']),
                                 (gap['topic'], gap['edition'], gap['volume'], gap['reference']))
                self.assertEqual((topic['subject'], topic['title'], topic['grade']),
                                 ('科学', row['title'], row['topic_grade']))
                self.assertEqual((row['topic'], row['title'], row['topic_grade']),
                                 (prior['topic'], prior['title'], prior['topic_grade']))
                self.assertEqual((book['name'], book['volume'], book.get('grade', topic['grade']), book['band']),
                                 (old['name'], old['volume'], prior['grade'], '小学'))
                index, contents, unit, lesson, *_ = LESSONS[code]
                self.assertEqual((row['index'], row['contents_pdf'], book['unit'], book['chapter']),
                                 (index, contents, unit, lesson))
                matches = [(i, e) for i, e in enumerate(before_r761(code, topic))
                           if (e['name'], e['volume']) == (book['name'], book['volume'])]
                self.assertEqual(matches, [(index, book)])
                self.assertNotIn('diagnostic_questions', book)
                self.assertNotIn('questions', row)

    def test_twenty_pages_in_eleven_books(self):
        pages, books = set(), {}
        for row in self.rows:
            code, book, sources = row['id'], row['after'], row['sources']
            with self.subTest(code=code):
                expected, scope, limit = LESSONS[code][4:]
                self.assertIn(scope, row['scope'])
                self.assertIn(limit, row['limit'])
                printed, leaf, _ = expected[0]
                self.assertEqual(book['location'], f"印刷第{printed}页（PDF第{leaf}页）。{row['scope']}{row['limit']}")
                self.assertTrue(has_page(book))
                self.assertEqual(page_numbers(book), (str(printed), ''))
                self.assertEqual(book['reference'], sources[0]['url'])
                prior = self.prior[code]['sources'][0]
                base = prior['url'].partition('#')[0]
                if code == 'V194':
                    # Same pinned textbook, served by jsDelivr in this release.
                    base = base.replace('raw.githubusercontent.com/TapXWorld/ChinaTextbook/',
                                        'cdn.jsdelivr.net/gh/TapXWorld/ChinaTextbook@')
                if base.endswith('.pdf'):
                    self.assertEqual(book['reader'], base + '#page=1')
                else:
                    reader = urlsplit(book['reader'])
                    self.assertEqual(reader.hostname, 'basic.smartedu.cn')
                    self.assertEqual(parse_qs(reader.query)['contentId'], [base.rsplit('/', 1)[1]])
                for src, (page, pdf, cue) in zip(sources, expected, strict=True):
                    self.assertEqual((src['printed'], src['pdf'], src['url']), (page, pdf, f'{base}#page={pdf}'))
                    self.assertEqual(src['sha256'], prior['sha256'])
                    self.assertIn(cue, src['locator'])
                    pages.add(src['url'])
                filename = SHARED.get(code, code) + '.pdf'
                self.assertEqual(books.setdefault(filename, prior['sha256']), prior['sha256'])
        self.assertEqual((len(pages), len(books), len(set(books.values()))), (20, 11, 11))
        if folder := os.environ.get('R758_SCIENCE_EVIDENCE'):
            for name, expected in books.items():
                with (Path(folder) / name).open('rb') as f:
                    self.assertEqual(hashlib.file_digest(f, 'sha256').hexdigest(), expected, name)

    def test_existing_questions_stay_on_alternate_books(self):
        alternates = {r['id']: r for version in (748, 749, 755)
                      for r in read(f'handoff/R{version}/alternates.json') if r['id'] in LESSONS}
        self.assertEqual(set(alternates), set(LESSONS) - {'V182'})
        used = set()
        for row in self.rows:
            with self.subTest(code=row['id']):
                # V182 and V199 share a concept and the existing grade-four pair.
                alt = alternates['V199' if row['id'] == 'V182' else row['id']]
                self.assertEqual(row['topic'], alt['topic'])
                placement = self.topics[row['topic']]['editions'][alt['index']]
                for k in ('name', 'volume', 'grade', 'reference', 'chapter'):
                    self.assertEqual(placement[k], alt[k])
                self.assertNotEqual(placement['reference'], row['after']['reference'])
                self.assertEqual(placement['diagnostic_questions'], alt['questions'])
                for key, transfer in zip(alt['questions'], (False, True), strict=True):
                    question = self.bank[key]
                    self.assertEqual((question['topic'], bool(question.get('transfer'))), (row['topic'], transfer))
                    used.add(key)
        self.assertEqual(len(used), 28)

    def test_sieve_example_is_teacher_material(self):
        row, = [r for r in self.rows if 'teaching_design' in r]
        self.assertEqual(row['id'], 'V181')
        design = row['teaching_design']
        self.assertEqual(design['url'], 'https://www.pep.com.cn/xxkx/xrjbxxkx/xrjkxwd/202005/t20200514_1951229.html')
        self.assertEqual(design['sha256'], '7924f16de902a3d5af86f7c6742112e5d3a1064ea12c13e982cdc832012565e7')
        self.assertIsNone(design['printed'])
        self.assertIsNone(design['pdf'])
        self.assertIn('鱼苗', design['locator'])
        self.assertIn('教师材料', design['locator'])
        self.assertNotIn('筛网', row['scope'])
        self.assertIn('人教社教学设计', row['limit'])
        if folder := os.environ.get('R758_SCIENCE_EVIDENCE'):
            data = (Path(folder) / 'teacher.html').read_bytes()
            self.assertEqual(hashlib.sha256(data).hexdigest(), design['sha256'])
            text = re.sub('<[^>]*>', '', data.decode('utf-8')).split('三、教学方法与手段')[1]
            self.assertIn('筛网', text.split('(一)', 1)[1].split('(二)', 1)[0])


if __name__ == '__main__':
    unittest.main()
