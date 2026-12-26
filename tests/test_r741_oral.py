"""Verify Grade 1 spoken exercises against the two independent R741 workbooks."""
import csv
from hashlib import sha256
import io
import json
import re
import unittest
from zipfile import ZipFile

from grade_nine_routes import CONTENT

HERE = CONTENT.parent / 'handoff/R741'
ORAL = HERE / 'Knowhow-R741-grade-1-oral.zip'
MAIN = HERE / 'Knowhow-R741-handoff.zip'
GRADES = HERE / 'Knowhow-R741-grades-1-9.zip'


def records(archive, path):
    with io.TextIOWrapper(archive.open(path), encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


class GradeOneOralPractice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(MAIN) as z:
            cls.source = [r for r in records(z, 'teacher/全年级复习题号.csv')
                          if (r['年级'], r['学科'], r['跨科路径']) == ('1', '数学', '先复习同科')]
        with ZipFile(ORAL) as z:
            cls.cards = records(z, 'teacher/口头练习.csv')
            cls.links = records(z, 'teacher/课标与复习题号.csv')

    def test_manifest_and_totals(self):
        state = json.loads((HERE / 'state.json').read_bytes())
        self.assertEqual(state['sha256'], sha256(MAIN.read_bytes()).hexdigest())
        self.assertEqual(state['grades_sha256'], sha256(GRADES.read_bytes()).hexdigest())
        self.assertEqual(state['oral'], dict(groups=66, prompts=132, sources=61, sections=15,
                                             sha256=sha256(ORAL.read_bytes()).hexdigest()))
        files = ['index.html', 'student/口头练习.html', 'teacher/口头练习.csv',
                 'teacher/课标与复习题号.csv', '使用说明.txt']
        with ZipFile(ORAL) as z:
            self.assertCountEqual(z.namelist(), [*files, 'sha256.json'])
            self.assertEqual(json.loads(z.read('sha256.json')),
                             {name: sha256(z.read(name)).hexdigest() for name in files})

    def test_book_and_question_references(self):
        self.assertEqual(len(self.source), 66)
        self.assertEqual(len({r['知识点编号'] for r in self.source}), 66)
        self.assertEqual(len({r['教材原页'] for r in self.source}), 61)
        self.assertEqual(len({r['对应条目'] for r in self.source}), 15)
        with ZipFile(GRADES) as z:
            bank = {q['题号']: q for name in ('题目', '分册补充题')
                    for q in records(z, f'grade-1/数学/student/{name}.csv')}
        pages = json.loads((HERE / 'oral-sources.json').read_bytes())
        self.assertEqual({p['codes'][0] for p in pages.values() if 'pageNote' in p},
                         {'A038', 'A057', 'A061', 'A064'})
        for i, row in enumerate(self.source, 1):
            code = f'A{i:03d}'
            with self.subTest(code=code):
                expected = {k: v for k, v in row.items() if k != '选练组号'}
                self.assertTrue(all(v.strip() for v in expected.values()))
                page = pages[row['教材原页']]
                if 'pageNote' in page:
                    expected['教材位置'] = (f"印刷第 {page['printed']} 页（国家平台第 {page['image']} 图）。"
                                        + page['pageNote'])
                self.assertEqual(self.links[i-1], {'组号': code, **expected})
                self.assertEqual([row[k] for k in ('同科年级', '中间年级', '跨科年级')], ['1'] * 3)
                self.assertEqual(row['中间学科'], '数学')
                self.assertNotEqual(row['跨科学科'], '数学')
                for kind in ('基础', '迁移'):
                    q = bank[row['同页' + kind + '题']]
                    self.assertEqual((q['知识点编号'], q['任务']), (row['知识点编号'], kind))
        self.assertEqual(len(self.links), 66)
        self.assertFalse({q['题干'] for q in bank.values()} &
                         {r[k] for r in self.cards for k in ('基础题', '迁移题')})

    def test_original_pages(self):
        pages = json.loads((HERE / 'oral-sources.json').read_bytes())
        self.assertEqual(set(pages), {row['教材原页'] for row in self.source})
        self.assertEqual(len({page['sha256'] for page in pages.values()}), 61)
        for url, page in pages.items():
            matched = [r for r in self.links if r['教材原页'] == url]
            self.assertEqual(page['codes'], [r['组号'] for r in matched])
            self.assertRegex(page['sha256'], r'^[0-9a-f]{64}$')
            self.assertTrue(url.endswith(f"/{page['image']}.jpg"))
            for row in matched:
                self.assertEqual(page['book'], row['版本与册次'])
                printed = re.match(r'(?:印刷|教材)第\s*(\d+)\s*页', row['教材位置'])
                self.assertEqual(page['printed'], int(printed[1]))

    def test_prompts_references_and_observations(self):
        with (HERE / 'oral.csv').open(encoding='utf-8-sig', newline='') as stream:
            self.assertEqual(self.cards, list(csv.DictReader(stream)))
        fields = ['组号', '知识点编号', '基础题', '基础参考', '迁移题', '迁移参考', '教师观察点']
        self.assertEqual(len(self.cards), 66)
        for i, (card, row) in enumerate(zip(self.cards, self.source, strict=True), 1):
            with self.subTest(group=i):
                self.assertEqual(list(card), fields)
                self.assertEqual((card['组号'], card['知识点编号']), (f'A{i:03d}', row['知识点编号']))
                for key in fields[2:]:
                    text = card[key]
                    self.assertTrue(text and text == text.strip(), key)
                    self.assertNotRegex(text, r'[\t\r\n:;：；]')
                    self.assertRegex(text, r'[\u4e00-\u9fff].*[。？]$')
        self.assertEqual(len({r[k] for r in self.cards for k in ('基础题', '迁移题')}), 132)
        self.assertEqual(len({r['教师观察点'] for r in self.cards}), 66)
