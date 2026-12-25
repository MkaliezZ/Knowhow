"""Check classroom evidence, inherited diagnostics and actual graph routes for R727."""
from collections import defaultdict
import csv
import io
import unittest
from urllib.parse import urlsplit
from zipfile import ZipFile

from export_core_practice import safe
from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from grade_stage import english_use, reference_level


BATCH = CONTENT.parent / 'handoff/R727'
PREVIOUS = BATCH.parent / 'R726/Knowhow-R726-handoff.zip'
PACK = BATCH / 'Knowhow-R727-handoff.zip'


def table(z, name, column=0):
    with io.TextIOWrapper(z.open(name + '.csv'), encoding='utf-8-sig', newline='') as f:
        rows = csv.reader(f)
        next(rows)
        result = {}
        for row in rows:
            k = row[column] if isinstance(column, int) else tuple(row[i] for i in column)
            if k in result:
                raise ValueError(f'Duplicate {name} key {k}')
            result[k] = row
        return result


class ClassroomPack(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.activities, cls.references = {}, {}
        for subject, prefix, count in [('math', 'M', 46), ('primary', 'P', 79), ('junior', 'J', 38)]:
            tasks = read(BATCH / f'{subject}.json')
            refs = read(BATCH / f'{subject}-standards.json')
            if len(tasks) != count or tasks.keys() != refs.keys() or any(k[0] != prefix for k in tasks):
                raise ValueError(f'Invalid classroom scope for {subject}')
            cls.activities.update(tasks)
            cls.references.update(refs)
        with ZipFile(PREVIOUS) as z:
            cls.pages = table(z, 'teacher/选练对照')
            cls.sources = table(z, 'teacher/题目出处')
            cls.old_tasks = table(z, 'student/题目')
            cls.old_answers = table(z, 'teacher/答案')
        with ZipFile(PACK) as z:
            cls.books = table(z, 'teacher/教材')
            cls.standards = table(z, 'teacher/课标')
            cls.routes = table(z, 'teacher/关联', (0, 2))
            cls.tasks = table(z, 'student/课堂题', 1)
            cls.answers = table(z, 'teacher/课堂答案', 1)
            cls.reviews = table(z, 'student/复习题')
            cls.solutions = table(z, 'teacher/复习答案')
        needed = {key for r in cls.routes.values() for key in (r[1], r[5], r[7]) if key}
        needed.update(r[19] for r in cls.books.values())
        wanted = {q for r in cls.routes.values() for q in r[11:13]} | {r[1] for r in cls.reviews.values()}
        cls.topics, cls.bank, cls.edges = {}, {}, defaultdict(set)
        for file in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(file)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in needed)
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in wanted and not q.get('preview'))
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in needed and b in needed and edge['reason'].strip():
                    cls.edges[frozenset((a, b))].add(safe(edge['reason']))
        cls.entries = curriculum_entries()
        cls.direct = standard_rows(cls.bank, {k: [t['subject']] for k, t in cls.topics.items()})

    def test_classroom_assignments(self):
        expected = {k for k, p in self.pages.items() if p[14] in ('同册参照', '同名参照', '同章参照')}
        expected.update(('M1566', 'P0256'))
        self.assertEqual(len(expected), 163)
        for records in (self.activities, self.books, self.standards):
            self.assertEqual(records.keys(), expected)
        ids = {'N' + code + suffix for code in expected for suffix in 'AB'}
        self.assertEqual(self.tasks.keys(), ids)
        self.assertEqual(self.answers.keys(), ids)
        self.assertEqual(len({r[6] for r in self.tasks.values()}), 326)
        changed = set()
        for code, task in self.activities.items():
            p, b = self.pages[code], self.books[code]
            key = task.get('topic', p[11])
            t = self.topics[key]
            if key != p[11]:
                changed.add(code)
            self.assertEqual(b[:9], [*p[:7], p[8], p[9]], code)
            self.assertEqual(b[9:13], [safe(task.get('title', p[12])), key, safe(t['title']), str(t['grade'])], code)
            self.assertTrue(1 <= t['grade'] <= int(p[2]) <= 9 and t['subject'] == p[1], code)
            self.assertEqual(b[14:18], [str(task['printed']), task['source'], task['sha256'], safe(task['focus'])], code)
            self.assertTrue(task['focus'].strip(), code)
            if task['source']:
                link = urlsplit(task['source'])
                self.assertTrue(link.scheme == 'https' and link.hostname, code)
                self.assertRegex(task['sha256'], r'^[0-9a-f]{64}$')
            else:
                self.assertEqual((code[0], b[13], b[14], b[16]), ('P', '正文待核', '', ''), code)
            for field, suffix, mode in [('basic', 'A', '基础'), ('transfer', 'B', '迁移')]:
                qid = 'N' + code + suffix
                prompt, reply, explanation = task[field]
                self.assertTrue(all(v.strip() for v in task[field]), qid)
                self.assertEqual(self.tasks[qid], [code, qid, p[2], p[1], b[9], mode, safe(prompt), ''])
                self.assertEqual(self.answers[qid], [code, qid, safe(reply), safe(explanation)])
        self.assertEqual(changed, {'M0142', 'M0184', 'M0246', 'M0420', 'M1138', 'M1313',
                                   'M1489', 'M1491', 'M1494', 'M1524'})

    def test_separate_classroom_and_review_standards(self):
        for code, section in self.references.items():
            old, row = self.pages[code], self.standards[code]
            subject, grade = old[1], int(old[2])
            # Classroom tasks have a teaching reference, not a registration
            # of their new short-answer IDs in the original question bank.
            self.assertEqual(row[:4], [code, subject, old[2], section])
            outcome, first, url = self.entries[subject, section]
            self.assertEqual(row[4:7], [safe(outcome), str(first), url], code)
            self.assertEqual(urlsplit(url).scheme, 'https')
            self.assertEqual(urlsplit(url).fragment, f'page={first + 3}', code)
            if subject == '英语':
                self.assertEqual(tuple(row[7:9]), english_use(grade, section), code)
            else:
                self.assertEqual(section.split()[0], reference_level(subject, grade), code)
                self.assertEqual(row[7], '同学段')
                self.assertTrue(row[8].strip())
            self.assertEqual(old[22], '同条登记')
            self.assertEqual(row[9:], [*old[23:26], self.entries[subject, old[23]][2]], code)
            self.assertTrue(urlsplit(row[12]).hostname)

    def test_r726_diagnostics(self):
        used = set()
        for code, b in self.books.items():
            p, src = self.pages[code], self.sources[code]
            self.assertEqual(b[18:], [p[14], p[11], p[12], src[1], src[2], src[4], *src[5:7], p[26]], code)
            for i in range(2):
                exercises, qids = p[19+i].split('、'), src[5+i].split('、')
                self.assertEqual(len(exercises), len(qids), code)
                for exercise, qid in zip(exercises, qids):
                    used.add(exercise)
                    sheet = self.reviews[exercise]
                    self.assertEqual(sheet, self.old_tasks[exercise])
                    self.assertEqual(self.solutions[exercise], self.old_answers[exercise])
                    self.assertEqual(sheet[1:3], [qid, p[11]], code)
                    self.assertEqual(self.solutions[exercise][1:3], [qid, p[11]], code)
                    q = self.bank[qid]
                    self.assertEqual((q['topic'], bool(q.get('transfer'))), (p[11], bool(i)), qid)
                    self.assertEqual(sheet[7], safe(q['prompt']), qid)
                    self.assertIn(p[23], {s for _, s in self.direct[qid]}, qid)
        self.assertEqual(self.reviews.keys(), used)
        self.assertEqual(self.solutions.keys(), used)
        self.assertEqual(len({self.reviews[k][1] for k in used}), 324)

    def test_every_review_step_and_grade(self):
        self.assertEqual(self.routes.keys(), {(k, side) for k in self.books for side in ('同科', '跨科')})
        for (code, side), row in self.routes.items():
            book = self.books[code]
            subject, grade, key = book[1], int(book[2]), book[10]
            end, via = row[5], row[7]
            target = self.topics[end]
            self.assertEqual(row[1], key)
            self.assertEqual(row[3:7], [target['subject'], str(target['grade']), end, safe(target['title'])])
            self.assertEqual(target['subject'] == subject, side == '同科')
            path = [key, via, end] if via else [key, end]
            self.assertEqual(len(path), len(set(path)), code)
            if via:
                self.assertEqual((side, self.topics[via]['subject']), ('跨科', subject))
                self.assertEqual(row[8], safe(self.topics[via]['title']))
            else:
                self.assertFalse(row[8] or row[10], code)
            for i, (a, b) in enumerate(zip(path, path[1:])):
                self.assertTrue(1 <= self.topics[b]['grade'] <= grade, (code, b))
                self.assertIn(row[9+i], self.edges[frozenset((a, b))], (code, a, b))
            for mode, qid in enumerate(row[11:13]):
                q = self.bank[qid]
                self.assertFalse(q.get('textbook_only'), qid)
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (end, bool(mode)), qid)
            self.assertEqual(len(row), 13)


if __name__ == '__main__':
    unittest.main()
