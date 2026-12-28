"""Exercise the offline R764 teacher and student pages, including the ray diagram."""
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
HERE = ROOT / 'handoff/R764'


def table(raw):
    return list(csv.DictReader(StringIO(raw.decode('utf-8-sig'))))


def articles(raw):
    return dict(re.findall(r'<article id="(V\d+)"(.*?)</article>', raw.decode(), re.S))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R764-handoff.zip') as z:
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.pages = {r['id']: r for stem in ('pages', 'alternates')
                     for r in json.loads(cls.files['teacher/' + stem + '.json'])}
        cls.teacher = articles(cls.files['index.html'])
        cls.pupil = articles(cls.files['student/index.html'])

    def test_sources(self):
        for name in ('review.csv', 'remaining.csv', 'pinhole.html'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for stem in ('pages', 'alternates', 'companions', 'remaining', 'catalog'):
            name = stem + '.json'
            self.assertEqual(self.files['teacher/' + name], (HERE / name).read_bytes())
        remaining = table(self.files['remaining.csv'])
        self.assertEqual([r['登记号'] for r in remaining],
                         [r['id'] for r in json.loads(self.files['teacher/remaining.json'])])
        self.assertEqual(self.pages.keys() & {r['登记号'] for r in remaining}, {'V157', 'V158', 'V167'})
        review = table(self.files['review.csv'])
        self.assertEqual([r['组号'] for r in review], ['V180', 'V167', 'V204', 'V158', 'V157'])
        for r in review:
            code = r['组号']
            p = self.pages[code]
            self.assertEqual(r['原页链接'], p['reference'])
            self.assertIn(escape(p['reference']), self.teacher[code])
            self.assertEqual([r['基础题号'], r['迁移题号']], p['questions'])
            self.assertEqual(int(r['建议复习年级']), max(p['grade'], p['topic_grade']))
            self.assertEqual(r['题设范围'], p['reason'])
            refs = p['standard_sources']
            self.assertEqual(r['课标链接'].split(), [s['url'] for s in refs])
            self.assertEqual(r['课标文件SHA256'].split(), [s['sha256'] for s in refs])
            self.assertEqual(r['课标印刷页'].split('、'), [str(s['printed']) for s in refs])
            for src in refs:
                self.assertIn(escape(src['url']), self.teacher[code])
            self.assertEqual(r['平台图号'], '20' if code == 'V157' else '')
            self.assertEqual(r['PDF页'], '' if code == 'V157' else str(p['leaf']))
            self.assertEqual(bool(r['对读链接']), code in {'V180', 'V204'})
            if r['对读链接']:
                self.assertIn(escape(r['对读链接']), self.teacher[code])

    def test_answers_and_student_copy(self):
        self.assertEqual(list(self.teacher), list(self.pupil))
        self.assertEqual(set(self.teacher), self.pages.keys())
        self.assertEqual([k for k in self.files if k.startswith('student/')], ['student/index.html'])
        self.assertNotRegex(self.files['student/index.html'].decode(),
                            r'答案[ ：][A-H]|teacher/|<script src| checked\b|data-(answer|correct)|href="https?://')
        raw = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        questions = {q['id']: q for q in raw['questions'] if '.r764-' in q['id']}
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 10)
        self.assertEqual({r['题号'] for r in answers}, questions.keys())
        for r in answers:
            code, key = r['组号'], r['题号']
            q = questions[key]
            self.assertIn(key, self.pages[code]['questions'])
            opts = [f'{chr(65+i)}. {s}' for i, s in enumerate(q['options'])]
            self.assertEqual([r[k] for k in ('题干', '选项', '答案', '讲解')],
                             [q['prompt'], '  '.join(opts), opts[q['correct']], q['feedback']])
            self.assertIn(escape(q['feedback']), self.teacher[code])
            pair = re.findall(r'<fieldset>(.*?)</fieldset>', self.pupil[code], re.S)
            self.assertEqual(len(pair), 2)
            field = pair[int(q['transfer'])]
            self.assertEqual(field.count('type="radio"'), len(opts))
            for text in [q['prompt'], *q['options']]:
                self.assertIn(escape(text), field)
            for text in (q['hint'], q['feedback'], key):
                self.assertNotIn(escape(text), self.pupil[code])
        model = self.files['pinhole.html'].decode()
        self.assertIn(self.pages['V158']['reference'], model)
        self.assertIn('href="index.html#V158"', model)
        self.assertIn('href="pinhole.html"', self.files['index.html'].decode())
        self.assertNotRegex(model, r'<script src|<iframe|<img')

    def test_lookup(self):
        self.assertIn(b'href="grades.html"', self.files['index.html'])
        self.assertEqual((HERE / 'grades.csv').read_bytes(), self.files['grades.csv'])
        html = self.files['grades.html'].decode()
        rows = table(self.files['grades.csv'])
        self.assertIn('<svg ', html)
        self.assertEqual(html.count('<article '), 34)
        self.assertEqual(html.count('class="answer"'), 68)
        raw = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        questions = before_r792_bank({q['id']: q for q in raw['questions']})
        for r in rows:
            start = html.index(f'<article data-id="{r["组号"]}"')
            card = html[start:html.index('</article>', start)]
            links = [r['教材原页'], r['课标书影'], *r['其余页链接'].split(), *r['配题课标原页'].split()]
            for url in links:
                self.assertIn(escape(url), card)
            for name in ['基础题号', '迁移题号']:
                q = questions[r[name]]
                self.assertIn(escape(q['prompt']), card)
                self.assertIn(chr(65 + q['correct']) + '　' + escape(q['feedback']), card)

    def test_interactions(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Install jsdom and set NODE_PATH for the interaction checks')
        pages = {k: v.decode() for k, v in self.files.items() if k.endswith('.html')}
        subprocess.run([node, '-e', DOM], cwd=ROOT, input=json.dumps(pages), text=True, check=True, timeout=45)


DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const files = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
function load(name) {
  const {window} = new JSDOM(files[name], {runScripts:'dangerously',pretendToBeVisual:true});
  const doc = window.document;
  const el = id => doc.getElementById(id);
  const set = (id, value, type='change') => {
    el(id).value = value;
    assert.equal(el(id).value, String(value));
    el(id).dispatchEvent(new window.Event(type, {bubbles:true}));
  };
  return {doc, el, set};
}
for (const pupil of [false,true]) {
  const {doc, el, set} = load(pupil ? 'student/index.html' : 'index.html');
  const shown = () => Array.from(doc.querySelectorAll('article:not([hidden])'), n => n.id);
  set('review', 2);
  assert.deepEqual(shown(), ['V180']);
  set(pupil ? 'grade' : 'year', 4);
  assert.deepEqual(shown(), []);
  assert.ok(el('print').disabled);
  set('review', 4);
  assert.deepEqual(shown(), ['V167','V204']);
  el(pupil ? 'reset' : 'clear').click();
  assert.equal(shown().length, 5);
}
{
  const {doc, el, set} = load('grades.html');
  const visible = () => Array.from(doc.querySelectorAll('article:not([hidden])'), n => n.dataset.id);
  assert.equal(visible().length, 34);
  set('reg', '8');
  assert.deepEqual(visible(), ['V157','V158']);
  set('year', '7');
  assert.deepEqual(visible(), ['V158']);
  set('reg', ''); set('year', '');
  set('query', 'v161', 'input');
  assert.deepEqual(visible(), ['V161','V161B']);
  assert.equal(el('count').textContent, '1 条登记，2 组练习');
  el('filters').reset();
  assert.equal(visible().length, 34);
  assert.equal(el('query').value, '');
}
const {doc, el, set} = load('pinhole.html');
for (let h=-2;h<=2;h++) {
  set('height', h, 'input');
  assert.equal(el('beam').getAttribute('visibility'), 'hidden');
  assert.equal(el('spot').getAttribute('visibility'), 'hidden');
  for (const b of doc.querySelectorAll('[data-side]')) {
    b.click();
    assert.equal(el('beam').getAttribute('visibility'), 'visible');
    assert.equal(el('spot').getAttribute('visibility'), 'visible');
    const from = Number(el('object').getAttribute('y')), to = Number(el('spot').getAttribute('cy'));
    assert.equal(from,155 - h*40);
    assert.equal((from+to)/2,155);
    assert.equal(+el('beam').getAttribute('y1'),from);
    assert.equal(+el('beam').getAttribute('y2'),to);
    assert.equal(el('result').textContent.startsWith('预测正确'), +b.dataset.side === -Math.sign(h));
    assert.equal(doc.querySelectorAll('[aria-pressed=true]').length, 1);
  }
}
el('reset').click();
assert.equal(el('height').value, '2');
assert.equal(doc.querySelectorAll('[aria-pressed=true]').length, 0);
assert.equal(el('spot').getAttribute('visibility'),'hidden');
"""


if __name__ == '__main__':
    unittest.main()
