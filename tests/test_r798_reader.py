"""Check R798 biology worksheets, paired entries, cross-references and classroom controls."""
from collections import Counter, defaultdict
from html import escape
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r791_reader import embedded, table

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R798'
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
        for name in ('curriculum.json', 'subjects/biology.json'):
            data = load(name)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['subject'] == '生物')
            cls.bank.update((q['id'], q) for q in data['questions']
                            if not q.get('preview') and q['topic'] in cls.topics)

    def test_package(self):
        expected = {'index.html', 'teacher.html', 'reader.js', 'reader.css', 'review.csv',
                    'standards.csv', 'readings.csv', 'teacher/answers.csv', 'teacher/books.csv',
                    'teacher/folios.csv', 'teacher/contents.json', 'teacher/legacy.json', 'teacher/legacy.md',
                    'outside.html', 'teacher/outside.html', 'teacher/outside.csv', 'teacher/outside.md',
                    'teacher/v135.json'}
        self.assertEqual(set(self.files), expected)
        fresh = BUILD['documents']()
        self.assertEqual(set(fresh), expected)
        for name in expected:
            self.assertTrue(self.files[name] == fresh[name], name)
            if name in BUILD['TABLES'] or name.removeprefix('teacher/') in BUILD['PROOFS']:
                self.assertTrue(self.files[name] == (HERE / Path(name).name).read_bytes(), name)
        for role in ('index.html', 'teacher.html'):
            text = self.files[role].decode()
            self.assertIn('六至八年级生物原页选练', text)
            self.assertNotRegex(text, 'R794|R796|extension[.]html|第 0 页')

    def test_outside_worksheets(self):
        rows = {r['拓展组']: r for r in table(self.files['teacher/outside.csv']) if r['拓展组']}
        self.assertEqual(list(rows), [f'X{i:02}' for i in range(1, 15)])
        for path in ('outside.html', 'teacher/outside.html'):
            text = self.files[path].decode()
            teacher = path.startswith('teacher/')
            self.assertEqual(text.count('<section '), 14)
            self.assertEqual(text.count('参考答案'), 28 if teacher else 0)
            self.assertEqual(text.count('作答与依据'), 0 if teacher else 28)
            for code, row in rows.items():
                section = text.split(f'<section id="{code}">')[1].split('</section>')[0]
                self.assertIn(f'href="{escape(row["核对资料"])}"', section)
                self.assertIn(row['同点教材题组'], section)
                self.assertEqual(escape(row['核查说明']) in section, teacher)
                for field in ('基础题', '迁移题'):
                    q = self.bank[row[field]]
                    self.assertIn(escape(q['prompt']), section)
                    for choice in q.get('options', []):
                        self.assertIn('<li>' + escape(choice) + '</li>', section)
                    self.assertEqual(escape(q['feedback']) in section, teacher)
                    if teacher:
                        key = 'ABCD'[q['correct']] if q['type'] == 'choice' else str(q['value']) + q['unit']
                        self.assertIn('参考答案　' + key + '</b>', section)

    def test_all_readings(self):
        pages = load('textbooks/biology-pages.json')
        expected, others = {}, []
        for key, t in self.topics.items():
            for i, e in enumerate(t.get('editions', [])):
                if e.get('grade', t['grade']) not in (6, 7, 8):
                    continue
                ref = e['reference']
                if 'jks-ai.bdfz.net/pdf/' not in ref and '/transcode/image/' not in ref:
                    self.assertNotIn(ref, pages)
                    others.append(e)
                    continue
                self.assertIn(ref, pages)
                ids = e.get('diagnostic_questions', [])
                for offset in range(0, len(ids), 2):
                    expected[key, i, offset // 2 + 1] = e, ids[offset:offset+2]
        self.assertEqual((len(others), sum(bool(e.get('diagnostic_questions')) for e in others)), (31, 18))
        self.assertEqual(Counter(k[2] for k in expected), {1: 1806, 2: 37})
        self.assertEqual(Counter(r['用书年级'] for r in self.rows), {'6': 84, '7': 1071, '8': 688})
        self.assertEqual(Counter((r['册次'], r['PDF 页']) for r in self.rows if not r['书中页序']),
                         {('七年级上册', '9'): 1, ('七年级下册', '5'): 1, ('八年级下册', '5'): 1})
        groups, codes = defaultdict(list), {}
        for r in self.rows:
            key = (r['知识点编号'], int(r['登记索引']), int(r['登记内题对序号']))
            e, ids = expected.pop(key)
            t = self.topics[key[0]]
            pair = r['基础题'], r['迁移题']
            self.assertEqual(list(pair), ids)
            self.assertEqual(codes.setdefault(pair, r['题组']), r['题组'])
            groups[r['题组']].append(r)
            self.assertEqual((r['学科'], int(r['知识点主年级']), int(r['用书年级'])),
                             ('生物', t['grade'], e.get('grade', t['grade'])))
            for col, field in [('教材', 'name'), ('册次', 'volume'), ('章节', 'chapter'), ('单元', 'unit'),
                               ('原页说明', 'location'), ('配题原件', 'reference')]:
                self.assertEqual(r[col], e[field])
            ref, p = e['reference'], pages[e['reference']]
            scan = ref if ref.endswith('.jpg') else p.get('scan') or ''
            self.assertEqual((r['书影'], r['国家平台图号']), (scan, Path(scan).stem))
            self.assertEqual(r['更新书影'], (p.get('scan') or '') if p.get('scan') != scan else '')
            self.assertEqual((r['书中页序'], r['PDF 页'], r['整册对应页'], r['核对说明']),
                             (str(p['printed'] or ''), str(p['pdf'] or ''), p['url'] or '', p.get('note', '')))
        self.assertFalse(expected)
        self.assertEqual(len(codes), 1672)
        self.assertEqual(list(groups), [f'B{n:04}' for n in range(1, 1673)])
        self.assertEqual(list(groups), [g['id'] for g in self.teacher])
        self.assertEqual(Counter(len(g['places']) for g in self.teacher), {1: 1575, 2: 96, 3: 1})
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
                                                         e.get('reader'), e['reference']) if x})
                if not r['书中页序']:
                    self.assertEqual(r['定位依据'], '未印页码')
                    self.assertIn('未印页码', d['page'])
                    self.assertNotIn('印刷第', d['page'])
                else:
                    self.assertTrue(d['page'].startswith(f"{r['定位依据']}第 {r['书中页序']} 页"))
                    indirect = '未印页码' in d['reason'] or '图面上不可辨' in d['reason']
                    self.assertEqual(r['定位依据'] != '印刷', indirect)
                for col, prefix, suffix in [('国家平台图号', '国家平台第', '图'), ('PDF 页', 'PDF 第', '页')]:
                    self.assertEqual(prefix in d['page'], bool(r[col]))
                    if r[col]:
                        self.assertIn(f'{prefix} {r[col]} {suffix}', d['page'])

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
        self.assertEqual(len(ids), 3333)
        self.assertEqual(kinds, {'choice': 3242, 'number': 102, 'figures': 26})
        self.assertEqual(answers, [(r['题组'], r['题号'], r['题型'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_v135_is_a_topic_alias_not_a_replacement_page(self):
        pending = json.loads((HERE.parent / 'R792/remaining.json').read_bytes())
        source, = [r for r in pending if r['id'] == 'V135']
        for g, public in zip(self.teacher, self.student, strict=True):
            self.assertEqual(g['alias'], 'V135' if g['topic'] == source['topic'] else '')
            self.assertEqual(public['alias'], g['alias'])
        rows = [r for r in self.rows if r['知识点编号'] == source['topic']]
        self.assertEqual([(r['教材'], r['书中页序'], r['国家平台图号']) for r in rows],
                         [('人教版（2022课标）', '91', '96'), ('济南版生物学（平台教材）', '120', '129')])
        self.assertTrue(all(r['配题原件'] != source['reference'] for r in rows))

    def test_standards(self):
        refs, by_topic, coverage = defaultdict(list), defaultdict(list), Counter()
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        for source, rules in load('standards/biology.json').items():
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
        self.assertEqual(coverage, {'pair': 1127, 'part': 108, 'topic': 437})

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
  const html=files[name],data=JSON.parse(html.match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1]);
  const twin=data.find(g=>g.places.length===2 && g.questions[0].type==='choice');
  const {window:w}=new JSDOM(html,{url:'file:///pack/'+name+'#'+twin.id+'-2',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id), all=sel=>Array.from(w.document.querySelectorAll(sel));
  const fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  function change(id,v){el(id).value=v;fire(el(id),id==='find'?'input':'change')}
  const visible=()=>all('#which option').map(o=>o.value);
  const expected=pred=>data.flatMap(g=>{
    const i=g.places.findIndex(p=>pred(p,g));return i<0?[]:[i?g.id+'-'+(i+1):g.id];
  });
  w.eval(files['reader.js']);
  assert.deepEqual(all('#grade option').map(o=>o.value),['','6','7','8']);
  assert.equal(el('which').value,twin.id+'-2');
  assert.equal(Boolean(el('check')),teacher);
  if(teacher)assert.equal(el('student').getAttribute('href'),'index.html#'+twin.id+'-2');
  all('fieldset input')[0].click();
  el('switch').querySelector('button').click();
  assert.equal(w.location.hash,'#'+twin.id);
  assert.ok(all('fieldset input')[0].checked);
  change('grade','6');
  assert.deepEqual(visible(),expected(p=>p.grade===6));
  const book=el('book');
  change('book',data[0].volume);
  assert.deepEqual(visible(),expected(p=>p.grade===6 && p.volume===data[0].volume));
  change('find','PDF99999');
  assert.ok(el('lesson').hidden && el('which').disabled && el('print').disabled && !el('empty').hidden);
  el('reset').click();
  assert.equal(visible().length,1672);
  for(const [prefix,label,suffix] of [['印刷','印刷第','页'],['PDF','PDF 第','页'],['图','国家平台第','图']]){
    const match=data.flatMap(g=>g.places).map(p=>p.page).find(v=>v.includes(label));
    assert.ok(match,label);
    const n=match.split(label)[1].trim().split(' ')[0];
    change('find',prefix+n);
    assert.deepEqual(visible(),expected(p=>p.page.includes(label+' '+n+' '+suffix)));
  }
  change('find','印刷0');assert.equal(visible().length,0);
  change('find','未印页码');
  assert.deepEqual(visible(),expected(p=>p.page.includes('未印页码')));
  change('find','V135');
  assert.deepEqual(visible(),expected((p,g)=>g.alias==='V135'));
  assert.equal(visible().length,2);
  for(const code of visible()){
    change('which',code);
    assert.match(el('origin').textContent,/济南版第129图.*人教版第96图.*福建省林业局问答仍待核页/);
  }
  el('reset').click();
  el('next').click();assert.equal(w.location.hash,'#B0002');
  el('prev').click();assert.equal(w.location.hash,'#B0001');
  const examples=[data[0],data.at(-1),data.find(g=>g.topic_grade>9),data.find(g=>g.questions.some(q=>q.figureHtml)),
                  data.find(g=>g.questions.some(q=>q.type==='number'))];
  for(const g of examples){
    change('find','#'+g.id);
    assert.equal(el('code').textContent,g.id);
    const fields=all('fieldset');
    assert.equal(fields.length,2);
    if(g.topic_grade>g.grade)assert.ok(el('origin').textContent.includes('知识点主年级高于用书年级'));
    if(teacher){
      assert.equal(el('student').getAttribute('href'),'index.html#'+g.id);
      assert.deepEqual(all('#practice a,#readings a').map(a=>a.getAttribute('href')),
                       [g.reference,...g.readings[0].links.map(l=>l.url)]);
      const entries=all('#standards .entry');
      assert.equal(entries.length,g.standards.length);
      g.standards.forEach((s,i)=>{
        assert.ok(entries[i].textContent.includes(s.section));
        assert.equal(entries[i].querySelector('.tag').textContent,s.kind);
        assert.equal(entries[i].querySelector('a')?.getAttribute('href')||'',s.reference);
      });
      fire(w,'beforeprint');assert.equal(all('details[open]').length,2);
      fire(w,'afterprint');assert.equal(all('details[open]').length,0);
      el('check').click();assert.match(el('result').textContent,/未答 2/);
    }else assert.equal(all('a,details,#standards,#check').length,0);
    fields.forEach((field,i)=>{
      const q=g.questions[i];
      assert.ok(field.querySelector('legend').textContent.includes(q.prompt));
      assert.equal(Boolean(field.querySelector('svg')),Boolean(q.figureHtml));
      if(q.type==='number'){
        const input=field.querySelector('input');
        input.value=teacher?String(q.value):'1';fire(input,'input');
      }else field.querySelectorAll('input')[teacher?q.correct:0].click();
    });
    if(teacher){
      el('check').click();assert.match(el('result').textContent,/答对 2/);
      const input=all('fieldset input[type=text]')[0];
      if(input){
        input.value='99999999';fire(input,'input');
        assert.equal(el('result').textContent,'');el('check').click();assert.match(el('result').textContent,/答错 1/);
      }
    }else assert.equal(el('result').textContent,'');
    el('clear').click();assert.equal(all('fieldset input:checked').length,0);
  }
  let printed=0;w.print=()=>{printed++};el('print').click();assert.equal(printed,1);
  assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
