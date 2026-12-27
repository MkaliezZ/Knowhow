"""R771 print and web readings, source-specific answer keys and classroom controls."""
import csv
from html import unescape
from io import StringIO
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R771'
WEB = ['V066', 'V067', 'V087']
PAGES = ['V104', 'V108']
CODES = WEB + PAGES


def table(raw):
    return list(csv.DictReader(StringIO(raw.decode('utf-8-sig'), newline='')))


def plain(html):
    return unescape(re.sub(r'<[^>]+>', '', html))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R771-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {n: archive.read(n) for n in cls.names}
        cls.sheets = [cls.files[p].decode() for p in ('index.html', 'student/index.html')]
        cls.rows = json.loads((HERE / 'web.json').read_bytes()) + json.loads((HERE / 'pages.json').read_bytes())
        cls.keys = [q for r in cls.rows for q in r['questions']]
        data = json.loads((ROOT / 'content/subjects/politics.json').read_bytes())
        cls.topics = {t['id']: t for t in data['topics']}
        cls.bank = {q['id']: q for q in data['questions'] if '.r771-' in q['id']}

    def test_files_and_source_boundaries(self):
        copies = ['review.csv', 'remaining.csv', 'science.csv']
        copies += [f'teacher/{s}.json' for s in ('pages', 'web', 'editions', 'greek', 'science', 'remaining')]
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html', 'teacher/answers.csv'])
        for path in copies:
            self.assertTrue(self.files[path] == (HERE / Path(path).name).read_bytes(), path)
        teacher, student = self.sheets
        for path in ('student/index.html', 'teacher/answers.csv', 'review.csv'):
            self.assertTrue(f'href="{path}"' in teacher, path)
        self.assertFalse(re.search(r'data-(?:key|correct|answer|feedback)\b|id="(?:score|result)"'
                                   r'|<details\b|<aside\b|<a\b|答案与解析|teacher/answers.csv', student))
        old = json.loads((HERE.parent / 'R769/remaining.json').read_bytes())
        pending = json.loads(self.files['teacher/remaining.json'])
        self.assertEqual(pending, [r for r in old if r['id'] not in PAGES])
        self.assertEqual(len(pending), 152)
        self.assertTrue(set(WEB) <= {r['id'] for r in pending})
        self.assertEqual([r['登记号'] for r in table(self.files['remaining.csv'])], [r['id'] for r in pending])
        review = table(self.files['review.csv'])
        self.assertEqual([r['登记号'] for r in review], CODES)
        self.assertEqual([r['id'] for r in self.rows], CODES)
        for item, row in zip(review, self.rows, strict=True):
            code = row['id']
            topic = self.topics[row['topic']]
            book = topic['editions'][row['index']]
            self.assertEqual((topic['grade'], book['grade'], row['grade']), (12, 12, 12))
            self.assertEqual((book['chapter'], book['reference']), (row['chapter'], row['reference']))
            self.assertEqual(book['diagnostic_questions'], row['questions'])
            self.assertEqual([item['基础题号'], item['迁移题号']], row['questions'])
            self.assertEqual(row['questions'], [f"{topic['id']}.r771-{code.lower()}-{k}"
                                                for k in ('basic', 'transfer')])
            self.assertEqual((row['printed'], row['leaf']),
                             {'V104': (243, 250), 'V108': (68, 74)}.get(code, (None, None)))

    def test_ten_questions_and_answer_isolation(self):
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([a['题号'] for a in answers], self.keys)
        self.assertCountEqual(self.keys, list(self.bank))
        self.assertEqual(len(self.bank), 10)
        sheets = []
        for html in self.sheets:
            cards = re.findall(r'<article\b[^>]*\bid="(V\d+)"[^>]*>(.*?)</article>', html, re.S)
            self.assertEqual([code for code, _ in cards], CODES)
            sheets.append(dict(cards))
        student = unescape(self.sheets[1])
        for i, row in enumerate(self.rows):
            code = row['id']
            fields = [re.findall(r'<fieldset\b[^>]*>(.*?)</fieldset>', cards[code], re.S) for cards in sheets]
            self.assertEqual([len(pair) for pair in fields], [2, 2], code)
            for j, key in enumerate(row['questions']):
                q, answer = self.bank[key], answers[2*i + j]
                self.assertEqual((q['topic'], q['type'], q['transfer']), (row['topic'], 'choice', bool(j)), key)
                letter = chr(65 + q['correct'])
                self.assertEqual(list(answer.values()), [code, '思想政治', '12', ('基础', '迁移')[j], key,
                                                        letter, q['options'][q['correct']], q['feedback']])
                self.assertIn(q['feedback'], plain(fields[0][j]), key)
                self.assertIn(f'<b>{letter}</b>　', fields[0][j], key)
                for secret in (q['feedback'], q['hint']):
                    self.assertFalse(secret in student, key)
                for pair in fields:
                    self.assertIn(q['prompt'], plain(pair[j]), key)
                    labels = re.findall(r'<label\b[^>]*>(.*?)</label>', pair[j], re.S)
                    self.assertEqual(len(labels), len(q['options']), key)
                    for n, (label, option) in enumerate(zip(labels, q['options'], strict=True)):
                        value = chr(65 + n)
                        self.assertIn(f'type="radio" name="{key}" value="{value}"', label)
                        self.assertEqual(plain(label), f'{value}. {option}', key)

    def test_filters_grading_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        payload = [self.sheets, WEB, PAGES, [self.bank[k]['correct'] for k in self.keys]]
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=20,
                       input=json.dumps(payload, ensure_ascii=False))


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM} = require('jsdom')
const [sheets, web, pages, answers] = JSON.parse(require('fs').readFileSync(0,'utf8'))
for (const [student, html] of sheets.entries()) {
  const {window} = new JSDOM(html, {runScripts:'dangerously'})
  const d = window.document, get = id => d.getElementById(id)
  const visible = () => [...d.querySelectorAll('article:not([hidden])')].map(a=>a.id)
  function set(id, value, expected) {
    get(id).value = value
    get(id).dispatchEvent(new window.Event(id==='query'?'input':'change', {bubbles:true}))
    assert.deepEqual(visible(),expected)
    assert.equal(get('print').disabled,!expected.length)
    if(!student) assert.equal(get('score').disabled,!expected.length)
  }
  function score(right,wrong,empty) {
    assert.equal(get('result').textContent,'')
    get('score').click()
    assert.equal(get('result').textContent,'答对 '+right+' 题，答错 '+wrong+' 题，未答 '+empty+' 题')
  }
  const groups = [...d.querySelectorAll('article fieldset')].map(f=>[...f.querySelectorAll('input[type=radio]')])
  assert.equal(groups.length,10)
  assert.equal(new Set(groups.map(xs=>xs[0].name)).size,10)
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,0)
  assert.deepEqual(visible(),web.concat(pages))
  set('kind','page',pages)
  set('query','V108',['V108'])
  groups[8][answers[8]].click()
  if(!student) score(1,0,1)
  set('kind','web',[])
  set('query','',web)
  set('query','V067',['V067'])
  groups[2][(answers[2]+1)%groups[2].length].click()
  if (!student) {
    score(0,1,1)
    d.querySelector('#V067 fieldset details').open=true
  }
  window.dispatchEvent(new window.Event('beforeprint'))
  assert.equal(d.querySelectorAll('#V067 fieldset details[open]').length,student?0:2)
  assert.equal(d.querySelectorAll('article[hidden] fieldset details[open]').length,0)
  window.dispatchEvent(new window.Event('afterprint'))
  assert.equal(d.querySelectorAll('#V067 fieldset details[open]').length,student?0:1)
  get('reset').click()
  assert.deepEqual(visible(),web.concat(pages))
  assert.equal(get('query').value,'')
  assert.equal(get('kind').value,'')
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,2)
  if (!student) score(1,1,8)
  groups.forEach((opts,i)=>opts[answers[i]].click())
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,10)
  if (!student) score(10,0,0)
  set('kind','web',web)
  if (!student) score(6,0,0)
  set('kind','page',pages)
  if (!student) score(4,0,0)
  window.close()
}
"""


if __name__ == '__main__':
    unittest.main()
