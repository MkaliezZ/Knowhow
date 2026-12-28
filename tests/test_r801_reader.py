"""Check the biology reader against book and subject records and exercise both roles."""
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
from test_r800_reader import HARNESS, safe

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R801'
BUILD = run_path(str(HERE / 'build.py'))


def load(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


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
        for name in ('curriculum', 'subjects/biology'):
            data = load(name)
            cls.bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
            for t in data['topics']:
                if t['subject'] == '生物':
                    for i, e in enumerate(t.get('editions', [])):
                        cls.positions[t['id'], str(i)] = (t, e)

    def test_answer_separation(self):
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'teacher[./]|<details|"(feedback|correct|accepted|case_sensitive|value|reference|note|tolerance)"\s*:')
        answers, ids = [], set()
        self.assertEqual([g['id'] for g in self.teacher],
                         [f'S{i:04}' for i in range(1, 880)])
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
                value = (chr(65 + src['correct']) if src['type'] == 'choice' else f"{src['value']} {src['unit']}")
                answers.append((g['id'], r[field], field[:-1], safe(value), safe(src['feedback'])))
        self.assertEqual(Counter(self.bank[k]['type'] for k in ids), {'choice': 1659, 'number': 92})
        self.assertEqual(sum(bool(self.bank[k].get('figure')) for k in ids), 30)
        self.assertEqual(answers, [(r['题组'], r['题号'], r['题型'], r['答案'], r['解析'])
                                   for r in table(self.files['teacher/answers.csv'])])

    def test_standards(self):
        refs, topics, counts = defaultdict(list), defaultdict(list), Counter()
        for r in table(self.files['standards.csv']):
            refs[r['题组']].append(r)
        self.assertEqual(list(refs), [g['id'] for g in self.teacher])
        for stem in ('biology',):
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
        self.assertEqual(counts, {'pair': 613, 'single': 40, 'topic': 226})

    def run_dom(self, script):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to test offline controls')
        payload = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js', 'teacher/reading.html')}
        subprocess.run([node, '-e', HARNESS + script], cwd=HERE, input=json.dumps(payload, ensure_ascii=False),
                       text=True, check=True, timeout=90)

    def test_reading_routes(self):
        for name, data in self.files.items():
            if name.endswith('.csv') and name != 'teacher/answers.csv':
                self.assertEqual(data, (HERE / Path(name).name).read_bytes(), name)
        pages = load('textbooks/biology-senior-pages')
        scope = {k for k, (t, e) in self.positions.items() if e.get('grade', t['grade']) >= 10
                 and e.get('reference') in pages}
        self.assertEqual((len(scope), len(self.rows), len(self.routes)), (1192, 918, 274))
        by_book, links = defaultdict(dict), {}
        for group in self.teacher:
            for i, place in enumerate(group['places'], 1):
                code = group['id'] if i == 1 else f"{group['id']}-{i}"
                ref = group['readings'][place['pos']]['reference']
                book = (group['topic'], place['volume'], place['grade'])
                by_book[book][code] = pages[ref]['printed']
        for r in self.rows + self.routes:
            key = r['知识点编号'], r['登记索引']
            scope.remove(key)
            t, e = self.positions[key]
            grade = e.get('grade', t['grade'])
            ref = e['reference']
            page = pages[ref]
            self.assertEqual((r['教材'], r['册次'], int(r['用书年级']), r['原页说明']),
                             (e['name'], e['volume'], grade, e['location']))
            self.assertEqual((int(r['书中页序']), int(r['PDF 页']), r['整册对应页']),
                             (page['printed'], page['pdf'], page['url']))
            if '配题原件' in r:
                self.assertEqual((r['配题原件'], [r['基础题'], r['迁移题']]), (ref, e['diagnostic_questions']))
            else:
                self.assertFalse(e.get('diagnostic_questions'))
                self.assertEqual(r['原登记'], ref)
                links['/'.join(key)] = by_book[t['id'], e['volume'] + ' · ' + e['name'], grade]
        self.assertFalse(scope)
        self.assertEqual(sum(not v for v in links.values()), 2)
        self.assertEqual(sum(map(len, links.values())), 340)
        doc = self.files['teacher/reading.html'].decode()
        cards = dict(re.findall(r'data-key="([^"]+)">(.*?)</article>', doc, re.S))
        self.assertEqual(cards.keys(), links.keys())
        spans = defaultdict(list)
        for s in table(self.files['teacher/spans.csv']):
            spans[s['知识点编号'] + '/' + s['登记索引']].append(s)
        self.assertEqual(spans.keys(), links.keys())
        self.assertEqual(sum(map(len, spans.values())), 522)
        for k, card in cards.items():
            rows = spans[k]
            ref = self.positions[tuple(k.split('/'))][1]['reference']
            start = pages[ref]
            pnums = [int(s['书中页序']) for s in rows]
            expected = {}
            for code, num in links[k].items():
                expected[code] = ('本段' if num in pnums else '另页') + f'第 {num} 页'
            found = re.findall(r'href="../teacher.html#([^"]+)">[^·]+· ([^<]+)</a>', card)
            self.assertCountEqual(found, expected.items())
            self.assertEqual(re.findall(r'href="(https://[^"]+)"', card),
                             [s[h] for s in rows for h in ('整册对应页', '书影')])
            for num, s in zip(pnums, rows, strict=True):
                leaf = start['pdf'] + num - start['printed']
                uid = start['url'].split('#')[0].split('/')[-1]
                self.assertEqual(s['整册对应页'], f'https://jks-ai.bdfz.net/pdf/{uid}#page={leaf}')
                self.assertIn('/' + uid + '.t/', s['书影'])
                self.assertTrue(s['书影'].endswith(f'/image/{leaf}.jpg'))
                self.assertEqual(s['本页题组'], '、'.join(c for c, n in links[k].items() if n == num))

    def test_controls(self):
        self.run_dom(DOM)


DOM = r"""
for(const teacher of [true,false]){
  const {w,el,all,data,change}=openBook(teacher,'S0771');
  assert.equal(el('code').textContent,'S0771');
  assert.equal(Boolean(el('check')),teacher);
  assert.equal(all('a[href="teacher/reading.html"]').length,Number(teacher));
  assert.deepEqual(all('#grade option').map(o=>o.value),['','10','11','12']);
  for (const n of [10,11,12]){
    change('grade',String(n));
    const expected=data.flatMap(g=>{
      const i=g.places.findIndex(p=>p.grade===n);
      return i<0?[]:[i?g.id+'-'+(i+1):g.id];
    });
    assert.deepEqual(all('#which option').map(o=>o.value),expected);
    const books=new Set(data.flatMap(g=>g.places.filter(p=>p.grade===n).map(p=>p.volume)));
    assert.deepEqual(new Set(all('#book option').slice(1).map(o=>o.value)),books);
  }
  w.close();
}
const {window:w}=new JSDOM(files['teacher/reading.html'],{runScripts:'outside-only'});
const d=w.document;
w.eval(d.querySelector('script').textContent);
const visible=()=>Array.from(d.querySelectorAll('article:not([hidden])'));
assert.equal(visible().length,274);
for(const [mode,n] of Object.entries({单页:78,连续:187,跳页:9})){
  const m=d.querySelector('#mode');m.value=mode;m.dispatchEvent(new w.Event('change'));
  assert.equal(visible().length,n);
}
const q=d.querySelector('#query');q.value='ｓ ００９９';q.dispatchEvent(new w.Event('input'));
assert.equal(visible().length,1);
const card=visible()[0];
assert.deepEqual(Array.from(card.querySelectorAll('a[href*="#page="]'),a=>a.hash),['#page=56','#page=57','#page=110']);
assert.match(card.querySelector('footer').textContent,/S0099 · 另页第 92 页/);
w.close();
"""
