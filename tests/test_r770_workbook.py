"""Check R770 offline worksheets, answer isolation and interactive grading."""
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
HERE = ROOT / 'handoff/R770'
FRESH = ['V129', 'V131', 'V134', 'V140', 'V141', 'V143', 'V145']


def table(raw):
    return list(csv.DictReader(StringIO(raw.decode('utf-8-sig'), newline='')))


def plain(html):
    return unescape(re.sub(r'<[^>]+>', '', html))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R770-handoff.zip') as archive:
            cls.names = archive.namelist()
            cls.files = {n: archive.read(n) for n in cls.names}
        cls.sheets = [cls.files[path].decode() for path in ('index.html', 'student/index.html')]
        cls.rows = json.loads((HERE / 'native.json').read_bytes())
        cls.ids = [r['id'] for r in cls.rows]
        cls.keys = [key for row in cls.rows for key in row['questions']]
        needed = set(cls.keys)
        cls.bank = {}
        for subject in ('information-technology-senior', 'chemistry', 'geography', 'biology', 'science'):
            data = json.loads((ROOT / f'content/subjects/{subject}.json').read_bytes())
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in needed)

    def test_files_and_registry(self):
        copies = ['review.csv', 'sources.csv', 'remaining.csv']
        copies += [f'teacher/{s}.json' for s in ('native', 'biology', 'imagery', 'it', 'journal', 'bulletins')]
        self.assertCountEqual(self.names, copies + ['index.html', 'student/index.html', 'imagery.html',
                                                  'teacher/answers.csv'])
        for path in copies:
            self.assertTrue(self.files[path] == (HERE / Path(path).name).read_bytes(), path)
        teacher, student = self.sheets
        for path in ('student/index.html', 'teacher/answers.csv', 'imagery.html'):
            self.assertTrue(f'href="{path}"' in teacher, path)
        self.assertFalse(re.search(r'href=["\'](?:\.\./)?(?:index\.html|teacher/|imagery\.html)', student))
        self.assertFalse(re.search(r'data-(?:key|correct|answer|solution|feedback)\b|id="(?:score|result)"'
                                   r'|<details\b|<aside\b|<a\b|答案与解析', student))
        self.assertEqual(len(self.ids), 49)
        self.assertEqual(len(self.bank), 98)
        self.assertCountEqual(self.keys, list(self.bank))
        self.assertEqual([r['id'] for r in self.rows if all('.r770-' in k for k in r['questions'])], FRESH)
        self.assertTrue(self.files['remaining.csv'] == (HERE.parent / 'R769/remaining.csv').read_bytes())
        review = table(self.files['review.csv'])
        self.assertEqual([r['登记号'] for r in review], self.ids)
        sources = table(self.files['sources.csv'])
        self.assertEqual(len(sources), 92)
        ledger = {r['登记号']: r for r in sources if r['原始资料基础题']}
        self.assertCountEqual(ledger.keys(), self.ids)
        for record, row in zip(review, self.rows, strict=True):
            code = row['id']
            src, rule, entry = row['source'], row['curriculum'], ledger[code]
            self.assertEqual([record[k] for k in ('年级', '学科', '知识点编号', '原登记链接', '新增题')],
                             [str(row['grade']), row['subject'], row['topic'], row['reference'],
                              '是' if code in FRESH else '否'])
            self.assertEqual([record[k] for k in ('核对原件', '原件SHA256', '课标链接', '课标SHA256')],
                             [src['url'], src['sha256'], rule['url'], rule['sha256']])
            self.assertEqual([record['基础题号'], record['迁移题号']], row['questions'])
            self.assertEqual([entry['原始资料基础题'], entry['原始资料迁移题']], row['questions'])
            self.assertEqual((entry['原件入口'], entry['原始资料定位']), (src['url'], src['locator']))

    def test_cards_figures_and_answers(self):
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([a['题号'] for a in answers], self.keys)
        sheets = []
        for html in self.sheets:
            cards = re.findall(r'<article\b[^>]*\bid="(V\d+)"[^>]*>(.*?)</article>', html, re.S)
            self.assertEqual([code for code, _ in cards], self.ids)
            sheets.append(dict(cards))
        student = unescape(self.sheets[1])
        figures = []
        for i, row in enumerate(self.rows):
            code = row['id']
            fields = [re.findall(r'<fieldset\b[^>]*>(.*?)</fieldset>', cards[code], re.S) for cards in sheets]
            self.assertEqual([len(pair) for pair in fields], [2, 2], code)
            for j, key in enumerate(row['questions']):
                q, answer = self.bank[key], answers[2*i + j]
                self.assertEqual((q['topic'], q['type'], q['transfer']), (row['topic'], 'choice', bool(j)), key)
                letter = chr(65 + q['correct'])
                self.assertEqual(list(answer.values()), [code, row['subject'], str(row['grade']),
                                 ('基础', '迁移')[j], key, letter, q['options'][q['correct']], q['feedback']])
                self.assertIn(q['feedback'], plain(fields[0][j]), key)
                self.assertIn(f'<b>{letter}</b>　', fields[0][j], key)
                for private in (q['feedback'], q['hint']):
                    self.assertFalse(private in student, key)
                if 'figure' in q:
                    figures.append((code, j))
                for pair in fields:
                    field = pair[j]
                    self.assertIn(q['prompt'], plain(field), key)
                    labels = re.findall(r'<label\b[^>]*>(.*?)</label>', field, re.S)
                    self.assertEqual(len(labels), len(q['options']), key)
                    for n, (label, option) in enumerate(zip(labels, q['options'], strict=True)):
                        value = chr(65 + n)
                        self.assertIn(f'type="radio" name="{key}" value="{value}"', label)
                        self.assertEqual(plain(label), f'{value}. {option}', key)
                    svg = re.findall(r'<svg\b.*?</svg>', field, re.S)
                    self.assertEqual(len(svg), int('figure' in q), key)
                    if svg:
                        marks = q['figure']['marks']
                        self.assertIn(q['figure']['caption'], plain(field), key)
                        labels = re.findall(r'<text\b[^>]*>(.*?)</text>', svg[0])
                        self.assertEqual([unescape(v) for v in labels],
                                         [m['text'] for m in marks if m['type'] == 'label'])
                        dots = re.findall(r'<circle cx="([^"]+)" cy="([^"]+)"', svg[0])
                        self.assertEqual(dots, [tuple(map(str, m['at'])) for m in marks if m['type'] == 'dot'])
        self.assertEqual(figures, [('V052', 1), ('V053', 0), ('V206', 0), ('V206', 1)])

    def test_filters_and_grading(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        payload = [self.sheets, self.rows, FRESH, [self.bank[k]['correct'] for k in self.keys]]
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=30,
                       input=json.dumps(payload, ensure_ascii=False))


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM} = require('jsdom')
const [sheets, rows, fresh, answers] = JSON.parse(require('fs').readFileSync(0, 'utf8'))
const ids = rs => rs.map(r => r.id)
for (const [student, html] of sheets.entries()) {
  const {window} = new JSDOM(html, {runScripts:'dangerously'})
  const d = window.document, get = id => d.getElementById(id)
  const visible = () => [...d.querySelectorAll('article:not([hidden])')].map(a=>a.id)
  const set = (id, v) => {
    const el = get(id)
    if (id==='fresh') el.checked = v
    else el.value = String(v)
    el.dispatchEvent(new window.Event(id==='query' ? 'input' : 'change', {bubbles:true}))
  }
  function reset() {
    get('reset').click()
    assert.deepEqual(visible(), ids(rows))
    assert.equal(get('query').value, '')
    assert.equal(get('fresh').checked, false)
  }
  assert.deepEqual(visible(), ids(rows))
  for (const col of ['grade','subject']) {
    for (const val of new Set(rows.map(r=>r[col]))) {
      set(col,val)
      assert.deepEqual(visible(), ids(rows.filter(r=>r[col]===val)))
    }
    reset()
  }
  set('fresh',true)
  assert.deepEqual(visible(),fresh)
  set('grade',11)
  assert.deepEqual(visible(), fresh.filter(c=>c!=='V129'))
  set('query','V143')
  assert.deepEqual(visible(),['V143'])
  set('subject','地理')
  assert.deepEqual(visible(),[])
  assert.equal(get('print').disabled,true)
  if (!student) assert.equal(get('score').disabled,true)
  reset()
  const lists = [...d.querySelectorAll('article fieldset')].map(f=>[...f.querySelectorAll('input[type=radio]')])
  assert.equal(lists.length,98)
  assert.equal(new Set(lists.map(xs=>xs[0].name)).size,98)
  assert.equal(d.querySelectorAll('input[type=radio]:checked').length,0)
  set('grade',6)
  assert.deepEqual(visible(),['V206'])
  assert.equal(get('print').disabled,false)
  assert.equal(get('count').textContent,'1 组 · 2 题')
  const tide = lists.slice(-2)
  tide[0][answers.at(-2)].click()
  if (!student) {
    get('score').click()
    assert.equal(get('result').textContent,'答对 1 题，答错 0 题，未答 1 题')
  }
  tide[1][(answers.at(-1)+1)%tide[1].length].click()
  assert.equal(d.querySelectorAll('#V206 input[type=radio]:checked').length,2)
  if (!student) {
    function score(right,wrong) {
      assert.equal(get('result').textContent,'')
      get('score').click()
      assert.equal(get('result').textContent,'答对 '+right+' 题，答错 '+wrong+' 题，未答 0 题')
    }
    score(1,1)
    d.querySelector('#V206 fieldset details').open=true
    window.dispatchEvent(new window.Event('beforeprint'))
    assert.equal(d.querySelectorAll('#V206 fieldset details[open]').length,2)
    assert.equal(d.querySelectorAll('article[hidden] fieldset details[open]').length,0)
    window.dispatchEvent(new window.Event('afterprint'))
    assert.equal(d.querySelectorAll('#V206 fieldset details[open]').length,1)
    reset()
    lists.forEach((opts,i) => opts[answers[i]].click())
    score(98,0)
    lists[0][(answers[0]+1)%lists[0].length].click()
    score(97,1)
  }
  window.close()
}
"""


if __name__ == '__main__':
    unittest.main()
