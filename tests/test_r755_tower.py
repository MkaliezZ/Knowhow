"""Replay the V022 teacher demonstration. Node and jsdom enable the live DOM check."""
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R755'


class HanoiTeacher(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = run_path(str(HERE / 'tower.py'))['render']().decode('utf-8')
        cls.paths = json.loads(re.search(r'<script id="data" type="application/json">(.*?)</script>',
                                         cls.page, re.S).group(1))

    def test_teacher_scope_and_question_answers(self):
        self.assertIn('href="index.html"', self.page)
        self.assertNotRegex(self.page, r'(?i)(?:href|src)="(?:https?:|//)')
        self.assertIn('教师演示与答案', self.page)
        self.assertIn('印刷第131页，国家平台图138', self.page)
        row, = [r for r in json.loads((HERE / 'alternates.json').read_bytes()) if r['id'] == 'V022']
        self.assertEqual((row['grade'], row['topic_grade'], row['printed'], row['leaf']), (11, 12, 131, 138))
        bank = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        answers = {q['id']: q['options'][q['correct']] for q in bank['questions'] if q['id'] in row['questions']}
        basic, transfer = [answers[q] for q in row['questions']]
        self.assertEqual(basic, '把甲柱底盘移到丙柱')
        self.assertIn(f'共 {len(self.paths["4"])} 步', transfer)
        self.assertIn('把甲柱的 3 号盘移到丙柱', self.page)

    def test_all_positions_and_bridge_steps(self):
        self.assertEqual(set(self.paths), {'3', '4'})
        for count, path in self.paths.items():
            n = int(count)
            disks = list(range(n, 0, -1))
            rods = [disks.copy(), [], []]
            midway = 2 ** (n - 1) - 1
            self.assertEqual(len(path), 2 * midway + 1)
            self.assertIn(f'{midway}＋1＋{midway}＝{len(path)} 步', self.page)
            for i, (disk, start, end) in enumerate(path):
                self.assertIn(start, range(3))
                self.assertIn(end, range(3))
                self.assertNotEqual(start, end)
                if i == midway:
                    self.assertEqual(rods, [[n], disks[1:], []])
                    self.assertEqual([disk, start, end], [n, 0, 2])
                self.assertEqual(rods[start].pop(), disk)
                self.assertTrue(not rods[end] or rods[end][-1] > disk)
                rods[end].append(disk)
            self.assertEqual(rods, [[], [], disks])

    def test_print_layout_and_keyboard(self):
        for expected in ('@media(max-width:520px)', '@media print', '@page{size:A4',
                         'width=device-width', 'aria-live="polite"', 'aria-pressed',
                         'beforeprint', 'afterprint', 'keydown', 'Escape'):
            self.assertIn(expected, self.page)
        self.assertEqual(self.page.count('<button class="rod">'), 3)

    def test_controls_playback_and_print_restore(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Install jsdom and set NODE_PATH to include it for the DOM check')
        subprocess.run([node, '-e', DOM_TEST], cwd=ROOT, input=self.page, text=True, check=True, timeout=25)


DOM_TEST = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const html = require('node:fs').readFileSync(0, 'utf8');
let timer, prints = 0;
const {window:w} = new JSDOM(html, {runScripts:'dangerously', beforeParse(w) {
  w.setInterval = fn => {assert.equal(timer, undefined); timer = fn; return 1};
  w.clearInterval = () => {timer = undefined};
  w.print = () => {prints++};
}});
const get = id => w.document.getElementById(id);
const click = id => get(id).click();
const key = key => w.document.dispatchEvent(new w.KeyboardEvent('keydown', {key}));
const rods = [...w.document.querySelectorAll('.rod')];
const board = () => rods.map(r => [...r.querySelectorAll('.disk')].map(d => Number(d.textContent)));
const printEvent = name => w.dispatchEvent(new w.Event(name));
const ticks = n => {for (let i=0; i<n; i++) timer()};
for (const n of [3,4]) {
  get('size').value = String(n);
  get('size').dispatchEvent(new w.Event('change'));
  const disks = Array.from({length:n}, (_,i)=>n-i);
  const midway = 2**(n-1)-1;
  assert.deepEqual(board(), [disks, [], []]);
  assert.ok(get('undo').disabled);
  key('2');
  assert.match(get('notice').textContent,/空/);
  key('1'); key('Escape');
  assert.equal(rods[0].getAttribute('aria-pressed'), 'false');
  click('play'); click('play');
  assert.equal(timer, undefined);
  click('play'); ticks(midway);
  assert.equal(timer, undefined);
  assert.deepEqual(board(), [[n],disks.slice(1),[]]);
  assert.match(get('notice').textContent,/哪一个盘/);
  key('1'); key('2');
  assert.match(get('notice').textContent,/大盘不能压小盘/);
  assert.deepEqual(board(), [[n],disks.slice(1),[]]);
  key('3');
  assert.deepEqual(board(), [[],disks.slice(1),[n]]);
  click('undo');
  assert.deepEqual(board(), [[n],disks.slice(1),[]]);
  click('next'); click('play'); ticks(midway);
  assert.equal(timer, undefined);
  assert.deepEqual(board(), [[],[],disks]);
  assert.ok(get('play').disabled && get('next').disabled);
  click('undo'); click('next');
  assert.deepEqual(board(), [[],[],disks]);
  click('reset');
  rods[0].click(); rods[n===3?1:2].click();
  assert.ok(get('next').disabled && get('play').disabled);
  click('undo');
  assert.ok(!get('next').disabled && !get('play').disabled);
  click('bridge');
  assert.deepEqual(board(), [[n],disks.slice(1),[]]);
  get('guide').open = n===4;
  click('play'); click('print');
  printEvent('beforeprint'); printEvent('beforeprint');
  assert.equal(timer, undefined);
  assert.ok(get('guide').open);
  printEvent('afterprint');
  assert.equal(get('guide').open,n===4);
  assert.deepEqual(board(), [[n],disks.slice(1),[]]);
}
assert.equal(prints,2);
w.close();
"""


if __name__ == '__main__':
    unittest.main()
