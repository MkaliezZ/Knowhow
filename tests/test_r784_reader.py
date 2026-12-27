"""R784 offline reader. Exercise both roles with the actual published data."""
from collections import Counter
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff' / 'R784'


def embedded(text):
    payload, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', text, re.S)
    return json.loads(payload)


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        build = run_path(str(HERE / 'build.py'))
        cls.groups = build['groups']()
        files = build['documents']()
        cls.html = {role: files[name].decode() for role, name in
                    [('teacher', 'teacher.html'), ('student', 'index.html')]}
        cls.css = files['reader.css'].decode()
        cls.js = files['reader.js'].decode()

    def test_roles(self):
        self.assertEqual(self.css, (HERE.parent / 'R783' / 'reader.css').read_text(encoding='utf-8'))
        self.assertEqual(self.js, (HERE / 'reader.js').read_text(encoding='utf-8'))
        self.assertRegex(self.css, r'@page\s*\{\s*size:A4')
        self.assertIn('@media print', self.css)
        self.assertNotRegex(self.css, r'@import|url\(')
        self.assertNotRegex(self.js, r'fetch\(|XMLHttpRequest|localStorage|sessionStorage')
        for role, text in self.html.items():
            self.assertIn(f'<body data-role="{role}">', text)
            self.assertEqual(re.findall('(?:href|src)="([^"]+)"', text), ['reader.css', 'reader.js'])
            self.assertNotRegex(text, r'\{\{(ROLE|DATA)\}\}')
        self.assertEqual(embedded(self.html['teacher']), self.groups)
        student = self.html['student']
        self.assertNotRegex(student, r'https?://|teacher\.html|答案与解析|<details|id="check"')
        for g, row in zip(self.groups, embedded(student), strict=True):
            expected = {k: g[k] for k in ('id', 'subject', 'volume', 'grade', 'topic_grade',
                                          'title', 'chapter', 'page')}
            expected['readings'] = [{k: r[k] for k in ('chapter', 'page', 'previous', 'scope')}
                                    for r in g['readings']]
            expected['questions'] = [{k: q[k] for k in ('type', 'prompt', 'options', 'unit', 'figureHtml')
                                      if k in q} for q in g['questions']]
            self.assertEqual(row, expected, g['id'])

    def test_readings(self):
        self.assertEqual(len({g['id'] for g in self.groups}), 283)
        self.assertEqual(len({g['volume'] for g in self.groups}), 12)
        self.assertEqual(Counter(g['subject'] for g in self.groups), {'物理': 270, '科学': 13})
        self.assertEqual([g['topic'] for g in self.groups if len(g['readings']) > 1],
                         ['physics.meter-series-parallel'])
        readings = [r for g in self.groups for r in g['readings']]
        self.assertEqual(Counter(r['scope'] for r in readings), {'direct': 246, 'context': 32, 'conflict': 6})
        self.assertEqual(sum(r['page'].startswith('课标') for r in readings), 70)
        for r in readings:
            if r['scope'] == 'conflict':
                self.assertTrue(r['previous'])
                self.assertNotEqual(r['chapter'], r['previous'])
            if r['page'].startswith('课标'):
                self.assertEqual(r['catalog'], 'https://www.scmlzx.cn/news/202511/497838942620618752.html')
            else:
                self.assertNotIn('catalog', r)
        for entry in self.groups + readings:
            match = re.fullmatch(r'(?:课标)?印刷第 (\d+) 页 · (PDF|国家平台) ?第 (\d+) (页|图)', entry['page'])
            self.assertIsNotNone(match, entry['page'])
            image = match[2] == '国家平台'
            self.assertEqual(match[4], '图' if image else '页')
            end = f'/image/{match[3]}.jpg' if image else f'#page={match[3]}'
            self.assertTrue(entry['reference'].endswith(end), entry['reference'])

    def test_questions(self):
        for g in self.groups:
            self.assertEqual(len(g['questions']), 2)
        qs = [q for g in self.groups for q in g['questions']]
        self.assertEqual(Counter(q['type'] for q in qs), {'choice': 502, 'number': 64})
        self.assertTrue(any(q.get('value', 0) < 0 for q in qs))
        self.assertEqual(sum(bool(q.get('figureHtml')) for q in qs), 11)
        self.assertEqual(len({q['id'] for q in qs}), 535)
        for q in qs:
            if q['type'] == 'number':
                self.assertGreaterEqual(q['tolerance'], 0)
                self.assertIsInstance(q['value'], (float, int))
            else:
                self.assertIn(q['correct'], range(len(q['options'])))
            if q.get('figureHtml'):
                self.assertRegex(q['figureHtml'], r'^<figure><svg .*?</svg><figcaption>.+</figcaption></figure>$')
                self.assertNotRegex(q['figureHtml'], r'<script|href=|onload=|<image')

    def test_browser_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE,
                                      capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise the offline reader.')
        content = json.dumps(dict(html=self.html, script=self.js), ensure_ascii=False)
        subprocess.run([node, '-e', DOM], input=content, cwd=HERE, text=True, check=True, timeout=60)


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict');
const {html, script} = JSON.parse(require('node:fs').readFileSync(0,'utf8'));
function run(role) {
  const teacher = role === 'teacher';
  const {window:w} = new JSDOM(html[role], {runScripts:'outside-only',
    url:'file:///pack/'+(teacher?'teacher':'index')+'.html#P9A01'});
  const by = id => w.document.getElementById(id);
  const text = id => by(id).textContent;
  const groups = JSON.parse(text('data'));
  const fire = (el,event) => el.dispatchEvent(new w.Event(event));
  const select = (id,value) => {by(id).value=value;fire(by(id),id==='find'?'input':'change');};
  const ids = () => Array.from(by('which').options,o=>o.value);
  const score = () => text('result').replace(/\s+/g,' ');
  const count = selector => w.document.querySelectorAll(selector).length;
  const fields = () => Array.from(by('questions').querySelectorAll('fieldset'));
  w.eval(script);
  assert.equal(text('code'),'P9A01');
  assert.equal(!!by('check'),teacher);
  assert.equal(!!by('standards'),teacher);
  assert.deepEqual(ids(),groups.map(g=>g.id));
  for (const volume of new Set(groups.map(g=>g.volume))) {
    select('book',volume);
    const filtered=groups.filter(g=>g.volume===volume).map(g=>g.id);
    assert.deepEqual(ids(),filtered);
    assert.equal(by('prev').disabled,true);
    if(filtered.length>1) {
      by('next').click();assert.equal(text('code'),filtered[1]);
      by('prev').click();assert.equal(text('code'),filtered[0]);
    }
  }
  by('reset').click();
  const has = predicate => groups.filter(g=>[g,...g.readings].some(predicate)).map(g=>g.id);
  for (const [query,pattern] of [
    ['第68图',/国家平台第 68 图/], ['国家平台第 68 图',/国家平台第 68 图/],
    ['图６８',/国家平台第 68 图/], ['平台68',/国家平台第 68 图/],
    ['印刷第35页',/印刷第 35 页/], ['课标印刷第 35 页',/课标印刷第 35 页/],
    ['pdf38',/PDF 第 38 页/], ['第38页',/第 38 页/], ['38',/第 38 [页图]/]
  ]) {
    select('find',query);
    const expected=has(e=>pattern.test(e.page));
    assert.ok(expected.length,query);
    assert.deepEqual(ids(),expected,query);
  }
  select('find','电流的测量');
  assert.deepEqual(ids(),has(e=>[e.title,e.chapter,e.previous].some(t=>t?.includes('电流的测量'))));
  select('find','#o9a01');assert.deepEqual(ids(),['O9A01']);
  select('find','第999图');
  assert.equal(by('empty').hidden,false);
  for (const id of ['which','prev','next','print']) assert.equal(by(id).disabled,true);
  assert.equal(by('lesson').hidden,true);
  assert.equal(fields().length,0);
  w.location.hash='H101';fire(w,'hashchange');
  assert.equal(by('book').value,'');
  assert.equal(by('find').value,'');
  assert.equal(text('code'),'H101');
  assert.match(text('readings'),/课标阅读页/);
  let printed=0;
  w.print=()=>{
    fire(w,'beforeprint');
    assert.equal(fields().length,2);
    assert.equal(count('details[open]'),teacher?2:0);
    printed++;
    fire(w,'afterprint');
  };
  function answer(field,q,good) {
    if (q.type==='choice') {
      const choice = teacher ? (q.correct+(good?0:1))%q.options.length : 0;
      field.querySelector('input[value="'+choice+'"]').click();
    } else {
      const input=field.querySelector('input');
      input.value = good ? String(teacher?q.value:1).replace('-','−') : 'NaN';
      fire(input,'input');
    }
  }
  for (const [i,g] of groups.entries()) {
    select('which',g.id);
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(text('code'),g.id);
    assert.equal(text('topic'),g.title);
    assert.equal(text('count'),(i+1)+' / '+groups.length+' 组');
    assert.equal(by('next').disabled,i===groups.length-1);
    assert.equal(by('prev').disabled,i===0);
    assert.equal(by('practice').querySelector('.chapter').textContent,g.chapter);
    assert.equal(by('practice').querySelector('.page').textContent,g.page);
    const blocks=by('readings').querySelectorAll('.entry');
    assert.equal(blocks.length,g.readings.length);
    const labels={context:'课堂背景',direct:'原页依据',conflict:'已纠正课序'};
    g.readings.forEach((r,n)=>{
      const block=blocks[n];
      assert.equal(block.querySelector('.chapter').textContent,r.chapter);
      assert.equal(block.querySelector('.page').textContent,r.page);
      assert.equal(block.querySelector('.tag').textContent,labels[r.scope]);
      assert.equal(!!block.querySelector('.revision'),r.scope==='conflict');
      if(r.scope==='conflict')assert.ok(block.textContent.includes(r.previous));
      if(teacher)assert.equal(block.querySelector('.note').textContent,r.note);
      if(teacher&&r.catalog)assert.ok(block.textContent.includes('备用入口 · 选附件8'));
    });
    if(teacher) {
      assert.equal(by('student').getAttribute('href'),'index.html#'+g.id);
      assert.deepEqual(Array.from(w.document.querySelectorAll('main a'),a=>a.getAttribute('href')),
                       [g,...g.readings,...g.standards].flatMap(s=>[s.reference,s.catalog]).filter(Boolean));
      assert.equal(count('#standards .entry'),g.standards.length);
      if(!g.standards.length)assert.match(text('standards'),/暂无直接对应/);
      g.standards.forEach((s,n)=>{
        const block=by('standards').children[n+1];
        assert.equal(block.querySelector('.tag').textContent,s.kind);
        assert.equal(block.querySelector('p').textContent,s.section);
      });
    } else assert.equal(count('a,details,.key,.verdict'),0);
    const tasks=fields();
    assert.equal(tasks.length,2);
    tasks.forEach((field,n)=>{
      const q=g.questions[n];
      assert.ok(field.querySelector('legend').textContent.endsWith(q.prompt));
      assert.equal(!!field.querySelector('figure svg'),!!q.figureHtml);
      if(q.type==='choice')assert.deepEqual(Array.from(field.querySelectorAll('label.option'),l=>l.lastChild.textContent),q.options);
      if(teacher)assert.ok(field.querySelector('details').textContent.includes(q.feedback));
    });
    if(teacher) {
      by('check').click();assert.equal(score(),'答对 0 答错 0 未答 2');
      tasks.forEach((field,n)=>answer(field,g.questions[n],false));
      by('check').click();assert.equal(score(),'答对 0 答错 2 未答 0');
    }
    tasks.forEach((field,n)=>answer(field,g.questions[n],true));
    assert.equal(score(),'');
    if(teacher) {
      by('check').click();assert.equal(score(),'答对 2 答错 0 未答 0');
      tasks[1].querySelector('details').open=false;
    }
    by('print').click();
    assert.equal(count('details[open]'),teacher?1:0);
    if(i) {
      by('clear').click();
      assert.equal(count('input:checked,details[open]'),0);
      for(const item of w.document.querySelectorAll('.number input'))assert.equal(item.value,'');
    }
  }
  assert.equal(printed,groups.length);
  select('which',groups[0].id);
  assert.equal(count('input:checked'),2);
  by('clear').click();
  assert.equal(count('input:checked'),0);
  w.close();
}
run('student');
run('teacher');
"""


if __name__ == '__main__':
    unittest.main()
