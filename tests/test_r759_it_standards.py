"""Check the printed locators in the 2025 revision of senior information technology.

R759_IT_STANDARD_PDF may point to a local copy of the 64-page source PDF.
"""
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
KEY = 'moe-senior-information-technology-2025'
PDF = ('https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/'
       '999999/uploads/ue/2025/12/19/6945045625ea9/1766130774_1552_68070.pdf')
DIGEST = 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73'
# Each entry gives the pages of the numbered requirements, then the achievement paragraph.
# A tuple denotes one paragraph continuing onto the next page.
MODULES = {
    '必修模块 1 数据与计算': ([12] * 7, 14),
    '必修模块 2 信息系统与社会': ([15] * 8, 17),
    '选择性必修模块 1 数据与数据结构': ([18] * 7, 19),
    '选择性必修模块 2 网络基础': ([20] * 7 + [(20, 21)], 22),
    '选择性必修模块 3 数据管理与分析': ([23] * 8, (24, 25)),
    '选择性必修模块 4 人工智能初步': ([25, 25, 25, (25, 26), 26, 26, 26], (26, 27)),
    '选择性必修模块 5 三维设计与创意': ([27] * 3 + [28] * 4, 29),
    '选择性必修模块 6 开源硬件项目设计': ([30] * 8, 32),
    '选修模块 1 算法初步': ([33] * 7, 34),
    '选修模块 2 移动应用设计': ([34, 34, (34, 35)] + [35] * 5, 36),
}
# The appendix restarts parenthesised item numbers at each level, even mid-page.
APPENDIX = {
    '信息意识': ([56] * 5, [56, 57, 57, 57], [57] * 4),
    '计算思维': ([57] * 3, [58] * 4, [58] * 3),
    '数字化学习与创新': ([58] * 4, [59] * 3, [59] * 3),
    '信息社会责任': ([59] * 4, [60] * 3, [60] * 3),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class SeniorITStandardsR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rows = read('content/standards/information-technology-senior.json')[KEY]
        cls.clauses = {r['section']: r for r in rows}
        if len(rows) != len(cls.clauses):
            raise AssertionError('Duplicate senior IT standard section')

    def check_locator(self, label, span):
        pages = [span] if isinstance(span, int) else list(span)
        suffix = '–'.join(map(str, pages))
        section = f'{label} · 印刷第{suffix}页'
        with self.subTest(section=section):
            row = self.clauses[section]
            self.assertEqual(row['printed_pages'], pages)
            self.assertEqual(row['reference'], f'{PDF}#page={pages[0] + 3}')

    def test_module_content_and_achievement(self):
        for module, (requirements, achievement) in MODULES.items():
            number = module.split()[1]
            for i, span in enumerate(requirements, 1):
                self.check_locator(f'{module} · 内容要求 {number}.{i}', span)
            self.check_locator(f'{module} · 学业要求', achievement)

    def test_objectives_and_quality_table(self):
        goals = [('信息意识', 6), ('计算思维', 6), ('数字化协同创新', (6, 7)), ('信息社会责任', 7)]
        for i, (title, span) in enumerate(goals, 1):
            self.check_locator(f'课程目标 · 目标要求 {i} {title}', span)
        # Table 2 item 2-1 resumes above 2-2 on page 39. Only 3-4 falls on page 40.
        for level, spans in enumerate(([38] * 4, [(38, 39), 39, 39, 39], [39, 39, 39, 40]), 1):
            for i, span in enumerate(spans, 1):
                self.check_locator(f'学业质量 · 水平 {level} · 表2 {level}-{i}', span)

    def test_appendix_levels(self):
        for title, levels in APPENDIX.items():
            for level, items in enumerate(levels, 1):
                for i, page in enumerate(items, 1):
                    self.check_locator(f'附录 · {title} · 水平 {level}（{i}）', page)

    def test_same_pdf_as_r757(self):
        prior = [row for row in read('handoff/R757/alternates.json') if row['standard'] == KEY]
        self.assertTrue(prior)
        for row in prior:
            clause = self.clauses[row['section']]
            sources = row['standard_sources']
            self.assertEqual(clause['printed_pages'], [s['printed'] for s in sources])
            for src in sources:
                leaf = src['printed'] + 3
                self.assertEqual((src['sha256'], src['url'], src['pdf']), (DIGEST, f'{PDF}#page={leaf}', leaf))
        if os.environ.get('R759_IT_STANDARD_PDF'):
            self.assertEqual(sha256(Path(os.environ['R759_IT_STANDARD_PDF']).read_bytes()).hexdigest(), DIGEST)


if __name__ == '__main__':
    unittest.main()
