"""Check the grade 8 and 9 physics reader against its individual bank placements."""
from collections import Counter, defaultdict
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r791_reader import embedded, table


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R794'
BUILD = run_path(str(HERE / 'build.py'))


class PhysicsReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as z:
            if len(z.namelist()) != len(set(z.namelist())):
                raise ValueError('Duplicate paths')
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.student = embedded(cls.files['index.html'])
        cls.teacher = embedded(cls.files['teacher.html'])
        cls.rows = table(cls.files['readings.csv'])
        cls.review = table(cls.files['review.csv'])
        pack = json.loads((ROOT / 'content/subjects/physics.json').read_bytes())
        cls.topics = {t['id']: t for t in pack['topics']}
        cls.bank = {q['id']: q for q in pack['questions'] if not q.get('preview')}
        cls.rules = json.loads((ROOT / 'content/standards/physics.json').read_bytes())

    def test_archive(self):
        expected = {'index.html', 'teacher.html', 'reader.js', 'reader.css', 'review.csv',
                    'standards.csv', 'readings.csv', 'teacher/answers.csv', 'teacher/books.csv',
                    'teacher/folios.csv'}
        self.assertEqual(set(self.files), expected)
        for name, data in BUILD['documents']().items():
            self.assertTrue(data == self.files[name], name)
        for name in ('review.csv', 'readings.csv', 'standards.csv', 'teacher/books.csv', 'teacher/folios.csv'):
            self.assertTrue((HERE / Path(name).name).read_bytes() == self.files[name], name)

    def test_placements(self):
        pages = json.loads(BUILD['PAGES'].read_bytes())
        expected = {(key, i): e for key, t in self.topics.items() for i, e in enumerate(t.get('editions', []))
                    if e.get('grade', t['grade']) in (8, 9) and e.get('diagnostic_questions')}
        self.assertEqual((len(expected), len(self.rows)), (1778, 1778))
        codes, refs, groups = {}, set(), defaultdict(list)
        for row in self.rows:
            key, ix, code = row['知识点编号'], int(row['登记索引']), row['题组']
            t, e = self.topics[key], expected.pop((key, ix))
            pair = tuple(e['diagnostic_questions'])
            self.assertEqual(codes.setdefault(pair, code), code)
            self.assertEqual((row['基础题'], row['迁移题']), pair)
            groups[code].append(row)
            self.assertEqual((int(row['用书年级']), int(row['知识点主年级'])),
                             (e.get('grade', t['grade']), t['grade']))
            for col, field in [('教材', 'name'), ('册次', 'volume'), ('章节', 'chapter'), ('单元', 'unit'),
                               ('原页说明', 'location'), ('配题原件', 'reference')]:
                self.assertEqual(row[col], e[field])
            ref = e['reference']
            refs.add(ref)
            p = pages[ref]
            scan = ref if '/image/' in ref else p.get('scan') or ''
            self.assertEqual((row['原书影'], row['国家平台图号']), (scan, Path(scan).stem))
            self.assertEqual((row['印刷页'], row['PDF 页'], row['整册对应页'], row['核对说明']),
                             (str(p['printed']), str(p['pdf'] or ''), p['url'] or '', p.get('note') or ''))
            if row['整册对应页']:
                self.assertTrue(row['整册对应页'].endswith('#page=' + row['PDF 页']))
            if e['location'].startswith('目录著录') or '无页脚' in e['location']:
                self.assertNotEqual(row['定位依据'], '印刷')
        self.assertFalse(expected)
        methods = Counter(r['定位依据'] for r in self.rows)
        self.assertEqual(methods, {'印刷': 1735, '目录与邻页定位': 37, '相邻定位': 6})
        openings = [r for r in self.rows if '8cafb75b-' in r['配题原件'] and r['定位依据'] != '印刷']
        self.assertEqual({int(r['印刷页']) for r in openings}, {5, 21, 37, 63, 99, 125})
        self.assertTrue(all('PDF 文本层' in r['核对说明'] for r in openings))
        self.assertEqual((len(codes), len(refs), sum('/image/' in r for r in refs)), (1641, 1590, 979))
        self.assertEqual(list(groups), [f'P{i:04d}' for i in range(1, 1642)])
        self.assertEqual(list(groups), [g['id'] for g in self.teacher])
        self.assertEqual(Counter(g['grade'] for g in self.teacher), {8: 1085, 9: 556})
        self.assertEqual(sum(g['topic_grade'] > 9 for g in self.teacher), 4)
        self.assertEqual(Counter(len(g['places']) for g in self.teacher), {1: 1627, 2: 14})
        for g, review in zip(self.teacher, self.review, strict=True):
            rows = groups[g['id']]
            first, = [r for r in rows if r['是否主入口'] == '是']
            self.assertEqual((g['id'], g['topic'], g['reference'], g['grade'], g['topic_grade']),
                             (review['题组'], first['知识点编号'], first['配题原件'], int(first['用书年级']),
                              int(first['知识点主年级'])))
            self.assertEqual(int(review['阅读入口数']), len(rows))
            self.assertEqual([r['index'] for r in g['readings']], [int(r['登记索引']) for r in rows])
            for detail, row in zip(g['readings'], rows, strict=True):
                self.assertEqual(detail['reference'], row['配题原件'])
                if row['原书影'] and row['原书影'] != row['配题原件']:
                    self.assertIn('#page=', detail['reference'])
                    self.assertIn(dict(label=f"国家平台第 {row['国家平台图号']} 图", url=row['原书影']),
                                  detail['links'])
            self.assertEqual({(r['册次'] + ' · ' + r['教材'], int(r['用书年级']), r['配题原件']) for r in rows},
                             {(p['volume'], p['grade'], g['readings'][p['pos']]['reference']) for p in g['places']})
            for p in g['places']:
                r = rows[p['pos']]
                label = ' · '.join(f'{prefix}第 {r[k]} {suffix}' for k, prefix, suffix in [
                    ('印刷页', r['定位依据'], '页'), ('PDF 页', 'PDF ', '页'), ('国家平台图号', '国家平台', '图')] if r[k])
                self.assertEqual((p['page'], p['chapter'], p['unit']), (label, r['章节'], r['单元']))
                detail = g['readings'][p['pos']]
                self.assertEqual((detail['reason'], detail['note']), (r['核对说明'], r['原页说明']))
                if r['整册对应页']:
                    self.assertIn(r['整册对应页'], [detail['reference'], *[a['url'] for a in detail['links']]])

    def test_bank_and_standards(self):
        refs = defaultdict(list)
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'teacher[./]|<details|"(feedback|correct|value|reference|hint|note|tolerance)"\s*:')
        answers, ids, coverage = [], Counter(), Counter()
        for g, s, row in zip(self.teacher, self.student, self.review, strict=True):
            for field in ('id', 'page', 'volume', 'grade', 'topic_grade'):
                self.assertEqual(g[field], s[field])
            self.assertNotIn('standards', s)
            self.assertEqual(s['readings'], [])
            for place, shown in zip(g['places'], s['places'], strict=True):
                self.assertEqual(shown, {k: place[k].split(' · ')[0] if k in ('unit', 'chapter') else place[k]
                                         for k in ('volume', 'page', 'unit', 'chapter', 'grade', 'end')})
            pair = [row['基础题'], row['迁移题']]
            for i, (qid, q, public) in enumerate(zip(pair, g['questions'], s['questions'], strict=True)):
                src = self.bank[qid]
                self.assertEqual((src['topic'], bool(src.get('transfer'))), (g['topic'], bool(i)))
                self.assertEqual(q, BUILD['BASE']['exercise'](src))
                self.assertEqual(public, {k: q[k] for k in ('type', 'prompt', 'options', 'figureHtml', 'unit') if k in q})
                ids[qid] += 1
                answer = chr(65 + src['correct']) if src['type'] == 'choice' else f"{src['value']} {src['unit']}"
                # Spreadsheet-safe CSV quotes negative temperatures with a leading apostrophe.
                answers.append((g['id'], qid, "'" + answer if answer.startswith('-') else answer, src['feedback']))
            topics = [(source, r) for source, entries in self.rules.items() for r in entries
                      if g['topic'] in r['topics']]
            direct = [(name, r) for name, r in topics if set(pair).intersection(r['questions'])]
            common = sum(set(pair) <= set(r['questions']) for _, r in direct)
            self.assertEqual(int(row['两题共同对应条款数']), common)
            coverage['pair' if common else 'part' if direct else 'topic' if topics else 'none'] += 1
            expected = [(name, r['section'], r.get('reference', ''), *(i if i in r['questions'] else '' for i in pair))
                        for name, r in direct or topics]
            actual = [(r['课标编号'], r['课标条款'], r['课标原件'], r['基础题'], r['迁移题'])
                      for r in refs[g['id']] if r['课标编号']]
            self.assertEqual(actual, expected)
            for r in refs[g['id']]:
                if not r['课标编号']:
                    self.assertEqual((r['基础题'], r['迁移题']), ('', ''))
        self.assertEqual((ids.total(), len(ids)), (3282, 3260))
        self.assertEqual(sum(n for key, n in ids.items() if self.bank[key]['type'] == 'number'), 471)
        self.assertEqual(sum(n for key, n in ids.items() if self.bank[key].get('figure')), 18)
        self.assertEqual(coverage, {'pair': 1299, 'part': 5, 'topic': 337})
        self.assertEqual(answers, [(r['题组'], r['题号'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to test offline controls')
        payload = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(payload, ensure_ascii=False), text=True,
                       check=True, timeout=160)


DOM = r"""
const {JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const files=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for(const teacher of [true,false]){
  const name=teacher?'teacher.html':'index.html',errors=[];
  const {window:w}=new JSDOM(files[name],{url:'file:///pack/'+name+'#P0005-2',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id), all=sel=>Array.from(w.document.querySelectorAll(sel));
  const data=JSON.parse(el('data').textContent),fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  function change(id,v){el(id).value=v;fire(el(id),id==='find'?'input':'change')}
  const visible=()=>all('#which option').map(o=>o.value.split('-')[0]);
  const expected=pred=>data.filter(r=>r.places.some(p=>pred(p,r))).map(r=>r.id);
  w.eval(files['reader.js']);
  assert.equal(el('which').value,'P0005-2');assert.equal(Boolean(el('check')),teacher);
  assert.deepEqual(all('#grade option').map(o=>o.value),['','8','9']);
  for(const n of [8,9]){
    change('grade',String(n));assert.deepEqual(visible(),expected(p=>p.grade===n));
    const other=data.find(r=>r.grade!==n);
    change('book',other.volume);assert.deepEqual(visible(),expected(p=>p.grade===n&&p.volume===other.volume));
    el('reset').click();
  }
  for(const [q,label] of [['印刷２０','印刷第 20 页'],['PDF28','PDF 第 28 页'],['图15','国家平台第 15 图'],
                          ['目录5','目录与邻页定位第 5 页'],['相邻定位43','相邻定位第 43 页']]){
    change('find',q);assert.ok(visible().length);assert.deepEqual(visible(),expected(p=>p.page.includes(label)));
    assert.ok(el('practice').textContent.includes(label));
  }
  change('find',data[22].questions[0].prompt);assert.ok(visible().includes(data[22].id));
  change('find','找不到的题组');assert.ok(el('which').disabled&&el('print').disabled&&!el('empty').hidden);
  el('reset').click();
  for(const group of data.filter(r=>r.places.length>1)){
    const p=group.places[1];
    change('book',p.volume);assert.deepEqual(visible(),expected(q=>q.volume===p.volume));
    change('which',group.id+'-2');assert.equal(w.location.hash,'#'+group.id+'-2');
    assert.ok(el('volume').textContent.includes(p.volume));
    if(teacher){
      assert.equal(el('student').getAttribute('href'),'index.html#'+group.id+'-2');
      assert.equal(el('practice').querySelector('a').href,group.readings[p.pos].reference);
    }
    const input=all('fieldset input')[0];
    if(input.type==='radio')input.click();else{input.value='2';fire(input,'input')}
    el('switch').querySelector('button').click();assert.equal(w.location.hash,'#'+group.id);
    assert.ok(all('fieldset input')[0].checked||all('fieldset input')[0].value==='2');
    el('clear').click();
  }
  el('reset').click();let printed=0;w.print=()=>{printed++};
  for(const group of data){
    assert.equal(el('code').textContent,group.id);
    assert.equal(el('origin').textContent.includes('建议在'),group.topic_grade>9);
    const fields=all('fieldset');assert.equal(fields.length,2);
    if(!teacher)assert.equal(all('a,details').length,0);
    fields.forEach((field,i)=>{
      const q=group.questions[i];
      assert.ok(field.querySelector('legend').textContent.includes(q.prompt));
      assert.equal(Boolean(field.querySelector('svg')),Boolean(q.figureHtml));
      if(q.type==='number'){
        const input=field.querySelector('input');input.value=teacher?String(q.value):'1';fire(input,'input');
      }else field.querySelectorAll('input')[teacher?q.correct:0].click();
    });
    if(teacher){
      assert.equal(el('practice').querySelector('a').href,group.reference);
      assert.equal(el('practice').querySelector('a').textContent,
        group.reference.includes('/image/')?'打开平台书影':'打开 PDF 原页');
      const scan=group.readings[0].links.find(link=>link.label.includes('国家平台'));
      if(scan)assert.ok(all('#readings a').some(a=>a.href===scan.url&&a.textContent===scan.label));
      fire(w,'beforeprint');assert.equal(all('details[open]').length,2);
      fire(w,'afterprint');assert.equal(all('details[open]').length,0);
      el('check').click();assert.match(el('result').textContent,/答对 2/);
    }
    el('next').click();
  }
  el('print').click();assert.equal(printed,1);assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
