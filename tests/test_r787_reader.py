"""Check the packaged R787 readings, teacher key and student-only projection."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

HERE = Path(__file__).resolve().parents[1] / 'handoff/R787'
BUILD = run_path(str(HERE / 'build.py'))
CODES = ['V016', *(f'V{n}' for n in range(157, 171))]


def records(html):
    payload, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', html, re.S)
    return json.loads(payload)


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as archive:
            if len(set(archive.namelist())) != len(archive.namelist()):
                raise ValueError('Duplicate ZIP paths')
            cls.files = {n: archive.read(n) for n in archive.namelist()}
        cls.sources = json.loads((HERE / 'pages.json').read_bytes())
        cls.student = records(cls.files['index.html'].decode())
        cls.teacher = records(cls.files['teacher.html'].decode())

    def table(self, name):
        return list(csv.DictReader(io.StringIO(self.files[name].decode('utf-8-sig'))))

    def test_rebuild_and_tables(self):
        self.assertEqual(self.files, BUILD['documents']())
        self.assertEqual(self.files['teacher/pages.json'], (HERE / 'pages.json').read_bytes())
        self.assertEqual(self.files['teacher/remaining.csv'], (HERE.parent / 'R785/remaining.csv').read_bytes())
        self.assertEqual(len(self.table('teacher/remaining.csv')), 143)
        for name in BUILD['TABLES']:
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
            self.assertEqual([r['题组'] for r in self.table(name)], CODES)
        for src, summary, reading, rule in zip(self.sources, *(self.table(n) for n in BUILD['TABLES']), strict=True):
            for r in (summary, rule):
                self.assertEqual([r['基础题'], r['迁移题']], src['questions'])
            self.assertEqual((reading['资料名称'], reading['册次'], reading['计入原登记页']),
                             (src['name'], src['volume'], '否'))
            self.assertEqual((int(reading['印刷页']), int(reading['PDF 页']), reading['原件']),
                             (src['printed'], src['pdf'], src['reference']))
            self.assertEqual((rule['课标条款'], rule['课标原件']), (src['section'], src['standard_reference']))

    def test_teacher_and_student(self):
        html = self.files['index.html'].decode()
        self.assertNotRegex(html, r'https?://|teacher[./]|"(?:feedback|correct|hint|note|reason|reference)"|<details')
        for name in ('index.html', 'teacher.html'):
            self.assertIn(b'src="reader.js"', self.files[name])
            self.assertIn(b'href="reader.css"', self.files[name])
        self.assertEqual([g['id'] for g in self.teacher], CODES)
        self.assertEqual(Counter(g['grade'] for g in self.teacher), {4: 12, 8: 2, 12: 1})
        self.assertEqual({g['id']: g['topic_grade'] for g in self.teacher if g['grade'] != g['topic_grade']},
                         {'V157': 6, 'V158': 5, 'V169': 3})
        bank = {}
        for stem in ('science', 'information-technology-senior'):
            source = json.loads((HERE.parents[1] / 'content/subjects' / (stem + '.json')).read_bytes())
            bank.update((q['id'], q) for q in source['questions'] if '.r787-' in q['id'])
        key = self.table('teacher/answers.csv')
        self.assertEqual(len(key), 30)
        self.assertEqual([q['题号'] for q in key], [q for r in self.sources for q in r['questions']])
        answers = {q['题号']: q for q in key}
        self.assertEqual(answers.keys(), bank.keys())
        for src, t, s in zip(self.sources, self.teacher, self.student, strict=True):
            self.assertEqual(t['id'], src['id'])
            self.assertEqual(t['reference'], src['reference'])
            self.assertEqual(t['standards'][0]['section'], src['section'])
            self.assertEqual(t['readings'][0]['note'], src['sources'][0]['locator'])
            self.assertEqual(t['readings'][0]['reason'], src['reason'])
            public = {k: t[k] for k in ('id', 'subject', 'volume', 'grade', 'topic_grade', 'page')}
            self.assertRegex(s['chapter'], r'^(?:科学教材(?: · (?:第\d+课|\d+\.\d+))?|课程指南 · 第 1 单元)$')
            public.update(title=BUILD['TOPICS'][t['id']], chapter=s['chapter'], readings=[], questions=[])
            for qid, item in zip(src['questions'], t['questions'], strict=True):
                q = bank[qid]
                self.assertEqual(item, {k: q[k] for k in ('id', 'prompt', 'options', 'type', 'correct', 'feedback')})
                self.assertEqual((answers[qid]['题组'], answers[qid]['答案'], answers[qid]['解析']),
                                 (t['id'], chr(65 + q['correct']), q['feedback']))
                public['questions'].append({k: q[k] for k in ('prompt', 'options', 'type')})
                for hidden in (qid, q['feedback'], q['hint']):
                    self.assertNotIn(hidden, html)
            self.assertEqual(s, public, t['id'])

    def test_interactions(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise the offline readers')
        pages = {f: self.files[f].decode() for f in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', DOM], input=json.dumps(pages, ensure_ascii=False),
                       text=True, cwd=HERE, check=True, timeout=45)


DOM = r"""
const {JSDOM,VirtualConsole} = require('jsdom');
const assert = require('node:assert/strict');
const pages = JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for (const teacher of [true,false]) {
  const file = teacher ? 'teacher.html' : 'index.html', errors = [];
  const {window:w} = new JSDOM(pages[file], {url:'file:///pack/'+file+'#V169',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError', e=>errors.push(e.message))});
  const get = id=>w.document.getElementById(id), text = id=>get(id).textContent;
  const all = s=>Array.from(w.document.querySelectorAll(s));
  const fire = (el,name)=>el.dispatchEvent(new w.Event(name));
  const change = (id,value)=>{get(id).value=value;fire(get(id),id==='find'?'input':'change');};
  const visible = ()=>all('#which option').map(o=>o.value);
  const score = ()=>text('result').replace(/\s+/g,' ');
  const data = JSON.parse(text('data'));
  w.eval(pages['reader.js']);
  assert.equal(text('code'),'V169');
  assert.ok(text('grades').includes('三年级'));
  assert.equal(!!get('check'),teacher);
  const books = new Set(data.map(g=>g.volume));
  assert.equal(books.size,6);
  for(const volume of books){
    change('book',volume);
    assert.deepEqual(visible(),data.filter(g=>g.volume===volume).map(g=>g.id));
  }
  get('reset').click();
  for(const [query,token] of [['印刷第１０页','印刷第 10 页'],['PDF13','PDF 第 13 页'],['印刷59','印刷第 59 页']]){
    change('find',query);
    const wanted = data.filter(g=>g.page.includes(token)).map(g=>g.id);
    assert.ok(wanted.length);
    assert.deepEqual(visible(),wanted);
  }
  change('find','科学');assert.equal(visible().length,14);
  change('find','#v016');assert.deepEqual(visible(),['V016']);
  change('find','没有这一组');assert.equal(get('empty').hidden,false);
  assert.ok(get('print').disabled && get('which').disabled);
  w.location.hash='V158';fire(w,'hashchange');assert.equal(text('code'),'V158');
  assert.equal(visible().length,15);
  let prints=0;
  w.print = ()=>{
    fire(w,'beforeprint');assert.equal(all('details[open]').length,teacher?2:0);
    prints++;fire(w,'afterprint');
  };
  for (const g of data) {
    change('which',g.id);
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(text('topic'),g.title);
    assert.ok(text('practice').includes(g.page));
    assert.equal(all('fieldset').length,2);
    assert.equal(all('input:checked').length,0);
    if (teacher) {
      assert.equal(get('student').getAttribute('href'),'index.html#'+g.id);
      assert.ok(text('readings').includes(g.readings[0].note));
      assert.equal(all('#practice a')[0].href,g.reference);
      assert.equal(all('#standards a')[0].href,g.standards[0].reference);
      get('check').click();assert.equal(score(),'答对 0 答错 0 未答 2');
    } else assert.equal(all('a,details,#standards,.verdict').length,0);
    for (const [i,q] of g.questions.entries()) {
      const f = all('fieldset')[i], opts = Array.from(f.querySelectorAll('.option'));
      assert.deepEqual(opts.map(el=>el.lastChild.textContent),q.options);
      assert.ok(f.querySelector('legend').textContent.includes(q.prompt));
      opts[teacher ? (q.correct+1)%opts.length : i].click();
    }
    if(teacher){
      get('check').click();assert.equal(score(),'答对 0 答错 2 未答 0');
      g.questions.forEach((q,i)=>all('fieldset')[i].querySelectorAll('input')[q.correct].click());
      get('check').click();assert.equal(score(),'答对 2 答错 0 未答 0');
      all('details')[1].open=false;
    }
    get('print').click();assert.equal(all('details[open]').length,teacher?1:0);
    const direction = get('next').disabled ? ['prev','next'] : ['next','prev'];
    direction.forEach(id=>get(id).click());
    assert.equal(text('code'),g.id);assert.equal(all('input:checked').length,2);
    get('clear').click();assert.equal(all('input:checked,.verdict,details[open]').length,0);
  }
  assert.equal(prints,15);assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
