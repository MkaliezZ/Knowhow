"""Verify published R724 selections and the separation of earlier evidence from main routes."""
from collections import Counter
import json
from pathlib import Path
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import safe
from grade_nine_routes import early_evidence, read

HERE = Path(__file__).resolve().parents[1] / 'handoff/R724'
VERIFY = runpy.run_path(str(HERE / 'verify.py'))
ROWS = VERIFY['rows']
BASE = HERE.parent / 'R723/Knowhow-R723-handoff.zip'


class Workbook(unittest.TestCase):
    def test_pack_and_review_tables(self):
        VERIFY['verify']()

    def test_older_ids_and_additional_evidence(self):
        early = early_evidence()
        # R729 adds 11 Grade 7 past-tense items, four also indexed by vocabulary.
        later = {(q, section) for q, section in early if '.r729-g7-past-' in q}
        self.assertEqual((len(later), len({q for q, _ in later})), (15, 11))
        early -= later
        self.assertEqual(Counter(q.split('.')[0] for q, _ in early), {'math': 19, 'english': 1792})
        with ZipFile(BASE) as old, ZipFile(VERIFY['PACK']) as new:
            def evidence(z):
                refs = {r[0]: r[2] for r in ROWS(z, 'teacher/课标查阅')}
                return {(q, refs[s]) for code, q, sections in ROWS(z, 'teacher/逐题课标')
                        for s in sections.split('、') if s in refs}

            before, after = evidence(old), evidence(new)
            self.assertEqual(after - before, early)
            self.assertFalse(before - after)
            old_rows = ROWS(old, 'teacher/分册选练')
            pages = ROWS(new, 'teacher/分册选练')
            copied = Counter()
            for a, b in zip(old_rows, pages[:len(old_rows)], strict=True):
                self.assertEqual(a[:8] + a[10:18], b[:8] + b[10:18], a[0])
                if a[8] != b[8]:
                    self.assertFalse(a[8])
                    self.assertTrue(a[9].replace(' ', '').startswith('第' + b[8] + '页'))
                    copied[a[3]] += 1
                if a[0] != 'M0061':
                    self.assertEqual(a[9], b[9])
                if a[0] in ('E5810', 'E5811'):
                    self.assertEqual(a[20], '附录 3 第 135 页 · 不规则动词 · read')
                    self.assertEqual(b[20], '三级 表9 语音知识 6')
                elif a[18] == '同条登记':
                    self.assertEqual(a[18:], b[18:])
            self.assertEqual(copied, {'数学': 43, '英语': 71})
            old_tasks = ROWS(old, 'student/题目')
            tasks = ROWS(new, 'student/题目')
            self.assertEqual([a[:7] + a[8:] for a in old_tasks],
                             [b[:7] + b[8:] for b in tasks[:len(old_tasks)]])
            changed = {a[0] for a, b in zip(old_tasks, tasks) if a[7] != b[7]}
            interview = next(p for p in pages if p[0] == 'E0217')
            self.assertEqual(changed, set(interview[16:18]))
            bank = {q['id']: q for q in read('subjects/english-junior-grade7.json')['questions']}
            for row in tasks:
                if row[0] in changed:
                    self.assertEqual(row[7], safe(bank[row[1]]['prompt']))

    def test_lesson_content_and_grade(self):
        lessons = json.loads((HERE / 'lessons.json').read_bytes())
        with ZipFile(VERIFY['PACK']) as z:
            pages = {r[0]: r for r in ROWS(z, 'teacher/分册选练')}
            tasks = {r[0]: r for r in ROWS(z, 'student/题目')}
            answers = {r[0]: r for r in ROWS(z, 'teacher/答案')}
            pairs = {r[0]: r[8] for r in ROWS(z, 'teacher/选练核对') if r[8]}
            self.assertEqual(len(lessons), len(set(pairs.values())))
            seen = set()
            for lesson in lessons:
                group = pairs[lesson['groups'][0]]
                self.assertEqual(set(lesson['groups']), {g for g, alt in pairs.items() if alt == group})
                page = pages[group]
                self.assertEqual([page[12], page[20]], [lesson['topic'], lesson['section']])
                for mode, code in zip(('basic', 'transfer'), page[16:18], strict=True):
                    question = lesson[mode]
                    self.assertEqual(tasks[code][7], safe(question['prompt']))
                    self.assertEqual(json.loads(answers[code][5]), [question['answer']])
                    self.assertEqual(answers[code][-1], safe(question['explanation']))
                    seen.add(question['prompt'])
            self.assertEqual(len(seen), 24)


if __name__ == '__main__':
    unittest.main()
