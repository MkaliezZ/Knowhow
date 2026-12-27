"""Check V026 offline reconstruction, traversal, playback and partial-tree states."""
import json
from pathlib import Path
import shutil
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R765'
CODE = 'M A # D # # B C # # #'


class TreeR765(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = (HERE / 'tree.html').read_text(encoding='utf-8')

    def test_source_and_answer(self):
        row, = [r for r in json.loads((HERE / 'alternates.json').read_bytes()) if r['id'] == 'V026']
        bank = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        question, = [q for q in bank['questions'] if q['id'] == row['questions'][1]]
        self.assertTrue(question['transfer'])
        self.assertEqual(question['topic'], row['topic'])
        self.assertIn(CODE, question['prompt'])
        self.assertEqual(question['options'][question['correct']], 'A D M C B')
        self.assertIn(CODE, self.page)
        self.assertIn(row['reference'], self.page)
        self.assertIn('href="index.html#V026"', self.page)
        self.assertNotRegex(self.page, r'<script[^>]* src|<iframe|<img|<link|fetch\(')

    def test_interactions(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        subprocess.run([node, '-e', DOM], input=self.page, text=True, check=True,
                       cwd=ROOT, timeout=15)


DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
let tick = null;
const {window} = new JSDOM(require('node:fs').readFileSync(0, 'utf8'), {
  runScripts:'dangerously',
  beforeParse(w) {
    w.setInterval = fn => { assert.equal(tick,null); tick=fn; return 1; };
    w.clearInterval = () => { tick=null; };
  }
});
const doc = window.document, el = id => doc.getElementById(id);
const click = id => el(id).click();
const count = selector => doc.querySelectorAll('#diagram '+selector).length;
const current = () => doc.querySelector('#diagram [data-current=true] text').textContent;
const check = (mode, sequence) => {
  click(mode);
  assert.equal(el('record').textContent, '—');
  assert.equal(doc.querySelector('[aria-pressed=true]').id, mode);
  assert.equal(doc.querySelectorAll('[aria-pressed=true]').length, 1);
  assert.ok(el('prev').disabled);
  let recorded=[];
  for (const [i,token] of Array.from(sequence).entries()) {
    assert.ok(!el('next').disabled);
    click('next');
    assert.equal(current(),token);
    assert.equal(count('[data-current=true]'),1);
    if (token !== '#') recorded.push(token);
    assert.equal(el('record').textContent,recorded.join(' '));
    assert.equal(count('circle'),mode==='pre'?recorded.length:5);
    assert.equal(count('rect'),mode==='pre'?i+1-recorded.length:6);
    assert.equal(count('line'),mode==='pre'?i:10);
    if (mode==='pre') {
      assert.equal(doc.querySelector('#input .now').textContent,token);
      if (i===2) assert.match(el('note').textContent,/A 的左侧为空/);
      if (i===3) assert.match(el('note').textContent,/A 的右孩子是 D/);
      if (i===7) assert.match(el('note').textContent,/B 的左孩子是 C/);
    }
  }
  assert.ok(el('next').disabled);
  assert.equal(el('play').textContent,'重放');
  click('prev');
  assert.equal(current(),sequence.at(-2));
  click('next');
  click('play');
  assert.equal(el('record').textContent,'—');
  tick();
  assert.equal(current(),sequence[0]);
  click('play');
  assert.equal(tick,null);
  click('play');
  for(let i=1;i<sequence.length;i++) tick();
  assert.equal(tick,null);
  assert.equal(el('record').textContent,recorded.join(' '));
};
check('pre','MA#D##BC###');
check('in','ADMCB');
check('post','DACBM');
click('play');
click('in');
assert.equal(tick,null);
click('next');
click('reset');
assert.equal(el('record').textContent,'—');
assert.equal(count('circle'),5);
click('pre');
assert.equal(count('circle'),0);
window.close();
"""


if __name__ == '__main__':
    unittest.main()
