"""R785 — exercise the published, offline student and teacher readers."""
from collections import Counter
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R785'


def embedded(text):
    payload, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', text, re.S)
    return json.loads(payload)


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R785-handoff.zip') as pack:
            cls.html = {role: pack.read(name).decode() for role, name in
                        [('teacher', 'teacher.html'), ('student', 'index.html')]}
            cls.js = pack.read('reader.js').decode()
            cls.css = pack.read('reader.css').decode()
            cls.assets = set(pack.namelist())
        cls.groups = embedded(cls.html['teacher'])

    def test_student_payload_and_offline_assets(self):
        self.assertEqual(self.css, (HERE.parent / 'R783/reader.css').read_text(encoding='utf-8'))
        self.assertRegex(self.css, r'@page\s*\{\s*size:A4')
        self.assertIn('@media print', self.css)
        self.assertNotRegex(self.css, r'@import|url\(')
        self.assertNotRegex(self.js, r'fetch\(|XMLHttpRequest|localStorage|sessionStorage')
        self.assertIn('edges.html', self.assets)
        for role, text in self.html.items():
            self.assertIn(f'<body data-role="{role}">', text)
            self.assertNotRegex(text, r'\{\{(ROLE|DATA)\}\}|<(?:link|script) [^>]*(?:href|src)="https?:')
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
        rows = {r['topic']: r for r in json.loads((HERE / 'locations.json').read_bytes())}
        journal = json.loads((HERE / 'journal.json').read_bytes())
        self.assertEqual(len({g['id'] for g in self.groups}), 65)
        self.assertEqual(len({g['volume'] for g in self.groups}), 14)
        self.assertEqual(Counter(g['topic'] for g in self.groups), Counter([*rows, journal['topic']]))
        for g in self.groups:
            with self.subTest(group=g['id']):
                reading, = g['readings']
                item = rows.get(g['topic'], journal)
                self.assertEqual(g['grade'], item['current']['grade'])
                self.assertEqual(reading['reference'], item['current']['reference'])
                self.assertIn(f"印刷第 {item['printed']} 页", reading['page'])
                if item is journal:
                    self.assertEqual(reading['catalog'], journal['previous'])
                    self.assertEqual([q['id'] for q in g['questions']], journal['current']['diagnostic_questions'])
                else:
                    self.assertNotIn('catalog', reading)
                    for k in ['chapter', 'scope', 'note']:
                        self.assertEqual(reading[k], item[k])
                for entry in (g, reading):
                    match = re.search(r'(PDF|国家平台) ?第 (\d+) (页|图)$', entry['page'])
                    self.assertIsNotNone(match, entry['page'])
                    image = match[1] == '国家平台'
                    self.assertEqual(match[3], '图' if image else '页')
                    suffix = f'/image/{match[2]}.jpg' if image else f'#page={match[2]}'
                    self.assertTrue(entry['reference'].endswith(suffix), entry['reference'])

    def test_practice_pairs(self):
        questions = [q for g in self.groups for q in g['questions']]
        self.assertEqual(len({q['id'] for q in questions}), 130)
        self.assertEqual(Counter(q['type'] for q in questions), {'choice': 110, 'number': 20})
        self.assertEqual(Counter(g['id'] for g in self.groups for q in g['questions'] if q.get('figureHtml')),
                         {'C11-05': 1, 'GL-01': 1, 'GL-02': 1, 'PA-01': 1})
        for stem in ['chemistry', 'biology', 'physics', 'geography']:
            groups = [g for g in self.groups if g['topic'].startswith(stem + '.')]
            ids = {q['id'] for g in groups for q in g['questions']}
            data = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            topics = {t['id']: t for t in data['topics']}
            bank = {q['id']: q for q in data['questions'] if q['id'] in ids}
            for g in groups:
                with self.subTest(group=g['id']):
                    topic = topics[g['topic']]
                    self.assertEqual((g['topic_grade'], g['title']), (topic['grade'], topic['title']))
                    pair = [q['id'] for q in g['questions']]
                    self.assertTrue(any(e.get('reference') == g['reference'] and e.get('diagnostic_questions') == pair
                                        for e in topic['editions']))
                    self.assertEqual([bank[item].get('transfer', False) for item in pair], [False, True])
                    for q in g['questions']:
                        original = bank[q['id']]
                        self.assertEqual(original['topic'], g['topic'])
                        keys = ('id', 'type', 'prompt', 'options', 'unit', 'correct', 'feedback', 'value', 'tolerance')
                        self.assertEqual({k: v for k, v in q.items() if k != 'figureHtml'},
                                         {k: original[k] for k in keys if k in original})
                        self.assertEqual(bool(q.get('figureHtml')), bool(original.get('figure')))
                        if q.get('figureHtml'):
                            self.assertRegex(q['figureHtml'], r'^<figure><svg .*?</svg><figcaption>.+</figcaption></figure>$')
                            self.assertNotRegex(q['figureHtml'], r'<script|href=|onload=|<image')
            del data, bank, topics

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE,
                                      capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise the offline reader.')
        content = json.dumps(dict(html=self.html, script=self.js), ensure_ascii=False)
        subprocess.run([node, '-e', DOM], input=content, cwd=HERE, text=True, check=True, timeout=60)


DOM = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict');
const {html,script}=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for(const role of ['student','teacher']) {
  const teacher=role==='teacher';
  const {window:w}=new JSDOM(html[role], {runScripts:'outside-only',
    url:'file:///offline/'+(teacher?'teacher':'index')+'.html#BA-13'});
  const by=id=>w.document.getElementById(id), txt=id=>by(id).textContent;
  const all=selector=>Array.from(w.document.querySelectorAll(selector));
  const fire=(el,type)=>el.dispatchEvent(new w.Event(type));
  const set=(el,value,event='input')=>{el.value=value;fire(el,event);};
  const ids=()=>Array.from(by('which').options,v=>v.value);
  const rows=JSON.parse(txt('data'));
  const score=()=>txt('result').replace(/\s+/g,' ');
  w.eval(script);
  assert.equal(txt('code'),'BA-13');
  assert.match(txt('practice'),/印刷第 735 页/);
  assert.match(txt('readings'),/印刷第 819 页/);
  assert.equal(!!by('check'),teacher);
  assert.equal(!!by('standards'),teacher);
  assert.equal(all('a[href="edges.html#V055"]').length,teacher?1:0);
  for(const book of new Set(rows.map(g=>g.volume))) {
    set(by('book'),book,'change');
    const matches=rows.filter(g=>g.volume===book).map(g=>g.id);
    assert.deepEqual(ids(),matches);
    assert.ok(by('prev').disabled);
    if(matches.length>1) {
      by('next').click();assert.equal(txt('code'),matches[1]);
      by('prev').click();assert.equal(txt('code'),matches[0]);
    }
  }
  by('reset').click();
  for(const [query,rx] of [['印刷326',/印刷第 326 页/],['pdf286',/PDF 第 286 页/],
      ['第79图',/国家平台第 79 图/],['图７９',/国家平台第 79 图/],['第8页',/第 8 页/]]) {
    set(by('find'),query);
    const expected=rows.filter(g=>[g,...g.readings].some(r=>rx.test(r.page))).map(g=>g.id);
    assert.ok(expected.length>0,query);
    assert.deepEqual(ids(),expected,query);
  }
  set(by('find'),'#v055');assert.deepEqual(ids(),['V055']);
  set(by('find'),'第10000图');
  assert.equal(by('empty').hidden,false);
  assert.equal(by('lesson').hidden,true);
  assert.equal(all('fieldset').length,0);
  for(const key of ['which','prev','next','print'])assert.ok(by(key).disabled);
  w.location.hash='V055';fire(w,'hashchange');
  assert.equal(by('find').value,'');
  assert.equal(txt('code'),'V055');
  assert.deepEqual(ids(),rows.map(g=>g.id));
  let prints=0;
  w.print=()=>{
    fire(w,'beforeprint');
    assert.equal(all('fieldset').length,2);
    assert.equal(all('details[open]').length,teacher?2:0);
    prints++;
    fire(w,'afterprint');
  };
  for(const [i,g] of rows.entries()) {
    set(by('which'),g.id,'change');
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(txt('code'),g.id);
    assert.equal(txt('topic'),g.title);
    assert.equal(txt('count'),(i+1)+' / '+rows.length+' 组');
    assert.equal(by('next').disabled,i===rows.length-1);
    assert.equal(by('prev').disabled,i===0);
    const r=g.readings[0];
    for(const [id,s] of [['practice',g],['readings',r]]) {
      assert.equal(by(id).querySelector('.chapter').textContent,s.chapter);
      assert.equal(by(id).querySelector('.page').textContent,s.page);
    }
    assert.equal(by('readings').querySelector('.tag').textContent,r.scope==='context'?'课堂背景':'原页依据');
    if(teacher) {
      assert.equal(by('student').getAttribute('href'),'index.html#'+g.id);
      assert.equal(by('readings').querySelector('.note').textContent,r.note);
      assert.deepEqual(all('main a').map(a=>a.getAttribute('href')),
         [g.reference,r.reference,r.catalog,...g.standards.map(s=>s.reference)].filter(Boolean));
      assert.equal(txt('readings').includes('公开摘要'),g.id==='V055');
      assert.deepEqual(all('#standards .entry').map(el=>[el.querySelector('.tag').textContent,el.querySelector('p').textContent]),
         g.standards.map(s=>[s.kind,s.section]));
    } else assert.equal(all('a,details,.key,.verdict').length,0);
    const fields=all('fieldset');
    assert.equal(fields.length,2);
    function answer(field,n,correct) {
      const q=g.questions[n];
      if(q.type==='choice') {
        const pos=teacher?(q.correct+(correct?0:1))%q.options.length:0;
        field.querySelectorAll('input')[pos].click();
      } else set(field.querySelector('input'),correct?String(teacher?q.value:2).replace('-','−'):'NaN');
    }
    fields.forEach((field,n)=>{
      const q=g.questions[n];
      assert.ok(field.querySelector('legend').textContent.endsWith(q.prompt));
      assert.equal(!!field.querySelector('figure svg'),!!q.figureHtml);
      if(q.type==='choice')
        assert.deepEqual(Array.from(field.querySelectorAll('.option'),el=>el.lastChild.textContent),q.options);
      else assert.ok(field.querySelector('.number').textContent.includes(q.unit));
      if(teacher)assert.ok(field.querySelector('details').textContent.includes(q.feedback));
    });
    if(teacher) {
      by('check').click();assert.equal(score(),'答对 0 答错 0 未答 2');
      fields.forEach((f,n)=>answer(f,n,false));
      by('check').click();assert.equal(score(),'答对 0 答错 2 未答 0');
    }
    fields.forEach((f,n)=>answer(f,n,true));assert.equal(score(),'');
    if(teacher) {
      by('check').click();assert.equal(score(),'答对 2 答错 0 未答 0');
      fields[0].querySelector('details').open=false;
    }
    by('print').click();
    assert.equal(all('details[open]').length,teacher?1:0);
    if(i) {
      by('clear').click();
      assert.equal(all('input:checked,details[open]').length,0);
      for(const input of all('.number input'))assert.equal(input.value,'');
    }
  }
  assert.equal(prints,rows.length);
  set(by('which'),'V055','change');
  assert.equal(all('input:checked').length,2);
  by('clear').click();
  assert.equal(all('input:checked').length,0);
  w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
