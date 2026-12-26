"""Verify that the published teacher and pupil files agree with the source bank."""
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
HERE = ROOT / 'handoff/R762'


def table(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'))))


def articles(raw):
    return re.findall(r'<article id="(V[0-9]+)"(.*?)</article>', raw.decode(), flags=re.S)


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R762-handoff.zip') as z:
            cls.files = {key: z.read(key) for key in z.namelist()}
        cls.review = table(cls.files['review.csv'])
        cls.answers = table(cls.files['teacher/answers.csv'])
        cls.groups = {r['id']: r for r in json.loads(cls.files['teacher/pages.json'])}
        cls.questions = {}
        for stem in ('science', 'arts-senior'):
            raw = json.loads((ROOT / 'content/subjects' / (stem + '.json')).read_bytes())
            cls.questions.update({q['id']: q for q in raw['questions'] if '.r762-' in q['id']})

    def test_queue_and_sources(self):
        for name in ('review.csv', 'remaining.csv', 'mirror.html'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for name in ('pages', 'remaining', 'geography', 'information-technology', 'chemistry', 'cloud-atlas'):
            self.assertEqual(self.files[f'teacher/{name}.json'], (HERE / (name + '.json')).read_bytes())
        pending = table(self.files['remaining.csv'])
        self.assertEqual(len(pending), 177)
        self.assertEqual([r['登记号'] for r in pending],
                         [r['id'] for r in json.loads(self.files['teacher/remaining.json'])])
        self.assertTrue(set(self.groups).isdisjoint(r['登记号'] for r in pending))
        self.assertEqual(len(self.review), 9)
        self.assertEqual({r['组号'] for r in self.review}, self.groups.keys())
        for r in self.review:
            p = self.groups[r['组号']]
            with self.subTest(id=p['id']):
                self.assertEqual([r['基础题号'], r['迁移题号']], p['questions'])
                self.assertEqual(r['原页链接'], p['reference'])
                self.assertEqual(r['课标链接'], p['standard_sources'][0]['url'])
                self.assertEqual(int(r['建议复习起始年级']), max(p['grade'], p['topic_grade']))
                self.assertEqual(int(r['建议复习截止年级']), max(p['end_grade'], p['topic_grade']))
                self.assertEqual(r['课标PDF页'], str(p['standard_sources'][0]['pdf'] or ''))
                self.assertEqual(r['课标文件SHA256'], p['standard_sources'][0]['sha256'])
                self.assertEqual(r['教材入口'], p['reader'])
                self.assertEqual(r['同版备用链接'], p['sources'][0].get('mirror', ''))
                if p['id'] in ('V181', 'V218', 'V219', 'V221'):
                    mirror = r['同版备用链接']
                    self.assertTrue(mirror.startswith('https://huggingface.co/datasets/RainPPR/'
                                                     'china-textbook-2021-hf/resolve/'
                                                     '16a3ac956f503d473ecd5d8fc53ce2a6b07402e0/'))
                    self.assertTrue(mirror.endswith('/' + p['reference'].split('/', 6)[-1]))
                    card = dict(articles(self.files['index.html']))[p['id']]
                    self.assertIn(escape(mirror), card)
                    self.assertIn('同版备用页', card)
                else:
                    self.assertFalse(r['同版备用链接'])
                for entry in [r] + [a for a in self.answers if a['组号'] == p['id']]:
                    self.assertEqual([int(entry[k]) for k in ('选练起始年级', '选练截止年级')],
                                     [p['grade'], p['end_grade']])
                self.assertEqual(r['题设范围'], p['reason'])

    def test_printable_pairs(self):
        paths = self.files.keys()
        self.assertEqual([s for s in paths if s.startswith('student/')], ['student/index.html'])
        student = self.files['student/index.html']
        self.assertNotRegex(student.decode(), r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        teacher = self.files['index.html']
        for target in ('student/index.html', 'mirror.html', 'review.csv', 'remaining.csv', 'teacher/answers.csv'):
            self.assertIn(f'href="{target}"', teacher.decode())
        order = ['V186', 'V188', 'V181', 'V199', 'V200', 'V191', 'V218', 'V219', 'V221']
        for raw in (teacher, student):
            self.assertEqual([code for code, text in articles(raw)], order)
        teachers, pupils = dict(articles(teacher)), dict(articles(student))
        self.assertEqual(len(self.answers), 18)
        self.assertEqual({r['题号'] for r in self.answers}, self.questions.keys())
        for r in self.answers:
            key, code = r['题号'], r['组号']
            q = self.questions[key]
            with self.subTest(id=key):
                self.assertIn(key, self.groups[code]['questions'])
                options = [f'{chr(65+i)}. {s}' for i, s in enumerate(q['options'])]
                self.assertEqual([r[k] for k in ('题干', '选项', '答案', '讲解')],
                                 [q['prompt'], '  '.join(options), options[q['correct']], q['feedback']])
                self.assertIn(escape(q['feedback']), teachers[code])
                self.assertIn(escape(self.groups[code]['reference']), teachers[code])
                fields = re.findall(r'<fieldset>(.*?)</fieldset>', pupils[code], re.S)
                self.assertEqual(len(fields), 2)
                field = fields[int(q['transfer'])]
                self.assertIn(escape(q['prompt']), field)
                self.assertEqual(field.count('type="radio"'), len(options))
                for opt in q['options']:
                    self.assertIn(escape(opt), field)
                for hidden in (key, q['hint'], q['feedback']):
                    self.assertNotIn(escape(hidden), pupils[code])

    def test_grade_ranges_and_mirror(self):
        for name in ('student/index.html', 'index.html'):
            raw = self.files[name].decode()
            self.assertEqual(raw.count('data-end="12"'), 3)
            self.assertEqual(raw.count('11–12 年级'), 6)
        page = self.files['mirror.html'].decode()
        self.assertIn(self.groups['V191']['reference'], page)
        self.assertIn('index.html#V191', page)
        self.assertIn('由课堂另设', page)
        self.assertNotRegex(page, r'<script src|<iframe|<img')
        self.assertIn('aria-label="选择镜后的像点"', page)

    def test_interactive_grades_and_grid(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Install jsdom and set NODE_PATH for the interaction checks')
        pages = {name: raw.decode() for name, raw in self.files.items() if name.endswith('.html')}
        subprocess.run([node, '-e', DOM], cwd=ROOT, input=json.dumps(pages), text=True, check=True, timeout=45)


DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const files = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
function load(name) {
  const {window} = new JSDOM(files[name], {runScripts:'dangerously'});
  const doc = window.document;
  const el = id => doc.getElementById(id);
  function pick(id, value) {
    el(id).value = value;
    assert.equal(el(id).value, String(value));
    el(id).dispatchEvent(new window.Event('change'));
  }
  return {doc, el, pick};
}
for (const pupil of [false, true]) {
  const {doc, el, pick} = load(pupil ? 'student/index.html' : 'index.html');
  const visible = () => Array.from(doc.querySelectorAll('article:not([hidden])'), node => node.id);
  assert.equal(visible().length, 9);
  pick('review', 5);
  assert.deepEqual(visible(), ['V186','V188','V200','V191']);
  pick('review', 12);
  pick(pupil ? 'grade' : 'year', 12);
  assert.deepEqual(visible(), ['V218','V219','V221']);
  pick('subject', '科学');
  assert.equal(visible().length, 0);
  assert.ok(el('print').disabled);
  el(pupil ? 'reset' : 'clear').click();
  assert.equal(visible().length, 9);
}
const {doc, el, pick} = load('mirror.html');
const dots = doc.querySelectorAll('#dots button');
assert.equal(dots.length, 20);
for (let d = 1; d <= 4; d++) {
  for (let y = 1; y <= 5; y++) {
    pick('distance', d);
    pick('row', y);
    assert.ok(el('check').disabled);
    assert.equal(+el('point').getAttribute('cx'), 500 - 100*d);
    assert.equal(+el('point').getAttribute('cy'), 100*y - 50);
    for (const dot of dots) {
      dot.click();
      el('check').click();
      const hit = +dot.dataset.x === d && +dot.dataset.y === y;
      assert.equal(dot.classList.contains('correct'), hit);
      assert.equal(el('guide').hasAttribute('hidden'), !hit);
      if (hit) {
        assert.ok(el('message').textContent.includes('相距' + 2*d + '格'));
        assert.equal(+el('normal').getAttribute('x2'), 500 + 100*d);
      }
    }
  }
}
el('reset').click();
el('near').click();
assert.equal(el('distance').value, '2');
assert.ok(el('check').disabled);
el('near').click();
assert.ok(el('near').disabled);
"""


if __name__ == '__main__':
    unittest.main()
