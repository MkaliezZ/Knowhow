"""R789 offline readers, old image identifiers, course alignment and print controls."""
from collections import Counter, defaultdict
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


HERE = Path(__file__).resolve().parents[1] / 'handoff/R789'
BUILD = run_path(str(HERE / 'build.py'))
SPLIT = {'G1-84-1', 'G2-03-1', 'G2-28-2', 'G2-63-1', 'G4-11-1'}


def records(raw):
    data, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', raw.decode(), re.S)
    return json.loads(data)


def table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as z:
            if len(z.namelist()) != len(set(z.namelist())):
                raise ValueError('Duplicate ZIP paths')
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.pages = json.loads((HERE / 'pages.json').read_bytes())
        cls.teacher = records(cls.files['teacher.html'])
        cls.student = records(cls.files['index.html'])
        cls.by_code = {g['id']: g for g in cls.teacher}
        cls.old = table((HERE.parent / 'R780/review.csv').read_bytes())

    def test_rebuild_and_sources(self):
        rebuilt = BUILD['documents']()
        self.assertEqual(self.files.keys(), rebuilt.keys())
        for name, data in rebuilt.items():
            self.assertTrue(self.files[name] == data, name)
        for name in ('review.csv', 'standards.csv', 'readings.csv'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for name in ('pages.json', 'changes.json', 'remaining.json', 'remaining.csv', 'originals.json',
                     'folios.csv', 'tour.json', 'it.json'):
            self.assertEqual(self.files['teacher/' + name], (HERE / name).read_bytes())
        self.assertEqual(len(table(self.files['teacher/folios.csv'])), 258)
        pending = json.loads(self.files['teacher/remaining.json'])
        self.assertEqual([r['id'] for r in pending],
                         [r['登记号'] for r in table(self.files['teacher/remaining.csv'])])
        self.assertNotIn('V205', {r['id'] for r in pending})

    def test_exact_book_and_image_correspondences(self):
        readings = table(self.files['readings.csv'])
        scans = [x for x in readings if x['选修册']]
        self.assertEqual(len(scans), 336)
        self.assertEqual(len({(x['选修册'], x['书影编号']) for x in scans}), 205)
        self.assertEqual(len(readings), len(self.pages) + 335)
        self.assertEqual(sum(x['题组'] == 'V205' for x in readings), 1)
        self.assertEqual(Counter((x['选修册'], x['书影编号']) for x in scans if not x['PDF 页']),
                         {('3', '76'): 4, ('5', '63'): 1})
        self.assertEqual([x['印刷页'] for x in scans if not x['PDF 页']], ['', '', '', '', '63'])
        self.assertEqual({(x['印刷页'], x['PDF 页']) for x in scans
                          if x['选修册'] == '5' and x['书影编号'] in ('73', '77')},
                         {('73', '73'), ('77', '77')})
        changes = {(r['topic'], str(r['index'])): r for r in json.loads(self.files['teacher/changes.json'])}
        self.assertEqual(len(changes), 331)
        self.assertTrue(changes.keys() <= {(r['知识点编号'], r['登记索引']) for r in scans})
        for old, now in zip(self.old, scans, strict=True):
            self.assertEqual([now[k] for k in ('选修册', '书影编号', '知识点编号', '原书影')],
                             [old[k] for k in ('选修册', '书影编号', '知识点编号', '原书影')])
            self.assertEqual(now['题组'], 'V205' if old['学科'] == '科学' else old['题组'])
            revised = changes.get((now['知识点编号'], now['登记索引']))
            if revised:
                self.assertEqual(now['配题或阅读原件'], revised['current']['reference'])
                self.assertEqual(now['印刷页'], str(revised['printed']))
                self.assertEqual(now['PDF 页'], str(revised['pdf']))
                self.assertTrue(now['配题或阅读原件'].endswith('#page=' + now['PDF 页']))
            else:
                self.assertEqual(now['配题或阅读原件'], now['原书影'])
                self.assertFalse(now['PDF 页'])
        old_pairs = defaultdict(dict)
        for r in table((HERE.parent / 'R780/practice.csv').read_bytes()):
            if r['题组'].startswith('G'):
                old_pairs[r['题组']][r['类别']] = r['题号']
        self.assertEqual(len(old_pairs), 204)
        self.assertEqual(len({qid for p in old_pairs.values() for qid in p.values()}), 405)
        for code, pair in old_pairs.items():
            self.assertEqual([q['id'] for q in self.by_code[code]['questions']], [pair['基础'], pair['迁移']])
        for page in self.pages:
            group = self.by_code[page['id']]
            self.assertEqual([q['id'] for q in group['questions']], page['questions'])
            self.assertEqual(group['reference'], page['reference'])
            self.assertIn(f"印刷第 {page['printed']} 页", group['page'])
            self.assertEqual(group['readings'][0]['reason'], page['reason'])
        self.assertIn('国家平台第 129 图', self.by_code['V135']['page'])
        self.assertNotIn('PDF', self.by_code['V135']['page'])
        self.assertEqual(self.by_code['V205']['page'], '印刷第 59 页 · PDF 第 59 页 · 书影第 59 图')
        self.assertEqual(self.by_code['G5-63-1']['page'], '印刷第 63 页 · 书影第 63 图')
        for code in ('G3-76-1', 'G3-76-2'):
            self.assertEqual(self.by_code[code]['page'], '书影第 76 图')
            self.assertIn('目录页码仅作线索', self.by_code[code]['readings'][0]['reason'])

    def test_standard_coverage_and_answers(self):
        review = table(self.files['review.csv'])
        self.assertEqual([g['id'] for g in self.teacher], [r['题组'] for r in review])
        self.assertEqual(len(review), len(self.pages) + 204)
        self.assertEqual({r['题组'] for r in review if r['两题共同对应条款数'] == '0'}, SPLIT)
        rules = table(self.files['standards.csv'])
        self.assertEqual({r['题组'] for r in rules if r['课标条款'] == '暂无逐题登记'},
                         {'G2-28-2', 'G4-11-1'})
        for r in rules:
            g = self.by_code[r['题组']]
            self.assertIn((r['课标关联范围'], r['课标条款'], r['课标原件']),
                          [(e['kind'], e['section'], e['reference']) for e in g['standards']])
            for index, key in enumerate(('基础题', '迁移题')):
                if r[key]:
                    self.assertEqual(r[key], g['questions'][index]['id'])
            if r['题组'] in SPLIT:
                self.assertTrue(bool(r['基础题']) ^ bool(r['迁移题']))
        expected = [(g['id'], q['id'], chr(65 + q['correct']), q['feedback'])
                    for g in self.teacher for q in g['questions']]
        self.assertEqual([(r['题组'], r['题号'], r['答案'], r['解析'])
                          for r in table(self.files['teacher/answers.csv'])], expected)

    def test_student_projection(self):
        html = self.files['index.html'].decode()
        self.assertNotRegex(html, r'https?://|teacher[./]|"(?:feedback|correct|hint|note|reason|reference)"|<details')
        public = ('prompt', 'options', 'type', 'figureHtml')
        figures = 0
        for t, s in zip(self.teacher, self.student, strict=True):
            self.assertEqual(set(s), {'id', 'subject', 'volume', 'grade', 'topic_grade', 'title', 'chapter',
                                      'page', 'questions', 'readings'})
            for field in ('id', 'volume', 'page', 'grade', 'topic_grade', 'subject'):
                self.assertEqual(t[field], s[field])
            self.assertEqual(s['readings'], [])
            self.assertEqual(len(s['questions']), 2)
            for question, task in zip(t['questions'], s['questions'], strict=True):
                self.assertEqual(task, {k: question[k] for k in public if k in question})
                figures += bool(task.get('figureHtml'))
            links = [t['reference'], *(item['url'] for item in t['readings'][0]['links'])]
            self.assertEqual(len(links), len(set(links)))
        self.assertEqual(figures, 52)

    def test_offline_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise navigation, checking and print controls')
        files = {k: self.files[k].decode() for k in ('teacher.html', 'index.html', 'reader.js')}
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(files, ensure_ascii=False),
                       text=True, check=True, timeout=60)


DOM = r"""
const {JSDOM,VirtualConsole} = require('jsdom');
const assert = require('node:assert/strict');
const files = JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for (const teacher of [true,false]) {
  const file = teacher ? 'teacher.html' : 'index.html', errors = [];
  const {window:w} = new JSDOM(files[file], {url:'file:///pack/'+file+'#V205',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError', e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id), all=sel=>Array.from(w.document.querySelectorAll(sel));
  const fire=(elem,event)=>elem.dispatchEvent(new w.Event(event));
  const change=(id,v)=>{el(id).value=v;fire(el(id),id==='find'?'input':'change');};
  const visible=()=>all('#which option').map(o=>o.value);
  const data = JSON.parse(el('data').textContent);
  w.eval(files['reader.js']);
  assert.equal(el('code').textContent,'V205');
  assert.ok(el('grades').textContent.includes('六年级') && el('grades').textContent.includes('高三'));
  assert.equal(!!el('check'),teacher);
  for(const volume of new Set(data.map(g=>g.volume))){
    change('book',volume);
    assert.deepEqual(visible(),data.filter(g=>g.volume===volume).map(g=>g.id));
  }
  el('reset').click();
  for(const [query,token] of [['印刷第１２０页','印刷第 120 页'],['PDF15','PDF 第 15 页'],
        ['书影59','书影第 59 图'],['国家平台129','国家平台第 129 图']]){
    change('find',query);
    assert.ok(visible().length);
    assert.deepEqual(visible(),data.filter(g=>g.page.includes(token)).map(g=>g.id));
  }
  change('find','第3册');
  assert.deepEqual(visible(),data.filter(g=>g.id.startsWith('G3-')).map(g=>g.id));
  change('find','#g1-04-1');assert.deepEqual(visible(),['G1-04-1']);
  change('find','没有这一组');assert.equal(el('empty').hidden,false);
  assert.ok(el('print').disabled && el('which').disabled);
  w.location.hash='V051';fire(w,'hashchange');assert.equal(el('code').textContent,'V051');
  assert.equal(visible().length,data.length);
  let prints=0;
  w.print=()=>{
    fire(w,'beforeprint');assert.equal(all('details[open]').length,teacher?2:0);
    prints++;fire(w,'afterprint');
  };
  for (const g of data) {
    change('which',g.id);
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(all('fieldset').length,2);
    assert.equal(all('figure svg').length,g.questions.filter(q=>q.figureHtml).length);
    if (teacher) {
      assert.equal(el('student').getAttribute('href'),'index.html#'+g.id);
      assert.equal(all('#practice a')[0].getAttribute('href'),g.reference);
    } else assert.equal(all('a,details').length,0);
    g.questions.forEach((q,i)=>all('fieldset')[i].querySelectorAll('input')[teacher?q.correct:0].click());
    if (teacher) {
      el('check').click();
      assert.equal(el('result').textContent.replace(/\s+/g,' '),'答对 2 答错 0 未答 0');
      all('details')[1].open=false;
    }
    el('print').click();assert.equal(all('details[open]').length,teacher?1:0);
    const direction = el('next').disabled ? ['prev','next'] : ['next','prev'];
    direction.forEach(id=>el(id).click());
    assert.equal(el('code').textContent,g.id);assert.equal(all('input:checked').length,2);
    el('clear').click();assert.equal(all('input:checked,.verdict,details[open]').length,0);
  }
  assert.equal(prints,data.length);assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
