"""Replay the three subjects against the R795 student and teacher editions."""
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
HERE = ROOT / 'handoff/R795'
BUILD = run_path(str(HERE / 'build.py'))
SUBJECTS = {'chemistry': '化学', 'physics': '物理', 'science': '科学'}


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
        for name in ('curriculum.json', 'subjects/chemistry.json', 'subjects/science.json'):
            data = load(name)
            if name != 'subjects/science.json':
                cls.topics.update((t['id'], t) for t in data['topics'] if t['subject'] in SUBJECTS.values())
            cls.bank.update((q['id'], q) for q in data['questions']
                            if not q.get('preview') and q['topic'] in cls.topics)

    def test_package(self):
        expected = {'index.html', 'teacher.html', 'reader.js', 'reader.css', 'review.csv',
                    'standards.csv', 'readings.csv', 'teacher/answers.csv', 'teacher/books.csv',
                    'teacher/folios.csv', 'teacher/physics.csv', 'teacher/primary.csv'}
        self.assertEqual(set(self.files), expected)
        fresh = BUILD['documents']()
        self.assertEqual(set(fresh), expected)
        for name in expected:
            self.assertTrue(self.files[name] == fresh[name], name)
            if name.endswith('.csv') and name != 'teacher/answers.csv':
                self.assertTrue(self.files[name] == (HERE / Path(name).name).read_bytes(), name)

    def test_all_placements_and_four_question_splits(self):
        pages = load('textbooks/core-pages.json')
        pages['chemistry'] = load('textbooks/chemistry-pages.json')
        by_subject = {name: pages[stem] for stem, name in SUBJECTS.items()}
        expected = {(key, i): e for key, t in self.topics.items() for i, e in enumerate(t['editions'])
                    if e.get('grade', t['grade']) <= 9 and e.get('diagnostic_questions')}
        self.assertEqual(Counter(len(e['diagnostic_questions']) for e in expected.values()), {2: 1419, 4: 14})
        self.assertEqual(Counter(r['学科'] for r in self.rows), {'化学': 1406, '物理': 30, '科学': 11})
        self.assertEqual(Counter(r['定位依据'] for r in self.rows), {'印刷': 1401, '目录与邻页定位': 46})
        parts, codes, groups = defaultdict(list), {}, defaultdict(list)
        for r in self.rows:
            key = r['知识点编号'], int(r['登记索引'])
            t, e = self.topics[key[0]], expected[key]
            ids = e['diagnostic_questions']
            part = int(r['原登记内组序'])
            parts[key].append(part)
            pair = (r['基础题'], r['迁移题'])
            self.assertEqual(list(pair), ids[2 * part - 2:2 * part])
            self.assertEqual(r['原登记题号'].split(' | '), ids)
            self.assertEqual(codes.setdefault(pair, r['题组']), r['题组'])
            groups[r['题组']].append(r)
            self.assertEqual((r['学科'], int(r['知识点主年级']), int(r['用书年级'])),
                             (t['subject'], t['grade'], e.get('grade', t['grade'])))
            for col, field in [('教材', 'name'), ('册次', 'volume'), ('章节', 'chapter'), ('单元', 'unit'),
                               ('原页说明', 'location'), ('配题原件', 'reference')]:
                self.assertEqual(r[col], e[field])
            ref = r['配题原件']
            p = by_subject[r['学科']][ref]
            scan = ref if '/image/' in ref else p.get('scan', '')
            self.assertEqual((r['书影'], r['国家平台图号']), (scan, Path(scan).stem))
            self.assertEqual((r['书中页'], r['PDF 页'], r['整册对应页'], r['核对说明']),
                             (str(p['printed']), str(p['pdf'] or ''), p['url'] or '', p.get('note', '')))
            self.assertEqual(r['定位依据'] == '目录与邻页定位',
                             '未印页码' in r['核对说明'] or '图面上不可辨' in r['核对说明'])
        self.assertEqual(parts.keys(), expected.keys())
        for key, e in expected.items():
            self.assertEqual(sorted(parts[key]), [1, 2] if len(e['diagnostic_questions']) == 4 else [1])
        self.assertEqual(len(codes), 1133)
        self.assertEqual(list(groups), [f'C{n:04}' for n in range(1, 1105)] +
                         [f'P{n}' for n in range(1642, 1665)] + [f'S{n:04}' for n in range(1, 7)])
        self.assertEqual(list(groups), [g['id'] for g in self.teacher])
        self.assertEqual(Counter(len(g['places']) for g in self.teacher), {1: 891, 2: 239, 4: 3})
        for g, summary in zip(self.teacher, self.review, strict=True):
            rows = groups[g['id']]
            first, = [r for r in rows if r['是否主入口'] == '是']
            self.assertEqual((g['id'], g['reference'], g['topic'], len(rows)),
                             (summary['题组'], first['配题原件'], first['知识点编号'], int(summary['阅读入口数'])))
            self.assertEqual((summary['基础题'], summary['迁移题']), (first['基础题'], first['迁移题']))
            self.assertEqual({(r['册次'] + ' · ' + r['教材'], int(r['用书年级']), r['配题原件']) for r in rows},
                             {(p['volume'], p['grade'], g['readings'][p['pos']]['reference']) for p in g['places']})
            for d, r in zip(g['readings'], rows, strict=True):
                self.assertEqual((d['index'], d['reference'], d['note'], d['reason']),
                                 (int(r['登记索引']), r['配题原件'], r['原页说明'], r['核对说明']))
                links = [d['reference'], *(a['url'] for a in d['links'])]
                self.assertEqual(len(set(links)), len(links))
                for k in ('书影', '整册对应页'):
                    if r[k]:
                        self.assertIn(r[k], links)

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
                ids.add(src['id'])
                kinds[q['type']] += 1
                kinds['figures'] += bool(q.get('figureHtml'))
                value = chr(65 + src['correct']) if src['type'] == 'choice' else f"{src['value']} {src['unit']}"
                answers.append((g['id'], row[label], label[:-1], "'" + value if value.startswith('-') else value,
                                src['feedback']))
        self.assertEqual(len(ids), 2258)
        self.assertEqual(kinds, {'choice': 1807, 'number': 459, 'figures': 10})
        self.assertEqual(answers, [(r['题组'], r['题号'], r['题型'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_standards(self):
        refs, by_topic, coverage = defaultdict(list), defaultdict(list), Counter()
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        for stem in SUBJECTS:
            for source, rules in load(f'standards/{stem}.json').items():
                for rule in rules:
                    for key in rule['topics']:
                        by_topic[key].append((source, rule))
        for g, row in zip(self.teacher, self.review, strict=True):
            pair = (row['基础题'], row['迁移题'])
            topics = by_topic[g['topic']]
            direct = [(source, r) for source, r in topics if set(pair).intersection(r['questions'])]
            common = sum(set(pair) <= set(r['questions']) for _, r in direct)
            coverage['pair' if common else 'part' if direct else 'topic' if topics else 'none'] += 1
            self.assertEqual(int(row['两题共同对应条款数']), common)
            expected = [(source, r['section'], r.get('reference', ''),
                         *(qid if qid in r['questions'] else '' for qid in pair))
                        for source, r in direct or topics]
            actual = [(r['课标编号'], r['课标条款'], r['课标原件'], r['基础题'], r['迁移题'])
                      for r in refs[g['id']] if r['课标编号']]
            self.assertEqual(actual, expected)
            self.assertEqual([x[:3] for x in expected],
                             [(r['standard'], r['section'], r['reference']) for r in g['standards'] if r['standard']])
            for r in refs[g['id']]:
                if not r['课标编号']:
                    self.assertEqual((r['基础题'], r['迁移题']), ('', ''))
        self.assertEqual(coverage, {'pair': 797, 'part': 7, 'topic': 329})

    def test_control_variables_stage(self):
        topic = 'science.control-variables'
        source = load('standards/science.json')['moe-science-2025']
        rule, = [r for r in source if topic in r['topics']]
        self.assertEqual((rule['stage_goal'], rule['printed_pages']), ('S2-P1', [12]))
        pair = ['science.control-variables.re3l19-p17-basic', 'science.control-variables.bank-02']
        self.assertEqual([q for q in rule['questions'] if q.startswith(topic + '.')], pair)
        groups = {g['id']: g for g in self.teacher if g['topic'] == topic}
        self.assertEqual(set(groups), {'S0001', 'S0005', 'S0006'})
        self.assertEqual([q['id'] for q in groups['S0001']['questions']], pair)
        for code, grade, kind in (('S0001', 3, '题组'), ('S0005', 6, '知识点'), ('S0006', 7, '知识点')):
            g = groups[code]
            self.assertEqual((g['grade'], g['topic_grade']), (grade, 4))
            entry, = g['standards']
            self.assertEqual((entry['kind'], entry['reference']), (kind, rule['reference']))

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
  const {window:w}=new JSDOM(files[name],{url:'file:///pack/'+name+'#C0001-2',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id), all=sel=>Array.from(w.document.querySelectorAll(sel));
  const data=JSON.parse(el('data').textContent),fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  function change(id,v){el(id).value=v;fire(el(id),id==='find'?'input':'change')}
  const visible=()=>all('#which option').map(o=>o.value);
  const expected=pred=>data.flatMap(g=>{
    const i=g.places.findIndex(p=>pred(p,g));return i<0?[]:[i?g.id+'-'+(i+1):g.id];
  });
  w.eval(files['reader.js']);
  assert.equal(el('which').value,'C0001-2');
  assert.match(el('grades').textContent,/用书 · 九年级/);
  assert.equal(Boolean(el('check')),teacher);
  if(teacher)assert.equal(el('student').getAttribute('href'),'index.html#C0001-2');
  const first=all('fieldset input')[0];first.click();
  el('switch').querySelector('button').click();
  assert.equal(w.location.hash,'#C0001');assert.ok(all('fieldset input')[0].checked);
  assert.match(el('grades').textContent,/用书 · 八年级/);
  assert.match(el('origin').textContent,/建议在九年级复习/);
  el('clear').click();
  assert.deepEqual(all('#grade option').map(o=>o.value),['','3','4','6','7','8','9']);
  for(const [grade,count] of [[3,1],[4,3],[6,1],[7,1],[8,211],[9,1055]]){
    change('grade',String(grade));
    assert.equal(visible().length,count);
    assert.deepEqual(visible(),expected(p=>p.grade===grade));
  }
  change('grade','8');
  for(const [subject,count] of [['科学',0],['物理',23],['化学',188]]){
    change('find',subject);assert.equal(visible().length,count);
    assert.deepEqual(visible(),expected((p,g)=>p.grade===8&&g.subject===subject));
    if(!count)assert.ok(el('which').disabled&&el('print').disabled&&!el('empty').hidden);
  }
  change('grade','');
  for(const subject of ['化学','物理','科学']){
    change('find',subject);assert.deepEqual(visible(),expected((p,g)=>g.subject===subject));
  }
  const alt=data.find(g=>g.places.length===4);
  change('find',alt.id);
  change('book',alt.places[3].volume);
  assert.equal(el('volume').textContent.includes(alt.places[3].volume),true);
  el('reset').click();
  for(const [query,label] of [['印刷７４','印刷第 74 页'],['图45','国家平台第 45 图'],
                             ['PDF181','PDF 第 181 页'],['目录1','目录与邻页定位第 1 页']]){
    change('find',query);assert.ok(visible().length);
    assert.deepEqual(visible(),expected(p=>p.page.includes(label)));
  }
  const numeric=data.find(g=>g.questions.some(q=>q.type==='number'));
  const figure=data.find(g=>g.questions.some(q=>q.figureHtml));
  change('find',figure.questions[0].prompt);assert.ok(visible().includes(figure.id));
  for(const code of [figure.id,numeric.id,'C0272','P1659','S0001','S0006']){
    change('find',code);
    assert.equal(el('code').textContent,code);
    const group=data.find(g=>g.id===code);
    assert.equal(all('fieldset').length,2);
    if(teacher){
      assert.equal(el('practice').querySelector('a').href,group.reference);
      fire(w,'beforeprint');assert.equal(all('details[open]').length,2);
      fire(w,'afterprint');assert.equal(all('details[open]').length,0);
    }else assert.equal(all('a,details').length,0);
    all('fieldset').forEach((field,i)=>{
      const q=group.questions[i];
      assert.ok(field.querySelector('legend').textContent.includes(q.prompt));
      assert.equal(Boolean(field.querySelector('svg')),Boolean(q.figureHtml));
      if(q.type==='number'){
        const input=field.querySelector('input');input.value=teacher?String(q.value):'1';fire(input,'input');
      }else field.querySelectorAll('input')[teacher?q.correct:0].click();
    });
    if(teacher){el('check').click();assert.match(el('result').textContent,/答对 2/)}
    el('clear').click();
  }
  el('reset').click();assert.equal(visible().length,1133);
  let printed=0;w.print=()=>{printed++};el('print').click();assert.equal(printed,1);
  assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
