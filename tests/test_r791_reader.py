"""Check both R791 worksheets and trace every retained and consolidated placement."""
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


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R791'
BUILD = run_path(str(HERE / 'build.py'))


def table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


def embedded(raw):
    data, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', raw.decode(), re.S)
    return json.loads(data)


class ScienceReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as z:
            if len(set(z.namelist())) != len(z.namelist()):
                raise ValueError('Duplicate ZIP paths')
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.pages = json.loads((ROOT / 'content/textbooks/science-pages.json').read_bytes())
        cls.teacher = embedded(cls.files['teacher.html'])
        cls.student = embedded(cls.files['index.html'])
        cls.review = table(cls.files['review.csv'])
        cls.readings = table(cls.files['readings.csv'])

    def test_archive(self):
        fresh = BUILD['documents']()
        self.assertEqual(fresh.keys(), self.files.keys())
        for k, v in fresh.items():
            self.assertTrue(v == self.files[k], k)
        for key in ('review.csv', 'readings.csv', 'standards.csv', 'teacher/books.csv',
                    'teacher/folios.csv', 'teacher/passages.csv', 'teacher/passages.json', 'teacher/grade-pages.csv'):
            self.assertEqual(self.files[key], (HERE / Path(key).name).read_bytes())

    def test_grade_pages(self):
        old = ROOT / 'handoff/R790'
        selections = table((old / 'grades.csv').read_bytes())
        evidence = table((old / 'grade-sources.csv').read_bytes())
        books = {b['整册原件']: b['整册SHA-256'] for b in table(self.files['teacher/books.csv'])}
        rows = table(self.files['teacher/grade-pages.csv'])
        self.assertEqual([r['题组'] for r in rows], [f'V{i}' for i in range(147, 178)])
        linked = {'V147': 'SB2411D-010-1', 'V148': 'S690ADD-031-1',
                  'V151': 'S3ECB16-061-1', 'V169': 'S514A37-031-1'}
        for row, prev, src in zip(rows, selections, evidence, strict=True):
            code = linked.get(row['题组'], '')
            self.assertEqual(row['R791题组'], code)
            self.assertEqual(row['练习包'], 'Knowhow-R791-handoff.zip' if code else 'Knowhow-R790-science.zip')
            for key in ('题组', '教材', '年级', '册次', '章节', '印刷页', '平台图号', '配题课标印刷页', '课标原件'):
                self.assertEqual(row[key], src[key])
            self.assertEqual([row[k] for k in ('题组', '课标条款', '基础题', '迁移题')],
                             [prev[k] for k in ('id', 'section', 'basic', 'transfer')])
            url, leaf, sha = row['整册对应页'], row['PDF页'], row['整册SHA-256']
            self.assertRegex(sha, '^[0-9a-f]{64}$')
            self.assertTrue(url.endswith('#page=' + leaf.split('、')[0]))
            if code:
                ref = src['教材原件']
                self.assertEqual(row['平台书影'], ref)
                self.assertEqual((url, int(leaf)), (self.pages[ref]['url'], self.pages[ref]['pdf']))
                self.assertEqual(books[url.split('#')[0]], sha)
                item, = [r for r in self.readings if r['题组'] == code and r['原书影'] == ref]
                for field in ('基础题', '迁移题', '印刷页', '整册对应页'):
                    self.assertEqual(row[field], item[field])
                if row['题组'] == 'V169':
                    self.assertEqual((url, leaf, sha), (src['同页备用PDF'], src['备用PDF页'], src['备用PDF SHA-256']))
            else:
                self.assertEqual(row['平台书影'], '')
                self.assertEqual((url, leaf, sha), (src['教材原件'], src['PDF页'], src['教材原件SHA-256']))
                self.assertIn('沿用 R790', row['整册依据'])
            if row['题组'] == 'V171':
                self.assertEqual((row['印刷页'], leaf), ('36、37、38', '39、40、41'))

    def test_all_placements_and_primary_entries(self):
        data = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        expected = {(t['id'], i): e for t in data['topics'] for i, e in enumerate(t['editions'])
                    if e.get('diagnostic_questions') and e.get('reference') in self.pages}
        grouped = defaultdict(list)
        codes = {}
        for r in self.readings:
            topic, i, code = r['知识点编号'], int(r['登记索引']), r['题组']
            ed = expected.pop((topic, i))
            ref = ed['reference']
            page = self.pages[ref]
            book, slide = re.search(r'/assets/([^/]+)\.t/.*/image/(\d+)\.jpg$', ref).groups()
            pair = ed['diagnostic_questions']
            key = (topic, book, page['pdf'], *pair)
            self.assertEqual(code, codes.setdefault(key, code))
            self.assertTrue(code.startswith(f"S{book[:6].upper()}-{page['printed']:03d}-"))
            self.assertEqual([r['基础题'], r['迁移题']], pair)
            self.assertEqual((r['原书影'], r['整册对应页'], r['国家平台图号']), (ref, page['url'], slide))
            self.assertEqual((int(r['印刷页']), int(r['PDF 页'])), (page['printed'], page['pdf']))
            self.assertTrue(page['url'].endswith(f"#page={page['pdf']}"))
            for col, field in [('教材', 'name'), ('册次', 'volume'), ('单元', 'unit'), ('章节', 'chapter'),
                               ('原页说明', 'location'), ('用书年级', 'grade')]:
                self.assertEqual(r[col], str(ed[field]))
            self.assertIn(r['是否主入口'], ('是', '否'))
            grouped[code].append(r)
        self.assertFalse(expected)
        self.assertEqual((len(self.readings), len(codes), len(grouped)), (580, 355, 355))
        self.assertEqual(len({r['原书影'] for r in self.readings}), 329)
        self.assertEqual(len({k[1] for k in codes}), 51)
        self.assertEqual(list(grouped), [r['题组'] for r in self.review])
        self.assertEqual(list(grouped), [g['id'] for g in self.teacher])
        for row, g, review in zip(BUILD['records'](), self.teacher, self.review, strict=True):
            code = g['id']
            main, = [r for r in grouped[code] if r['是否主入口'] == '是']
            self.assertEqual((row['code'], row['topic'], row['index']), (code, g['topic'], g['index']))
            self.assertEqual(g['index'], int(main['登记索引']))
            self.assertEqual(len(main['章节']), max(len(r['章节']) for r in grouped[code]))
            self.assertEqual(g['chapter'], main['章节'])
            self.assertEqual(g['reference'], main['原书影'])
            self.assertEqual(g['readings'][0]['links'][0]['url'], main['整册对应页'])
            self.assertEqual(len(grouped[code]), int(review['阅读入口数']))
            self.assertEqual((review['基础题'], review['迁移题']), tuple(row['questions']))
            self.assertEqual((g['grade'], g['topic_grade']), (int(main['用书年级']), int(main['知识点主年级'])))

    def test_questions_and_student_projection(self):
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'https?://|teacher[./]|"(feedback|correct|hint|note|reference|value|tolerance)"|<details')
        bank = {q['id']: q for q in json.loads((ROOT / 'content/subjects/science.json').read_bytes())['questions']}
        answers = table(self.files['teacher/answers.csv'])
        seen = Counter()
        expected = []
        for t, s in zip(self.teacher, self.student, strict=True):
            self.assertEqual(set(s), {'id', 'subject', 'volume', 'grade', 'topic_grade', 'title', 'chapter',
                                      'page', 'questions', 'readings'})
            for field in ('id', 'volume', 'page', 'grade', 'topic_grade', 'subject'):
                self.assertEqual(t[field], s[field])
            self.assertEqual(s['title'], t['chapter'].split(' · ')[0])
            self.assertEqual(s['chapter'], t['readings'][0]['chapter'].split(' · ')[0])
            self.assertEqual(s['readings'], [])
            self.assertEqual(len(t['questions']), 2)
            for i, (q, public) in enumerate(zip(t['questions'], s['questions'], strict=True)):
                original = bank[q['id']]
                seen[q['id']] += 1
                self.assertEqual((original['topic'], bool(original.get('transfer'))), (t['topic'], bool(i)))
                self.assertEqual(q, BUILD['BASE']['exercise'](original))
                self.assertEqual(public, {k: q[k] for k in ('type', 'options', 'unit', 'prompt', 'figureHtml') if k in q})
                answer = chr(65 + q['correct']) if q['type'] == 'choice' else f"{q['value']} {q['unit']}"
                expected.append((t['id'], q['id'], answer, q['feedback']))
        self.assertEqual([(r['题组'], r['题号'], r['答案'], r['解析']) for r in answers], expected)
        self.assertEqual((seen.total(), len(seen)), (710, 708))
        self.assertEqual(sum(n for k, n in seen.items() if bank[k]['type'] == 'number'), 16)
        self.assertEqual(sum(n for k, n in seen.items() if bank[k].get('figure')), 4)

    def test_clause_scope(self):
        rows = defaultdict(list)
        for r in table(self.files['standards.csv']):
            rows[r['题组']].append(r)
        self.assertEqual(list(rows), [g['id'] for g in self.teacher])
        standards = json.loads((ROOT / 'content/standards/science.json').read_bytes())
        for g in self.teacher:
            pair = [q['id'] for q in g['questions']]
            available = [(s, rule) for s, rules in standards.items() for rule in rules if g['topic'] in rule['topics']]
            direct = [(s, r) for s, r in available if set(pair).intersection(r['questions'])]
            expected = [(s, r['section'], r['reference'], *(q if q in r['questions'] else '' for q in pair))
                        for s, r in direct or available]
            actual = [(r['课标编号'], r['课标条款'], r['课标原件'], r['基础题'], r['迁移题'])
                      for r in rows[g['id']] if r['课标编号']]
            self.assertEqual(expected, actual, g['id'])
            if not available:
                self.assertEqual(rows[g['id']][0]['课标关联范围'], '暂无直接登记')

    def test_dom(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise the browser controls')
        pages = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(pages, ensure_ascii=False),
                       text=True, check=True, timeout=180)


DOM = r"""
const {JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const files=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for(const teacher of [true,false]){
  const name=teacher?'teacher.html':'index.html',errors=[];
  const {window:w}=new JSDOM(files[name],{url:'file:///pack/'+name,runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const el=id=>w.document.getElementById(id),all=sel=>Array.from(w.document.querySelectorAll(sel));
  const fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  const data=JSON.parse(el('data').textContent),visible=()=>all('#which option').map(o=>o.value);
  const change=(id,v)=>{el(id).value=v;fire(el(id),id==='find'?'input':'change');};
  w.location.hash=data[42].id;
  w.eval(files['reader.js']);
  assert.equal(el('code').textContent,data[42].id);
  assert.equal(Boolean(el('check')),teacher);
  for (const volume of new Set(data.map(r=>r.volume))){
    change('book',volume);
    assert.deepEqual(visible(),data.filter(g=>g.volume===volume).map(g=>g.id));
  }
  el('reset').click();
  for(const [q,tag] of [['印刷２０','印刷第 20 页'],['PDF27','PDF 第 27 页'],['书影27','国家平台第 27 图']]){
    change('find',q); assert.ok(visible().length);
    assert.deepEqual(visible(),data.filter(r=>r.page.includes(tag)).map(r=>r.id));
  }
  change('find','考察大自然');assert.ok(visible().includes(data[0].id));
  change('find','#'+data[89].id.toLowerCase());assert.deepEqual(visible(),[data[89].id]);
  change('find','查无这题');assert.ok(el('print').disabled && el('which').disabled && !el('empty').hidden);
  el('reset').click();
  let printed=0;w.print=()=>{printed++};
  for(const row of data){
    assert.equal(row.id,el('code').textContent);assert.equal(w.location.hash,'#'+row.id);
    const fields=all('fieldset');assert.equal(fields.length,2);
    assert.equal(all('details').length,teacher?2:0);
    if(teacher){
      assert.equal(el('student').getAttribute('href'),'index.html#'+row.id);
      assert.equal(el('practice').querySelector('a').href,row.reference);
      assert.equal(el('readings').querySelector('a').href,row.readings[0].reference);
      assert.equal(all('#standards .entry').length,row.standards.length);
      fire(w,'beforeprint');assert.equal(all('details[open]').length,2);
      fire(w,'afterprint');assert.equal(all('details[open]').length,0);
    } else assert.equal(all('a').length,0);
    fields.forEach((field,i)=>{
      const q=row.questions[i];
      assert.ok(field.querySelector('legend').textContent.includes(q.prompt));
      assert.equal(Boolean(field.querySelector('svg')),Boolean(q.figureHtml));
      if(q.type==='number'){
        let input=field.querySelector('input');input.value=teacher?String(q.value):'1';fire(input,'input');
      }else field.querySelectorAll('input')[teacher?q.correct:0].click();
    });
    if(teacher){el('check').click();assert.match(el('result').textContent,/答对 2/);}
    el('next').click();
  }
  el('print').click();assert.equal(printed,1);
  el('prev').click();assert.equal(all('input:checked').length+all('fieldset input[type=text]').filter(e=>e.value).length,2);
  el('clear').click();assert.equal(all('input:checked').length,0);
  if(teacher){el('check').click();assert.match(el('result').textContent,/未答 2/);}
  assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
