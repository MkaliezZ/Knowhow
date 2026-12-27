"""R773 offline exercises, teacher-only keys and the V055 map round trip."""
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
HERE = ROOT / 'handoff/R773'
GROUPS = {'V055': ('data', '地理', 12, None), 'V069': ('pages', '思想政治', 10, 16),
          'V078': ('alternates', '思想政治', 12, 45)}
COPIES = ['pages', 'alternates', 'data', 'survey', 'tide', 'ias', 'charter', 'outline', 'remaining']


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R773-handoff.zip') as z:
            cls.names = z.namelist()
            cls.files = {n: z.read(n) for n in cls.names}
        cls.sheets = [cls.files[n].decode() for n in ('index.html', 'student/index.html')]
        cls.report = {s: json.loads(cls.files[f'teacher/{s}.json']) for s in COPIES}
        cls.rows = {r['id']: r for section in ('data', 'pages', 'alternates') for r in cls.report[section]}
        cls.review = table(cls.files['review.csv'])
        cls.codes = [r['登记号'] for r in cls.review]
        cls.keys = [key for code in cls.codes for key in cls.rows[code]['questions']]
        cls.topics, cls.bank = {}, {}
        for subject in ('geography', 'politics'):
            data = json.loads((ROOT / f'content/subjects/{subject}.json').read_bytes())
            ids = {r['topic'] for r in cls.rows.values()}
            cls.topics.update({t['id']: t for t in data['topics'] if t['id'] in ids})
            cls.bank.update({q['id']: q for q in data['questions'] if '.r773-' in q['id']})

    def test_files_and_pending_register(self):
        copies = ['remaining.csv', 'review.csv'] + [f'teacher/{s}.json' for s in COPIES]
        self.assertCountEqual(self.names, copies + ['teacher/answers.csv', 'index.html', 'student/index.html',
                                                  'outline.html'])
        for n in copies:
            self.assertTrue(self.files[n] == (HERE / Path(n).name).read_bytes(), n)
        old = json.loads((HERE.parent / 'R771/remaining.json').read_bytes())
        pending = self.report['remaining']
        self.assertEqual(pending, [r for r in old if r['id'] != 'V069'])
        self.assertEqual(len(pending), 151)
        self.assertEqual({r['id'] for r in pending} & GROUPS.keys(), {'V055', 'V078'})
        remaining = table(self.files['remaining.csv'])
        self.assertEqual([r['登记号'] for r in remaining], [p['id'] for p in pending])
        for r, p in zip(remaining, pending, strict=True):
            self.assertEqual(list(r.values()), [p[k] for k in ('id', 'subject', 'edition', 'volume', 'topic',
                                                               'status', 'reason', 'reference')])
        teacher, student = self.sheets
        for href in ('student/index.html', 'review.csv', 'teacher/answers.csv', 'outline.html'):
            self.assertTrue(f'href="{href}"' in teacher, href)
        self.assertFalse(re.search(r'data-(?:key|answer|feedback|correct)\s*=|id="(?:score|result)"'
                                   r'|<details\b|<aside\b|<a\b|答案与解析|teacher/|outline\.html', student))
        self.assertIn(b'href="index.html#V055"', self.files['outline.html'])

    def test_review_and_materials(self):
        self.assertEqual(self.codes, list(GROUPS))
        for item in self.review:
            code = item['登记号']
            section, subject, grade, page = GROUPS[code]
            row, = self.report[section]
            self.assertEqual((row['id'], row['subject'], row['grade'], row['printed'], row['leaf']),
                             (code, subject, grade, page, page))
            topic = self.topics[row['topic']]
            placement = topic['editions'][row['index']]
            self.assertEqual((topic['grade'], placement['grade']), (grade, grade))
            for k in ('name', 'volume', 'reference', 'reader', 'location', 'chapter'):
                self.assertEqual(placement[k], row[k], k)
            self.assertEqual(placement['diagnostic_questions'], row['questions'])
            self.assertEqual(row['questions'], [f"{row['topic']}.r773-{code.lower()}-{part}"
                                                for part in ('basic', 'transfer')])
            self.assertEqual([item['基础题号'], item['迁移题号']], row['questions'])
            src, standard = row['sources'][0], row['standard_sources'][0]
            self.assertEqual((src['url'], src['printed'], src['pdf']), (row['reference'], page, page))
            self.assertEqual((item['版本'], item['册次'], item['知识点'], item['位置']),
                             (row['name'], row['volume'], topic['title'], row['location']))
            self.assertEqual((item['选练依据'], item['原登记补页']),
                             {'V055': ('作者数据', '否'), 'V069': ('同版印本', '是'), 'V078': ('另版印本', '否')}[code])
            self.assertEqual([item['印刷页'], item['PDF页']], [str(page or '')] * 2)
            self.assertEqual([item[k] for k in ('选练链接', '网页对读', '核验对象', 'SHA256', '对读说明')],
                             [row['reference'], row['reader'], src['locator'], src['sha256'], row['reason']])
            self.assertEqual((item['学科'], item['年级'], item['知识点编号'], item['课标条目']),
                             (subject, str(grade), row['topic'], row['section']))
            self.assertEqual((item['课标印刷页'], item['课标PDF页'], item['课标链接']),
                             (str(standard['printed']), str(standard['pdf']), standard['url']))
        eu = self.report['ias']['eu']
        self.assertEqual(self.rows['V078']['reference'], eu['url'] + '#page=45')
        survey, outline = self.report['survey'], self.report['outline']
        self.assertEqual(self.rows['V055']['questions'], survey['questions'])
        self.assertEqual(outline['sha256'], self.rows['V055']['sources'][1]['sha256'])
        self.assertEqual([r['number'] for r in outline['lines']], [1048, 1814])
        self.assertEqual(outline['shared_frame'], survey['comparison']['records'])

    def test_six_questions_and_answer_isolation(self):
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([a['题号'] for a in answers], self.keys)
        self.assertCountEqual(self.keys, list(self.bank))
        self.assertEqual(len(self.bank), 6)
        student = unescape(self.sheets[1])
        for i, qid in enumerate(self.keys):
            code, role = self.codes[i // 2], i % 2
            row, q = self.rows[code], self.bank[qid]
            self.assertEqual((q['topic'], q['type'], q['transfer'], q['textbook_only']),
                             (row['topic'], 'choice', bool(role), True))
            letter = chr(65 + q['correct'])
            self.assertEqual(list(answers[i].values()), [code, row['subject'], str(row['grade']),
                             ('基础', '迁移')[role], qid, letter, q['options'][q['correct']], q['feedback']])
            for private in (q['feedback'], q['hint']):
                self.assertFalse(private in student, qid)
        for pupil, sheet in enumerate(self.sheets):
            cards = re.findall(r'<article\b[^>]*\bid="(V\d+)"[^>]*>(.*?)</article>', sheet, re.S)
            self.assertEqual([code for code, _ in cards], self.codes)
            self.assertIn('@page{size:A4', sheet)
            self.assertIn('break-after:page', sheet)
            for code, card in cards:
                fields = re.findall(r'<fieldset\b([^>]*)>(.*?)</fieldset>', card, re.S)
                self.assertEqual(len(fields), 2)
                for (attrs, field), key in zip(fields, self.rows[code]['questions'], strict=True):
                    q = self.bank[key]
                    self.assertIn(q['prompt'], plain(field), key)
                    if not pupil:
                        letter = chr(65 + q['correct'])
                        self.assertIn(f'data-key="{letter}"', attrs)
                        self.assertIn(f'<b>{letter}</b>　', field)
                        self.assertIn(q['feedback'], plain(field), key)
                    labels = re.findall(r'<label\b[^>]*>(.*?)</label>', field, re.S)
                    for j, (label, option) in enumerate(zip(labels, q['options'], strict=True)):
                        letter = chr(65 + j)
                        self.assertIn(f'type="radio" name="{key}" value="{letter}"', label)
                        self.assertEqual(plain(label), f'{letter}. {option}', key)

    def test_map_navigation_filters_scoring_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        payload = [self.sheets, self.files['outline.html'].decode(), self.report['outline'], self.codes,
                   {key: self.bank[key]['correct'] for key in self.keys}]
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=20,
                       input=json.dumps(payload, ensure_ascii=False))


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM} = require('jsdom')
const [sheets, outline, map, codes, answers] = JSON.parse(require('fs').readFileSync(0,'utf8'))
const options = url=>({runScripts:'dangerously',url:'file:///R773/'+url})
const chart = new JSDOM(outline,options('outline.html')).window
const chartDoc = chart.document, button = mode=>chartDoc.querySelector('[data-view="'+mode+'"]')
const lineIds = ()=>[...chartDoc.querySelectorAll('#map [data-record]')].map(el=>+el.dataset.record)
const back = chartDoc.querySelector('header a').getAttribute('href')
assert.equal(back,'index.html#V055')
assert.equal(chartDoc.getElementById('source').getAttribute('href'),map.source)
assert.deepEqual(lineIds(),[1048,1814])
for (const [mode,ids] of [['a',[1048]],['b',[1814]],['both',[1048,1814]],['detail',[1048,1814]]]) {
  button(mode).click()
  assert.deepEqual(lineIds(),ids)
  assert.equal(button(mode).getAttribute('aria-pressed'),'true')
  assert.equal(chartDoc.querySelectorAll('#map circle').length,mode==='detail'?2:0)
}
for (const r of map.lines) {
  assert.ok(chartDoc.getElementById('answer').textContent.includes(String(r.crossing)))
  assert.ok(chartDoc.getElementById('counts').textContent.includes(String(r.count)))
}
chartDoc.getElementById('box').click()
assert.equal(chartDoc.getElementById('bounds'),null)
chartDoc.getElementById('box').click()
assert.ok(chartDoc.getElementById('bounds'))
chart.close()

for (const [student,html] of sheets.entries()) {
  const {window} = new JSDOM(html,options(student?'student/index.html':back))
  const doc=window.document, get=id=>doc.getElementById(id)
  const visible=()=>[...doc.querySelectorAll('article:not([hidden])')].map(a=>a.id)
  function set(id,value,expected) {
    get(id).value=value
    get(id).dispatchEvent(new window.Event(id==='query'?'input':'change',{bubbles:true}))
    assert.deepEqual(visible(),expected)
    assert.equal(get('count').textContent,expected.length+' 组 · '+(2*expected.length)+' 题')
    assert.equal(get('empty').hidden,!!expected.length)
    assert.equal(get('print').disabled,!expected.length)
    if (!student) assert.equal(get('score').disabled,!expected.length)
  }
  function score(right,wrong,empty) {
    if (student) return
    assert.equal(get('result').textContent,'')
    get('score').click()
    assert.equal(get('result').textContent,'答对 '+right+' 题，答错 '+wrong+' 题，未答 '+empty+' 题')
  }
  assert.deepEqual(visible(),student?codes:['V055'])
  get('reset').click()
  assert.deepEqual(visible(),codes)
  const groups=[...doc.querySelectorAll('article fieldset')].map(f=>[...f.querySelectorAll('input[type=radio]')])
  assert.deepEqual(groups.map(g=>g[0].name),Object.keys(answers))
  assert.equal(doc.querySelectorAll('input:checked').length,0)
  score(0,0,6)
  set('query','高三',['V055','V078'])
  set('kind','geo',['V055'])
  groups[0][answers[groups[0][0].name]].click()
  score(1,0,1)
  set('query','现金流量表',[])
  set('kind','politics',['V078'])
  set('query','', ['V069','V078'])
  set('query',' v069 ',['V069'])
  groups[2][(answers[groups[2][0].name]+1)%groups[2].length].click()
  score(0,1,1)
  if (!student) doc.querySelector('#V069 fieldset details').open=true
  window.dispatchEvent(new window.Event('beforeprint'))
  assert.equal(doc.querySelectorAll('#V069 fieldset details[open]').length,student?0:2)
  assert.equal(doc.querySelectorAll('article[hidden] fieldset details[open]').length,0)
  window.dispatchEvent(new window.Event('afterprint'))
  assert.equal(doc.querySelectorAll('#V069 fieldset details[open]').length,student?0:1)
  get('reset').click()
  assert.deepEqual(visible(),codes)
  assert.equal(doc.querySelectorAll('input:checked').length,2)
  score(1,1,4)
  groups.forEach(g=>g[answers[g[0].name]].click())
  assert.equal(doc.querySelectorAll('input:checked').length,6)
  score(6,0,0)
  set('kind','politics',['V069','V078'])
  score(4,0,0)
  set('kind','geo',['V055'])
  score(2,0,0)
  window.close()
}
"""


if __name__ == '__main__':
    unittest.main()
