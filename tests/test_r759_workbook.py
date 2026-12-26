"""R759 print pairs, original records and the independent pupil copy."""
from collections import Counter
import csv
from hashlib import sha256
from html import escape
import io
import json
import os
from pathlib import Path
import re
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R759'
NEW = {'V048', 'V049', 'V129', 'V146'}


def records(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


def cards(html):
    groups = re.findall(r'<article id="(V\d+)"(.*?)</article>', html, re.S)
    if len(groups) != len(dict(groups)):
        raise ValueError('Repeated worksheet group')
    return dict(groups)


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R759-handoff.zip') as archive:
            cls.files = {key: archive.read(key) for key in archive.namelist()}
        cls.review = records(cls.files['review.csv'])
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()
        cls.answers = records(cls.files['teacher/answers.csv'])
        cls.topics, cls.bank = {}, {}
        for name in ('geography', 'biology', 'information-technology-senior'):
            data = json.loads((ROOT / 'content/subjects' / (name + '.json')).read_bytes())
            cls.topics.update((t['id'], t) for t in data['topics'])
            cls.bank.update((q['id'], q) for q in data['questions'])

    def test_offline_navigation(self):
        for name in ('review.csv', 'teacher/answers.csv', 'student/index.html', 'standards.html'):
            self.assertIn(f'href="{name}"', self.teacher)
            self.assertIn(name, self.files)
        for name in ('review.csv', 'standards.csv'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        self.assertEqual(len(records(self.files['standards.csv'])), 929)
        self.assertIn('standards.csv', self.files['standards.html'].decode())
        self.assertEqual([f for f in self.files if f.startswith('student/')], ['student/index.html'])
        for source in HERE.glob('*.json'):
            self.assertEqual(self.files['teacher/' + source.name], source.read_bytes())

    def test_original_and_practice_sources(self):
        gaps = {r['id']: r for r in json.loads((HERE.parent / 'R754/remaining.json').read_bytes())}
        self.assertEqual(Counter(r['学科'] for r in self.review), {'信息科技': 5, '生物': 4, '地理': 9})
        data = cards(self.teacher)
        self.assertEqual(len(data), 18)
        self.assertEqual(set(data), {r['编号'] for r in self.review})
        self.assertEqual(set(data), set(cards(self.student)))
        for row in self.review:
            code = row['编号']
            with self.subTest(code=code):
                gap = gaps[code]
                self.assertEqual([row[k] for k in ('知识点编号', '原登记版本', '原登记册次', '原登记链接')],
                                 [gap[k] for k in ('topic', 'edition', 'volume', 'reference')])
                self.assertNotEqual(row['原登记链接'], row['练习入口'])
                pair = [row['基础题号'], row['迁移题号']]
                book, = [b for b in self.topics[gap['topic']]['editions']
                         if b.get('reference') == row['练习入口'] and b.get('diagnostic_questions') == pair]
                self.assertEqual([row['练习来源'], row['练习册次']], [book['name'], book['volume']])
                self.assertGreater(int(row['印刷页']), 0)
                for field in ('核查入口', '原件定位', '结论与限制', '练习入口', '课标条款'):
                    self.assertIn(escape(row[field]), data[code])
                self.assertEqual([r['题号'] for r in self.answers if r['组号'] == code], pair)

    def test_tide_reading_is_separate_from_the_original_book(self):
        note = json.loads(self.files['teacher/tide.json'])
        self.assertEqual(note['id'], 'V205')
        self.assertNotIn(note['id'], cards(self.teacher))
        self.assertIs(note['counts_as_original'], False)
        self.assertIsNone(note['catalog']['printed'])
        self.assertIsNone(note['catalog']['pdf'])
        reading = note['comparison']
        self.assertEqual((reading['printed'], reading['pdf']), (26, 28))
        self.assertTrue(reading['url'].endswith('mws201608.pdf#page=28'))
        local = os.environ.get('R759_TIDE_EVIDENCE')
        for key, name in [('catalog', 'tide-catalog.html'), ('comparison', 'tide-201608.pdf')]:
            self.assertIn(escape(note[key]['url']), self.teacher)
            if local:
                self.assertEqual(sha256((Path(local) / name).read_bytes()).hexdigest(), note[key]['sha256'])

    def test_student_and_teacher_copies(self):
        self.assertNotRegex(self.student, r'答案|teacher/|https?://|<script src| checked\b|data-(answer|correct)')
        self.assertEqual(len(self.answers), 36)
        self.assertEqual(len({r['题号'] for r in self.answers}), 36)
        self.assertEqual(self.student.count('<fieldset>'), 36)
        teacher, student = cards(self.teacher), cards(self.student)
        for row in self.answers:
            code, key = row['组号'], row['题号']
            with self.subTest(question=key):
                q = self.bank[key]
                self.assertFalse(q.get('preview'))
                self.assertEqual(row['题目来源'], '本次新增' if code in NEW else '沿用原题')
                self.assertEqual(row['题型'], '迁移' if q.get('transfer') else '基础')
                options = [f'{chr(65+i)}. {s}' for i, s in enumerate(q['options'])]
                answer = options[q['correct']]
                self.assertEqual([row[k] for k in ('题干', '选项', '答案', '讲解')],
                                 [q['prompt'], '  '.join(options), answer, q['feedback']])
                section = teacher[code].split(f'<code>{key}</code>')[1].split('</section>')[0]
                self.assertIn(f'<b>答案 {answer[0]}</b>　{escape(q["feedback"])}', section)
                field = re.findall('<fieldset>(.*?)</fieldset>', student[code], re.S)[int(bool(q.get('transfer')))]
                self.assertIn(escape(q['prompt']), field)
                self.assertEqual(field.count('type="radio"'), len(options))
                for option in q['options']:
                    self.assertIn(escape(option), field)
                for hidden in (key, q['hint'], q['feedback']):
                    self.assertNotIn(escape(hidden), self.student)


if __name__ == '__main__':
    unittest.main()
