"""Verify the R777 offline workbook against each placement, including repeated questions."""
import csv
from html import escape
import io
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R777'


def table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R777-handoff.zip') as z:
            cls.files = {k: z.read(k) for k in z.namelist()}
        data = json.loads((ROOT / 'content/subjects/geography.json').read_bytes())
        cls.bank = {q['id']: q for q in data['questions']}
        cls.topics = {t['id']: t for t in data['topics']}
        cls.teacher = cls.files['index.html'].decode()
        cls.student = cls.files['student/index.html'].decode()

    def test_source_and_curriculum_tables(self):
        for name in ('review.csv', 'remaining.csv', 'practice.csv'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for name in ('classics.json', 'scans.json', 'alignments.json'):
            self.assertEqual(self.files['teacher/' + name], (HERE / name).read_bytes())
        html = self.files['sources.html'].decode()
        rows = table(self.files['review.csv'])
        self.assertEqual((len(rows), len({r['原书影'] for r in rows})), (328, 202))
        for r in rows:
            self.assertIn('href="' + r['原书影'] + '"', html)
            if r['题组']:
                self.assertIn('href="index.html#' + r['题组'] + '"', html)
        self.assertEqual(html.count('href="index.html#'), 196)
        self.assertNotIn('href="' + next(c['previous'] for c in json.loads(self.files['teacher/classics.json'])
                                              if c['id'] == 'V086') + '"', html)
        practice = table(self.files['practice.csv'])
        self.assertEqual(len({r['题号'] for r in practice if r['课标原件']}), 387)
        self.assertEqual({r['题组'] for r in practice if not r['课标原件']}, {'G4-11-1', 'G2-28-2'})
        self.assertEqual(len(table(self.files['remaining.csv'])), 146)

    def test_all_pairs_figures_and_answers(self):
        self.assertEqual([k for k in self.files if k.startswith('student/')], ['student/index.html'])
        self.assertNotRegex(self.student, r'答案与解析|data-key=|<details|href=|<script src=')
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual((len(answers), len({r['题号'] for r in answers})), (392, 389))
        rows = [r for r in table(self.files['review.csv']) if r['题组']]
        for body, teacher in ((self.teacher, True), (self.student, False)):
            cards = re.findall(r'<article id="([^"]+)"(.*?)</article>', body, re.S)
            self.assertEqual(len(cards), 196)
            self.assertEqual(body.count('<svg '), 52)  # One diagram appears in two sets.
            self.assertEqual(len(set(re.findall(r'<input type="radio" name="([^"]+)"', body))), 392)
            for n, ((code, card), row) in enumerate(zip(cards, rows)):
                self.assertEqual(row['题组'], code)
                topic = self.topics[row['知识点编号']]
                place, = [e for e in before_r789(topic) if e.get('reference') == row['原书影']
                          and e.get('diagnostic_questions')]
                fields = re.findall(r'<fieldset(.*?)</fieldset>', card, re.S)
                self.assertEqual(len(fields), 2)
                for i, field in enumerate(fields):
                    q = self.bank[place['diagnostic_questions'][i]]
                    r = answers[2 * n + i]
                    key = 'ABC'[q['correct']]
                    self.assertEqual((r['题组'], r['题号'], r['答案'], r['解析']),
                                     (code, q['id'], key, q['feedback']))
                    self.assertIn(escape(q['prompt']), field)
                    for letter, text in zip('ABC', q['options']):
                        self.assertIn(letter + '. ' + escape(text), field)
                    self.assertEqual(f'data-key="{key}"' in field, teacher)
                    self.assertEqual(escape(q['feedback']) in field, teacher)
                    if q.get('figure'):
                        self.assertIn(escape(q['figure']['caption']), field)

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Install jsdom for the offline browser test')
        docs = [self.teacher, self.student, self.files['sources.html'].decode()]
        subprocess.run([node, '-e', DOM], input=json.dumps(docs, ensure_ascii=False), cwd=ROOT,
                       text=True, check=True, timeout=50)


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict');
const docs = JSON.parse(require('fs').readFileSync(0,'utf8'));
for (const [i,html] of docs.entries()) {
  const dom = new JSDOM(html, {runScripts:'dangerously',url:'file:///index.html#G1-59-1'});
  const d=dom.window.document, q=s=>d.querySelector(s);
  const search=(id,text)=>{q(id).value=text; q(id).oninput()};
  if (i===2) {
    search('#search','科学');
    assert.equal(d.querySelectorAll('#catalog li:not([hidden])').length,1);
    assert.match(q('#catalog li:not([hidden])').textContent,/图 2.28/);
    search('#search','G1-59-1');
    assert(q('#catalog li:not([hidden]) a[href="index.html#G1-59-1"]'));
  } else {
    assert.equal(q('article:not([hidden])').id,'G1-59-1');
    search('#find','G6-19');
    assert.equal(q('#which').length,2);
    const a=q('article:not([hidden])');
    for(const f of a.querySelectorAll('fieldset'))f.querySelector('input[value="'+(f.dataset.key||'A')+'"]').click();
    if(i===0){
      q('#check').click();
      assert.match(q('#result').textContent,/答对 2/);
      dom.window.onbeforeprint();
      assert.equal(a.querySelectorAll('details[open]').length,2);
      dom.window.onafterprint();
      assert.equal(a.querySelectorAll('details[open]').length,0);
    }
    q('#next').click();
    assert.equal(q('article:not([hidden])').querySelectorAll(':checked').length,0);
    q('#prev').click();
    assert.equal(a.querySelectorAll(':checked').length,2);
    q('#clear').click();
    assert.equal(a.querySelectorAll(':checked').length,0);
    search('#find','noneofthese');
    assert(q('#print').disabled);
    q('#reset').click();
    assert.equal(q('#which').length,196);
  }
  dom.window.close();
}
"""
