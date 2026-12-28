"""Check the grade-matched science pack independently from R790's main workbook."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R790'
BUILD = run_path(str(HERE / 'science.py'))


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


def records(page):
    return json.loads(page.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0])


class ScienceReader(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R790-science.zip') as z:
            cls.files = {n: z.read(n) for n in z.namelist()}
            if len(cls.files) != len(z.namelist()):
                raise ValueError('Repeated ZIP paths')
        cls.teacher = records(cls.files['teacher.html'])
        cls.student = records(cls.files['index.html'])
        cls.rows = table(cls.files['grades.csv'])

    def test_independent_build_and_grade_coverage(self):
        self.assertEqual(self.files.keys(), {'index.html', 'teacher.html', 'reader.js', 'reader.css',
                                             'grades.csv', 'teacher/answers.csv', 'teacher/grade-sources.csv'})
        self.assertEqual(self.files['teacher/grade-sources.csv'], (HERE / 'grade-sources.csv').read_bytes())
        self.assertEqual(self.files, BUILD['documents']())
        self.assertEqual(self.files['grades.csv'], (HERE / 'grades.csv').read_bytes())
        self.assertEqual([r['id'] for r in self.rows], [f'V{i}' for i in range(147, 178)])
        self.assertEqual(Counter(g['grade'] for g in self.teacher), {1: 1, 2: 9, 3: 1, 4: 11, 5: 4, 6: 5})
        self.assertEqual(Counter(r['format'] for r in self.rows), {'PDF': 27, 'image': 4})
        self.assertEqual([g['id'] for g in self.student if any(q.get('figureHtml') for q in g['questions'])],
                         ['V158'])
        self.assertIn('小孔', self.student[11]['questions'][0]['figureHtml'])
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'https?://|teacher[./]|<details|"(?:value|correct|feedback|hint|reference|standards)"')

    def test_exact_pairs_standards_and_public_fields(self):
        data = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        bank = {q['id']: q for q in data['questions']}
        topics = {t['id']: t for t in data['topics']}
        rules = json.loads((ROOT / 'content/standards/science.json').read_bytes())['moe-science-2025']
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 62)
        self.assertEqual(len({q['题号'] for q in answers}), 62)
        answers = iter(answers)
        for row, t, s in zip(self.rows, self.teacher, self.student, strict=True):
            topic = topics[row['topic']]
            book = topic['editions'][int(row['index'])]
            self.assertEqual((t['id'], t['topic_grade'], t['grade']), (row['id'], topic['grade'], topic['grade']))
            self.assertEqual(t['grade'], book['grade'])
            self.assertEqual(t['reference'], book['reference'])
            self.assertEqual(t['readings'][0]['note'], book['location'])
            self.assertIn(('PDF 第 ' if row['format'] == 'PDF' else '国家平台第 ') + row['leaf'], t['page'])
            for folio in row['printed'].split('、'):
                self.assertIn('第 ' + folio + ' 页', t['page'])
            ids = [row['basic'], row['transfer']]
            self.assertEqual(ids, book['diagnostic_questions'])
            rule, = [r for r in rules if r['section'] == t['standards'][0]['section']]
            self.assertEqual(rule['reference'], t['standards'][0]['reference'])
            self.assertEqual(rule['printed_pages'], [int(row['standard_page'])])
            self.assertTrue(set(ids) <= set(rule['questions']))
            public = {k: t[k] for k in ('id', 'subject', 'grade', 'topic_grade', 'volume', 'page')}
            public.update(title=row['title'], chapter='科学 · 基础与迁移', readings=[], questions=[])
            for qid, item in zip(ids, t['questions'], strict=True):
                q, ans = bank[qid], next(answers)
                expected = 'ABCD'[q['correct']] if q['type'] == 'choice' else f"{q['value']} {q['unit']}"
                self.assertEqual((ans['题号'], ans['答案'], ans['解析'], ans['题组']),
                                 (qid, expected, q['feedback'], t['id']))
                self.assertEqual((item['prompt'], item['feedback']), (q['prompt'], q['feedback']))
                fields = {k: q[k] for k in ('type', 'unit', 'options', 'prompt') if k in q}
                if q.get('figure'):
                    fields['figureHtml'] = BUILD['BASE']['figure'](q['figure'])
                public['questions'].append(fields)
            self.assertEqual(s, public, row['id'])

    def test_grade_filters_scoring_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install Node.js and jsdom to test reader interactions')
        pages = {k: self.files[k].decode() for k in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', JS], text=True, input=json.dumps(pages, ensure_ascii=False),
                       check=True, timeout=45, cwd=HERE)


JS = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict');
const pack=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for(const teacher of [false,true]){
  const file=teacher?'teacher.html':'index.html';
  const w=new JSDOM(pack[file], {url:'file:///science/'+file+'#V158',runScripts:'outside-only'}).window;
  const get=id=>w.document.getElementById(id), all=s=>[...w.document.querySelectorAll(s)];
  const rows=JSON.parse(get('data').textContent);
  const set=(id,value)=>{get(id).value=value;get(id).dispatchEvent(new w.Event(id==='find'?'input':'change'))};
  w.eval(pack['reader.js']);
  assert.equal(get('code').textContent,'V158');assert.equal(all('svg').length,1);
  const visible=()=>all('#which option').map(o=>o.value);
  for(let i=1;i<=6;i++)for(const n of [i,'一二三四五六'[i-1]]){
    set('find',n+'年级');assert.deepEqual(visible(),rows.filter(g=>g.grade===i).map(g=>g.id));
  }
  for(const n of [36,37,38]){set('find','印刷'+n);assert(visible().includes('V171'));}
  set('find','国家平台第17图');assert(visible().includes('V147'));
  set('find','PDF68');assert(visible().includes('V157'));
  if(teacher){set('find','课标84');assert(visible().includes('V154'));}
  get('reset').click();
  w.print=()=>{w.onbeforeprint();assert.equal(all('details[open]').length,teacher?2:0);w.onafterprint();};
  for(const g of rows){
    set('which',g.id);assert.equal(all('fieldset').length,2);
    get('print').click();assert.equal(all('details[open]').length,0);
    if(!teacher){assert.equal(all('a,details,#check,#standards').length,0);continue;}
    assert(get('readings').textContent.includes(g.readings[0].note));
    assert.equal(get('student').getAttribute('href'),'index.html#'+g.id);
    get('check').click();assert(get('result').textContent.endsWith('未答 2'));
    g.questions.forEach((q,i)=>{
      const inputs=all('fieldset')[i].querySelectorAll('input');
      if(q.type==='choice') inputs[q.correct].click();
      else {inputs[0].value=String(q.value);inputs[0].dispatchEvent(new w.Event('input'));}
    });
    get('check').click();assert(get('result').textContent.startsWith('答对 2'));
    get('clear').click();assert.equal(all('.verdict,input:checked,details[open]').length,0);
  }
  w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
