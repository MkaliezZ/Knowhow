"""Check the R740 Grades 1–9 export and its nine new math and English lessons."""
from collections import Counter, defaultdict
import csv
from io import StringIO
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows
from export_grade_practice import curriculum_entries
from grade_nine_routes import CORE, SOURCES
from grade_stage import reference_level
from test_r735_workbook import ROOT, page, read, table
from test_r738_workbook import cells

HERE = ROOT / 'handoff/R740'
GRADES = HERE / 'Knowhow-R740-grades-1-9.zip'
PACK = HERE / 'Knowhow-R740-handoff.zip'
ADDED = {(6, '数学'): 5, (6, '英语'): 3, (7, '英语'): 1}
REGISTERED = '教材两题同条登记'


def csv_rows(data):
    return csv.reader(StringIO(data.decode('utf-8-sig'), newline=''))


class GradePractice740(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.additions = {r['topic']['id']: r for r in read(HERE / 'topics.json')}
        with ZipFile(PACK) as z:
            cls.summary = z.read('teacher/分年级核对.csv')
            cls.detail = list(csv_rows(z.read('teacher/全年级复习题号.csv')))
            cls.codes = {r['topic']: r['id'] for r in page(z, 'index.html')['rows'] if r['topic'] in cls.additions}

    def test_summary_and_grade_folders(self):
        self.assertEqual(len(self.additions), 9)
        self.assertEqual(Counter((r['topic']['grade'], r['topic']['subject'])
                                 for r in self.additions.values()), ADDED)
        self.assertEqual(self.summary, (HERE / 'grades.csv').read_bytes())
        baseline = csv_rows((HERE.parent / 'R738/grades.csv').read_bytes())
        summary = csv_rows(self.summary)
        self.assertEqual(next(summary), next(baseline))
        header = ['选练组号', '学科', '年级', '知识点编号', '知识点', '版本与册次', '教材位置',
                  '教材原页', '对应条目', '课标原文', '同页基础题', '同页迁移题', '跨科路径']
        for prefix in ('同科', '中间', '跨科'):
            header.extend(prefix + s for s in ('学科', '年级', '编号', '知识点', '关联理由', '基础题', '迁移题'))
        self.assertEqual(self.detail[0], header)
        groups = defaultdict(dict)
        for line in self.detail[1:]:
            self.assertEqual(len(line), len(header))
            self.assertIn(line[12], ('直接', '先复习同科'))
            groups[int(line[2]), line[1]][line[3]] = line
        self.assertEqual(len(self.detail) - 1, 9586)
        self.assertEqual(len({line[3] for line in self.detail[1:]}), 9586)
        with ZipFile(GRADES) as z:
            self.assertEqual(len(z.namelist()), len(set(z.namelist())))
            self.assertIsNone(z.testzip())
            overview = table(z, 'summary.csv')
            self.assertEqual(len(overview), 18)
            questions = set()
            for old, row, exported in zip(baseline, summary, overview, strict=True):
                grade, subject = group = int(old[0]), old[1]
                folder = f'grade-{grade}/{subject}/'
                lessons = groups.pop(group)
                count = int(old[2]) + ADDED.get(group, 0)
                self.assertEqual(len(lessons), count, group)
                early = sum(r[8].startswith('预备级 ') for r in lessons.values())
                direct = sum(r[12] == '直接' for r in lessons.values())
                self.assertEqual(early, int(old[4]))
                self.assertEqual(row, cells([grade, subject, count, count-early, early, direct, count-direct]))
                self.assertEqual(exported[:3], row[:3])
                tasks = table(z, folder + 'student/题目.csv')
                ids = {r[0] for r in tasks}
                self.assertEqual(len(ids), len(tasks))
                self.assertEqual(len(ids), int(exported[3]))
                self.assertFalse(questions & ids)
                questions.update(ids)
                self.assertCountEqual((r[0] for r in table(z, folder + 'teacher/答案.csv')), ids)
                choices = table(z, folder + 'teacher/选练.csv')
                guide = table(z, folder + 'teacher/年级与学段.csv')
                self.assertCountEqual((r[2] for r in choices), lessons.keys())
                self.assertCountEqual((r[0] for r in guide), lessons.keys())
                for lesson in guide:
                    line = lessons[lesson[0]]
                    self.assertEqual(line[4:12], [lesson[1], ' · '.join(lesson[10:12]),
                                     *lesson[12:14], *lesson[16:18], *lesson[14:16]])
                    self.assertTrue(set(line[10:12]) <= ids, lesson[0])
                for choice in choices:
                    line = lessons[choice[2]]
                    route = [line[3], *([line[22]] if line[12] == '先复习同科' else []), line[29]]
                    self.assertEqual(choice[8:11], [line[15], ' → '.join(route), line[27]])
            self.assertFalse(groups)
            self.assertEqual(len(questions), 23315 + 18)

    def test_nine_lessons_and_review_pairs(self):
        self.assertEqual(self.codes.keys(), self.additions.keys())
        self.assertEqual(len(set(self.codes.values())), 9)
        entries = curriculum_entries()
        content = ROOT / 'content'
        standards = {(subject, row['section']): row for subject, (file, source) in SOURCES.items()
                     for row in read(content / f'standards/{file}.json')[source]}
        wanted = {e['prerequisite'] for r in self.additions.values() for e in r['links']}
        topics, items, edges = {}, {}, {}
        for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
            data = read(path)
            for topic in data['topics']:
                if topic['id'] in wanted:
                    topics[topic['id']] = topic['subject'], topic['grade'], topic['title']
            for q in data['questions']:
                if q['topic'] in wanted and not q.get('preview') and not q.get('textbook_only'):
                    items[q['id']] = q['topic'], bool(q.get('transfer'))
            for e in data['links']:
                if e['unlocks'] in self.additions:
                    edges[e['prerequisite'], e['unlocks']] = e['reason']
            del data
        details = {r[3]: r for r in self.detail[1:] if r[3] in self.additions}
        self.assertEqual(details.keys(), self.additions.keys())
        with ZipFile(GRADES) as z:
            for grade, subject in ADDED:
                folder = f'grade-{grade}/{subject}/'

                def index(name, column=0):
                    rows = table(z, folder + name + '.csv')
                    result = {row[column]: row for row in rows}
                    self.assertEqual(len(result), len(rows), name)
                    return result

                students = index('student/题目')
                answers = index('teacher/答案')
                pages = index('teacher/同页选练')
                pairs = index('teacher/同页课标')
                references = index('teacher/课标查阅')
                guide = index('teacher/年级与学段')
                choices = index('teacher/选练', 2)
                for key, record in self.additions.items():
                    topic = record['topic']
                    if (topic['grade'], topic['subject']) != (grade, subject):
                        continue
                    title = topic['title']
                    book = topic['editions'][0]
                    self.assertEqual(book['grade'], grade)
                    ids = book['diagnostic_questions']
                    self.assertEqual(ids, [q['id'] for q in record['questions']])
                    self.assertEqual([bool(q.get('transfer')) for q in record['questions']], [False, True])
                    self.assertCountEqual([q[0] for q in students.values() if q[1] == key], ids)
                    for question in record['questions']:
                        self.assertEqual(question['topic'], key)
                        task, solution = question_rows(question, grade, title, '', '')
                        self.assertEqual(students[question['id']], cells(task))
                        self.assertEqual(answers[question['id']], cells(solution))
                    section = record['section']
                    entry = standards[subject, section]
                    self.assertEqual(record['standard'], SOURCES[subject][1])
                    self.assertIn(key, entry['topics'])
                    self.assertTrue(set(ids) <= set(entry['questions']))
                    outcome, printed, url = entries[subject, section]
                    self.assertEqual(record['outcome'], outcome)
                    self.assertEqual(references[key], cells([key, title, REGISTERED, section,
                                                            outcome, printed, url, *ids, '']))
                    self.assertEqual(pairs[key], [key, title, *ids, REGISTERED, section, *ids])
                    self.assertEqual(pages[key], cells([key, title, grade, grade, '同年级', '教材',
                                     book['name'], book['volume'], book['unit'], book['chapter'], book['location'],
                                     book['reference'], book.get('reader', ''), *ids]))
                    self.assertEqual(guide[key][:4], cells([key, title, grade, reference_level(subject, grade)]))
                    self.assertEqual(guide[key][9:22], cells(['同条', book['name'], book['volume'], book['location'],
                                     book['reference'], *ids, section, url, *ids, section, url]))
                    line = details[key]
                    self.assertRegex(self.codes[key], r'^P\d{3}$')
                    self.assertEqual(line[:13], cells([self.codes[key], subject, grade, key, title,
                                     book['name']+' · '+book['volume'], book['location'], book['reference'],
                                     section, url, *ids, '直接']))
                    self.assertEqual(line[20:27], [''] * 7)
                    reasons = {e['prerequisite']: e['reason'] for e in record['links'] if e['unlocks'] == key}
                    for start in (13, 27):
                        peer, basic, transfer = line[start+2], line[start+5], line[start+6]
                        target, year, name = topics[peer]
                        self.assertIn(target, CORE)
                        self.assertEqual(target == subject, start == 13)
                        self.assertTrue(1 <= year <= grade)
                        self.assertEqual(reasons[peer], edges[peer, key])
                        self.assertEqual(line[start:start+5], cells([target, year, peer, name, reasons[peer]]))
                        self.assertEqual([items[basic], items[transfer]], [(peer, False), (peer, True)])
                    self.assertEqual(choices[key], cells([subject, grade, key, title, '普通题组', section, *ids,
                                     line[15], key+' → '+line[29], line[27], *ids, line[16], line[17],
                                     title+' → '+line[30], line[31], '', '', '']))


if __name__ == '__main__':
    unittest.main()
