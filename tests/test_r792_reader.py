"""Exercise both lanes of the R792 offline reader against the independent source lists."""
from collections import Counter
import csv
from io import StringIO
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R792'
BUILD = run_path(str(HERE / 'build.py'))
SHARED = {'V150', 'V154', 'V155', 'V156', 'V171'}


def rows(data):
    return list(csv.DictReader(StringIO(data.decode('utf-8-sig'))))


def payload(data):
    return json.loads(data.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0])


class ScienceReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R792-handoff.zip') as archive:
            cls.files = {n: archive.read(n) for n in archive.namelist()}
            if len(cls.files) != len(archive.namelist()):
                raise ValueError('Duplicate archive path')
        cls.books = rows((HERE.parent / 'R791/grade-pages.csv').read_bytes())
        cls.pages = json.loads((HERE / 'pages.json').read_bytes())
        cls.teacher = payload(cls.files['teacher.html'])
        cls.student = payload(cls.files['index.html'])

    def test_reproducible_files_and_counts(self):
        self.assertEqual(set(self.files), {'index.html', 'teacher.html', 'reader.css', 'reader.js',
                                          'review.csv', 'standards.csv', 'readings.csv', 'teacher/answers.csv',
                                          'teacher/pages.json', 'teacher/grade-pages.csv',
                                          'teacher/tide.md', 'teacher/tide.json', 'teacher/water.md', 'teacher/water.json'})
        self.assertEqual(self.files, BUILD['documents']())
        for path in ('review.csv', 'readings.csv', 'standards.csv', 'teacher/pages.json', 'teacher/grade-pages.csv',
                     'teacher/tide.md', 'teacher/tide.json', 'teacher/water.md', 'teacher/water.json'):
            base = HERE.parent / 'R791' if path.endswith('grade-pages.csv') else HERE
            self.assertEqual(self.files[path], (base / Path(path).name).read_bytes())
        expected = [f'V{i}' for i in range(147, 178)]
        self.assertEqual([p['id'] for p in self.pages], expected)
        self.assertEqual([b['题组'] for b in self.books], expected)
        order = [k + suffix for k in expected for suffix in ([''] if k in SHARED else ['', 'B'])]
        for groups in (self.teacher, self.student):
            self.assertEqual([g['id'] for g in groups], order)
            self.assertEqual({g['id'] for g in groups if len(g['readings']) == 2}, SHARED)
            self.assertEqual([g['id'] for g in groups if g['grade'] != g['topic_grade']], ['V157', 'V158'])
        self.assertEqual([r['题组'] for r in rows(self.files['review.csv'])], order)
        self.assertEqual(Counter(r['入口'] for r in rows(self.files['readings.csv'])), {'课标': 31, '教材': 31})
        answers = rows(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 114)
        counts = Counter(a['题号'] for a in answers)
        self.assertEqual(len(counts), 113)
        self.assertEqual({k for k, count in counts.items() if count == 2},
                         {'science.plan-one-small-science-task-with-a-teacher.z-stage-goal-02'})

    def test_independent_book_pages_and_curriculum_pages(self):
        teacher = {g['id']: g for g in self.teacher}
        registry = rows(self.files['readings.csv'])
        for page, book in zip(self.pages, self.books, strict=True):
            code = page['id']
            ids = [book['基础题'], book['迁移题']]
            shared = page['questions'] == ids
            self.assertEqual(shared, code in SHARED)
            a, b = teacher[code], teacher[code if shared else code + 'B']
            self.assertEqual([q['id'] for q in a['questions']], page['questions'])
            self.assertEqual([q['id'] for q in b['questions']], ids)
            self.assertEqual((a['grade'], b['grade'], b['topic_grade']),
                             (page['grade'], int(book['年级']), page['topic_grade']))
            self.assertEqual(a['topic'], b['topic'])
            self.assertEqual(a['standards'][0]['section'], page['section'])
            self.assertEqual(b['standards'][0]['section'], book['课标条款'])
            pa, pb = a['readings'][0], b['readings'][-1]
            self.assertEqual((pa['page'], pa['reference'], pa['note'], pa['reason']),
                             (f"课标印刷第 {page['printed']} 页", page['reference'], page['anchor'], page['reason']))
            self.assertEqual((pb['printed'], pb['pdf'], pb['image'], pb['platform'], pb['reference']),
                             tuple(book[k] for k in ['印刷页', 'PDF页', '平台图号', '平台书影', '整册对应页']))
            for leaf in book['PDF页'].split('、'):
                self.assertIn(f'PDF 第 {leaf} 页', pb['page'])
            for printed in book['印刷页'].split('、'):
                self.assertIn(f'第 {printed} 页', pb['page'])
            ra, rb = [r for r in registry if r['原登记号'] == code]
            self.assertEqual((ra['题组'], ra['原件'], ra['原件SHA-256'], ra['PDF页'], ra['平台图号']),
                             (code, page['reference'], page['sha256'], '', ''))
            self.assertEqual((rb['题组'], rb['原件'], rb['原件SHA-256'], rb['平台书影']),
                             (b['id'], book['整册对应页'], book['整册SHA-256'], book['平台书影']))
        rules = json.loads((ROOT / 'content/standards/science.json').read_bytes())['moe-science-2025']
        index = {r['section']: r for r in rules}
        csv_rules = rows(self.files['standards.csv'])
        self.assertEqual(Counter(r['课标关联范围'] for r in csv_rules),
                         {'教学参照': 2, '课标题组': 24, '教材题组': 26, '两处共用': 5, '同页另条': 2})
        for row in csv_rules:
            g = teacher[row['题组']]
            rule = index[row['课标条款']]
            self.assertEqual(rule['reference'], row['课标原件'])
            self.assertEqual(rule['printed_pages'], [int(row['课标印刷页'])])
            self.assertIn((row['课标关联范围'], row['课标条款']),
                          [(s['kind'], s['section']) for s in g['standards']])
            ids = [q['id'] for q in g['questions']]
            if g['id'] in ('V157', 'V158'):
                self.assertEqual((row['课标关联范围'], row['基础题'], row['迁移题']), ('教学参照', '', ''))
                self.assertFalse(set(ids).intersection(rule['questions']))
                self.assertTrue(rule['section'].startswith('第四学段'))
            else:
                self.assertEqual(ids, [row['基础题'], row['迁移题']])
                self.assertIn(g['topic'], rule['topics'])
                self.assertTrue(set(ids) <= set(rule['questions']))

    def test_answers_and_student_isolation(self):
        data = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        bank = {q['id']: q for q in data['questions']}
        answers = iter(rows(self.files['teacher/answers.csv']))
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'https?://|teacher[./]|<details|science\.|"(?:correct|reference|feedback|hint|value|note|reason)"')
        self.assertEqual([g['id'] for g in self.student if any(q.get('figureHtml') for q in g['questions'])],
                         ['V151', 'V158B', 'V170'])
        for s, t, meta in zip(self.student, self.teacher, rows(self.files['review.csv']), strict=True):
            self.assertEqual(s['title'], t['student_title'])
            self.assertEqual([q['id'] for q in t['questions']], [meta['基础题'], meta['迁移题']])
            for a, b in zip(s['readings'], t['readings'], strict=True):
                self.assertEqual(a, dict(scope='direct', chapter=b['volume'], previous='', page=b['page']))
            for user, master in zip(s['questions'], t['questions'], strict=True):
                q = bank[master['id']]
                self.assertEqual(q['topic'], t['topic'])
                fields = {k: q[k] for k in ('type', 'prompt', 'options')}
                if q.get('figure'):
                    fields['figureHtml'] = BUILD['BASE']['figure'](q['figure'])
                self.assertEqual(user, fields)
                self.assertEqual(master, dict(fields, id=q['id'], correct=q['correct'], feedback=q['feedback']))
                self.assertEqual(next(answers), {'题组': t['id'], '题号': q['id'], '答案': 'ABCD'[q['correct']],
                                                 '题型': '迁移' if q.get('transfer') else '基础', '解析': q['feedback']})

    def test_filters_navigation_print_and_grading(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install Node.js and jsdom to exercise local HTML')
        data = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', JS], input=json.dumps(data, ensure_ascii=False), text=True,
                       check=True, timeout=45, cwd=HERE)


JS = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict');
const pack=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for (const teacher of [false,true]) {
  const file=teacher?'teacher.html':'index.html';
  const w=new JSDOM(pack[file], {url:'file:///science/'+file+'#V157',runScripts:'outside-only'}).window;
  const get=id=>w.document.getElementById(id), all=s=>Array.from(w.document.querySelectorAll(s));
  const rows=JSON.parse(get('data').textContent);
  const visible=()=>all('#which option').map(o=>o.value);
  const set=(id,value)=>{get(id).value=value;get(id).dispatchEvent(new w.Event(id==='find'?'input':'change'))};
  w.eval(pack['reader.js']);
  assert.equal(get('code').textContent,'V157');assert.equal(visible().length,57);
  for(const lane of ['standard','book']) {
    set('source',lane);const ids=visible();assert.equal(ids.length,31);
    const seen=[];
    for(const opt of all('#book option').slice(1)){set('book',opt.value);seen.push(...visible());}
    assert.deepEqual(seen.sort(),ids.sort());get('reset').click();
  }
  set('source','standard');set('find','八年级');assert.deepEqual(visible(),['V157','V158']);
  get('peer').click();assert.equal(get('code').textContent,'V157B');assert.equal(get('source').value,'');
  assert.equal(w.location.hash,'#V157B');assert(get('grades').textContent.includes('六年级'));
  for(const [query,code] of [['课标44','V157'],['教材63','V157B'],['国家平台第17图','V147B'],
                            ['教材37','V171'],['PDF40','V171'],['PDF41','V171'],['课标67','V171']]){
    set('find',query);assert(visible().includes(code),query+' '+code);
  }
  set('find','V171');assert.equal(get('peer'),null);assert(get('readings').textContent.includes('共用'));
  set('find','V152');assert.deepEqual(visible(),['V152']);
  all('input[name=q0]')[0].click();all('input[name=q1]')[1].click();get('peer').click();
  assert.equal(get('code').textContent,'V152B');assert(!all('input[name=q0]')[0].checked);
  assert(all('input[name=q1]')[1].checked);get('clear').click();get('peer').click();
  assert(!all('input[name=q1]')[1].checked);assert(all('input[name=q0]')[0].checked);
  get('clear').click();get('reset').click();
  w.print=()=>{w.onbeforeprint();assert.equal(all('details[open]').length,teacher?2:0);w.onafterprint();};
  for(const row of rows) {
    set('which',row.id);assert.equal(all('fieldset').length,2);
    assert.equal(all('figure svg').length,row.questions.filter(q=>q.figureHtml).length);
    assert.equal(!!get('peer'),row.readings.length===1);
    get('print').click();assert.equal(all('details[open]').length,0);
    if(!teacher){assert.equal(all('a,details,#check,#standards').length,0);continue;}
    assert.equal(get('student').getAttribute('href'),'index.html#'+row.id);
    const urls=all('aside a').map(a=>a.href);
    for(const r of row.readings){
      assert(urls.includes(r.reference));if(r.platform)assert(urls.includes(r.platform));
    }
    get('check').click();assert(get('result').textContent.endsWith('未答 2'));
    row.questions.forEach((q,i)=>all('input[name=q'+i+']')[q.correct].click());
    get('check').click();assert(get('result').textContent.startsWith('答对 2'));
    get('clear').click();assert.equal(all('.verdict,input:checked,details[open]').length,0);
  }
  w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
