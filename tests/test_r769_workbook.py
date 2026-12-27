"""Check the R769 senior practice sheets against the live questions and the prior queue."""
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


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R769'
ART = ['V208', 'V222', 'V223', *(f'V{i}' for i in range(209, 215))]
GEO = ['V040', 'V056']
CODES = ART + GEO


def read(path):
    return json.loads(path.read_bytes())


def table(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'), newline='')))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R769-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {n: archive.read(n) for n in cls.names}
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()
        cls.review = table(cls.files['review.csv'])
        cls.answers = table(cls.files['teacher/answers.csv'])
        cls.pages = {r['id']: r for stem in ('pages', 'alternates') for r in read(HERE / (stem + '.json'))}
        cls.bank = {q['id']: q for subject in ('arts', 'geography')
                    for q in read(ROOT / f'content/subjects/{subject}.json')['questions'] if '.r769-' in q['id']}

    def test_copies_and_navigation(self):
        copies = ['review.csv', 'remaining.csv', 'water.csv', 'sources.csv']
        copies += [f'teacher/{s}.json' for s in ('pages', 'alternates', 'remaining', 'reports', 'water', 'junior')]
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html', 'water.html', 'teacher/answers.csv'])
        for path in copies:
            self.assertEqual(self.files[path], (HERE / Path(path).name).read_bytes(), path)
        for link in ('water.html', 'student/index.html', 'teacher/answers.csv', 'review.csv',
                     'sources.csv', 'remaining.csv', 'teacher/junior.json'):
            self.assertIn(f'href="{link}"', self.teacher)

    def test_only_nine_art_placements_resolve_originals(self):
        previous = read(HERE.parent / 'R768/remaining.json')
        old = {r['id']: r for r in previous}
        self.assertCountEqual([r['id'] for r in previous if r['kind'] == 'stage'], ART)
        self.assertCountEqual([r['id'] for r in read(HERE / 'pages.json')], ART)
        self.assertCountEqual([r['id'] for r in read(HERE / 'alternates.json')], GEO)
        pending = read(HERE / 'remaining.json')
        self.assertEqual(pending, [r for r in previous if r['id'] not in ART])
        self.assertEqual((len(previous), len(pending)), (163, 154))
        columns = 'id subject edition volume topic status reason reference'.split()
        self.assertEqual([list(r.values()) for r in table(self.files['remaining.csv'])],
                         [[p[k] for k in columns] for p in pending])
        self.assertEqual([r['组号'] for r in self.review], CODES)
        for row in self.review:
            code = row['组号']
            p, prior = self.pages[code], old[code]
            src = p['sources'][0]
            self.assertEqual((row['学科'], row['知识点编号']), (prior['subject'], prior['topic']))
            self.assertEqual((row['版本'], row['册次']), (p['name'], p['volume']))
            self.assertEqual((row['教材印刷页'], row['PDF页'], row['教材SHA256'], row['原页链接']),
                             (str(p['printed']), str(p['leaf']), src['sha256'], src['url']))
            self.assertEqual((row['题设范围'], row['课标条目'], row['课标链接']),
                             (p['reason'], p['section'], p['standard_sources'][0]['url']))
            same = (p['name'], p['volume']) == (prior['edition'], prior['volume'])
            self.assertEqual(same, code in ART)
            if same:
                self.assertEqual(row['用途'], '高中复习')
                self.assertEqual(src['sha256'], prior['sources'][0]['sha256'])
                self.assertEqual((row['高中复习条目'], row['高中课标链接']),
                                 (p['senior_section'], p['senior_source']['url']))
            else:
                self.assertEqual(prior['kind'], 'web')
                self.assertNotEqual(prior['reference'], src['url'])
                self.assertEqual(row['用途'], {'V040': '现场报道', 'V056': '观测年报'}[code])
                self.assertEqual(row['高中复习条目'], '')

    def test_questions_grading_and_answer_isolation(self):
        pairs = [k for code in CODES for k in self.pages[code]['questions']]
        self.assertEqual(len(set(pairs)), 22)
        self.assertCountEqual(pairs, self.bank.keys())
        self.assertEqual([r['题号'] for r in self.answers], pairs)
        self.assertNotRegex(self.student, r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        for doc in (self.teacher, self.student):
            self.assertEqual(re.findall(r'<article id="(V\d+)"', doc), CODES)
        teachers, pupils = [dict(re.findall(r'<article id="(V\d+)"(.*?)</article>', doc, re.S))
                            for doc in (self.teacher, self.student)]
        for i, code in enumerate(CODES):
            p, row, teacher, pupil = self.pages[code], self.review[i], teachers[code], pupils[code]
            self.assertEqual([row['基础题号'], row['迁移题号']], p['questions'])
            for key in ('原页链接', '课标链接', '高中课标链接', '高中复习条目'):
                if row[key]:
                    self.assertIn(escape(row[key]), teacher)
            lo, hi, main = p['grade'], p['end_grade'], p['topic_grade']
            self.assertEqual((lo, hi), (10 if i < 3 else 11 if code in ART else 12, 12))
            self.assertEqual(main < lo, code in ART)
            self.assertEqual([int(row[k]) for k in ('选练起始年级', '选练截止年级', '知识点主年级',
                                                    '建议复习起始年级', '建议复习截止年级')], [lo, hi, main, lo, hi])
            for key, grade in [('grade', lo), ('end', hi), ('review', lo), ('review-end', hi)]:
                self.assertIn(f'data-{key}="{grade}"', pupil)
            self.assertIn(f'data-year="{lo}"', teacher)
            self.assertIn(f'data-main="{main}"', teacher)
            if hi > lo:
                self.assertIn(f'data-end="{hi}"', teacher)
                self.assertIn(f'建议复习 {lo}–{hi} 年级', teacher)
            fields = re.findall(r'<fieldset>(.*?)</fieldset>', pupil, re.S)
            self.assertEqual(re.findall(r'<code>(.*?)</code>', teacher), p['questions'])
            self.assertEqual(len(fields), 2)
            for j, (key, field) in enumerate(zip(p['questions'], fields, strict=True)):
                q, answer = self.bank[key], self.answers[2*i + j]
                self.assertEqual((q['topic'], q['type'], bool(q.get('transfer'))), (p['topic'], 'choice', bool(j)))
                self.assertEqual([int(answer[k]) for k in ('选练起始年级', '选练截止年级', '知识点主年级')], [lo, hi, main])
                options = [f'{chr(65+n)}. {value}' for n, value in enumerate(q['options'])]
                self.assertIn(q['correct'], range(len(options)))
                correct = options[q['correct']]
                self.assertEqual([answer[k] for k in ('组号', '题型', '题干', '选项', '答案', '讲解')],
                                 [code, ('基础', '迁移')[j], q['prompt'], '  '.join(options), correct, q['feedback']])
                self.assertIn(f"答案 {correct[0]}</b>　{escape(q['feedback'])}", teacher)
                self.assertIn(''.join(f'<li>{escape(opt)}</li>' for opt in q['options']), teacher)
                for text in (teacher, field):
                    self.assertIn(escape(q['prompt']), text)
                self.assertEqual(re.findall(r'type="radio" name="([^"]+)" value="([A-Z])"', field),
                                 [(f'{code}-{j}', opt[0]) for opt in options])
                self.assertEqual(re.findall(r'</span><span>(.*?)</span></label>', field),
                                 [escape(opt) for opt in q['options']])
                for text in (q['hint'], q['feedback'], key):
                    self.assertNotIn(escape(text), self.student)

    def test_grade_filters(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=20,
                       input=json.dumps([CODES, self.teacher, self.student]))


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM} = require('jsdom')
const [codes, ...sheets] = JSON.parse(require('fs').readFileSync(0,'utf8'))
for (const [i, html] of sheets.entries()) {
  const {window} = new JSDOM(html,{runScripts:'dangerously'}), d = window.document
  const visible = () => [...d.querySelectorAll('article:not([hidden])')].map(card=>card.id)
  const set = (id, v) => {
    const el=d.getElementById(id)
    el.value = String(v)
    el.dispatchEvent(new window.Event('change'))
  }
  for (const id of [i?'grade':'year','review']) {
    for (const [grade,n] of [[10,3],[11,9],[12,11]]) {
      set(id, grade)
      assert.deepEqual(visible(), codes.slice(0,n))
      set('subject','地理')
      assert.deepEqual(visible(), grade===12 ? codes.slice(-2) : [])
      assert.equal(d.getElementById('print').disabled, grade!==12)
      d.getElementById(i?'reset':'clear').click()
      assert.deepEqual(visible(), codes)
    }
  }
  window.close()
}
"""


if __name__ == '__main__':
    unittest.main()
