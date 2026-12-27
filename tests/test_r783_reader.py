"""Exercise R783 role separation, reading-page labels, grading, navigation and printing."""
from collections import Counter
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff/R783'


def embedded(document):
    payload, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', document, re.S)
    return json.loads(payload)


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        build = run_path(str(HERE / 'build.py'))
        cls.groups = build['science']() + build['geography']()
        cls.html = {role: build['render'](cls.groups, role).decode() for role in ('student', 'teacher')}
        cls.css = (HERE / 'reader.css').read_text(encoding='utf-8')
        cls.script = (HERE / 'reader.js').read_text(encoding='utf-8')

    def test_role_projection_and_offline_assets(self):
        self.assertEqual(embedded(self.html['teacher']), self.groups)
        for role, html in self.html.items():
            self.assertIn(f'<body data-role="{role}">', html)
            self.assertEqual(re.findall('(?:href|src)="([^"]+)"', html), ['reader.css', 'reader.js'])
            self.assertNotRegex(html, r'\{\{(ROLE|DATA)\}\}')
        self.assertNotRegex(self.css, r'@import|url\(')
        self.assertRegex(self.css, r'@page\s*\{\s*size:A4')
        self.assertIn('@media print', self.css)
        self.assertNotRegex(self.script, r'fetch\(|XMLHttpRequest|localStorage|sessionStorage')
        student = self.html['student']
        self.assertNotRegex(student, r'https?://|teacher\.html|答案与解析|<details|id="check"')
        for row, original in zip(embedded(student), self.groups, strict=True):
            expected = {k: original[k] for k in ('id', 'subject', 'volume', 'grade', 'topic_grade',
                                                  'title', 'chapter', 'page')}
            expected['readings'] = [{k: item[k] for k in ('chapter', 'page', 'scope', 'previous')}
                                    for item in original['readings']]
            expected['questions'] = [{k: q[k] for k in ('prompt', 'type', 'options', 'unit', 'figureHtml') if k in q}
                                     for q in original['questions']]
            self.assertEqual(row, expected, original['id'])

    def test_boundaries_and_question_types(self):
        self.assertEqual(Counter(g['subject'] for g in self.groups), {'科学': 149, '地理': 3})
        self.assertEqual(len({g['id'] for g in self.groups}), 152)
        self.assertEqual([g['id'] for g in self.groups[-3:]], ['V049', 'V051', 'V056'])
        readings = [(g['id'], r) for g in self.groups for r in g['readings']]
        self.assertEqual(Counter(r['scope'] for _, r in readings), {'direct': 105, 'context': 66, 'conflict': 2})
        self.assertEqual([(code, r['previous'], r['chapter']) for code, r in readings if r['scope'] == 'conflict'],
                         [('S3U14', '第13课 呼吸器官', '第12课 呼吸与空气'),
                          ('S3U16', '第12课 呼吸与空气', '第13课 呼吸器官')])
        qs = [(g['id'], i, q) for g in self.groups for i, q in enumerate(g['questions'])]
        self.assertEqual(Counter(q['type'] for _, _, q in qs), {'choice': 303, 'number': 1})
        self.assertEqual([(code, i) for code, i, q in qs if q.get('figureHtml')], [('S5U10', 0), ('S5U12', 0)])
        self.assertEqual([(code, i, q['unit'], q['value'], q['tolerance']) for code, i, q in qs if q['type'] == 'number'],
                         [('S3L16', 1, '厘米', 3.5, 0.0)])
        for row in self.groups:
            self.assertEqual(len(row['questions']), 2)
            for page in [row, *row['readings']]:
                self.assertTrue(page['chapter'])
                leaf = re.fullmatch(r'印刷第 (\d+) 页 · PDF 第 (\d+) 页', page['page'])[2]
                self.assertTrue(page['reference'].endswith('#page=' + leaf))
            for q in row['questions']:
                if q['type'] == 'choice':
                    self.assertIn(q['correct'], range(len(q['options'])))
                if q.get('figureHtml'):
                    self.assertRegex(q['figureHtml'], r'^<figure><svg .*?</svg><figcaption>.+</figcaption></figure>$')
                    self.assertNotRegex(q['figureHtml'], r'<script|href=|onload=|<image')

    def test_browser_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE,
                                      capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise the offline reader.')
        content = json.dumps(dict(html=self.html, script=self.script), ensure_ascii=False)
        subprocess.run([node, '-e', DOM], input=content, cwd=HERE, text=True, check=True, timeout=45)


DOM = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict');
const {html, script}=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
function run(role) {
  const teacher=role==='teacher';
  const {window:w}=new JSDOM(html[role],{runScripts:'outside-only',
    url:'file:///pack/'+(teacher?'teacher':'index')+'.html#S3U14'});
  const by=id=>w.document.getElementById(id);
  const text=id=>by(id).textContent;
  const groups=JSON.parse(text('data'));
  const select=(id,value)=>{by(id).value=value;by(id).dispatchEvent(new w.Event(id==='find'?'input':'change'));};
  const ids=()=>Array.from(by('which').options,o=>o.value);
  const score=()=>text('result').replace(/\s+/g,' ');
  const fields=()=>Array.from(by('questions').querySelectorAll('fieldset'));
  const click=(f,i)=>f.querySelector('input[value="'+i+'"]').click();
  const type=(el,v)=>{el.value=v;el.dispatchEvent(new w.Event('input'));};
  const count=selector=>w.document.querySelectorAll(selector).length;
  w.eval(script);
  assert.equal(text('code'),'S3U14');
  assert.equal(!!by('check'),teacher);
  assert.equal(!!by('standards'),teacher);
  assert.deepEqual(ids(),groups.map(g=>g.id));
  assert.match(text('readings'),/已纠正课序.*第13课 呼吸器官.*第12课 呼吸与空气/);
  select('book','高三地理');
  assert.deepEqual(ids(),['V049','V051','V056']);
  assert.equal(by('prev').disabled,true);
  by('next').click();
  assert.equal(text('code'),'V051');
  by('prev').click();
  assert.equal(text('code'),'V049');
  select('find','PDF188');
  assert.deepEqual(ids(),['V056']);
  select('find','印刷第188页');
  assert.equal(by('empty').hidden,false);
  assert.equal(by('lesson').hidden,true);
  assert.equal(by('print').disabled,true);
  assert.equal(by('which').disabled,true);
  assert.equal(fields().length,0);
  w.location.hash='S3U16';
  w.dispatchEvent(new w.Event('hashchange'));
  assert.equal(by('book').value,'');
  assert.equal(by('find').value,'');
  assert.equal(text('code'),'S3U16');
  assert.match(text('readings'),/已纠正课序.*第12课 呼吸与空气.*第13课 呼吸器官/);
  select('book','五年级上册');
  select('find','印刷第 47 页');
  assert.ok(ids().includes('S5U10'));
  select('find','光的传播');
  assert.ok(ids().includes('S5U12'));
  select('find','#s5u12');
  assert.deepEqual(ids(),['S5U12']);
  select('find','针孔像');
  assert.ok(ids().includes('S5U12'));
  by('reset').click();
  assert.deepEqual(ids(),groups.map(g=>g.id));

  let printed=0;
  w.print=()=>{
    w.dispatchEvent(new w.Event('beforeprint'));
    assert.equal(fields().length,2);
    assert.equal(count('details[open]'),teacher?2:0);
    printed++;
    w.dispatchEvent(new w.Event('afterprint'));
  };
  for (const [i,g] of groups.entries()) {
    select('which',g.id);
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(text('code'),g.id);
    assert.equal(text('topic'),g.title);
    assert.equal(text('count'),(i+1)+' / 152 组');
    assert.equal(by('next').disabled,i===151);
    assert.equal(by('prev').disabled,i===0);
    assert.equal(by('practice').querySelector('.chapter').textContent,g.chapter);
    assert.equal(by('practice').querySelector('.page').textContent,g.page);
    assert.equal(count('#readings .entry'),g.readings.length);
    const labels={context:'课堂背景',direct:'原页依据',conflict:'已纠正课序'};
    g.readings.forEach((r,n)=>{
      const block=by('readings').children[n+1];
      assert.equal(block.querySelector('.chapter').textContent,r.chapter);
      assert.equal(block.querySelector('.page').textContent,r.page);
      assert.equal(block.querySelector('.tag').textContent,labels[r.scope]);
      assert.equal(!!block.querySelector('.revision'),r.scope==='conflict');
      if(teacher)assert.equal(block.querySelector('.note').textContent,r.note);
    });
    if(teacher) {
      assert.equal(by('student').getAttribute('href'),'index.html#'+g.id);
      assert.deepEqual(Array.from(w.document.querySelectorAll('main a'),a=>a.getAttribute('href')),
                       [g,...g.readings,...g.standards].map(s=>s.reference));
      assert.equal(count('#standards .entry'),g.standards.length);
      if(!g.standards.length)assert.match(text('standards'),/暂无直接对应/);
      g.standards.forEach((s,n)=>{
        const block=by('standards').children[n+1];
        assert.equal(block.querySelector('.tag').textContent,s.kind);
        assert.equal(block.querySelector('p').textContent,s.section);
      });
    } else assert.equal(count('a,details,.key,.verdict'),0);
    assert.equal(fields().length,2);
    fields().forEach((field,n)=>{
      const q=g.questions[n];
      assert.ok(field.querySelector('legend').textContent.endsWith(q.prompt));
      assert.equal(!!field.querySelector('figure svg'),!!q.figureHtml);
      if(q.type==='choice')assert.deepEqual(Array.from(field.querySelectorAll('label.option'),l=>l.lastChild.textContent),q.options);
      if(teacher)assert.ok(field.querySelector('details').textContent.includes(q.feedback));
    });
    const [a,b]=fields();
    click(a,teacher?g.questions[0].correct:0);
    if(teacher) {
      by('check').click();
      assert.equal(score(),'答对 1 答错 0 未答 1');
      if(g.id==='S3L16') {
        const input=b.querySelector('input');
        for(const v of ['3.5厘米','NaN','3.6','3.5e0']) {
          type(input,v);by('check').click();assert.equal(score(),'答对 1 答错 1 未答 0');
        }
        type(input,'  ');by('check').click();assert.equal(score(),'答对 1 答错 0 未答 1');
        type(input,'３．５');
      } else {
        const q=g.questions[1];
        click(b,(q.correct+1)%q.options.length);
        by('check').click();
        assert.equal(score(),'答对 1 答错 1 未答 0');
        click(b,q.correct);
      }
      assert.equal(score(),'');
      by('check').click();
      assert.equal(score(),'答对 2 答错 0 未答 0');
      assert.equal(count('details[open]'),2);
      b.querySelector('details').open=false;
    } else if(g.id==='S3L16')type(b.querySelector('input'),'3.5');
    by('print').click();
    assert.equal(count('details[open]'),teacher?1:0);
    if(i && g.id!=='S3L16')by('clear').click();
    assert.equal(count('input:checked,details[open]')===0,!!i && g.id!=='S3L16');
  }
  assert.equal(printed,152);
  select('which','S3L16');
  assert.equal(fields()[1].querySelector('input').value,teacher?'３．５':'3.5');
  by('clear').click();
  assert.equal(fields()[1].querySelector('input').value,'');
  select('which',groups[0].id);
  assert.equal(count('input:checked'),teacher?2:1);
  by('clear').click();
  assert.equal(count('input:checked'),0);
  w.close();
}
run('student');
run('teacher');
"""


if __name__ == '__main__':
    unittest.main()
