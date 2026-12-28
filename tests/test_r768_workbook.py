"""Check the offline R768 workbook and its one-pair-per-grade science index."""
from collections import Counter
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from r761_placements import before_r792_bank

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R768'
COURSES = {'V157': '物理', 'V158': '物理', 'V167': '道德与法治'}
PAIR = ('基础题号', '迁移题号')


def table(raw):
    return list(csv.DictReader(StringIO(raw.decode('utf-8-sig'), newline='')))


def read(path):
    return json.loads(path.read_bytes())


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R768-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {k: archive.read(k) for k in cls.names}
        cls.groups = {p['id']: p for name in ('pages', 'alternates') for p in read(HERE / (name + '.json'))}
        cls.teacher = cls.files['index.html'].decode()
        cls.pupil = cls.files['student/index.html'].decode()
        cls.lookup = cls.files['grades.html'].decode()
        cls.grades = table(cls.files['grades.csv'])
        cls.bank = {}
        for stem in ('physical-education', 'science'):
            data = read(ROOT / f'content/subjects/{stem}.json')
            cls.bank.update((q['id'], q) for q in data['questions'])
        cls.bank = before_r792_bank(cls.bank)

    def test_copies_and_remaining(self):
        copies = ['teacher/' + stem + '.json' for stem in
                  ('pages', 'alternates', 'remaining', 'audit', 'exclusions', 'tide', 'geography', 'biology')]
        copies.extend(['review.csv', 'remaining.csv', 'grades.csv', 'sources.csv'])
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html',
                                                   'teacher/answers.csv', 'grades.html'])
        for path in copies:
            self.assertEqual(self.files[path], (HERE / Path(path).name).read_bytes(), path)
        prior = read(HERE.parent / 'R767/remaining.json')
        pending = read(HERE / 'remaining.json')
        self.assertEqual(pending, [r for r in prior if r['id'] != 'V007'])
        self.assertEqual(len(pending), 163)
        self.assertEqual(self.groups.keys() & {r['id'] for r in pending}, COURSES.keys())
        cols = 'id subject edition volume topic status reason reference'.split()
        self.assertEqual([list(r.values()) for r in table(self.files['remaining.csv'])],
                         [[r[k] for k in cols] for r in pending])

    def test_main_questions_and_student_isolation(self):
        review = table(self.files['review.csv'])
        codes = [row['组号'] for row in review]
        self.assertCountEqual(codes, ['V007', *COURSES])
        for link in ('student/index.html', 'grades.html', 'teacher/answers.csv', 'review.csv', 'remaining.csv'):
            self.assertIn(f'href="{link}"', self.teacher)
        self.assertNotRegex(self.pupil, r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        pairs = [q for code in codes for q in self.groups[code]['questions']]
        self.assertCountEqual(pairs, [q for q in self.bank if '.r768-' in q])
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([r['题号'] for r in answers], pairs)
        self.assertEqual(len(set(pairs)), 8)
        for doc in (self.teacher, self.pupil):
            self.assertEqual(re.findall(r'<article id="(V\d+)"', doc), codes)
        pupils, tutors = [dict(re.findall(r'<article id="(V\d+)"(.*?)</article>', doc, re.S))
                          for doc in (self.pupil, self.teacher)]
        for i, row in enumerate(review):
            code = row['组号']
            p = self.groups[code]
            self.assertEqual([row[k] for k in PAIR], p['questions'])
            self.assertEqual((row['原页链接'], row['课标链接'], row['题设范围']),
                             (p['reference'], p['standard_sources'][0]['url'], p['reason']))
            self.assertEqual((row['教材印刷页'], row['平台图号'], row['PDF页']),
                             (str(p['printed']), str(p['leaf']), ''))
            for key in ('原页链接', '课标链接'):
                self.assertIn(escape(row[key]), tutors[code])
            self.assertIn(f'data-grade="{p["grade"]}"', pupils[code])
            self.assertIn(f'data-review="{max(p["topic_grade"], p["grade"])}"', pupils[code])
            fields = re.findall(r'<fieldset>(.*?)</fieldset>', pupils[code], re.S)
            for j, (key, field) in enumerate(zip(p['questions'], fields, strict=True)):
                q, a = self.bank[key], answers[2 * i + j]
                opts = [f'{chr(65 + k)}. {s}' for k, s in enumerate(q['options'])]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (p['topic'], bool(j)))
                self.assertEqual([a[k] for k in ('组号', '题干', '选项', '答案', '讲解')],
                                 [code, q['prompt'], '  '.join(opts), opts[q['correct']], q['feedback']])
                self.assertIn(f"答案 {chr(65 + q['correct'])}</b>　{escape(q['feedback'])}", tutors[code])
                self.assertIn(escape(q['prompt']), field)
                self.assertEqual(re.findall(r'type="radio" name="([^"]+)" value="([A-Z])"', field),
                                 [(f'{code}-{j}', s[0]) for s in opts])
                self.assertEqual(re.findall(r'</span><span>(.*?)</span></label>', field),
                                 [escape(s) for s in q['options']])
                for text in (q['hint'], q['feedback'], key):
                    self.assertNotIn(escape(text), self.pupil)

    def test_same_grade_science_index(self):
        selected = [r for r in table((HERE.parent / 'R764/grades.csv').read_bytes())
                    if r['组号'] not in ('V161', 'V164B', 'V166')]
        old = {r['登记号']: r for r in selected}
        self.assertCountEqual([r['登记号'] for r in self.grades], [f'V{i}' for i in range(147, 178)])
        self.assertEqual(Counter(r['练习包'] for r in self.grades), {'R760': 28, 'R768': 3})
        indexed = {r[k] for r in self.grades for k in PAIR}
        main = {q for p in self.groups.values() for q in p['questions']}
        self.assertEqual((len(indexed), len(indexed | main)), (62, 64))
        self.assertEqual(indexed & main, {q for key in COURSES for q in self.groups[key]['questions']})
        self.assertIn('href="index.html"', self.lookup)
        for key in ('year', 'course', 'query'):
            self.assertIn(f'id="{key}"', self.lookup)
        cards = re.findall(r'<article\b[^>]*>.*?</article>', self.lookup, re.S)
        self.assertEqual(len(cards), 31)
        self.assertIn('<svg ', self.lookup)
        for row, card in zip(self.grades, cards, strict=True):
            code = row['登记号']
            prev = old[code]
            self.assertEqual(row['配题学科'], '科学')
            self.assertEqual(row['来源学科'], COURSES.get(code, '科学'))
            self.assertEqual(row['教材年级'], row['登记年级'])
            self.assertEqual(row['配题知识点'], row['科学知识点'])
            for k in ('登记年级', '科学知识点', '补充材料定位', '课标书影', '知识点主年级'):
                self.assertEqual(row[k], prev[k], (code, k))
            if code in COURSES:
                p = self.groups[code]
                self.assertEqual(row['练习包'], 'R768')
                self.assertEqual([row[k] for k in PAIR], p['questions'])
                self.assertEqual((row['版本'], row['册次'], row['教材印刷页'], row['教材原页']),
                                 (p['name'], p['volume'], str(p['printed']), p['reference']))
                self.assertEqual(row['教材原件SHA256'], p['sources'][0]['sha256'])
                self.assertEqual(row['配题课标原页'], p['standard_sources'][0]['url'])
            else:
                for k in ('组号', '版本', '册次', '教材印刷页', '教材原页', '其余页链接', '教材原件SHA256',
                          '配题课标原页', '配题课标条款', *PAIR):
                    self.assertEqual(row[k], prev[k], (code, k))
            for link in (row['教材原页'], row['课标书影'], *row['其余页链接'].split(), *row['配题课标原页'].split()):
                self.assertIn(escape(link), card)
            for i, name in enumerate(PAIR):
                q = self.bank[row[name]]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (row['科学知识点'], bool(i)))
                self.assertIn(escape(q['prompt']), card)
                self.assertIn(chr(65 + q['correct']) + '　' + escape(q['feedback']), card)

    def test_science_source_list(self):
        rows = table(self.files['sources.csv'])
        old = table((HERE.parent / 'R766/sources.csv').read_bytes())
        lessons = {r['登记号']: r for r in table((HERE.parent / 'R767/originals.csv').read_bytes())}
        grades = {r['登记号']: r for r in self.grades}
        self.assertIn('href="sources.csv"', self.teacher)
        self.assertEqual(len(rows), 92)
        self.assertEqual(len({tuple(r[k] for k in PAIR) for r in rows}), 88)
        self.assertEqual(Counter(r['学科'] for r in rows),
                         {'科学': 33, '信息科技': 15, '地理': 27, '化学': 4, '生物': 13})
        self.assertEqual({r['登记号'] for r in rows if r['原始资料定位']}, lessons.keys())
        self.assertEqual({r['登记号'] for r in rows if r['登记年级']}, grades.keys())
        for item, prev in zip(rows, old, strict=True):
            code = item['登记号']
            self.assertEqual(list(item.values())[:7], list(prev.values())[:7])
            if item['本轮复核文件']:
                self.assertIn('teacher/' + item['本轮复核文件'], self.files)
            if code in lessons:
                self.assertEqual([item[k] for k in ('原始资料基础题', '原始资料迁移题')],
                                 [lessons[code][k] for k in PAIR])
            if code in grades:
                g = grades[code]
                self.assertEqual(item['登记年级'], g['教材年级'])
                self.assertEqual(item['另册链接'].split(), [g['教材原页'], *g['其余页链接'].split()])
                self.assertEqual([item[k] for k in PAIR], [g[k] for k in PAIR])
            else:
                self.assertEqual({k: item[k] for k in prev}, prev)

    def test_science_filters(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Optional jsdom interaction check')
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, input=self.lookup, check=True, timeout=25)


DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {window} = new JSDOM(require('node:fs').readFileSync(0, 'utf8'), {runScripts:'dangerously'});
const doc = window.document;
const visible = () => [...doc.querySelectorAll('article:not([hidden])')];
function set(id, value) {
  const el = doc.getElementById(id);
  el.value = value;
  assert.equal(el.value, value);
  el.dispatchEvent(new window.Event(id === 'query' ? 'input' : 'change', {bubbles:true}));
}
assert.equal(visible().length, 31);
set('year', '4');
assert.equal(visible().length, 11);
set('course', '物理');
assert.equal(visible().length, 0);
set('year', '8');
assert.equal(visible().length, 2);
set('query', 'v158');
assert.equal(visible().length, 1);
assert.match(visible()[0].textContent, /V158/);
set('query', '');
set('year', '');
set('course', '道德与法治');
assert.equal(visible().length, 1);
assert.match(visible()[0].textContent, /V167/);
set('course', '科学');
assert.equal(visible().length, 28);
window.close();
"""


if __name__ == '__main__':
    unittest.main()
