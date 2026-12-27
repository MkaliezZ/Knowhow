"""Exercise the R772 offline catalogue worksheets and the three curriculum editions."""
from html import unescape
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r771_workbook import plain, table


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R772'
CODES = [f'V{i:03}' for i in range(20, 30)]
CLAUSES = ['1.6', '1.5', '1.5', '1.3', '1.5', '1.5', '1.4', '2.8', '2.1', '2.6']
STARTS = {'V027': '106', 'V028': '2', 'V029': '81'}


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R772-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {n: archive.read(n) for n in cls.names}
        cls.sheets = [cls.files[p].decode() for p in ('index.html', 'student/index.html')]
        cls.review = table(cls.files['review.csv'])
        cls.prior = {r['id']: r for r in json.loads((HERE.parent / 'R771/remaining.json').read_bytes())}
        data = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        cls.topics = {t['id']: t for t in data['topics']}
        cls.bank = {q['id']: q for q in data['questions'] if '.r772-' in q['id']}
        cls.keys = [f"{cls.prior[c]['topic']}.r772-{c.lower()}-{part}"
                    for c in CODES for part in ('basic', 'transfer')]

    def test_package_and_no_print_claims(self):
        copies = ['review.csv', 'remaining.csv', 'science.csv']
        copies += [f'teacher/{s}.json' for s in ('editions', 'equipment', 'science', 'article', 'tide')]
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html', 'teacher/answers.csv'])
        for path in copies:
            self.assertTrue(self.files[path] == (HERE / Path(path).name).read_bytes(), path)
        self.assertTrue(self.files['remaining.csv'] == (HERE.parent / 'R771/remaining.csv').read_bytes())
        self.assertEqual(len(table(self.files['remaining.csv'])), 152)
        science = json.loads(self.files['teacher/science.json'])
        self.assertCountEqual([r['登记号'] for r in table(self.files['science.csv'])],
                              [c for r in science['records'] for c in r['ids']])
        self.assertEqual(len(table(self.files['science.csv'])), 49)
        self.assertEqual([r['登记号'] for r in self.review], CODES)
        proof = json.loads(self.files['teacher/editions.json'])
        versions = {r['clause']: r['versions'] for r in proof['clauses']}
        for i, row in enumerate(self.review):
            code, clause = CODES[i], CLAUSES[i]
            old = self.prior[code]
            book = self.topics[old['topic']]['editions'][0]
            publisher = proof['publisher'][int(i >= 7)]
            self.assertEqual((old['kind'], row['学科'], row['年级'], row['内容要求']),
                             ('index', '信息科技', '12', clause))
            self.assertEqual((row['册次'], row['单元'], row['项目'], row['出版社目录']),
                             (old['volume'], book['unit'], book['chapter'], old['reference']))
            self.assertEqual((row['ISBN'], row['书介依据']), (publisher['isbn'], publisher['basis']))
            self.assertEqual((row['目录起页仅供检索'], row['教材正文已核页']), (STARTS.get(code, ''), ''))
            self.assertEqual([row['基础题号'], row['迁移题号']], self.keys[2*i:2*i+2])
            self.assertEqual(book['diagnostic_questions'], self.keys[2*i:2*i+2])
            for year in ('2017', '2020', '2025'):
                record = versions[clause][year]
                self.assertEqual([row[year + field] for field in ('课标印刷页', '发布包文件页', '直达文件页', '直达链接')],
                                 [str(record[k]) for k in ('printed', 'pdf', 'link_pdf', 'url')])
                self.assertTrue(record['url'].endswith(f"#page={record['link_pdf']}"))
                self.assertEqual(record['pdf'] - record['link_pdf'], int(year == '2017'))

    def test_question_order_answers_and_isolation(self):
        teacher, student = self.sheets
        for path in ('student/index.html', 'teacher/answers.csv', 'review.csv', 'science.csv'):
            self.assertTrue(f'href="{path}"' in teacher, path)
        self.assertFalse(re.search(r'data-(?:key|year|answer|feedback|correct)\s*=|id="(?:score|result|year)"'
                                   r'|<details\b|<aside\b|<a\b|答案与解析|teacher/answers.csv', student))
        self.assertEqual(student.count('<footer>'), 10)
        self.assertCountEqual(self.keys, list(self.bank))
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([r['题号'] for r in answers], self.keys)
        for sheet in self.sheets:
            self.assertEqual(re.findall(r'<article id="(V\d+)" data-kind="(\w+)"', sheet),
                             [(code, 'algorithm' if i < 7 else 'mobile') for i, code in enumerate(CODES)])
            self.assertIn('@page{size:A4', sheet)
            self.assertIn('break-after:page', sheet)
        fields = [re.findall(r'<fieldset\b[^>]*>(.*?)</fieldset>', sheet, re.S) for sheet in self.sheets]
        self.assertEqual([len(fs) for fs in fields], [20, 20])
        for i, key in enumerate(self.keys):
            code, pos = CODES[i//2], i % 2
            q = self.bank[key]
            self.assertEqual((q['topic'], q['type'], q['transfer']), (self.prior[code]['topic'], 'choice', bool(pos)))
            letter = 'ABCD'[q['correct']]
            self.assertEqual(list(answers[i].values()), [code, ('基础', '迁移')[pos], key, letter,
                                                        q['options'][q['correct']], q['feedback']])
            self.assertIn(q['feedback'], plain(fields[0][i]), key)
            self.assertIn(f'<b>{letter}</b>　', fields[0][i], key)
            for private in (q['feedback'], q['hint']):
                self.assertFalse(private in unescape(student), key)
            for fs in fields:
                self.assertIn(q['prompt'], plain(fs[i]), key)
                labels = re.findall(r'<label>(.*?)</label>', fs[i], re.S)
                self.assertEqual(len(labels), 4)
                for v, label, option in zip('ABCD', labels, q['options'], strict=True):
                    self.assertIn(f'type="radio" name="{key}" value="{v}"', label)
                    self.assertEqual(plain(label), f'{v}. {option}', key)

    def test_filters_edition_links_scoring_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        payload = [self.sheets, self.review, [self.bank[k]['correct'] for k in self.keys]]
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=20,
                       input=json.dumps(payload, ensure_ascii=False))


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM} = require('jsdom')
const [sheets, review, answers] = JSON.parse(require('fs').readFileSync(0,'utf8'))
const codes = review.map(r=>r['登记号'])
for (const [student, html] of sheets.entries()) {
  const {window} = new JSDOM(html,{runScripts:'dangerously',url:'https://practice.invalid/index.html#V026'})
  const d = window.document, get = id=>d.getElementById(id)
  const visible = ()=>[...d.querySelectorAll('article:not([hidden])')].map(el=>el.id)
  const set = (id,value,expected)=>{
    get(id).value=value
    get(id).dispatchEvent(new window.Event(id==='query'?'input':'change',{bubbles:true}))
    assert.deepEqual(visible(),expected)
    assert.equal(get('count').textContent,expected.length+' 组 · '+(2*expected.length)+' 题')
    assert.equal(get('print').disabled,!expected.length)
    if (!student) assert.equal(get('score').disabled,!expected.length)
  }
  function score(right,wrong,empty) {
    assert.equal(get('result').textContent,'')
    get('score').click()
    assert.equal(get('result').textContent,'答对 '+right+' 题，答错 '+wrong+' 题，未答 '+empty+' 题')
  }
  assert.deepEqual(visible(),['V026'])
  get('reset').click()
  assert.deepEqual(visible(),codes)
  if (!student) {
    assert.equal(get('year').value,'2025')
    for (const y of ['2017','2020','2025']) {
      set('year',y,codes)
      for (const r of review) {
        const current = get(r['登记号']).querySelectorAll('.edition:not([hidden])')
        assert.equal(current.length,1)
        const el=current[0], link=el.querySelector('a')
        assert.equal(el.dataset.year,y)
        assert.equal(link.getAttribute('href'),r[y+'直达链接'])
        assert.equal(link.textContent,y+' 课标第 '+r[y+'课标印刷页']+' 页'+(y===r['书介依据']?'（书介所据）':''))
        const note=y==='2017'?' · 教育部包内第 '+r[y+'发布包文件页']+' 页':''
        assert.equal(el.querySelector('span').textContent,'直达 PDF 第 '+r[y+'直达文件页']+' 页'+note)
      }
    }
  }
  set('kind','algorithm',codes.slice(0,7))
  set('query','1.5',['V021','V022','V024','V025'])
  set('kind','mobile',[])
  set('query','',codes.slice(7))
  set('query',' v029 ',['V029'])
  set('query','排队',['V028'])
  set('query','出版社目录',[])
  get('reset').click()
  assert.equal(get('kind').value,'')
  assert.equal(get('query').value,'')
  set('query','秦九韶',['V023'])
  const groups=[...d.querySelectorAll('article fieldset')].map(f=>[...f.querySelectorAll('input[type=radio]')])
  assert.equal(new Set(groups.map(g=>g[0].name)).size,20)
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,0)
  for (const [i,c] of codes.entries()) {
    const fields=get(c).querySelectorAll('fieldset')
    assert.equal(fields.length,2)
    for (const [j,f] of [...fields].entries())
      assert.equal(f.querySelector('input').name,review[i][j?'迁移题号':'基础题号'])
  }
  groups[6][answers[6]].click()
  if(!student) score(1,0,1)
  groups[7][(answers[7]+1)%4].click()
  if (!student) {
    score(1,1,0)
    d.querySelector('#V023 fieldset details').open=true
  }
  window.dispatchEvent(new window.Event('beforeprint'))
  assert.equal(d.querySelectorAll('#V023 fieldset details[open]').length,student?0:2)
  assert.equal(d.querySelectorAll('article[hidden] fieldset details[open]').length,0)
  window.dispatchEvent(new window.Event('afterprint'))
  assert.equal(d.querySelectorAll('#V023 fieldset details[open]').length,student?0:1)
  get('reset').click()
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,2)
  if (!student) score(1,1,18)
  groups.forEach((opts,i)=>opts[answers[i]].click())
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,20)
  if(!student) score(20,0,0)
  set('kind','algorithm',codes.slice(0,7))
  if(!student) score(14,0,0)
  set('kind','mobile',codes.slice(7))
  if(!student) score(6,0,0)
  window.close()
}
"""


if __name__ == '__main__':
    unittest.main()
