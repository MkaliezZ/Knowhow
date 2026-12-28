"""Verify the offline web-source readers, grade filters, keys and printable exercise state."""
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

HERE = Path(__file__).resolve().parents[1] / 'handoff/R788'
BUILD = run_path(str(HERE / 'build.py'))


def records(html):
    data, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', html, re.S)
    return json.loads(data)


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as archive:
            if len(set(archive.namelist())) != len(archive.namelist()):
                raise ValueError('Duplicate ZIP paths')
            cls.files = {n: archive.read(n) for n in archive.namelist()}
        cls.rows = json.loads((HERE / 'anchors.json').read_bytes())
        cls.codes = [r['id'] for r in cls.rows]
        cls.student = records(cls.files['index.html'].decode())
        cls.teacher = records(cls.files['teacher.html'].decode())

    def table(self, name):
        return list(csv.DictReader(io.StringIO(self.files[name].decode('utf-8-sig'))))

    def test_rebuild_and_tables(self):
        self.assertEqual(self.files, BUILD['documents']())
        for name in ('anchors.json', 'changes.json', 'editions.json'):
            self.assertEqual(self.files['teacher/' + name], (HERE / name).read_bytes())
        editions = json.loads(self.files['teacher/editions.json'])
        self.assertEqual([entry['id'] for entry in editions], ['V036', 'V142'])
        for entry in editions:
            row = self.rows[self.codes.index(entry['id'])]
            for field in ('topic', 'index', 'reference', 'reader', 'questions',
                          'printed', 'pdf', 'counts_as_original_page'):
                self.assertEqual(entry[field], row[field], (entry['id'], field))
        self.assertEqual(self.files['teacher/remaining.csv'], (HERE.parent / 'R785/remaining.csv').read_bytes())
        self.assertEqual(len(self.table('teacher/remaining.csv')), 143)
        for name in BUILD['TABLES']:
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        self.assertEqual(len(set(self.codes)), 64)
        self.assertEqual(Counter(g['subject'] for g in self.teacher),
                         {'化学': 4, '地理': 26, '历史': 1, '信息科技': 1, '生物': 13, '思想政治': 19})
        self.assertEqual(Counter(g['grade'] for g in self.teacher), {8: 1, 10: 4, 11: 9, 12: 50})
        summary, sources, standards = (self.table(n) for n in BUILD['TABLES'])
        self.assertEqual([r['题组'] for r in summary], self.codes)
        self.assertEqual([r['题组'] for r in sources], self.codes)
        self.assertEqual([r['题组'] for r in standards], [r['id'] for r in self.teacher for _ in r['standards']])
        for src, group, row, entry in zip(self.rows, self.teacher, summary, sources, strict=True):
            self.assertEqual(group['id'], src['id'])
            self.assertEqual([row['基础题'], row['迁移题']], src['questions'])
            self.assertEqual((row['配题定位'], row['配题章节'], row['配题原件']),
                             (group['location'], src['chapter'], src['reference']))
            self.assertEqual((entry['原文定位'], entry['定位链接'], entry['核验网址'], entry['SHA-256']),
                             (src['locator'], src['reader'], src['url'], src['sha256']))
            self.assertEqual(entry['页码状态'], '网页资料 · 未核印刷页')
            self.assertIsNone(src['printed'])
            self.assertIsNone(src['pdf'])
            self.assertIs(src['counts_as_original_page'], False)
            clauses = [x for x in standards if x['题组'] == src['id']]
            self.assertEqual(len(clauses), int(row['两题共同对应条款数']))
            self.assertGreater(len(clauses), 0)
            for rule, clause in zip(group['standards'], clauses, strict=True):
                self.assertEqual([clause['基础题'], clause['迁移题']], src['questions'])
                self.assertEqual((clause['课标编号'], clause['课标条款'], clause['课标原件']),
                                 (rule['standard'], rule['section'], rule['reference']))
        v076 = self.codes.index('V076')
        self.assertTrue(summary[v076]['配题原件'].endswith('.xlsx'))
        self.assertEqual(sources[v076]['登记网址'], sources[v076]['核验网址'])

    def test_teacher_and_student(self):
        html = self.files['index.html'].decode()
        self.assertNotRegex(html, r'https?://|teacher[./]|"(?:feedback|correct|hint|note|locator|reference|standards)"|<details')
        self.assertEqual([g['id'] for g in self.teacher], self.codes)
        self.assertEqual([g['id'] for g in self.student], self.codes)
        self.assertEqual(len({q for r in self.rows for q in r['questions']}), 128)
        key = self.table('teacher/answers.csv')
        self.assertEqual([r['题号'] for r in key], [q for r in self.rows for q in r['questions']])
        answers = {r['题号']: r for r in key}
        self.assertEqual([g['id'] for g in self.student for q in g['questions'] if 'figureHtml' in q],
                         ['V052', 'V053'])
        for subject, stem in BUILD['STEMS'].items():
            topics, bank, rules = BUILD['BASE']['curriculum'](stem)
            for src, t, s in zip(self.rows, self.teacher, self.student, strict=True):
                if src['subject'] != subject:
                    continue
                topic = topics[src['topic']]
                ed = BUILD['before_r793'](topic)[src['index']]
                self.assertEqual((ed['grade'], topic['grade']), (t['grade'], t['topic_grade']))
                self.assertEqual(ed['diagnostic_questions'], src['questions'])
                self.assertEqual((t['location'], t['reference']), (ed['location'], ed['reference']))
                self.assertEqual((t['readings'][0]['reference'], t['readings'][0]['note']),
                                 (ed['reader'], src['locator']))
                self.assertEqual([(r['standard'], r['section']) for r in t['standards']],
                                 [(k, c['section']) for k, clauses in rules.items() for c in clauses
                                  if src['topic'] in c['topics'] and set(src['questions']) <= set(c['questions'])])
                public = {k: t[k] for k in ('id', 'subject', 'grade', 'topic_grade', 'page')}
                public.update(title=BUILD['CAPTIONS'][s['id']], chapter='基础题与迁移题',
                              volume='网页阅读', readings=[], questions=[])
                for qid, item in zip(src['questions'], t['questions'], strict=True):
                    q = bank[qid]
                    expected = {k: q[k] for k in ('id', 'prompt', 'options', 'type', 'correct', 'feedback')}
                    if q.get('figure'):
                        expected['figureHtml'] = BUILD['BASE']['figure'](q['figure'])
                    self.assertEqual(item, expected)
                    self.assertEqual((answers[qid]['题组'], answers[qid]['答案'], answers[qid]['解析']),
                                     (t['id'], chr(65 + q['correct']), q['feedback']))
                    public['questions'].append({k: expected[k] for k in ('prompt', 'options', 'type', 'figureHtml')
                                                if k in expected})
                    self.assertNotIn(qid, html)
                    self.assertNotIn(q['feedback'], html)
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
  const {window:w} = new JSDOM(pages[file], {url:'file:///pack/'+file+'#V076',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError', e=>errors.push(e.message))});
  const get = id=>w.document.getElementById(id), text = id=>get(id).textContent;
  const all = s=>Array.from(w.document.querySelectorAll(s));
  const fire = (el,name)=>el.dispatchEvent(new w.Event(name));
  const change = (id,value)=>{get(id).value=value;fire(get(id),id==='find'?'input':'change');};
  const visible = ()=>all('#which option').map(o=>o.value);
  const score = ()=>text('result').replace(/\s+/g,' ');
  const data = JSON.parse(text('data'));
  w.eval(pages['reader.js']);
  assert.equal(text('code'),'V076');
  assert.equal(!!get('check'),teacher);
  assert.equal(get('subject').options.length,7);
  assert.equal(get('grade').options.length,5);
  for (const subject of new Set(data.map(g=>g.subject))) {
    change('subject',subject);
    for (const grade of [8,10,11,12]) {
      change('grade',String(grade));
      assert.deepEqual(visible(),data.filter(g=>g.grade===grade && g.subject===subject).map(g=>g.id));
    }
    get('reset').click();
  }
  change('find','#ｖ０４３');assert.deepEqual(visible(),['V043']);
  change('find','没有这一组');assert.equal(get('empty').hidden,false);
  assert.ok(get('print').disabled && get('which').disabled);
  w.location.hash='V135';fire(w,'hashchange');assert.equal(text('code'),'V135');
  assert.equal(visible().length,64);
  let prints=0;
  w.print = ()=>{
    fire(w,'beforeprint');assert.equal(all('details[open]').length,teacher?2:0);
    prints++;fire(w,'afterprint');
  };
  for (const g of data) {
    change('which',g.id);
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(text('topic'),g.title);
    assert.equal(all('fieldset').length,2);
    assert.equal(all('input:checked').length,0);
    if (teacher) {
      assert.equal(get('student').getAttribute('href'),'index.html#'+g.id);
      assert.ok(text('readings').includes(g.readings[0].note));
      assert.ok(text('readings').includes('未核印刷页'));
      assert.ok(text('practice').includes(g.chapter));
      assert.equal(all('#readings a')[0].getAttribute('href'),g.readings[0].reference);
      assert.ok(all('aside a').some(a=>a.getAttribute('href')===g.reference));
      assert.deepEqual(all('#standards a').map(a=>a.getAttribute('href')),g.standards.map(r=>r.reference));
      get('check').click();assert.equal(score(),'答对 0 答错 0 未答 2');
    } else assert.equal(all('a,details,#standards,.verdict').length,0);
    for (const [i,q] of g.questions.entries()) {
      const f = all('fieldset')[i], opts = Array.from(f.querySelectorAll('.option'));
      assert.equal(!!f.querySelector('figure svg'),!!q.figureHtml);
      assert.deepEqual(opts.map(el=>el.lastChild.textContent),q.options);
      assert.ok(f.querySelector('legend').textContent.includes(q.prompt));
      opts[teacher ? (q.correct+1)%opts.length : i].click();
    }
    if (teacher) {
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
  assert.equal(prints,64);assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
