"""Exercise R799 on both sides of the junior/senior divide and check its reading routes."""
from collections import Counter, defaultdict
from html import escape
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
HERE = ROOT / 'handoff/R799'
BUILD = run_path(str(HERE / 'build.py'))


def load(name):
    return json.loads((ROOT / 'content' / name).read_bytes())


def leaf(ref):
    return int(re.search(r'(?:#page=|/image/)(\d+)', ref)[1])


def book(row):
    return tuple(row[k] for k in ('知识点编号', '教材', '册次', '用书年级'))


class SeniorPhysicsReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(BUILD['PACK']) as z:
            cls.files = {k: z.read(k) for k in z.namelist()}
            if len(cls.files) != len(z.namelist()):
                raise ValueError('Duplicate ZIP paths')
        cls.teacher, cls.student = (embedded(cls.files[n]) for n in ('teacher.html', 'index.html'))
        cls.rows, cls.routes, cls.review = (table(cls.files[n]) for n in
                                           ('readings.csv', 'teacher/routes.csv', 'review.csv'))
        cls.bank, cls.positions = {}, {}
        for filename in ('curriculum.json', 'subjects/physics.json'):
            data = load(filename)
            cls.bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
            for t in data['topics']:
                if t['subject'] != '物理':
                    continue
                for i, e in enumerate(t.get('editions', [])):
                    ref = e['reference']
                    grade = e.get('grade', e.get('grade_range', [t['grade']])[0])
                    if grade >= 10 and ('/transcode/image/' in ref or ref.startswith('https://jks-ai.bdfz.net/pdf/')):
                        cls.positions[t['id'], i] = (e, t, grade)

    def test_zip(self):
        expected = {'index.html', 'teacher.html', 'reader.css', 'reader.js', 'readings.csv', 'standards.csv',
                    'teacher/plates.csv', 'plates.html', 'teacher/plates.html',
                    'review.csv', 'teacher/answers.csv', 'teacher/books.csv', 'teacher/folios.csv', 'teacher/routes.csv'}
        fresh = BUILD['documents']()
        self.assertEqual(set(self.files), expected)
        self.assertEqual(set(fresh), expected)
        for key in expected:
            self.assertTrue(self.files[key] == fresh[key], key)
            if key.endswith('.csv') and key != 'teacher/answers.csv':
                self.assertTrue(self.files[key] == (HERE / Path(key).name).read_bytes(), key)
        for side in ('index.html', 'teacher.html'):
            self.assertIn('高中物理原页选练 · Knowhow R799', self.files[side].decode())
            self.assertNotRegex(self.files[side].decode(), r'第 0 页|R794|P0001')

    def test_chemistry_worksheets(self):
        questions = {q['id']: q for path in ('subjects/chemistry.json', 'curriculum.json')
                     for q in load(path)['questions'] if q['topic'].startswith('chemistry.')}
        sources = table(self.files['teacher/plates.csv'])
        self.assertEqual(len(sources), 6)
        self.assertEqual(len({row['原登记'] for row in sources}), 5)
        for teacher, path in ((False, 'plates.html'), (True, 'teacher/plates.html')):
            html = self.files[path].decode()
            self.assertNotIn('<script', html)
            self.assertEqual(html.count('参考答案'), 12 if teacher else 0)
            self.assertEqual(html.count('<a href='), 12 if teacher else 0)
            self.assertEqual(html.count('<ol '), 10)
            for r in sources:
                part = html.split(f'<section id="{r["编号"]}">')[1].split('</section>')[0]
                if teacher:
                    for link in ('原登记', '平台书影'):
                        self.assertIn(f'href="{escape(r[link])}"', part)
                for key in ('基础题', '迁移题'):
                    q = questions[r[key]]
                    self.assertIn(escape(q['prompt']), part)
                    self.assertEqual(escape(q['feedback']) in part, teacher)
                    if teacher:
                        answer = chr(q['correct'] + 65) if 'correct' in q else f'{q["value"]:g}' + q['unit']
                        self.assertIn('参考答案　' + escape(answer) + '</b>　' + escape(q['feedback']), part)

    def test_book_positions_and_origins(self):
        pages = load('textbooks/physics-senior-pages.json')
        remaining = dict(self.positions)
        self.assertEqual(len(remaining), 2423)
        self.assertEqual(set(pages), {e['reference'] for e, *_ in remaining.values()})
        self.assertEqual(len(pages), 1838)
        self.assertEqual(Counter(r['用书年级'] for r in self.rows), {'10': 886, '11': 568, '12': 336})
        self.assertEqual(sum(int(r['知识点主年级']) < 10 for r in self.rows), 106)
        self.assertEqual(sum(int(r['知识点主年级']) > int(r['用书年级']) for r in self.rows), 35)
        for r in self.rows + self.routes:
            key = r['知识点编号'], int(r['登记索引'])
            e, t, grade = remaining.pop(key)
            self.assertEqual(book(r), (t['id'], e['name'], e['volume'], str(grade)))
            self.assertEqual((r['知识点'], r['知识点主年级'], r['单元'], r['章节'], r['原页说明']),
                             (t['title'], str(t['grade']), e['unit'], e['chapter'], e['location']))
            ref = e['reference']
            p = pages[ref]
            scan = ref if '/image/' in ref else p.get('scan') or ''
            self.assertEqual((r['书中页序'], r['PDF 页'], r['国家平台图号'], r['核对说明']),
                             (str(p['printed']), str(p['pdf'] or ''), Path(scan).stem, p.get('note') or ''))
            if e.get('diagnostic_questions'):
                self.assertEqual([r['基础题'], r['迁移题']], e['diagnostic_questions'])
                self.assertEqual((r['配题原件'], r['书影'], r['整册对应页'], r['更新书影']),
                                 (ref, scan, p['url'] or '', (p.get('scan') or '') if p.get('scan') != scan else ''))
            else:
                self.assertEqual(r['原登记'], ref)
                self.assertEqual(r['补充书影'], p.get('scan') or '')
                self.assertEqual(r['登记类型'], '节起页' if '页起' in e['location'] else '正文')
        self.assertFalse(remaining)
        intro = [r for r in self.rows if r['定位依据'] == '绪论']
        self.assertEqual([(int(r['国家平台图号']), int(r['书中页序'])) for r in intro],
                         [(n + 3, n) for n in range(1, 7)])
        self.assertTrue(all('b10989ae' in r['配题原件'] and r['核对说明'].startswith('绪论单独编页') for r in intro))
        opening, = [r for r in self.rows if 'b10989ae' in r['配题原件'] and r['国家平台图号'] == '14']
        self.assertEqual((opening['书中页序'], opening['定位依据']), ('1', '目录与重号'))
        self.assertIn('页脚实印 3', opening['核对说明'])
        for prefix, number, actual in [('2de54e', 114, 109), ('2ee7d7', 103, 98),
                                       ('2109c2', 132, 127), ('427544', 56, 47)]:
            row, = [r for r in self.routes if '/pdf/' + prefix in r['原登记'] and leaf(r['原登记']) == number]
            self.assertEqual(int(row['书中页序']), actual)
            self.assertIn(str(actual), row['原页说明'])

    def test_h1419_hardware_editions(self):
        group, = [g for g in self.teacher if any('related' in d for d in g['readings'])]
        self.assertEqual((group['id'], group['page']), ('H1419', '印刷第 35 页 · 国家平台第 42 图'))
        entry, = group['readings']
        self.assertTrue(entry['reference'].endswith('/1772437672806/transcode/image/42.jpg'))
        route, = [r for r in self.routes if 'a7c6605b' in r['原登记']]
        self.assertEqual((route['同页题组'], route['异页题组']), ('', 'H1419'))
        self.assertIn('选择性必修6《开源硬件项目设计》', entry['reason'])
        related = entry['related']
        self.assertEqual(related['page'], '印刷第 4 页 · 国家平台第 11 图')
        self.assertIn('许可证', related['note'])
        self.assertEqual(related['note'] + entry['reason'], route['核对说明'])
        folio, = [r for r in table(self.files['teacher/folios.csv']) if r['原登记'] == route['原登记']]
        for label, field, stamp in [('原登记', 'original', '1688378216553'), ('补充书影', 'updated', '1772437672806')]:
            self.assertTrue(route[label].endswith(f'/{stamp}/transcode/image/11.jpg'))
            self.assertEqual(related[field], route[label])
            self.assertEqual(folio[label], route[label])

    def test_same_book_practice(self):
        self.assertEqual(len(self.routes), 633)
        self.assertEqual(sum(r['登记类型'] == '节起页' for r in self.routes), 371)
        self.assertEqual(len(self.rows), 1790)
        self.assertEqual(len({(r['教材'], r['册次'], r['用书年级']) for r in self.rows}), 41)
        self.assertEqual([g['id'] for g in self.teacher], [f'H{n:04}' for n in range(1, 1735)])
        lookup, by_group = defaultdict(dict), defaultdict(list)
        for r in self.rows:
            by_group[r['题组']].append(r)
        for g, review in zip(self.teacher, self.review, strict=True):
            entries = by_group[g['id']]
            first, = [r for r in entries if r['是否主入口'] == '是']
            self.assertEqual((g['id'], g['reference'], g['page'], len(entries)),
                             (review['题组'], first['配题原件'], review['配题页'], int(review['阅读入口数'])))
            self.assertEqual({(r['基础题'], r['迁移题']) for r in entries}, {(review['基础题'], review['迁移题'])})
            for r, d in zip(entries, g['readings'], strict=True):
                self.assertEqual((d['index'], d['reference'], d['note'], d['reason'], d['heading']),
                                 (int(r['登记索引']), r['配题原件'], r['原页说明'], r['核对说明'], r['章节']))
                self.assertTrue(d['page'].startswith(f"{r['定位依据']}第 {r['书中页序']} 页"))
                e = self.positions[g['topic'], d['index']][0]
                urls = [d['reference'], *(a['url'] for a in d['links'])]
                self.assertEqual(len(urls), len(set(urls)))
                self.assertEqual(set(urls), {s for s in (e['reference'], e.get('reader'), r['书影'],
                                                        r['更新书影'], r['整册对应页']) if s})
            self.assertEqual({g['readings'][p['pos']]['reference'] for p in g['places']},
                             {r['配题原件'] for r in entries})
            for idx, place in enumerate(g['places'], 1):
                r = entries[place['pos']]
                token = g['id'] if idx == 1 else f"{g['id']}-{idx}"
                self.assertEqual((place['volume'], place['grade']), (r['册次'] + ' · ' + r['教材'], int(r['用书年级'])))
                lookup[book(r)][token] = (leaf(r['配题原件']), place['page'])
        paths, counts = 0, Counter()
        for r in self.routes:
            self.assertTrue(lookup[book(r)])
            same, other, text = [], [], []
            for token, (n, page) in lookup[book(r)].items():
                is_same = n == leaf(r['原登记'])
                (same if is_same else other).append(token)
                text.append(f"{token} · {'同页' if is_same else '异页'} · {page}")
            self.assertEqual((r['同页题组'], r['异页题组'], r['同册选练']), ('、'.join(same), '、'.join(other), '；'.join(text)))
            counts[bool(same), bool(other)] += 1
            paths += len(text)
        self.assertEqual(counts, {(True, False): 173, (True, True): 121, (False, True): 339})
        self.assertEqual(paths, 904)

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
                                ("'" if src['feedback'].lstrip().startswith(('=', '+', '-', '@')) else '') + src['feedback']))
        self.assertEqual(len(ids), 3397)
        self.assertEqual(sum(self.bank[q]['type'] == 'number' for q in ids), 632)
        self.assertEqual(sum(bool(self.bank[q].get('figure')) for q in ids), 95)
        self.assertEqual(kinds, {'choice': 2821, 'number': 647, 'figures': 98})
        self.assertEqual(answers, [(r['题组'], r['题号'], r['题型'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_standards(self):
        refs, by_topic, coverage = defaultdict(list), defaultdict(list), Counter()
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        for source, rules in load('standards/physics.json').items():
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
        self.assertEqual(coverage, {'pair': 1334, 'part': 35, 'topic': 365})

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
  assert.deepEqual(all('#grade option').map(o=>o.value),['','10','11','12']);
  assert.equal(el('which').value,twin.id+'-2');
  assert.equal(Boolean(el('check')),teacher);
  assert.equal(all('a[href="teacher/routes.csv"]').length,Number(teacher));
  if(teacher)assert.equal(el('student').getAttribute('href'),'index.html#'+twin.id+'-2');
  all('fieldset input')[0].click();
  el('switch').querySelector('button').click();
  assert.equal(w.location.hash,'#'+twin.id);
  assert.ok(all('fieldset input')[0].checked);
  change('grade','10');
  assert.deepEqual(visible(),expected(p=>p.grade===10));
  const book=el('book');
  change('book',data[0].volume);
  assert.deepEqual(visible(),expected(p=>p.grade===10 && p.volume===data[0].volume));
  change('find','PDF99999');
  assert.ok(el('lesson').hidden && el('which').disabled && el('print').disabled && !el('empty').hidden);
  el('reset').click();
  assert.equal(visible().length,1734);
  for(const [prefix,label,suffix] of [['印刷','印刷第','页'],['PDF','PDF 第','页'],['图','国家平台第','图']]){
    const match=data.flatMap(g=>g.places).map(p=>p.page).find(v=>v.includes(label));
    assert.ok(match,label);
    const n=match.split(label)[1].trim().split(' ')[0];
    change('find',prefix+n);
    assert.deepEqual(visible(),expected(p=>p.page.includes(label+' '+n+' '+suffix)));
  }
  change('find','印刷0');assert.equal(visible().length,0);
  change('find',teacher?'选择性必修6《开源硬件项目设计》':'#H1419');
  assert.deepEqual(visible(),['H1419']);
  assert.match(el('practice').textContent,/印刷第 35 页/);
  if(teacher){
    const related=data.find(g=>g.id==='H1419').readings[0].related;
    assert.match(el('readings').textContent,/选择性必修6/);
    assert.match(el('companion').textContent,/同册异页阅读.*印刷第 4 页.*许可证/);
    assert.deepEqual(all('#companion a').map(a=>a.getAttribute('href')),[related.original,related.updated]);
  }else assert.equal(el('companion'),null);
  change('find','绪论1');
  assert.equal(el('companion'),null);
  assert.deepEqual(visible(),expected(p=>p.page.startsWith('绪论第 1 页')));
  assert.equal(visible().length,1);
  change('book',el('volume').textContent.replace(' · 物理',''));
  change('find','印刷1');
  assert.equal(visible().length,0);
  change('find','目录1');
  assert.equal(visible().length,1);
  assert.match(el('practice').textContent,/页脚实印 3/);
  el('reset').click();
  el('next').click();assert.equal(w.location.hash,'#H0002');
  el('prev').click();assert.equal(w.location.hash,'#H0001');
  const examples=[data[0],data.at(-1),data.find(g=>g.topic_grade<10),data.find(g=>g.topic_grade>g.grade),data.find(g=>g.questions.some(q=>q.figureHtml)),
                  data.find(g=>g.questions.some(q=>q.type==='number'))];
  for(const g of examples){
    change('find','#'+g.id);
    assert.equal(el('code').textContent,g.id);
    const fields=all('fieldset');
    assert.equal(fields.length,2);
    if(g.topic_grade<10)assert.match(el('origin').textContent,/初高中衔接/);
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
