"""Regression checks for teacher guidance, including the two uses of a plus sign."""
import hashlib
import json
import runpy
import unittest
from zipfile import ZipFile

from export_grade_practice import CONTENT, curriculum_entries, read
from grade_stage import english_use, reference_level, stage_guide, usage

HERE = CONTENT.parent / 'handoff/R715'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))
BOOK = HERE / 'Knowhow-R715-grades-1-9.zip'
PACK = HERE / 'Knowhow-R715-handoff.zip'
records = VERIFY['records']
PRISM = 'math.identify-prism-parts-from-bases'
PRISM_R715 = '在模型上给两个底面涂同色，用手摸连接对应顶点的棱，逐个指出侧面。'
PRISM_R828 = '在模型上把两个底面分别涂成红色和蓝色，用手摸连接对应顶点的棱，逐个指出侧面。'


class GradeStage(unittest.TestCase):
    def test_release(self):
        VERIFY['verify'](PACK, BOOK, HERE.parent / 'R714/Knowhow-R714-grades-1-9.zip')
        with ZipFile(PACK) as z:
            for name in ['README.md', 'state.json', 'verify.py']:
                self.assertEqual(z.read(name), (HERE / name).read_bytes())
            # The R715 archive predates the correction to the two colours in the prism task.
            archived = z.read('math-stage-notes.json')
            current = (CONTENT / 'practice/math-stage-notes.json').read_bytes()
            self.assertEqual(json.loads(archived)[PRISM], PRISM_R715)
            self.assertEqual(json.loads(current)[PRISM], PRISM_R828)
            self.assertEqual(archived.count(PRISM_R715.encode()), 1)
            self.assertEqual(archived.replace(PRISM_R715.encode(), PRISM_R828.encode(), 1), current)
            self.assertEqual(json.loads(z.read('state.json'))['sha256'][BOOK.name],
                             hashlib.sha256(BOOK.read_bytes()).hexdigest())

    def test_rebuild_guidance_from_registered_pairs(self):
        entries = curriculum_entries()
        with ZipFile(PACK) as package:
            notes = json.loads(package.read('math-stage-notes.json'))
        with ZipFile(BOOK) as z:
            for name in sorted(VERIFY['SHEETS']):
                folder = name.rsplit('/', 1)[0] + '/'
                rows = records(z, folder + '选练.csv')
                pages = records(z, folder + '同页选练.csv')
                standards = records(z, folder + '同页课标.csv')
                for r, page in zip(rows, pages, strict=True):
                    r[1] = int(r[1])
                    page[2:4] = map(int, page[2:4])
                def rebuild():
                    return list(stage_guide(rows, [[]] + pages, [[]] + standards, entries, notes))[1:]
                self.assertEqual(records(z, name), [list(map(str, row)) for row in rebuild()])
                standards[0][4] = '另用登记题组'
                self.assertEqual(rebuild()[0][16:18], ['', ''])
                pages[0][-1] = 'unrelated'
                with self.assertRaises(ValueError):
                    rebuild()

    def test_stage_index_has_the_selected_edition_and_both_questions(self):
        notes = read('practice/math-stage-notes.json')
        found = set()
        with ZipFile(BOOK) as z:
            for label in ('4', '56'):
                lines = (CONTENT / f'textbooks/math-grade{label}-stage-links.md').read_text().splitlines()
                for grade in label:
                    for r in records(z, f'grade-{grade}/数学/teacher/年级与学段.csv'):
                        if r[0] in notes:
                            matching = [s for s in lines if all(u in s for u in (r[10], r[11], *r[13:16]))]
                            self.assertEqual(len(matching), 1, r[0])
                            found.add(r[0])
        self.assertEqual(found, notes.keys())

    def test_different_plus_signs(self):
        self.assertEqual(english_use(9, '三级 九年级 表19 表达性技能 +2')[0], '级别加号选学')
        self.assertEqual(english_use(6, '二级+ 表16 理解性技能 分节阅读')[0], '级别加号选学')
        self.assertEqual(english_use(9, '附录 4 第 142 页 · 三（八）主谓一致（仅理解）')[0], '三级语法仅理解')
        self.assertEqual(english_use(9, '附录 4 第 142 页 · 三（七）3 限定性关系从句')[0], '关系从句辨认')

    def test_misplaced_level_or_year(self):
        for grade, label in ((5, '三级 表8'), (7, '三级 九年级 表19 理解性技能 1')):
            with self.assertRaises(ValueError):
                english_use(grade, label)
        with self.assertRaises(ValueError):
            reference_level('数学', 10)

    def test_wusi_and_missing_guidance(self):
        args = ('数学', 6, '第四学段 · 数与代数', 'test')
        self.assertEqual(usage(*args, {'test': '按册选练'}, True)[0], '五四衔接')
        self.assertEqual(usage(*args, {'test': '先看总量'}, False)[0], '后段体验')
        with self.assertRaises(ValueError):
            usage(*args, {}, False)
