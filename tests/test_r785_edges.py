"""Exhaust the V055 single-species selections and keep the study proportions fixed."""
import json
from pathlib import Path
import shutil
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R785'
DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM, VirtualConsole} = require('jsdom');
const fs = require('node:fs');
const errors = [];
const {window} = new JSDOM(fs.readFileSync('edges.html','utf8'), {
  url:'file:///R785/edges.html', runScripts:'dangerously',
  virtualConsole:new VirtualConsole().on('jsdomError', e => errors.push(e.message))
});
const d = window.document, id = key => d.getElementById(key);
const study = id('study').outerHTML;
const names = ['低纬端', '高纬端', '低海拔端', '高海拔端'];
const buttons = ['latLow', 'latHigh', 'altLow', 'altHigh'].map(id);
assert.equal(d.querySelectorAll('button[aria-pressed]').length, 4);
assert.deepEqual(buttons.map(b => b.textContent), names);
const bars = Array.from(d.querySelectorAll('#study rect'));
assert.deepEqual(bars.map(e => Number(e.getAttribute('width'))), [1000, 330, 78]);
assert.ok(bars.every(b => Number(b.getAttribute('x')) === 0));
const inset = Number(bars[2].getAttribute('y'));
assert.ok(inset > 0 && inset + Number(bars[2].getAttribute('height')) < Number(bars[1].getAttribute('height')));
assert.equal(d.querySelector('header a').href,'file:///R785/teacher.html#V055');
assert.equal(d.querySelector('footer a').href,JSON.parse(fs.readFileSync('journal.json','utf8')).current.reference);
let prints = 0;
window.print = () => prints++;
function check(mask) {
  const selected = names.filter((_, i) => mask & (1 << i));
  const missing = names.filter(n => !selected.includes(n));
  // Counting ends alone is insufficient. Two latitude-only or altitude-only
  // records fail the first criterion, unlike the four mixed two-end cases.
  const both = selected.some(n => n.includes('纬')) && selected.some(n => n.includes('海拔'));
  const all = selected.length === 4;
  assert.deepEqual(buttons.map(b => b.getAttribute('aria-pressed')), names.map(n => String(selected.includes(n))));
  assert.equal(id('count').textContent, '已覆盖 ' + selected.length + ' / 4 端');
  for (const [key, value] of [['both', both], ['all', all]]) {
    assert.equal(id(key).textContent, value ? '满足' : '未满足');
    assert.equal(id(key).parentElement.dataset.met, String(value));
  }
  const result = id('detail').textContent;
  if (!mask) assert.match(result, /尚未选择/);
  else if (all) assert.match(result, /两项都满足/);
  else if (both) assert.ok(result.includes('还缺' + missing.join('、') + '。'));
  else assert.ok(result.includes((mask < 4 ? '海拔' : '纬度') + '维度还没有记录'));
  assert.equal(id('study').outerHTML, study);
  assert.deepEqual(errors, []);
}
check(0);
for (let mask = 0; mask < 16; mask++) {
  id('reset').click();
  buttons.forEach((b, i) => { if (mask & (1 << i)) b.click(); });
  check(mask);
  buttons.forEach((b,i) => {
    b.click();
    check(mask ^ (1 << i));
    b.click();
    check(mask);
  });
}
id('three').click();
check(7);
id('print').click();
assert.equal(prints,1);
check(7);
id('four').click();
check(15);
id('reset').click();
check(0);
window.close();
"""


class Edges(unittest.TestCase):
    def test_journal_context_and_offline_page(self):
        article = json.loads((HERE / 'journal.json').read_bytes())
        html = (HERE / 'edges.html').read_text(encoding='utf-8')
        self.assertEqual((article['id'], article['printed'], article['pdf']), ('V055', 8, 8))
        self.assertIn('href="' + article['current']['reference'] + '"', html)
        self.assertIn('href="teacher.html#V055"', html)
        for text in ('物种分布的四个边缘', '模拟物种', '不要求在地图的四角设站',
                     '约 33%', '7.8%', '不能相加', '@media print', 'size:A4'):
            self.assertIn(text, html)
        self.assertNotRegex(html, r'(?i)<(?:script|img|iframe)\b[^>]*\bsrc\s*=|<link\b|@import|\bfetch\(')
        self.assertTrue(all(q not in html for q in article['current']['diagnostic_questions']))

    def test_sixteen_states_and_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to check all 16 classroom selections')
        subprocess.run([node, '-e', DOM], cwd=HERE, check=True, timeout=30)


if __name__ == '__main__':
    unittest.main()
