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
HERE = ROOT / 'handoff/R763'


def table(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'))))


def articles(raw):
    return re.findall(r'<article id="(V[0-9]+)"(.*?)</article>', raw.decode(), flags=re.S)


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R763-handoff.zip') as z:
            cls.files = {key: z.read(key) for key in z.namelist()}
        cls.review = table(cls.files['review.csv'])
        cls.answers = table(cls.files['teacher/answers.csv'])
        cls.groups = {r['id']: r for r in json.loads(cls.files['teacher/pages.json'])}
        cls.questions = {}
        for stem in ('science', 'physical-education-senior', 'politics'):
            raw = json.loads((ROOT / 'content/subjects' / (stem + '.json')).read_bytes())
            cls.questions.update({q['id']: q for q in raw['questions'] if '.r763-' in q['id']})

    def test_queue_and_sources(self):
        for name in ('review.csv', 'remaining.csv', 'channel.html'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for name in ('pages', 'remaining', 'search'):
            self.assertEqual(self.files[f'teacher/{name}.json'], (HERE / (name + '.json')).read_bytes())
        pending = table(self.files['remaining.csv'])
        self.assertEqual(len(pending), 172)
        self.assertEqual([r['登记号'] for r in pending],
                         [r['id'] for r in json.loads(self.files['teacher/remaining.json'])])
        self.assertTrue(set(self.groups).isdisjoint(r['登记号'] for r in pending))
        self.assertEqual(len(self.review), 5)
        self.assertEqual({r['组号'] for r in self.review}, self.groups.keys())
        for r in self.review:
            p = self.groups[r['组号']]
            with self.subTest(id=p['id']):
                self.assertEqual([r['基础题号'], r['迁移题号']], p['questions'])
                self.assertEqual(r['原页链接'], p['reference'])
                refs = p['standard_sources']
                self.assertEqual(r['课标链接'].split(), [s['url'] for s in refs])
                self.assertEqual(r['课标文件SHA256'].split(), [s['sha256'] for s in refs])
                self.assertEqual(r['课标印刷页'].split('、'), [str(s['printed']) for s in refs])
                self.assertEqual(r['课标PDF页'], str(refs[0]['pdf'] or ''))
                self.assertEqual(int(r['建议复习起始年级']), max(p['grade'], p['topic_grade']))
                self.assertEqual(r['建议复习起始年级'], r['建议复习截止年级'])
                self.assertEqual(r['选练起始年级'], str(p['grade']))
                self.assertEqual(r['选练截止年级'], str(p['end_grade']))
                self.assertEqual(r['平台图号'], '63' if p['id'] == 'V009' else '')
                self.assertEqual(r['PDF页'], '' if p['id'] == 'V009' else str(p['leaf']))
                self.assertEqual(r['教材入口'], p['reader'])
                self.assertEqual(r['同版备用链接'], p['sources'][0].get('mirror', ''))
                card = dict(articles(self.files['index.html']))[p['id']]
                if p['id'] in ('V182', 'V183'):
                    self.assertTrue(r['同版备用链接'].endswith('#page=' + str(p['leaf'])))
                    self.assertIn(escape(r['同版备用链接']), card)
                    self.assertIn('同版备用页', card)
                for item in refs:
                    self.assertIn(escape(item['url']), card)
                for answer in (a for a in self.answers if a['组号'] == p['id']):
                    self.assertEqual([int(answer[k]) for k in ('教材起始年级', '教材结束年级')],
                                     [p['grade'], p['end_grade']])
                self.assertEqual(r['题设范围'], p['reason'])

    def test_printable_pairs(self):
        paths = self.files.keys()
        self.assertEqual([s for s in paths if s.startswith('student/')], ['student/index.html'])
        student = self.files['student/index.html']
        self.assertNotRegex(student.decode(), r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        teacher = self.files['index.html']
        for target in ('student/index.html', 'channel.html', 'review.csv', 'remaining.csv', 'teacher/answers.csv'):
            self.assertIn(f'href="{target}"', teacher.decode())
        order = ['V187', 'V182', 'V183', 'V009', 'V095']
        for raw in (teacher, student):
            self.assertEqual([code for code, text in articles(raw)], order)
        teachers, pupils = dict(articles(teacher)), dict(articles(student))
        self.assertEqual(len(self.answers), 10)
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

    def test_channel_references(self):
        raw = self.files['channel.html'].decode()
        self.assertIn(self.groups['V187']['reference'], raw)
        self.assertIn('index.html#V187', raw)
        self.assertIn('由课堂另设', raw)
        self.assertNotRegex(raw, r'<script src|<iframe|<img')
        self.assertIn('prefers-reduced-motion', raw)

    def test_interactive_grades_and_channel(self):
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
  const {window} = new JSDOM(files[name], {runScripts:'dangerously',pretendToBeVisual:true});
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
  assert.equal(visible().length, 5);
  pick('review', 6);
  assert.deepEqual(visible(), ['V182']);
  pick('review', 12);
  pick(pupil ? 'grade' : 'year', 10);
  assert.deepEqual(visible(), ['V095']);
  pick('subject', '科学');
  assert.equal(visible().length, 0);
  assert.ok(el('print').disabled);
  el(pupil ? 'reset' : 'clear').click();
  assert.equal(visible().length, 5);
}
const {doc, el} = load('channel.html');
const window = doc.defaultView;
window.matchMedia = () => ({matches:true});
assert.ok(el('pour').disabled);
el('trail').getTotalLength = () => 100;
el('trail').getPointAtLength = () => ({x:0, y:0});
const shown = id => el(id).getAttribute('visibility') === 'visible';
for (const leftLow of [true, false]) {
  for (const leftFlag of [true, false]) {
    for (const leftCup of [true, false]) {
      el('reset').click();
      assert.ok(el('pour').disabled);
      if (!leftLow) el('flip').click();
      if (leftFlag) el('flagSide').click();
      assert.equal(el('leftLabel').textContent.includes('有旗'), leftFlag);
      assert.equal(el('leftLabel').textContent.includes('低'), leftLow);
      el(leftCup ? 'left' : 'right').click();
      el('pour').click();
      assert.ok(shown('trail'));
      assert.equal(shown('fill'), leftLow === leftCup);
      assert.equal(shown('puddle'), leftLow !== leftCup);
      el('flip').click();
      assert.ok(!shown('trail') && !shown('puddle') && !shown('fill'));
      el('pour').click();
      assert.equal(shown('fill'), leftLow !== leftCup);
    }
  }
}
"""


if __name__ == '__main__':
    unittest.main()
