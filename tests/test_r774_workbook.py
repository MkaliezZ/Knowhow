"""R774 classroom ZIP, five source-specific pairs and teacher-only marking."""
from html import unescape
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r771_workbook import plain, table
from r761_placements import before_r788


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R774'
COPIES = ('pages', 'alternates', 'data', 'remaining', 'statistics', 'geography', 'power', 'energy')
# Register, subject, printed page, file leaf and the two independently checked answers.
GROUPS = {
    'V033': ('alternates', '化学', 11, 12, 'BC'),
    'V039': ('alternates', '地理', 24, 2, 'AB'),
    'V045': ('alternates', '地理', 48, 56, 'CA'),
    'V076': ('data', '思想政治', None, None, 'BC'),
    'V077': ('pages', '思想政治', None, 4, 'AB'),
}


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R774-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {n: archive.read(n) for n in cls.names}
        cls.teacher, cls.student = [cls.files[n].decode() for n in ('index.html', 'student/index.html')]
        cls.report = {s: json.loads(cls.files[f'teacher/{s}.json']) for s in COPIES}
        cls.rows = {r['id']: r for section in ('alternates', 'data', 'pages') for r in cls.report[section]}
        cls.keys = [key for code in GROUPS for key in cls.rows[code]['questions']]
        ids = {row['topic'] for row in cls.rows.values()}
        cls.topics, cls.bank = {}, {}
        for stem in ('chemistry', 'geography', 'politics'):
            data = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in ids)
            cls.bank.update((q['id'], q) for q in data['questions'] if '.r774-' in q['id'])

    def test_package_and_only_one_closed_registration(self):
        copies = ['remaining.csv', 'review.csv'] + [f'teacher/{s}.json' for s in COPIES]
        self.assertCountEqual(self.names, copies + ['teacher/answers.csv', 'index.html',
                                                   'student/index.html', 'power.html'])
        for name in copies:
            self.assertTrue(self.files[name] == (HERE / Path(name).name).read_bytes(), name)
        old = json.loads((HERE.parent / 'R773/remaining.json').read_bytes())
        pending = self.report['remaining']
        self.assertEqual(pending, [r for r in old if r['id'] != 'V077'])
        self.assertEqual(len(pending), 150)
        self.assertEqual({r['id'] for r in pending} & GROUPS.keys(), GROUPS.keys() - {'V077'})
        remaining = table(self.files['remaining.csv'])
        for item, gap in zip(remaining, pending, strict=True):
            self.assertEqual(list(item.values()), [gap[k] for k in ('id', 'subject', 'edition', 'volume',
                                                                    'topic', 'status', 'reason', 'reference')])
        for dest in ('student/index.html', 'review.csv', 'remaining.csv', 'teacher/answers.csv', 'power.html'):
            self.assertTrue(f'href="{dest}"' in self.teacher, dest)
        self.assertIn(b'href="index.html#V033"', self.files['power.html'])
        for html in (self.teacher, self.student):
            self.assertIn('R774', html)
            self.assertIn('@page{size:A4', html)
            self.assertIn('break-after:page', html)
            self.assertFalse(re.search(r'<(?:script|img|iframe|link)\b[^>]*(?:src|href)\s*=\s*["\']https?:', html))
        self.assertFalse(re.search(r'data-(?:key|answer|feedback|correct)\s*=|id="(?:score|result)"'
                                   r'|<details\b|<aside\b|<a\b|答案与解析|teacher/|power\.html', self.student))

    def test_review_distinguishes_pdf_leaves_and_printed_pages(self):
        review = table(self.files['review.csv'])
        self.assertEqual([r['登记号'] for r in review], list(GROUPS))
        for section in ('pages', 'alternates', 'data'):
            self.assertCountEqual([r['id'] for r in self.report[section]],
                                  [code for code, item in GROUPS.items() if item[0] == section])
        for item in review:
            code = item['登记号']
            section, subject, page, leaf, _ = GROUPS[code]
            row = self.rows[code]
            topic = self.topics[row['topic']]
            placement = before_r788(topic)[row['index']]
            self.assertEqual((row['subject'], row['printed'], row['leaf']), (subject, page, leaf))
            self.assertEqual((row['grade'], row['end_grade'], topic['grade'], placement['grade']), (12,) * 4)
            for k in ('name', 'volume', 'reference', 'reader', 'location', 'chapter'):
                self.assertEqual(placement[k], row[k], k)
            self.assertEqual(placement['diagnostic_questions'], row['questions'])
            self.assertEqual(row['questions'], [f"{row['topic']}.r774-{code.lower()}-{mode}"
                                                for mode in ('basic', 'transfer')])
            self.assertEqual([item['基础题号'], item['迁移题号']], row['questions'])
            self.assertEqual((item['版本'], item['册次'], item['知识点'], item['位置']),
                             (row['name'], row['volume'], topic['title'], row['location']))
            self.assertEqual(item['选练依据'], {'pages': '同文文件页', 'data': '原始附表', 'alternates': '另册印本'}[section])
            self.assertEqual(item['原登记补页'], '是' if section == 'pages' else '否')
            self.assertEqual([item['印刷页'], item['PDF页']], [str(page or ''), str(leaf or '')])
            src = row['sources'][0]
            self.assertEqual((src['url'], src['printed'], src['pdf']), (row['reference'], page, leaf))
            self.assertEqual([item[k] for k in ('选练链接', '网页对读', '核验对象', 'SHA256', '对读说明')],
                             [row['reference'], row['reader'], src['locator'], src['sha256'], row['reason']])
            self.assertEqual((item['学科'], item['年级'], item['知识点编号'], item['课标条目']),
                             (subject, '12', row['topic'], row['section']))
            for column, field in [('课标链接', 'url'), ('课标印刷页', 'printed'), ('课标PDF页', 'pdf')]:
                self.assertEqual(item[column].split(' / '), [str(s[field]) for s in row['standard_sources']])

    def test_ten_answers_and_student_isolation(self):
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([a['题号'] for a in answers], self.keys)
        self.assertCountEqual(self.keys, self.bank.keys())
        self.assertEqual(len(self.bank), 10)
        student = unescape(self.student)
        for i, key in enumerate(self.keys):
            code, role = list(GROUPS)[i // 2], i % 2
            row, q = self.rows[code], self.bank[key]
            self.assertEqual((q['topic'], q['type'], q['transfer'], q['textbook_only']),
                             (row['topic'], 'choice', bool(role), True))
            letter = GROUPS[code][-1][role]
            self.assertEqual(letter, chr(65 + q['correct']))
            self.assertEqual(list(answers[i].values()), [code, row['subject'], '12', ('基础', '迁移')[role],
                             key, letter, q['options'][q['correct']], q['feedback']])
            for private in (q['feedback'], q['hint']):
                self.assertFalse(private in student, key)
        for pupil, html in enumerate((self.teacher, self.student)):
            cards = re.findall(r'<article\b[^>]*\bid="(V\d+)"[^>]*>(.*?)</article>', html, re.S)
            self.assertEqual([code for code, _ in cards], list(GROUPS))
            for code, card in cards:
                row = self.rows[code]
                self.assertIn('高三' + row['subject'], plain(card))
                if not pupil:
                    for url in [row['reference'], row['reader'], *(s['url'] for s in row['standard_sources'])]:
                        self.assertIn(f'href="{url}"', unescape(card))
                    self.assertEqual('href="power.html"' in card, code == 'V033')
                    self.assertIn(row['section'], plain(card))
                fields = re.findall(r'<fieldset\b([^>]*)>(.*?)</fieldset>', card, re.S)
                for (attrs, field), key in zip(fields, row['questions'], strict=True):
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

    def test_filter_grade_print_and_return(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        payload = [[self.teacher, self.student], self.files['power.html'].decode(), list(GROUPS),
                   {key: self.bank[key]['correct'] for key in self.keys}]
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=20,
                       input=json.dumps(payload, ensure_ascii=False))


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM} = require('jsdom')
const [sheets, power, codes, answers] = JSON.parse(require('fs').readFileSync(0,'utf8'))
const back = new JSDOM(power).window.document.querySelector('a[href="index.html#V033"]').getAttribute('href')
for (const [student,html] of sheets.entries()) {
  const {window} = new JSDOM(html,{runScripts:'dangerously',url:'file:///R774/'+(student?'student/index.html':back)})
  const doc=window.document, get=id=>doc.getElementById(id)
  const visible=()=>[...doc.querySelectorAll('article:not([hidden])')].map(a=>a.id)
  const check=expected=>{
    assert.deepEqual(visible(),expected)
    assert.equal(get('count').textContent,expected.length+' 组 · '+(2*expected.length)+' 题')
    assert.equal(get('empty').hidden,!!expected.length)
    assert.equal(get('print').disabled,!expected.length)
    if (!student) assert.equal(get('score').disabled,!expected.length)
  }
  function set(id,value,expected) {
    get(id).value=value
    get(id).dispatchEvent(new window.Event(id==='query'?'input':'change',{bubbles:true}))
    check(expected)
  }
  function score(right,wrong,empty) {
    if (student) return
    assert.equal(get('result').textContent,'')
    get('score').click()
    assert.equal(get('result').textContent,'答对 '+right+' 题，答错 '+wrong+' 题，未答 '+empty+' 题')
  }
  check(student?codes:['V033'])
  get('reset').click()
  check(codes)
  const groups=[...doc.querySelectorAll('article fieldset')].map(f=>[...f.querySelectorAll('input[type=radio]')])
  assert.deepEqual(groups.map(g=>g[0].name),Object.keys(answers))
  assert.equal(doc.querySelectorAll('input:checked').length,0)
  score(0,0,10)
  set('query','高三',codes)
  set('query','海域试采',['V039'])
  set('query','',codes)
  set('kind','chemistry',['V033'])
  groups[0][answers[groups[0][0].name]].click()
  score(1,0,1)
  set('query',' v045 ',[])
  let printed
  window.print=()=>{printed=visible()}
  get('print').click()
  assert.equal(printed,undefined)
  set('kind','geography',['V045'])
  groups[4][(answers[groups[4][0].name]+1)%groups[4].length].click()
  score(0,1,1)
  if (!student) doc.querySelector('#V045 fieldset details').open=true
  window.dispatchEvent(new window.Event('beforeprint'))
  get('print').click()
  assert.deepEqual(printed,['V045'])
  assert.equal(doc.querySelectorAll('#V045 fieldset details[open]').length,student?0:2)
  assert.equal(doc.querySelectorAll('article[hidden] fieldset details[open]').length,0)
  window.dispatchEvent(new window.Event('afterprint'))
  assert.equal(doc.querySelectorAll('#V045 fieldset details[open]').length,student?0:1)
  set('query','',['V039','V045'])
  score(0,1,3)
  get('reset').click()
  check(codes)
  assert.equal(doc.querySelectorAll('input:checked').length,2)
  score(1,1,8)
  groups.forEach(g=>g[answers[g[0].name]].click())
  assert.equal(doc.querySelectorAll('input:checked').length,10)
  score(10,0,0)
  set('kind','politics',['V076','V077'])
  score(4,0,0)
  set('query','V077',['V077'])
  score(2,0,0)
  window.close()
}
"""


if __name__ == '__main__':
    unittest.main()
