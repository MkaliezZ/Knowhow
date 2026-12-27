"""Replay the standalone R781 survey controls offline with Node and jsdom."""
from pathlib import Path
import shutil
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM, VirtualConsole} = require('jsdom');
const errors = [];
const consoleLog = new VirtualConsole().on('jsdomError', e => errors.push(e.message));
const {window} = new JSDOM(require('node:fs').readFileSync('handoff/R781/survey.html', 'utf8'), {
  runScripts: 'dangerously', virtualConsole: consoleLog, url: 'file:///R781/survey.html'
});
const one = s => window.document.querySelector(s);
const all = s => Array.from(window.document.querySelectorAll(s));
function visible(node) {
  for (; node; node = node.parentElement) {
    const style = window.getComputedStyle(node);
    if (node.hasAttribute('hidden') || style.display === 'none' || style.visibility === 'hidden') return false;
  }
  return true;
}
function select(id, value) {
  const menu = one('#' + id);
  menu.value = value;
  menu.dispatchEvent(new window.Event('change', {bubbles:true}));
}
function check(section, dive, plan) {
  for (const [key, value] of Object.entries({section, dive, plan})) {
    const menu = one('#' + key);
    assert.equal(menu.value, value);
    const selected = Array.from(menu.options).find(o => o.value === value);
    assert.equal(one('#' + key + 'Label').textContent, (key === 'dive' ? '潜次 · ' : '') + selected.text);
  }
  const n = {all:22, A:12, B:11}[section];
  assert.equal(all('#sectionMap circle').filter(visible).length, n);
  const labels = all('#sectionMap text').filter(visible).map(el => el.textContent)
    .filter(t => /^\d+$/.test(t)).map(Number).sort((x,y) => x-y);
  assert.deepEqual(labels, section === 'A' ? [0,11,12,13,14,15,16,17,18,19,20,21]
                                           : Array.from({length:n}, (_, i) => i));
  const rows = all('#records tbody tr:not([hidden])');
  const expected = ['136', '137', '137', '138'].filter(x => dive === 'all' || dive === x);
  assert.deepEqual(rows.map(r => r.cells[1].textContent), expected);
  assert.ok(rows.every(visible));
  const first = [5,6,7,8], second = plan === 'repeat' ? first : [3,7,11,15];
  const cells = new Set([...first, ...second]);
  assert.equal(all('#frames circle').length, 4);
  assert.equal(all('#frames path').length, 4);
  assert.deepEqual(one('#frames').getAttribute('aria-label').match(/\d+/g).map(Number), [...first, ...second]);
  assert.deepEqual(one('#coverage').textContent.match(/\d+/g).map(Number), [8, cells.size]);
  const tiles = all('#frames rect');
  assert.equal(tiles.length, 16);
  const blank = tiles[0].getAttribute('fill');
  tiles.forEach((tile,i) => assert.equal(tile.getAttribute('fill') !== blank, cells.has(i+1)));
  assert.deepEqual(errors, []);
}

let prints = 0;
window.print = () => prints++;
check('all', 'all', 'repeat');
select('section', 'A');
select('dive', '136');
check('A', '136', 'repeat');
select('plan', 'cross');
select('dive', '137');
check('A', '137', 'cross');
select('section', 'B');
select('dive', '138');
check('B', '138', 'cross');
one('#print').click();
assert.equal(prints, 1);
check('B', '138', 'cross');
one('#reset').click();
check('all', 'all', 'repeat');
assert.equal(one('footer a').href, 'file:///R781/index.html#V040');
window.close();
"""


class SurveyControls(unittest.TestCase):
    def test_station_map_dive_table_and_simulation(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Install jsdom to replay offline controls')
        subprocess.run([node, '-e', DOM], cwd=ROOT, check=True, timeout=30)


if __name__ == '__main__':
    unittest.main()
