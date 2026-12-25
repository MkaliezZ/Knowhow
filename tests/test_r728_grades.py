"""Compare the R728 grade export with the last R725 grade archive."""
from collections import Counter
import csv
import io
import unittest
from zipfile import ZipFile

from grade_nine_routes import CONTENT, read


HERE = CONTENT.parent / 'handoff/R728'
BEFORE = HERE.parent / 'R725/Knowhow-R725-grades-1-9.zip'
AFTER = HERE / 'Knowhow-R728-grades-1-9.zip'
ROOT = 'grade-9/英语/'
BOOKS = ROOT + 'teacher/教材.csv'
# Group, printed page, platform image and shared question stem.
WORKBOOKS = {
    'E9-10370': (147, 148, 'english.degree-result-so-or-such-with-a-that-clause.yilin9-upper-so-such'),
    'E9-10380': (151, 152, 'english.unless-marks-the-exception-to-a-stated-rule.yilin9-upper-unless'),
}


def table(archive, filename):
    with io.TextIOWrapper(archive.open(filename), encoding='utf-8-sig', newline='') as stream:
        return list(csv.reader(stream))


class GradeExport(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.changes = read(HERE / 'changes.json')
        data = read('subjects/english-junior-grade9.json')
        cls.topics = {t['id']: t for t in data['topics']}
        cls.bank = {q['id']: q for q in data['questions'] if not q.get('preview')}

    def test_only_grade_nine_english_sources_changed(self):
        with ZipFile(BEFORE) as old, ZipFile(AFTER) as new:
            names = old.namelist()
            self.assertEqual(len(names), 643)
            self.assertEqual(len(set(names)), len(names))
            self.assertCountEqual(names, new.namelist())
            self.assertEqual([f for f in names if old.read(f) != new.read(f)], [BOOKS])

    def test_only_four_workbook_cells_in_all_grades(self):
        self.assertEqual(len(self.changes), 14)
        with ZipFile(BEFORE) as old, ZipFile(AFTER) as new:
            rows = table(old, BOOKS)
            result = new.read(BOOKS)
            # Each affected pair also occurs in the grammar unit and the
            # appendix. Match the topic and source together, never the ID alone.
            sources = Counter((row[1], row[7]) for grade in range(1, 10)
                              for row in table(new, f'grade-{grade}/英语/teacher/教材.csv')[1:])
        hits = {code: sources[edit['topic'], edit['reference']] for code, edit in self.changes.items()}
        self.assertEqual({k: v for k, v in hits.items() if v}, {k: 2 for k in WORKBOOKS})
        self.assertEqual(len(rows), 2441)
        self.assertEqual(rows[0], ['题号', '知识点编号', '主年级', '版本', '册次', '单元', '教材位置', '参考来源', '阅读入口'])
        for code, (printed, image, stem) in WORKBOOKS.items():
            change = self.changes[code]
            key = change['topic']
            page = self.topics[key]['editions'][change['index']]
            prior, current = change['before'], change['after']
            self.assertEqual(current['chapter'], prior['chapter'].replace('Workbook B', 'Workbook A3'))
            self.assertIn('Workbook A3', current['location'])
            self.assertEqual((page['chapter'], page['location']), (current['chapter'], current['location']))
            self.assertEqual(page['reference'], change['reference'])
            self.assertTrue(page['reference'].endswith(f'/transcode/image/{image}.jpg'))
            self.assertTrue(page['location'].startswith(f'印刷第 {printed} 页'))
            source, = change['evidence']
            self.assertEqual((source['printed'], source['reference']), (str(printed), page['reference']))
            pair = [stem + '-basic', stem + '-transfer']
            self.assertEqual(page['diagnostic_questions'], pair)
            for qid in pair:
                expected = [qid, key, '9', page['name'], page['volume'], page['unit'],
                            prior['location'], page['reference'], page['reader']]
                self.assertEqual(rows.count(expected), 1, qid)
                rows[rows.index(expected)][6] = current['location']
        # Recreate the entire file, including row order, quoting and BOM.
        stream = io.StringIO(newline='')
        csv.writer(stream).writerows(rows)
        self.assertTrue(stream.getvalue().encode('utf-8-sig') == result,
                        'Unexpected changes outside the four approved 教材位置 cells')

    def test_workbook_question_ids_and_answer_keys(self):
        with ZipFile(AFTER) as new:
            tasks = table(new, ROOT + 'student/题目.csv')[1:]
            answers = table(new, ROOT + 'teacher/答案.csv')[1:]
        self.assertEqual(len(tasks), 2080)
        self.assertEqual([r[0] for r in tasks], [r[0] for r in answers])
        by_id = {task[0]: (task, key) for task, key in zip(tasks, answers)}
        self.assertEqual(len(by_id), len(tasks))
        for code, (_, _, stem) in WORKBOOKS.items():
            topic = self.changes[code]['topic']
            for suffix, mode in (('basic', '基础'), ('transfer', '迁移')):
                qid = f'{stem}-{suffix}'
                item, (task, key) = self.bank[qid], by_id[qid]
                self.assertEqual(item['topic'], topic)
                self.assertEqual(bool(item.get('transfer')), mode == '迁移')
                self.assertEqual(task[1:5], [topic, '9', '单选', mode])
                self.assertEqual(task[6], item['prompt'])
                self.assertEqual(task[7:11], item['options'] + [''] * (4 - len(item['options'])))
                i = item['correct']
                self.assertEqual(key[1:5], [topic, self.topics[topic]['title'], 'ABCD'[i], item['options'][i]])
                self.assertEqual(key[-2:], [item['hint'], item['feedback']])


if __name__ == '__main__':
    unittest.main()
