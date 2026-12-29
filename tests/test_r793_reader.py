"""Cross-check all IT fixed pages, both offline worksheets and the complete answer key."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from page_reference import has_page
from test_r791_reader import embedded, table


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R793'
BUILD = run_path(str(HERE / 'build.py'))


class ITReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as z:
            if len(z.namelist()) != len(set(z.namelist())):
                raise ValueError('Duplicate archive paths')
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.student = embedded(cls.files['index.html'])
        cls.teacher = embedded(cls.files['teacher.html'])
        cls.rows = table(cls.files['readings.csv'])
        cls.review = table(cls.files['review.csv'])
        cls.topics, cls.bank, cls.rules = {}, {}, {}
        for stem in ('information-technology', 'information-technology-senior'):
            pack = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            cls.topics.update((t['id'], t) for t in pack['topics'])
            cls.bank.update((q['id'], q) for q in pack['questions'] if not q.get('preview'))
            cls.rules.update(json.loads((ROOT / f'content/standards/{stem}.json').read_bytes()))

    def test_reproducible(self):
        fresh = BUILD['documents']()
        self.assertEqual(fresh.keys(), self.files.keys())
        for k, v in fresh.items():
            self.assertTrue(v == self.files[k], k)
        for key in ('review.csv', 'standards.csv', 'readings.csv', 'teacher/books.csv',
                    'teacher/folios.csv', 'teacher/contents.csv'):
            self.assertTrue((HERE / Path(key).name).read_bytes() == self.files[key], key)

    def test_pages_and_grades(self):
        pages = json.loads(BUILD['PAGES'].read_bytes())
        expected = {(k, i): ed for k, t in self.topics.items() for i, ed in enumerate(t['editions'])
                    if ed.get('diagnostic_questions') and ed.get('unit') and ed.get('chapter') and has_page(ed)}
        aliases = {r['topic']: r['id'] for r in json.loads((HERE.parent / 'R789/remaining.json').read_bytes())
                   if r['subject'] == '信息科技'}
        codes, by_code, images, refs = {}, defaultdict(list), set(), set()
        self.assertEqual((len(expected), len(self.rows)), (872, 872))
        for r in self.rows:
            key, ix = r['知识点编号'], int(r['登记索引'])
            ed = expected.pop((key, ix))
            pair = tuple(ed['diagnostic_questions'])
            code = r['题组']
            self.assertEqual(codes.setdefault(pair, code), code)
            by_code[code].append(r)
            self.assertEqual((r['基础题'], r['迁移题']), pair)
            self.assertEqual(r['同点待核号'], aliases.get(key, ''))
            grade = ed.get('grade', self.topics[key]['grade'])
            a, b = ed.get('grade_range', (grade, grade))
            self.assertEqual(r['用书年级'], str(a) if a == b else f'{a}–{b}')
            self.assertEqual(int(r['知识点主年级']), self.topics[key]['grade'])
            for col, field in [('教材', 'name'), ('册次', 'volume'), ('章节', 'chapter'), ('单元', 'unit'),
                               ('原页说明', 'location'), ('配题原件', 'reference')]:
                self.assertEqual(r[col], ed[field])
            ref = ed['reference']
            refs.add(ref)
            if '/transcode/image/' in ref:
                images.add(ref)
                loc = pages[ref]
                self.assertEqual((r['原书影'], r['国家平台图号']), (ref, Path(ref).stem))
                self.assertEqual((r['印刷页'], r['PDF 页'], r['整册对应页']),
                                 (str(loc['printed']), str(loc['pdf'] or ''), loc['url'] or ''))
            else:
                leaf = ref.split('#page=')[1]
                printed = re.match(r'印刷第\s*(\d+)\s*页', ed['location'])
                self.assertEqual((r['原书影'], r['国家平台图号'], r['整册对应页']), ('', '', ref))
                self.assertEqual((r['PDF 页'], r['印刷页']), (leaf, printed[1] if printed else ''))
                if not printed:
                    self.assertIn('无印刷页', ed['location'])
        self.assertFalse(expected)
        self.assertEqual((len(codes), len(by_code), len(images), len(refs)), (533, 533, 427, 498))
        self.assertEqual(list(by_code), [x['题组'] for x in self.review])
        self.assertEqual(list(by_code), [x['id'] for x in self.teacher])
        for g, review in zip(self.teacher, self.review, strict=True):
            rows = by_code[g['id']]
            first, = [r for r in rows if r['是否主入口'] == '是']
            self.assertEqual(int(review['阅读入口数']), len(rows))
            self.assertEqual((g['reference'], g['index'], g['alias']),
                             (first['配题原件'], int(first['登记索引']), first['同点待核号']))
            self.assertEqual([r['index'] for r in g['readings']], [int(r['登记索引']) for r in rows])
            for p in g['places']:
                r = rows[p['pos']]
                self.assertEqual(p['volume'], r['册次'] + ' · ' + r['教材'])
                self.assertEqual(r['用书年级'], str(p['grade']) if p['grade'] == p['end'] else
                                 f"{p['grade']}–{p['end']}")
                comparison = pages.get(r['原书影'], {}).get('note', '')
                first_label = '目录列' if '未印页码' in comparison else '印刷'
                self.assertEqual(p['page'], ' · '.join(f'{prefix}第 {r[col]} {suffix}' for col, prefix, suffix
                    in [('印刷页', first_label, '页'), ('PDF 页', 'PDF ', '页'), ('国家平台图号', '国家平台', '图')] if r[col]))
                detail = g['readings'][p['pos']]
                self.assertEqual(detail['reference'], r['配题原件'])
                self.assertEqual(detail['reason'], comparison)
                self.assertEqual(detail['note'], r['原页说明'])
                if r['原书影'] and r['整册对应页']:
                    self.assertIn(r['整册对应页'], [link['url'] for link in detail['links']])
        self.assertEqual(Counter(len(g['places']) for g in self.teacher), {1: 526, 2: 7})
        self.assertEqual(sum(bool(g['alias']) for g in self.teacher), 28)

    def test_key_constraint_feedback_distinguishes_writes_from_options(self):
        rows = table(self.files['teacher/answers.csv'])
        answer, = (r for r in rows if r['题组'] == 'IT452' and r['题型'] == '迁移')
        self.assertEqual(answer['题号'], 'it.senior-check-created-relational-tables-by-enforced-key-constraints.q2')
        self.assertRegex(answer['解析'], r'第一次写入.*主键.*重置.*第二次写入.*外键')
        self.assertNotRegex(answer['解析'], r'第[一二]项')

    def test_answers_and_standards(self):
        standards = defaultdict(list)
        for row in table(self.files['standards.csv']):
            standards[row['题组']].append(row)
        self.assertEqual(list(standards), [g['id'] for g in self.teacher])
        seen, scopes, answers = Counter(), Counter(), []
        self.assertNotRegex(self.files['index.html'].decode(), r'teacher[./]|<details|"(feedback|correct|value|reference|hint|note|tolerance)"\s*:')
        for t, s, review in zip(self.teacher, self.student, self.review, strict=True):
            for name in ('id', 'alias', 'page', 'grade', 'end', 'volume', 'topic_grade'):
                self.assertEqual(s[name], t[name])
            self.assertEqual(s['readings'], [])
            self.assertNotIn('standards', s)
            self.assertEqual(len(s['places']), len(t['places']))
            for public, p in zip(s['places'], t['places'], strict=True):
                self.assertEqual(set(public), {'chapter', 'unit', 'page', 'volume', 'grade', 'end'})
                for k in public:
                    self.assertEqual(public[k], p[k].split(' · ')[0] if k in ('chapter', 'unit') else p[k])
            ids = [review['基础题'], review['迁移题']]
            for i, (qid, q, student) in enumerate(zip(ids, t['questions'], s['questions'], strict=True)):
                src = self.bank[qid]
                self.assertEqual((src['topic'], bool(src.get('transfer'))), (t['topic'], bool(i)))
                self.assertEqual(q, BUILD['BASE']['exercise'](src))
                self.assertEqual(student, {k: q[k] for k in ('type', 'prompt', 'options', 'figureHtml', 'unit') if k in q})
                seen[qid] += 1
                answer = chr(65 + src['correct']) if src['type'] == 'choice' else f"{src['value']} {src['unit']}"
                answers.append((s['id'], qid, answer, src['feedback']))
            mapped = [(src, r) for src, rules in self.rules.items() for r in rules if t['topic'] in r['topics']]
            direct = [(src, r) for src, r in mapped if set(ids).intersection(r['questions'])]
            common = sum(set(ids) <= set(r['questions']) for _, r in direct)
            scopes['pair' if common else 'part' if direct else 'topic' if mapped else 'none'] += 1
            self.assertEqual(int(review['两题共同对应条款数']), common)
            expected = [(src, r['section'], r.get('reference', ''), *(qid if qid in r['questions'] else '' for qid in ids))
                        for src, r in direct or mapped]
            actual = [(r['课标编号'], r['课标条款'], r['课标原件'], r['基础题'], r['迁移题'])
                      for r in standards[t['id']] if r['课标编号']]
            self.assertEqual(actual, expected)
            for r in standards[t['id']]:
                if not r['课标编号']:
                    self.assertEqual((r['基础题'], r['迁移题']), ('', ''))
        self.assertEqual(scopes, {'pair':455, 'part':19, 'topic':53, 'none':6})
        self.assertEqual((seen.total(), len(seen)), (1066, 1056))
        self.assertEqual(sum(n for q, n in seen.items() if self.bank[q]['type'] == 'number'), 37)
        self.assertEqual(sum(n for q, n in seen.items() if self.bank[q].get('figure')), 2)
        self.assertEqual(answers, [(r['题组'], r['题号'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom for browser controls')
        payload = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(payload, ensure_ascii=False), text=True,
                       check=True, timeout=140)


DOM = r"""
const {JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const files=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for (const teacher of [true,false]) {
  const name=teacher?'teacher.html':'index.html',errors=[];
  const {window:w}=new JSDOM(files[name],{runScripts:'outside-only',url:'file:///pack/'+name+'#V020',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id),all=sel=>Array.from(w.document.querySelectorAll(sel));
  const data=JSON.parse(el('data').textContent),fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  function change(id,v){el(id).value=v; fire(el(id),id==='find'?'input':'change')}
  const visible=()=>all('#which option').map(o=>o.value.split('-')[0]);
  const expected=pred=>data.filter(r=>r.places.some(p=>pred(p,r))).map(r=>r.id);
  w.eval(files['reader.js']);
  assert.deepEqual(visible(),expected((p,r)=>r.alias==='V020'));
  assert.match(el('origin').textContent,/原登记仍待核/);
  assert.equal(Boolean(el('check')),teacher);
  el('reset').click();assert.equal(visible().length,533);
  for(let grade=1;grade<=12;grade++){
    change('grade',String(grade));
    assert.deepEqual(visible(),expected(p=>grade>=p.grade && grade<=p.end));
  }
  el('reset').click();
  for(const alias of new Set(data.map(r=>r.alias).filter(Boolean))){
    change('find',alias.toLowerCase());assert.deepEqual(visible(),expected((p,r)=>r.alias===alias));
  }
  change('find','V020');change('grade','10');
  const span=data.find(g=>g.end!==g.grade);
  assert.ok(visible().includes(span.id));change('grade','11');assert.ok(visible().includes(span.id));
  change('grade','12');assert.ok(!visible().includes(span.id));el('reset').click();
  for (const [query,label] of [['目录58','目录列第 58 页'],['目录列第58页','目录列第 58 页'],['印刷２０','印刷第 20 页'],['PDF28','PDF 第 28 页'],['图15','国家平台第 15 图']]) {
    change('find',query);assert.ok(visible().length);assert.deepEqual(visible(),expected(p=>p.page.includes(label)));
    assert.ok(el('practice').textContent.includes(label));
  }
  change('find',data[33].questions[0].prompt);assert.ok(visible().includes(data[33].id));
  change('find','无此登记号');assert.ok(el('print').disabled && el('which').disabled && !el('empty').hidden);
  el('reset').click();
  const dual=data.filter(r=>r.places.length>1); assert.equal(dual.length,7);
  for(const row of dual) {
    const p=row.places[1];
    change('book',p.volume);assert.deepEqual(visible(),expected(q=>q.volume===p.volume));
    change('which',row.id+'-2');assert.equal(el('code').textContent,row.id);
    assert.equal(w.location.hash,'#'+row.id+'-2');
    assert.ok(el('volume').textContent.includes(p.volume));
    if(teacher){
      assert.equal(el('student').getAttribute('href'),'index.html#'+row.id+'-2');
      assert.equal(el('practice').querySelector('a').href,row.readings[p.pos].reference);
    }
    const input=all('fieldset input')[0];
    if(input.type==='radio')input.click();else{input.value='2';fire(input,'input')}
    el('switch').querySelector('button').click();assert.equal(w.location.hash,'#'+row.id);
    assert.ok(all('fieldset input')[0].checked||all('fieldset input')[0].value==='2');
    el('clear').click();
  }
  el('reset').click();let printed=0;w.print=()=>{printed++};
  for(const row of data){
    assert.equal(el('code').textContent,row.id);
    const fields=all('fieldset');assert.equal(fields.length,2);
    if(!teacher)assert.equal(all('a,details').length,0);
    fields.forEach((field,i)=>{
      const q=row.questions[i];assert.ok(field.querySelector('legend').textContent.includes(q.prompt));
      assert.equal(Boolean(field.querySelector('svg')),Boolean(q.figureHtml));
      if(q.type==='number'){
        const input=field.querySelector('input');input.value=teacher?String(q.value):'1';fire(input,'input');
      }else field.querySelectorAll('input')[teacher?q.correct:0].click();
    });
    if(teacher){
      assert.equal(el('practice').querySelector('a').href,row.reference);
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
