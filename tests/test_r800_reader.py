"""Check the chemistry and geography reader against both catalogs and exercise both roles."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r791_reader import embedded, table

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R800'
BUILD = run_path(str(HERE / 'build.py'))


def load(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def key(row):
    return tuple(row[k] for k in ('学科', '知识点编号', '教材', '册次', '用书年级'))


def leaf(ref):
    return int(re.search(r'(?:#page=|/image/)(\d+)', ref)[1])


def safe(s):
    return "'" + s if s.lstrip().startswith(('=', '+', '-', '@')) else s


class Reader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as z:
            cls.files = {k: z.read(k) for k in z.namelist()}
            if len(cls.files) != len(z.namelist()):
                raise ValueError('Duplicate archive members')
        cls.teacher, cls.student = (embedded(cls.files[n]) for n in ('teacher.html', 'index.html'))
        cls.rows, cls.routes, cls.review = (table(cls.files[n]) for n in
                                           ('readings.csv', 'teacher/routes.csv', 'review.csv'))
        cls.positions, cls.bank = {}, {}
        for name in ('curriculum', 'subjects/chemistry', 'subjects/geography'):
            data = load(name)
            cls.bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
            for t in data['topics']:
                if t['subject'] not in ('化学', '地理'):
                    continue
                for i, e in enumerate(t.get('editions', [])):
                    grade, ref = e.get('grade', t['grade']), e.get('reference', '')
                    in_scope = ('.ykt.cbern.com.cn/' in ref or ref.startswith('https://jks-ai.bdfz.net/pdf/')
                                or (t['subject'] == '化学' and e['name'] == '人教版（2017课标）'))
                    if grade < 10 or not in_scope:
                        continue
                    if t['subject'] == '地理' and any(s in e['name'] for s in ('跨学科', '高中化学')):
                        continue
                    cls.positions[t['id'], i] = (t, e, grade)

    def test_archive(self):
        expected = {'index.html', 'teacher.html', 'reader.css', 'reader.js', 'readings.csv', 'standards.csv',
                    'review.csv', 'teacher/answers.csv', 'teacher/routes.csv', 'teacher/books.csv',
                    'teacher/folios.csv', 'teacher/geo-books.csv', 'teacher/geo-folios.csv',
                    'teacher/printings.csv'}
        fresh = BUILD['documents']()
        self.assertEqual(set(self.files), expected)
        self.assertEqual(set(fresh), expected)
        for name, raw in self.files.items():
            self.assertTrue(raw == fresh[name], name)
            if name.endswith('.csv') and name != 'teacher/answers.csv':
                self.assertTrue(raw == (HERE / Path(name).name).read_bytes(), name)
        for side in ('index.html', 'teacher.html'):
            self.assertIn('高中化学与地理原页选练 · Knowhow R800', self.files[side].decode())
            self.assertNotRegex(self.files[side].decode(), r'第 0 页|R794|R799|P0001')

    def test_pages_and_pairs(self):
        pages = {'化学': load('textbooks/chemistry-senior-pages'), '地理': load('textbooks/geography-senior-pages')}
        self.assertEqual(len(self.positions), 3013)
        self.assertEqual(Counter(p['学科'] for p in self.rows), {'化学': 1438, '地理': 896})
        self.assertEqual(Counter(p['学科'] for p in self.routes), {'化学': 449, '地理': 231})
        seen = Counter()
        inferred = Counter()
        for r in self.rows + self.routes:
            loc = r['知识点编号'], int(r['登记索引'])
            t, e, grade = self.positions[loc]
            self.assertEqual(key(r), (t['subject'], t['id'], e['name'], e['volume'], str(grade)))
            ref = e['reference']
            p = pages[t['subject']][ref]
            text = e['location']
            if t['subject'] == '地理' and '图面上不可辨' in p.get('note', '') and '印刷第' in text:
                text = text.replace('印刷第', '书中页序第', 1)
                inferred[bool(e.get('diagnostic_questions'))] += 1
            self.assertEqual((r['知识点'], r['知识点主年级'], r['单元'], r['章节'], r['原页说明']),
                             (t['title'], str(t['grade']), e['unit'], e['chapter'], text))
            scan = ref if '/image/' in ref else p.get('scan') or ''
            self.assertEqual((r['书中页序'], r['PDF 页'], r['国家平台图号'], r['整册对应页'], r['核对说明']),
                             (str(p['printed'] or ''), str(p['pdf'] or ''), Path(scan).stem,
                              p['url'] or '', p.get('note') or ''))
            ids = e.get('diagnostic_questions', [])
            part = int(r.get('登记内题对序号', 0))
            seen[loc, part] += 1
            if ids:
                self.assertIn(part, range(1, len(ids) // 2 + 1))
                self.assertEqual(r['原登记题号'].split(' | '), ids)
                self.assertEqual([r['基础题'], r['迁移题']], ids[2*part-2:2*part])
                self.assertEqual((r['配题原件'], r['书影'], r['更新书影']),
                                 (ref, scan, (p.get('scan') or '') if p.get('scan') != scan else ''))
            else:
                self.assertEqual((part, r['原登记'], r['补充书影']), (0, ref, p.get('scan') or ''))
        self.assertEqual(inferred, {True: 14, False: 2})
        self.assertEqual(seen, Counter((loc, part) for loc, (_, e, _) in self.positions.items()
                                      for part in ({2: [1], 4: [1, 2], 0: [0]}[len(e.get('diagnostic_questions', []))])))
        self.assertEqual([r['题组'] for r in self.rows if r['登记内题对序号'] == '2'], ['C0797'])
        plates = [r for r in self.rows if not r['书中页序']]
        self.assertEqual((len(plates), len({r['配题原件'] for r in plates})), (6, 5))
        self.assertEqual({r['定位依据'] for r in plates}, {'卷末独立图版'})
        self.assertEqual(sum('/pdf.pdf#' in r['原登记'] for r in self.routes), 28)
        self.assertEqual(sum('/pdf.pdf#' in r['配题原件'] for r in self.rows), 3)
        extra = [r for r in self.routes if r['原登记'].startswith(('https://moodle.scnu.edu.cn/', 'https://www.hxzxs.cn/'))]
        self.assertEqual((len(extra), len({r['原登记'] for r in extra}),
                          len({r['原登记'].split('#')[0] for r in extra})), (50, 27, 3))
        self.assertEqual(sum(len(r['同册选练'].split('；')) for r in extra), 60)
        originals = table(self.files['teacher/printings.csv'])
        by_url = {r['原登记']: r for r in originals}
        self.assertEqual(len(originals), 27)
        self.assertEqual(Counter(r['原登记'] for r in extra),
                         {url: int(r['引用数']) for url, r in by_url.items()})
        for r in extra:
            source = by_url[r['原登记']]
            self.assertEqual((source['书中页'], source['文件页'], source['整册对应页'], source['补充书影']),
                             (r['书中页序'], r['PDF 页'], r['整册对应页'], r['补充书影']))
            self.assertEqual((r['学科'], r['教材']), ('化学', '人教版（2017课标）'))
            self.assertTrue(r['整册对应页'].startswith('https://jks-ai.bdfz.net/pdf/'))
            self.assertTrue(r['补充书影'] and r['核对说明'])
            self.assertEqual(leaf(r['原登记']), leaf(r['整册对应页']))
            self.assertEqual(leaf(r['原登记']), leaf(r['补充书影']))
            self.assertEqual(r['书中页序'], re.search(r'第(\d+)页', r['原页说明'])[1])

    def test_routes(self):
        placements, links = defaultdict(list), defaultdict(dict)
        for r in self.rows:
            placements[r['题组']].append(r)
        for g, review in zip(self.teacher, self.review, strict=True):
            rows = placements[g['id']]
            first, = [r for r in rows if r['是否主入口'] == '是']
            self.assertEqual((g['id'], g['subject'], g['reference'], g['page'], len(rows)),
                             (review['题组'], review['学科'], first['配题原件'], review['配题页'], int(review['阅读入口数'])))
            for r, d in zip(rows, g['readings'], strict=True):
                self.assertEqual((d['index'], d['reference'], d['note'], d['reason'], d['heading']),
                                 (int(r['登记索引']), r['配题原件'], r['原页说明'], r['核对说明'], r['章节']))
                self.assertEqual((r['基础题'], r['迁移题']), (review['基础题'], review['迁移题']))
                self.assertTrue(d['page'].startswith(r['定位依据']))
                if not r['书中页序']:
                    self.assertIn('未印页码', d['page'])
                else:
                    self.assertIn(f"第 {r['书中页序']} 页", d['page'])
                e = self.positions[g['topic'], d['index']][1]
                urls = [d['reference'], *(a['url'] for a in d['links'])]
                self.assertEqual(len(urls), len(set(urls)))
                self.assertEqual(set(urls), {s for s in (e['reference'], e.get('reader'), r['书影'],
                                                        r['更新书影'], r['整册对应页']) if s})
            for n, p in enumerate(g['places'], 1):
                r = rows[p['pos']]
                code = g['id'] if n == 1 else f"{g['id']}-{n}"
                self.assertEqual((p['volume'], p['grade']), (r['册次'] + ' · ' + r['教材'], int(r['用书年级'])))
                links[key(r)][code] = (leaf(r['配题原件']), p['page'])
        counts, total = Counter(), 0
        for r in self.routes:
            same, other, labels = [], [], []
            for code, (n, page) in links[key(r)].items():
                equal = n == leaf(r['原登记'])
                (same if equal else other).append(code)
                labels.append(f"{code} · {'同页' if equal else '异页'} · {page}")
            self.assertEqual((r['同页题组'], r['异页题组']), ('、'.join(same), '、'.join(other)))
            self.assertEqual(r['同册选练'], '；'.join(labels) or '仅阅读，同年级同册未登记配题')
            if not labels:
                self.assertEqual((r['学科'], r['用书年级']), ('地理', '12'))
            counts[bool(same), bool(other)] += 1
            total += len(labels)
        self.assertEqual(counts, {(True, False): 362, (True, True): 146, (False, True): 159, (False, False): 13})
        self.assertEqual(total, 866)

    def test_answer_separation(self):
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'teacher[./]|<details|"(feedback|correct|accepted|case_sensitive|value|reference|note|tolerance)"\s*:')
        answers, ids = [], set()
        self.assertEqual([g['id'] for g in self.teacher],
                         [f'{prefix}{i:04}' for prefix, n in [('C', 1377), ('G', 831)] for i in range(1, n + 1)])
        for g, s, r in zip(self.teacher, self.student, self.review, strict=True):
            self.assertEqual(s['readings'], [])
            self.assertEqual(s['title'], s['places'][0]['chapter'])
            for k in ('id', 'subject', 'page', 'volume', 'grade', 'topic_grade'):
                self.assertEqual(s[k], g[k])
            for p, public in zip(g['places'], s['places'], strict=True):
                self.assertEqual(public, {k: p[k].split(' · ')[0] if k in ('chapter', 'unit') else p[k]
                                          for k in ('volume', 'grade', 'end', 'page', 'chapter', 'unit')})
            for field, q, item in zip(('基础题', '迁移题'), g['questions'], s['questions'], strict=True):
                src = self.bank[r[field]]
                self.assertEqual((src['topic'], bool(src.get('transfer'))), (g['topic'], field == '迁移题'))
                self.assertEqual(item, {k: q[k] for k in ('type', 'prompt', 'options', 'unit', 'figureHtml') if k in q})
                self.assertEqual(q['id'], src['id'])
                for k in ('prompt', 'type', 'accepted', 'case_sensitive', 'correct', 'options', 'value', 'unit', 'tolerance', 'feedback'):
                    self.assertEqual(q.get(k), src.get(k))
                if src.get('figure'):
                    self.assertEqual(item['figureHtml'], BUILD['BASE']['figure'](src['figure']))
                ids.add(src['id'])
                value = (chr(65 + src['correct']) if src['type'] == 'choice' else
                         src['accepted'][0] if src['type'] == 'text' else f"{src['value']} {src['unit']}")
                answers.append((g['id'], r[field], field[:-1], safe(value), safe(src['feedback'])))
        self.assertEqual(Counter(self.bank[k]['type'] for k in ids), {'choice': 4000, 'number': 370, 'text': 1})
        self.assertEqual(sum(bool(self.bank[k].get('figure')) for k in ids), 99)
        self.assertEqual(answers, [(r['题组'], r['题号'], r['题型'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_standards(self):
        refs, topics, counts = defaultdict(list), defaultdict(list), Counter()
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        for stem in ('chemistry', 'geography'):
            for name, rules in load('standards/' + stem).items():
                for rule in rules:
                    for topic in rule['topics']:
                        topics[topic].append((name, rule))
        for g, r in zip(self.teacher, self.review, strict=True):
            ids = [r['基础题'], r['迁移题']]
            candidates = topics[g['topic']]
            direct = [(name, a) for name, a in candidates if set(ids).intersection(a['questions'])]
            common = sum(set(ids) <= set(a['questions']) for _, a in direct)
            counts['pair' if common else 'single' if direct else 'topic'] += 1
            self.assertEqual(int(r['两题共同对应条款数']), common)
            expected = [(name, a['section'], a.get('reference', ''), '、'.join(map(str, a.get('printed_pages', []))),
                         *(qid if qid in a['questions'] else '' for qid in ids)) for name, a in direct or candidates]
            actual = [(s['课标编号'], s['课标条款'], s['课标原件'], s['课标印刷页'], s['基础题'], s['迁移题'])
                      for s in refs[g['id']] if s['课标编号']]
            self.assertEqual(actual, expected)
            for s, item in zip(g['standards'], refs[g['id']], strict=True):
                self.assertEqual((s['standard'], s['section'], s['reference'], s['printed'], s['kind']),
                                 (item['课标编号'], item['课标条款'], item['课标原件'], item['课标印刷页'], item['课标关联范围']))
                if not item['课标编号']:
                    self.assertEqual((item['课标条款'], item['基础题'], item['迁移题']), ('暂无逐题登记', '', ''))
        self.assertEqual(counts, {'pair': 1666, 'single': 53, 'topic': 489})

    def run_dom(self, script):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to test offline controls')
        payload = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', HARNESS + script], cwd=HERE, input=json.dumps(payload, ensure_ascii=False),
                       text=True, check=True, timeout=90)

    def test_controls(self):
        self.run_dom(DOM)

    def test_cobalt_symbol(self):
        q, = [q for g in self.teacher for q in g['questions'] if q['type'] == 'text']
        self.assertEqual((q['accepted'], q['case_sensitive']), (['Co'], True))
        self.run_dom(COBALT)


HARNESS = r"""
const {JSDOM,VirtualConsole}=require('jsdom'),assert=require('node:assert/strict');
const files=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
function openBook(teacher,hash) {
  const name=teacher?'teacher.html':'index.html';
  const {window:w}=new JSDOM(files[name],{url:'file:///pack/'+name+'#'+hash,runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',err=>{throw err;})});
  const el=id=>w.document.getElementById(id), all=sel=>Array.from(w.document.querySelectorAll(sel));
  const data=JSON.parse(el('data').textContent);
  const fire=(e,t)=>e.dispatchEvent(new w.Event(t));
  function change(id,v){el(id).value=v;fire(el(id),id==='find'?'input':'change')}
  w.eval(files['reader.js']);
  return {w,el,all,data,fire,change};
}
"""

COBALT = r"""
for (const teacher of [true,false]) {
  const {w,el,all,data,fire}=openBook(teacher,'C0159');
  assert.equal(el('code').textContent,'C0159');
  const field=all('fieldset')[0],input=field.querySelector('input[type=text]');
  assert.ok(input && field.textContent.includes('cobalt'));
  assert.equal(input.maxLength,150);
  assert.equal(input.autocapitalize,'none');
  if(teacher){
    for(const [text,state] of [['Co','正确'],[' Co ','正确'],['\u3000Co\t','正确'],['CO','答错'],
             ['co','答错'],['cO','答错'],['Ｃｏ','答错'],['C o','答错'],['C\to','答错'],['  ','未答']]){
      input.value=text;fire(input,'input');assert.equal(el('result').textContent,'');
      el('check').click();assert.equal(field.querySelector('.verdict').textContent,state,text);
      assert.equal(field.querySelector('.key').textContent,'参考答案　Co');
    }
  }else assert.equal(all('details,.key,#check').length,0);
  w.close();
}
"""

DOM = r"""
for(const teacher of [true,false]){
  const {w,el,all,data,fire,change}=openBook(teacher,'G0829');
  const visible=()=>all('#which option').map(o=>o.value);
  const expected=pred=>data.flatMap(g=>{
    const i=g.places.findIndex(p=>pred(p,g));return i<0?[]:[i?g.id+'-'+(i+1):g.id];
  });
  assert.equal(el('code').textContent,'G0829');
  assert.equal(Boolean(el('check')),teacher);
  assert.equal(all('a[href="teacher/routes.csv"]').length,Number(teacher));
  if(teacher){
    const g=data.find(g=>g.id==='G0829');
    assert.equal(el('student').getAttribute('href'),'index.html#G0829');
    assert.ok(g.reference.endsWith('/pdf.pdf#page=55'));
    assert.match(all('#practice a')[0].href,/jks-ai\.bdfz\.net.*#page=55$/);
    assert.ok(all('#readings a').some(a=>a.href===g.reference));
    assert.ok(all('#readings a').some(a=>a.href.endsWith('/image/55.jpg')));
  }else assert.equal(all('a,details,#standards').length,0);
  assert.deepEqual(all('#grade option').map(o=>o.value),['','10','11','12']);
  assert.deepEqual(all('#subject option').map(o=>o.value),['','化学','地理']);
  change('subject','地理');
  assert.deepEqual(visible(),expected((p,g)=>g.subject==='地理'));
  change('grade','12');
  assert.deepEqual(visible(),expected((p,g)=>g.subject==='地理' && p.grade===12));
  change('book',data.at(-1).volume);
  assert.deepEqual(visible(),expected((p,g)=>g.subject==='地理' && p.grade===12 && p.volume===data.at(-1).volume));
  change('subject','化学');
  assert.equal(el('book').value,'');
  assert.deepEqual(visible(),expected((p,g)=>g.subject==='化学' && p.grade===12));
  el('reset').click();assert.equal(visible().length,2208);
  change('find','卷末独立图版');
  assert.equal(visible().length,6);
  assert.match(el('practice').textContent,/未印页码/);
  change('find','印刷0');assert.equal(visible().length,0);assert.ok(el('print').disabled);
  for(const [prefix,label,suffix] of [['印刷','印刷第','页'],['PDF','PDF 第','页'],['图','国家平台第','图']]){
    const n=data.flatMap(g=>g.places).find(p=>p.page.includes(label)).page.split(label)[1].trim().split(' ')[0];
    change('find',prefix+n);
    assert.deepEqual(visible(),expected(p=>p.page.includes(label+' '+n+' '+suffix)));
  }
  const twin=data.find(g=>g.places.length===2 && g.questions[0].type==='choice');
  change('find','#'+twin.id+'-2');
  assert.equal(el('which').value,twin.id+'-2');
  all('fieldset input')[0].click();
  el('switch').querySelector('button').click();
  assert.equal(w.location.hash,'#'+twin.id);assert.ok(all('fieldset input')[0].checked);
  el('reset').click();el('next').click();assert.equal(w.location.hash,'#C0002');
  el('prev').click();assert.equal(w.location.hash,'#C0001');
  const examples=[data[0],data.at(-1),data.find(g=>g.topic_grade<10),data.find(g=>g.topic_grade>g.grade),
    data.find(g=>g.questions.some(q=>q.figureHtml)),data.find(g=>g.questions.some(q=>q.type==='number')),
    ...data.filter(g=>['C0796','C0797'].includes(g.id))];
  for(const g of examples){
    change('find','#'+g.id);
    assert.equal(el('code').textContent,g.id);
    const fields=all('fieldset');
    assert.equal(fields.length,2);
    if(g.topic_grade<10)assert.match(el('origin').textContent,/初高中衔接/);
    if(g.topic_grade>g.grade)assert.match(el('origin').textContent,/知识点主年级高于用书年级/);
    if(teacher){
      assert.equal(el('student').getAttribute('href'),'index.html#'+g.id);
      assert.deepEqual(all('#practice a,#readings a').map(a=>a.getAttribute('href')).sort(),
                       [g.reference,...g.readings[0].links.map(l=>l.url)].sort());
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
        input.value='xyz';fire(input,'input');
        assert.equal(el('result').textContent,'');el('check').click();assert.match(el('result').textContent,/答错 1/);
      }
    }else assert.equal(el('result').textContent,'');
    el('clear').click();assert.equal(all('fieldset input:checked').length,0);
  }
  let printed=0;w.print=()=>{printed++};el('print').click();assert.equal(printed,1);
  w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
