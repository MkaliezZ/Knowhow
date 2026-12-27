"""Exercise every item in the R776 teacher and learner workbooks."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r771_workbook import plain, table


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R776'
DOCS = 'web alternates biology cases chem china field history'.split()
PAIRS = {
    'V038': (1, 1, 'AC'), 'V058': (3, 3, 'AB'), 'V059': (None, 3, 'BA'),
    'V060': (None, 5, 'CB'), 'V061': (None, 20, 'CA'), 'V142': (None, 2, 'BC'),
    'V031-web': (None, None, 'AB'), 'V032-web': (None, None, 'CA'),
    'V034-web': (None, None, 'BC'), 'V038-web': (None, None, 'AB'), 'V043-web': (None, None, 'BC'),
}


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R776-handoff.zip') as z:
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.sources = {s: json.loads(cls.files[f'teacher/{s}.json']) for s in DOCS}
        cls.rows = {r['id']: r for r in cls.sources['alternates']}
        cls.rows.update({r['id'] + '-web': r for r in cls.sources['web']})
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()
        cls.bank, cls.topics = {}, {}
        ids = {k for r in cls.rows.values() for k in r['questions']}
        for stem in ('geography', 'biology', 'chemistry', 'history'):
            catalog = json.loads((ROOT / 'content/subjects' / (stem + '.json')).read_bytes())
            cls.bank.update({q['id']: q for q in catalog['questions'] if q['id'] in ids or '.r776-' in q['id']})
            cls.topics.update({t['id']: t for t in catalog['topics']})

    def test_package_and_original_urls(self):
        copies = [f'teacher/{s}.json' for s in DOCS] + ['remaining.csv', 'review.csv', 'survey.html']
        self.assertCountEqual(self.files, copies + ['index.html', 'teacher/answers.csv',
                                                    'student/index.html', 'student/survey.html'])
        for name in copies:
            self.assertTrue(self.files[name] == (HERE / Path(name).name).read_bytes(), name)
        self.assertTrue(self.files['survey.html'] == self.files['student/survey.html'])
        self.assertTrue(self.files['remaining.csv'] == (HERE.parent / 'R775/remaining.csv').read_bytes())
        gaps = {g['id']: g for g in json.loads((HERE.parent / 'R775/remaining.json').read_bytes())}
        self.assertEqual(len(gaps), 146)
        self.assertEqual(list(self.rows), list(PAIRS))
        review = table(self.files['review.csv'])
        self.assertEqual([r['题组'] for r in review], list(PAIRS))
        for item in review:
            anchor = item['题组']
            page, leaf, _ = PAIRS[anchor]
            r = self.rows[anchor]
            original = gaps[r['id']]
            self.assertEqual((r['printed'], r['leaf']), (page, leaf))
            self.assertEqual([item['印刷页或版'], item['PDF文件页']], [str(page or ''), str(leaf or '')])
            self.assertEqual(item['选练依据'], '另册' if leaf else '原网页')
            self.assertEqual(r['reader' if leaf else 'reference'], original['reference'])
            self.assertEqual((r['name'], r['volume']) == (original['edition'], original['volume']), not leaf)
            self.assertEqual(r['topic'], original['topic'])
            self.assertEqual(item['资料链接'], r['reference'])
            self.assertEqual(item['对读链接'], r['reader'])
            self.assertEqual([item['基础题号'], item['迁移题号']], r['questions'])
            topic = self.topics[r['topic']]
            edition = topic['editions'][r['index']]
            self.assertEqual(edition['diagnostic_questions'], r['questions'])
            self.assertEqual(topic['grade'], 10 if anchor == 'V142' else 12)
            self.assertEqual(edition['grade'], topic['grade'])
            self.assertEqual(item['课标条目'], r['section'])
            src, = r['standard_sources']
            self.assertEqual([item['课标印刷页'], item['课标PDF页'], item['课标链接']],
                             [str(src['printed']), str(src['pdf']), src['url']])
            self.assertIn(f'href="{src["url"]}"', unescape(self.teacher))
        for doc in [self.sources['history'], *self.sources['chem']['checks']]:
            self.assertEqual(self.rows[doc['id'] + '-web']['questions'], doc['questions'])
        self.assertEqual(self.rows['V043-web']['reader'],
                         self.sources['china']['sources']['mofa_archived']['url'] + '#maincontents')

    @unittest.skipUnless(os.getenv('R776_EVIDENCE'), 'Optional original curriculum files')
    def test_curriculum_originals(self):
        base = Path(os.environ['R776_EVIDENCE']) / 'main'
        for r in self.rows.values():
            src, = r['standard_sources']
            file = base / (r['topic'].split('.')[0] + '.pdf')
            self.assertEqual(sha256(file.read_bytes()).hexdigest(), src['sha256'])
            self.assertEqual(src['printed'] + 3, src['pdf'])
            self.assertTrue(src['url'].endswith('#page=' + str(src['pdf'])))

    def test_questions_and_answer_separation(self):
        self.assertEqual(len(self.bank), 22)
        self.assertEqual(sum('.r776-' in k for k in self.bank), 12)
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 22)
        self.assertNotRegex(self.student, r'data-key=|<aside|<details|id="score"|答案与解析|https?://|teacher/')
        self.assertIn('当日下午召见', self.student)
        self.assertIn('中国外交部网站发布', self.student)
        for html in (self.teacher, self.student):
            self.assertNotRegex(html, r'<(?:script|img|link|iframe)\b[^>]*(?:src|href)="https?://')
            cards = re.findall(r'<article id="([^"]+)"[^>]*>(.*?)</article>', html, re.S)
            self.assertEqual([anchor for anchor, card in cards], list(PAIRS))
            for index, (anchor, card) in enumerate(cards):
                r = self.rows[anchor]
                fields = re.findall(r'<fieldset\b(.*?)</fieldset>', card, re.S)
                for j, (field, key, letter) in enumerate(zip(fields, r['questions'], PAIRS[anchor][2], strict=True)):
                    q = self.bank[key]
                    self.assertEqual('ABCD'[q['correct']], letter)
                    self.assertEqual((q['topic'], q['transfer'], q['textbook_only']), (r['topic'], bool(j), True))
                    self.assertIn(q['prompt'], plain(field))
                    self.assertEqual(field.count('name="' + key + '"'), len(q['options']))
                    for option in q['options']:
                        self.assertIn(option, plain(field))
                    self.assertEqual(list(answers[index*2+j].values()), [anchor, r['subject'], str(r['grade']),
                                     ('基础', '迁移')[j], key, letter, q['options'][q['correct']], q['feedback']])
                    if html is self.teacher:
                        self.assertIn(f'data-key="{letter}"', field)
                        self.assertIn(q['feedback'], plain(field))
                    else:
                        self.assertNotIn(q['feedback'], plain(html))
                        self.assertNotIn(q['hint'], plain(html))

    def test_filters_score_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Install jsdom to test the offline pages')
        subprocess.run([node, '-e', DOM], text=True, cwd=ROOT, check=True, timeout=30,
                       input=json.dumps([self.teacher, self.student, [v[2] for v in PAIRS.values()]]))


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict')
const [main, student, answers] = JSON.parse(require('fs').readFileSync(0,'utf8'))
for (const html of [main, student]) {
  const {window:w} = new JSDOM(html,{runScripts:'dangerously',url:'file:///index.html#V059'})
  const d=w.document, get=k=>d.getElementById(k)
  const visible=()=>[...d.querySelectorAll('article:not([hidden])')].map(x=>x.id)
  const set=(k,v)=>{get(k).value=v;get(k).dispatchEvent(new w.Event(k==='query'?'input':'change'))}
  assert.deepEqual(visible(),['V059'])
  get('reset').click()
  assert.equal(visible().length,11)
  set('kind','地理')
  assert.equal(visible().length,7)
  set('query','V038')
  assert.deepEqual(visible(),['V038','V038-web'])
  set('material','web')
  assert.deepEqual(visible(),['V038-web'])
  set('kind','生物')
  assert.equal(get('print').disabled,true)
  w.location.hash='#V038'
  w.dispatchEvent(new w.Event('hashchange'))
  assert.deepEqual(visible(),['V038'])
  get('reset').click()
  const keys=answers.join('')
  const fields=[...d.querySelectorAll('fieldset')]
  fields.forEach((f,i)=>f.querySelector('input[value="'+keys[i]+'"]').click())
  function score(n){
    if (html!==main) return
    get('score').click()
    assert.equal(get('result').textContent,'答对 '+n+' 题，答错 0 题，未答 0 题')
  }
  score(22)
  set('material','web')
  score(10)
  set('material','page')
  score(12)
  let count=0
  w.print=()=>{count=visible().length}
  w.dispatchEvent(new w.Event('beforeprint'))
  get('print').click()
  assert.equal(count,6)
  assert.equal(d.querySelectorAll('fieldset details[open]').length,html===main?12:0)
  w.dispatchEvent(new w.Event('afterprint'))
  assert.equal(d.querySelectorAll('fieldset details[open]').length,0)
  w.close()
}
"""


if __name__ == '__main__':
    unittest.main()
