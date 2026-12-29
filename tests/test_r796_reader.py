"""Check R796 geography worksheets, maps, cross-references and classroom controls."""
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
HERE = ROOT / 'handoff/R796'
BUILD = run_path(str(HERE / 'build.py'))


def load(name):
    return json.loads((ROOT / 'content' / name).read_bytes())


class ClassroomReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as archive:
            if len(set(archive.namelist())) != len(archive.namelist()):
                raise ValueError('Repeated file in reader')
            cls.files = {n: archive.read(n) for n in archive.namelist()}
        cls.student = embedded(cls.files['index.html'])
        cls.teacher = embedded(cls.files['teacher.html'])
        cls.rows = table(cls.files['readings.csv'])
        cls.review = table(cls.files['review.csv'])
        cls.topics, cls.bank = {}, {}
        for name in ('curriculum.json', 'subjects/geography.json'):
            data = load(name)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['subject'] == '地理')
            cls.bank.update((q['id'], q) for q in data['questions']
                            if not q.get('preview') and q['topic'] in cls.topics)

    def test_package(self):
        expected = {'index.html', 'teacher.html', 'reader.js', 'reader.css', 'review.csv',
                    'standards.csv', 'readings.csv', 'teacher/answers.csv', 'teacher/books.csv',
                    'teacher/folios.csv', 'teacher/contents.json', 'teacher/field.json',
                    'teacher/field.md', 'teacher/reports.json', 'teacher/reports.md',
                    'teacher/extension.csv', 'teacher/extension.html'}
        self.assertEqual(set(self.files), expected)
        fresh = BUILD['documents']()
        self.assertEqual(set(fresh), expected)
        for name in expected:
            self.assertTrue(self.files[name] == fresh[name], name)
            if name in BUILD['TABLES'] or name.startswith('teacher/') and name != 'teacher/answers.csv':
                self.assertTrue(self.files[name] == (HERE / Path(name).name).read_bytes(), name)
        for role in ('index.html', 'teacher.html'):
            self.assertIn('六至八年级地理原页选练', self.files[role].decode())
            self.assertNotIn('R794', self.files[role].decode())
        self.assertIn(b'href="teacher/extension.html"', self.files['teacher.html'])
        self.assertNotIn(b'extension.html', self.files['index.html'])
        self.assertNotIn(b'extension.csv', self.files['index.html'])

    def test_all_readings(self):
        pages = load('textbooks/geography-pages.json')
        expected = {(key, i): e for key, t in self.topics.items() for i, e in enumerate(t['editions'])
                    if e.get('grade', t['grade']) in (6, 7, 8) and e.get('diagnostic_questions')}
        self.assertEqual(len(expected), 1654)
        self.assertEqual(Counter(r['用书年级'] for r in self.rows), {'6': 92, '7': 814, '8': 748})
        self.assertEqual(Counter(r['定位依据'] for r in self.rows),
                         {'印刷': 1568, '目录与邻页定位': 75, '附图序号': 2, '相邻定位': 9})
        groups, codes = defaultdict(list), {}
        inferred = 0
        for r in self.rows:
            key = r['知识点编号'], int(r['登记索引'])
            t, e = self.topics[key[0]], expected.pop(key)
            pair = r['基础题'], r['迁移题']
            self.assertEqual(list(pair), e['diagnostic_questions'])
            self.assertEqual(codes.setdefault(pair, r['题组']), r['题组'])
            groups[r['题组']].append(r)
            self.assertEqual((r['学科'], int(r['知识点主年级']), int(r['用书年级'])),
                             ('地理', t['grade'], e.get('grade', t['grade'])))
            for col, field in [('教材', 'name'), ('册次', 'volume'), ('章节', 'chapter'), ('单元', 'unit'),
                               ('配题原件', 'reference')]:
                self.assertEqual(r[col], e[field])
            ref = r['配题原件']
            p = pages[ref]
            loc = e['location']
            if '未印页码' in p.get('note', '') and loc.startswith('印刷第'):
                loc = '书中页序第' + loc.removeprefix('印刷第')
                inferred += 1
            self.assertEqual(r['原页说明'], loc)
            scan = ref if ref.endswith('.jpg') else p['scan']
            self.assertEqual((r['书影'], r['国家平台图号']), (scan, Path(scan).stem))
            self.assertEqual(r['更新书影'], p.get('scan', '') if ref.endswith('.jpg') else '')
            self.assertEqual((r['书中页序'], r['PDF 页'], r['整册对应页'], r['核对说明']),
                             (str(p['printed']), str(p['pdf'] or ''), p['url'] or '', p.get('note', '')))
        self.assertFalse(expected)
        self.assertEqual(inferred, 13)
        self.assertEqual(len(codes), 1595)
        self.assertEqual(list(groups), [f'G{n:04}' for n in range(1, 1596)])
        self.assertEqual(list(groups), [g['id'] for g in self.teacher])
        self.assertEqual(Counter(len(g['places']) for g in self.teacher), {1: 1587, 2: 8})
        self.assertEqual([r['题组'] for r in self.rows if r['更新书影']], ['G1588'])
        self.assertEqual([r['题组'] for r in self.rows if int(r['知识点主年级']) > 9],
                         ['G0468', 'G0723', 'G0846'])
        for g, summary in zip(self.teacher, self.review, strict=True):
            rows = groups[g['id']]
            first, = [r for r in rows if r['是否主入口'] == '是']
            self.assertEqual((g['id'], g['reference'], g['topic'], len(rows), g['page']),
                             (summary['题组'], first['配题原件'], first['知识点编号'],
                              int(summary['阅读入口数']), summary['配题页']))
            self.assertEqual((summary['基础题'], summary['迁移题']), (first['基础题'], first['迁移题']))
            self.assertEqual({(r['册次'] + ' · ' + r['教材'], int(r['用书年级']), r['配题原件']) for r in rows},
                             {(p['volume'], p['grade'], g['readings'][p['pos']]['reference']) for p in g['places']})
            for d, r in zip(g['readings'], rows, strict=True):
                self.assertEqual((d['index'], d['reference'], d['note'], d['reason'], d['heading']),
                                 (int(r['登记索引']), r['配题原件'], r['原页说明'], r['核对说明'], r['章节']))
                links = [d['reference'], *(a['url'] for a in d['links'])]
                self.assertEqual(len(set(links)), len(links))
                e = self.topics[g['topic']]['editions'][d['index']]
                self.assertEqual(set(links), {x for x in (r['书影'], r['更新书影'], r['整册对应页'],
                                                           e.get('reader')) if x})
                if r['定位依据'] == '附图序号':
                    self.assertTrue(d['page'].startswith(f"附图 {int(r['书中页序']) - 120} · 册内序号 {r['书中页序']}"))
                else:
                    self.assertTrue(d['page'].startswith(f"{r['定位依据']}第 {r['书中页序']} 页"))
                self.assertIn('国家平台第 ' + r['国家平台图号'] + ' 图', d['page'])
                self.assertEqual('PDF 第' in d['page'], bool(r['PDF 页']))

    def test_answer_separation(self):
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'teacher[./]|<details|"(feedback|correct|value|reference|hint|note|tolerance)"\s*:')
        answers, ids, kinds = [], set(), Counter()
        for g, s, row in zip(self.teacher, self.student, self.review, strict=True):
            self.assertEqual(set(s), {'id', 'subject', 'topic_grade', 'title', 'alias', 'places', 'volume',
                                      'grade', 'end', 'page', 'chapter', 'unit', 'readings', 'questions'})
            self.assertEqual(s['readings'], [])
            self.assertEqual(s['title'], s['places'][0]['chapter'])
            for k in ('id', 'subject', 'page', 'volume', 'grade', 'topic_grade'):
                self.assertEqual(s[k], g[k])
            for p, public in zip(g['places'], s['places'], strict=True):
                self.assertEqual(public, {k: p[k].split(' · ')[0] if k in ('chapter', 'unit') else p[k]
                                          for k in ('volume', 'grade', 'end', 'page', 'chapter', 'unit')})
            for label, q, public in zip(('基础题', '迁移题'), g['questions'], s['questions'], strict=True):
                src = self.bank[row[label]]
                self.assertEqual((src['topic'], bool(src.get('transfer'))), (g['topic'], label == '迁移题'))
                self.assertEqual(q, BUILD['BASE']['exercise'](src))
                self.assertEqual(public, {k: q[k] for k in ('type', 'prompt', 'options', 'unit', 'figureHtml') if k in q})
                self.assertEqual(bool(public.get('figureHtml')), bool(src.get('figure')))
                if src.get('figure'):
                    self.assertIn('<svg ', public['figureHtml'])
                    self.assertNotIn('<script', public['figureHtml'])
                ids.add(src['id'])
                kinds[q['type']] += 1
                kinds['figures'] += bool(q.get('figureHtml'))
                value = chr(65 + src['correct']) if src['type'] == 'choice' else f"{src['value']} {src['unit']}"
                answers.append((g['id'], row[label], label[:-1], "'" + value if value.startswith('-') else value,
                                src['feedback']))
        self.assertEqual(len(ids), 3186)
        self.assertEqual(kinds, {'choice': 2999, 'number': 191, 'figures': 53})
        self.assertEqual(answers, [(r['题组'], r['题号'], r['题型'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_standards(self):
        refs, by_topic, coverage = defaultdict(list), defaultdict(list), Counter()
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        for source, rules in load('standards/geography.json').items():
            for rule in rules:
                for key in rule['topics']:
                    by_topic[key].append((source, rule))
        for g, row in zip(self.teacher, self.review, strict=True):
            pair = (row['基础题'], row['迁移题'])
            topics = by_topic[g['topic']]
            direct = [(source, r) for source, r in topics if set(pair).intersection(r['questions'])]
            common = sum(set(pair) <= set(r['questions']) for _, r in direct)
            coverage['pair' if common else 'part' if direct else 'topic'] += 1
            self.assertEqual(int(row['两题共同对应条款数']), common)
            expected = [(source, r['section'], r.get('reference', ''), '、'.join(map(str, r.get('printed_pages', []))),
                         *(qid if qid in r['questions'] else '' for qid in pair))
                        for source, r in direct or topics]
            actual = [(r['课标编号'], r['课标条款'], r['课标原件'], r['课标印刷页'], r['基础题'], r['迁移题'])
                      for r in refs[g['id']] if r['课标编号']]
            self.assertEqual(actual, expected)
            for s, r in zip(g['standards'], refs[g['id']], strict=True):
                self.assertEqual((s['standard'], s['section'], s['reference'], s['printed'], s['kind']),
                                 (r['课标编号'], r['课标条款'], r['课标原件'], r['课标印刷页'], r['课标关联范围']))
                if not r['课标编号']:
                    self.assertEqual((r['课标条款'], r['基础题'], r['迁移题']), ('暂无逐题登记', '', ''))
        self.assertEqual(coverage, {'pair': 1246, 'part': 15, 'topic': 334})

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to test offline controls')
        payload = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(payload, ensure_ascii=False), text=True,
                       check=True, timeout=90)


DOM = r"""
const {JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const files=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for(const teacher of [true,false]){
  const name=teacher?'teacher.html':'index.html',errors=[];
  const {window:w}=new JSDOM(files[name],{url:'file:///pack/'+name+'#G0002-2',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id), all=sel=>Array.from(w.document.querySelectorAll(sel));
  const data=JSON.parse(el('data').textContent),fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  function change(id,v){el(id).value=v;fire(el(id),id==='find'?'input':'change')}
  const visible=()=>all('#which option').map(o=>o.value);
  const expected=pred=>data.flatMap(g=>{
    const i=g.places.findIndex(p=>pred(p,g));return i<0?[]:[i?g.id+'-'+(i+1):g.id];
  });
  w.eval(files['reader.js']);
  assert.equal(all('a[href="teacher/extension.html"]').length,teacher?1:0);
  assert.equal(el('which').value,'G0002-2');
  assert.match(el('grades').textContent,/用书 · 七年级/);
  assert.equal(Boolean(el('check')),teacher);
  if(teacher)assert.equal(el('student').getAttribute('href'),'index.html#G0002-2');
  all('fieldset input')[0].click();
  el('switch').querySelector('button').click();
  assert.equal(w.location.hash,'#G0002');assert.ok(all('fieldset input')[0].checked);
  assert.match(el('grades').textContent,/用书 · 六年级/);
  assert.match(el('origin').textContent,/建议在七年级复习/);
  el('clear').click();assert.equal(all('input:checked').length,0);
  assert.deepEqual(all('#grade option').map(o=>o.value),['','6','7','8']);
  for(const [grade,count] of [[6,92],[7,799],[8,706]]){
    change('grade',String(grade));
    assert.equal(visible().length,count);
    assert.deepEqual(visible(),expected(p=>p.grade===grade));
  }
  change('find','附图1');
  assert.equal(visible().length,0);
  assert.ok(el('lesson').hidden&&el('which').disabled&&el('print').disabled&&!el('empty').hidden);
  change('grade','7');
  for(const [query,code] of [['附图１','G0268'],['册内序号 121','G0268'],['附图 2','G0269'],['册内序号122','G0269']]){
    change('find',query);
    assert.deepEqual(visible(),[code]);assert.equal(el('code').textContent,code);
    const ordinal=code==='G0268'?121:122;
    assert.ok(el('practice').textContent.includes('册内序号 '+ordinal));
    assert.ok(el('practice').textContent.includes('PDF 第 '+(ordinal+5)+' 页'));
    assert.ok(!el('practice').textContent.includes('印刷第'));
    if(teacher)assert.ok(el('practice').querySelector('a').href.endsWith('#page='+(ordinal+5)));
  }
  change('find','附图');change('book',data[267].volume);
  assert.deepEqual(visible(),['G0268','G0269']);
  el('next').click();assert.equal(w.location.hash,'#G0269');
  el('prev').click();assert.equal(w.location.hash,'#G0268');
  change('which','G0269');assert.equal(el('code').textContent,'G0269');
  el('reset').click();
  for(const [query,label] of [['印刷１２１','印刷第 121 页'],['图41','国家平台第 41 图'],
                             ['PDF127','PDF 第 127 页'],['目录1','目录与邻页定位第 1 页'],
                             ['相邻定位33','相邻定位第 33 页']]){
    change('find',query);assert.ok(visible().length);
    assert.deepEqual(visible(),expected(p=>p.page.includes(label)));
  }
  assert.deepEqual(visible(),['G1444']);
  for(const code of ['G0268','G0269','G0280','G0334','G0468','G0723','G0780','G0846','G1444','G1588']){
    change('find','#'+code);
    assert.equal(el('code').textContent,code);
    const g=data.find(g=>g.id===code);
    assert.equal(all('fieldset').length,2);
    if(g.topic_grade>9){
      assert.match(el('grades').textContent,/用书 · 七年级/);
      assert.ok(el('origin').textContent.includes('建议在'+(g.topic_grade===10?'高一':'高三')+'复习'));
    }
    if(['G0280','G1588'].includes(code))assert.equal(all('fieldset svg').length,2);
    if(teacher){
      assert.equal(el('student').getAttribute('href'),'index.html#'+code);
      assert.deepEqual(all('#practice a,#readings a').map(a=>a.href),[g.reference,...g.readings[0].links.map(l=>l.url)]);
      if(code==='G1588'){
        assert.match(el('readings').textContent,/更新版第 10 图/);
        assert.match(el('practice').querySelector('a').href,/1772098668776/);
        assert.ok(all('#readings a').some(a=>a.href.includes('/1772437391618/')));
      }
      const entries=all('#standards .entry');
      assert.equal(entries.length,g.standards.length);
      g.standards.forEach((s,i)=>{
        assert.ok(entries[i].textContent.includes(s.section));
        assert.equal(entries[i].querySelector('.tag').textContent,s.kind);
        assert.equal(entries[i].querySelector('a')?.href||'',s.reference);
      });
      fire(w,'beforeprint');assert.equal(all('details[open]').length,2);
      fire(w,'afterprint');assert.equal(all('details[open]').length,0);
      el('check').click();assert.match(el('result').textContent,/未答 2/);
    }else assert.equal(all('a,details,#standards,#check').length,0);
    all('fieldset').forEach((field,i)=>{
      const q=g.questions[i];
      assert.ok(field.querySelector('legend').textContent.includes(q.prompt));
      assert.equal(Boolean(field.querySelector('svg')),Boolean(q.figureHtml));
      if(q.type==='number'){
        const input=field.querySelector('input');
        input.value=teacher?String(q.value).replace('-','−'):'1';fire(input,'input');
      }else field.querySelectorAll('input')[teacher?q.correct:0].click();
    });
    if(teacher){
      el('check').click();assert.match(el('result').textContent,/答对 2/);
      if(code==='G0334'){
        const n=all('fieldset input[type=text]')[0];n.value='0.2';fire(n,'input');
        assert.equal(el('result').textContent,'');el('check').click();assert.match(el('result').textContent,/答错 1/);
      }
    }else assert.equal(el('result').textContent,'');
    el('clear').click();
  }
  el('reset').click();assert.equal(visible().length,1595);
  let printed=0;w.print=()=>{printed++};el('print').click();assert.equal(printed,1);
  assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
