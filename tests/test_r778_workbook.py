"""R778 original and comparison readings, learner isolation and classroom controls."""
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
HERE = ROOT / 'handoff/R778'
DOCS = ('pages', 'web', 'ias', 'water', 'events')
# Grade, printed folio or newspaper edition, PDF leaf, IDs and answer letters.
PAIRS = {
    'V048': (12, None, None, 'r778-v048', 'BA'),
    'V078': (12, 'A1042', 8, 'r778-v078', 'CB'),
    'V065': (10, 11, 1, 'r756-p11', 'AB'),
    'V074': (10, 4, 1, 'r756-p4', 'CA'),
}


def load(path):
    return json.loads(path.read_bytes())


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R778-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {n: archive.read(n) for n in cls.names}
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()
        cls.events = {r['id']: r for r in load(HERE / 'events.json')}
        rows = load(HERE / 'web.json') + load(HERE / 'pages.json')
        rows += [r for r in load(HERE.parent / 'R756/alternates.json') if r['id'] in cls.events]
        cls.rows = {r['id']: r for r in rows}
        ids = {q for r in rows for q in r['questions']}
        cls.bank, cls.topics = {}, {}
        for stem in ('politics', 'geography'):
            pack = load(ROOT / f'content/subjects/{stem}.json')
            cls.bank.update({q['id']: q for q in pack['questions'] if q['id'] in ids or '.r778-' in q['id']})
            cls.topics.update({t['id']: t for t in pack['topics']})

    def test_bundle_and_remaining(self):
        copies = [f'teacher/{doc}.json' for doc in DOCS] + ['review.csv', 'remaining.csv', 'water.html']
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html',
                                                    'teacher/answers.csv', 'student/water.html'])
        for name in copies:
            self.assertTrue(self.files[name] == (HERE / Path(name).name).read_bytes(), name)
        self.assertTrue(self.files['student/water.html'] == self.files['water.html'])
        self.assertIn(b'href="index.html"', self.files['student/water.html'])
        previous = load(HERE.parent / 'R777/remaining.json')
        gaps = [g for g in previous if g['id'] != 'V078']
        self.assertEqual((len(previous), len(gaps)), (146, 145))
        self.assertEqual(load(HERE / 'remaining.json'), gaps)
        self.assertEqual({r['id'] for r in gaps} & PAIRS.keys(), {'V048', 'V065', 'V074'})
        columns = ('id', 'subject', 'edition', 'volume', 'topic', 'status', 'reason', 'reference')
        self.assertEqual([list(r.values()) for r in table(self.files['remaining.csv'])],
                         [[g[c] for c in columns] for g in gaps])

    def test_original_and_comparison_sources(self):
        review = table(self.files['review.csv'])
        self.assertEqual([r['组号'] for r in review], list(PAIRS))
        self.assertEqual(self.events.keys(), {'V065', 'V074'})
        old = {r['id']: r for r in load(HERE.parent / 'R777/remaining.json')}
        for item in review:
            code = item['组号']
            r = self.rows[code]
            grade, printed, leaf, stem, _ = PAIRS[code]
            topic = self.topics[old[code]['topic']]
            entry = topic['editions'][r['index']]
            pair = [f"{topic['id']}.{stem}-{mode}" for mode in ('basic', 'transfer')]
            self.assertEqual((topic['grade'], entry['grade'], r['grade']), (grade,) * 3)
            self.assertEqual(entry['diagnostic_questions'], pair)
            self.assertEqual(r['questions'], pair)
            self.assertEqual((r['printed'], r['leaf']), (printed, leaf))
            self.assertEqual((entry['name'], entry['volume']) == (old[code]['edition'], old[code]['volume']),
                             code not in self.events)
            if code in self.events:
                self.assertEqual(pair, self.events[code]['questions'])
                also = self.events[code]['paper']['url']
            elif code == 'V078':
                also = old[code]['reference']
                self.assertEqual(entry['reference'], entry['reader'] + '#page=8')
            else:
                self.assertEqual(entry['reference'], old[code]['reference'])
                also = ' | '.join(s['url'] for s in r['sources'])
            src, = r['standard_sources']
            self.assertEqual(list(item.values()), [
                code, topic['subject'], str(grade), '沿用' if code in self.events else '新增',
                topic['title'], entry['name'], entry['volume'], str(printed or ''), str(leaf or ''),
                entry['reference'], also, entry['location'], r['section'], str(src['printed']),
                str(src['pdf']), src['url'], *pair, '是' if code == 'V078' else '否'])
            for url in [entry['reference'], src['url'], *also.split(' | ')]:
                self.assertIn(f'href="{url}"', unescape(self.teacher))

    def test_each_question_and_key(self):
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual((len(self.bank), len(answers)), (8, 8))
        self.assertEqual(sum('.r778-' in key for key in self.bank), 4)
        self.assertNotRegex(self.student, r'data-key=|<aside|<details|id="score"|答案与解析|teacher/|\.csv|\.json|\.\./')
        self.assertEqual(re.findall(r'href="([^"]+)"', self.student), ['water.html'])
        for html in (self.teacher, self.student):
            self.assertNotRegex(html, r'<(?:script|link|img|iframe)\b[^>]*(?:src|href)="https?://')
            cards = re.findall(r'<article id="([^"]+)"[^>]*>(.*?)</article>', html, re.S)
            self.assertEqual([c for c, _ in cards], list(PAIRS))
            for index, (code, card) in enumerate(cards):
                fields = re.findall(r'<fieldset\b(.*?)</fieldset>', card, re.S)
                row = self.rows[code]
                for j, (field, key, letter) in enumerate(zip(fields, row['questions'], PAIRS[code][-1], strict=True)):
                    q = self.bank[key]
                    mode = ('基础', '迁移')[j]
                    self.assertEqual((q['topic'], q['transfer'], 'ABC'[q['correct']]), (row['topic'], bool(j), letter))
                    self.assertIn(mode + '　' + q['prompt'], plain(field))
                    radios = re.findall(r'<input type="radio" name="([^"]+)" value="(.)">', field)
                    self.assertEqual(radios, [(key, k) for k in 'ABC'])
                    labels = re.findall(r'<label>(.*?)</label>', field)
                    self.assertEqual(list(map(plain, labels)), [f'{k}. {v}' for k, v in zip('ABC', q['options'], strict=True)])
                    self.assertEqual(answers[2*index+j], dict(组号=code, 类别=mode, 题号=key, 答案=letter, 解析=q['feedback']))
                    if html is self.teacher:
                        self.assertIn(f'data-key="{letter}"', field)
                        self.assertIn(letter + '　' + q['feedback'], plain(field))
                    for name in ('student/index.html', 'student/water.html'):
                        student = unescape(self.files[name].decode())
                        self.assertNotIn(q['feedback'], student)
                        self.assertNotIn(q['hint'], student)

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Install jsdom to test the offline controls')
        subprocess.run([node, '-e', DOM], input=json.dumps([self.teacher, self.student,
                       ''.join(r[-1] for r in PAIRS.values())]), text=True, cwd=ROOT, check=True, timeout=30)


DOM = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict')
const [main,student,keys]=JSON.parse(require('fs').readFileSync(0,'utf8'))
for(const html of [main,student]){
  const {window:w}=new JSDOM(html,{runScripts:'dangerously',url:'file:///index.html#V048'})
  const d=w.document, get=k=>d.getElementById(k), fields=[...d.querySelectorAll('fieldset')]
  const show=(...ids)=>{
    assert.deepEqual([...d.querySelectorAll('article:not([hidden])')].map(a=>a.id),ids)
    assert.equal(get('count').textContent,ids.length+' 组 · '+(2*ids.length)+' 题')
    assert.equal(get('empty').hidden,!!ids.length)
    assert.equal(get('print').disabled,!ids.length)
    if(html===main) assert.equal(get('score').disabled,!ids.length)
  }
  const set=(k,v)=>{get(k).value=v;get(k).dispatchEvent(new w.Event(k==='query'?'input':'change'))}
  const score=(r,b,u)=>{
    if(html===student) return
    get('score').click()
    assert.equal(get('result').textContent,'答对 '+r+' 题，答错 '+b+' 题，未答 '+u+' 题')
  }
  show('V048'); score(0,0,2)
  fields[0].querySelector('[value=A]').click(); score(0,1,1)
  get('reset').click(); show('V048','V078','V065','V074')
  fields.forEach((f,i)=>f.querySelector('input[value="'+keys[i]+'"]').click())
  score(8,0,0)
  set('kind','思想政治');show('V078','V065','V074')
  set('material','compare');show('V065','V074');score(4,0,0)
  set('query','v074');show('V074')
  set('kind','地理');show()
  w.location.hash='#V078';w.dispatchEvent(new w.Event('hashchange'));show('V078')
  get('reset').click();set('material','web');show('V048')
  set('material','page');show('V078');score(2,0,0)
  let prints=0
  w.print=()=>prints++
  w.dispatchEvent(new w.Event('beforeprint'));get('print').click()
  assert.equal(prints,1)
  assert.equal(d.querySelectorAll('fieldset details[open]').length,html===main?2:0)
  w.dispatchEvent(new w.Event('afterprint'));assert.equal(d.querySelectorAll('details[open]').length,0)
  get('reset').click();assert.equal(d.querySelectorAll('input:checked').length,8)
  w.close()
}
"""


if __name__ == '__main__':
    unittest.main()
