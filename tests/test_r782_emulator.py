"""Offline WelcomeApp classroom model. Set NODE_PATH to the jsdom installation."""
import json
from pathlib import Path
import shutil
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R782'
DOM = r"""
const {JSDOM, VirtualConsole} = require('jsdom');
const assert = require('node:assert/strict');
const errors = [];
const {window} = new JSDOM(require('node:fs').readFileSync('handoff/R782/emulator.html','utf8'), {
  url: 'file:///R782/student/emulator.html', runScripts: 'dangerously',
  virtualConsole: new VirtualConsole().on('jsdomError', e => errors.push(e.message))
});
const doc=window.document, el=id=>doc.getElementById(id);
const click=id=>el(id).click();
const rows=()=>Array.from(el('log').rows,r=>Array.from(r.cells,c=>c.textContent));
const logos=[el('quietLogo'),el('soundLogo')];
function state(running, popup, quiet, sound) {
  assert.equal(el('start').disabled,running);
  assert.equal(el('stop').disabled,!running);
  for (const logo of logos) {
    assert.equal(logo.hidden,!running);
    assert.equal(logo.disabled,!running);
    assert.ok(logo.querySelector('svg'));
    const screen=logo.parentElement;
    assert.equal(screen.querySelector('strong').textContent,running?'欢迎你！':'未启动');
    assert.equal(screen.querySelector('.popup').textContent,popup);
  }
  assert.equal(el('quietResult').textContent,quiet);
  assert.equal(el('soundResult').textContent,sound);
  assert.deepEqual(errors,[]);
}
function idle() {
  state(false,'','—','—');
  click('quietLogo');
  click('stop');
  assert.deepEqual(rows(),[['尚无操作']]);
  assert.equal(el('count').textContent,'0 条');
}
assert.equal(doc.querySelector('nav a').href,'file:///R782/student/index.html#V016');
assert.equal(doc.querySelectorAll('a, [src], audio, video, iframe, object, embed').length,1);
idle();
const expected=[];
for (let round=1; round<=3; round++) {
  click('start');
  click('start'); // Disabled while the app is running.
  state(true,'','无声','响一次');
  expected.push([round+' · 启动','欢迎页','播放','无声','响一次']);
  assert.deepEqual(rows(),expected);
  const backgrounds=logos.map(b=>window.getComputedStyle(b.parentElement).backgroundColor);
  click(round===2?'soundLogo':'quietLogo');
  state(true,'提示 · 第 1 次','无声','无声');
  assert.deepEqual(logos.map(b=>window.getComputedStyle(b.parentElement).backgroundColor),backgrounds);
  expected.push([round+' · 点击','弹提示','无','无声','无声']);
  click('stop');
  state(false,'','—','—');
  expected.push([round+' · 关闭','已关闭','无','—','—']);
  assert.deepEqual(rows(),expected);
}
click('start');
click('soundLogo');
click('quietLogo');
state(true,'提示 · 第 2 次','无声','无声');
assert.deepEqual(rows(),[...expected.slice(3), ['4 · 启动','欢迎页','播放','无声','响一次'],
  ['4 · 点击','弹提示','无','无声','无声'], ['4 · 点击','弹提示','无','无声','无声']]);
assert.match(el('count').textContent,/12 条.*最近九条/);
let printed=0;
window.print=()=>printed++;
const before=rows();
click('print');
assert.equal(printed,1);
assert.deepEqual(rows(),before);
click('reset');
idle();
click('start');
assert.deepEqual(rows(),[expected[0]]);
window.close();
"""


class Emulator(unittest.TestCase):
    def test_offline_scope_and_no_answer_key(self):
        html = (HERE / 'emulator.html').read_text(encoding='utf-8')
        source = json.loads((HERE / 'mobile.json').read_bytes())
        templates = json.loads((HERE.parent / 'R775/mobile.json').read_bytes())['templates']
        welcome, = [r for r in templates if r['id'] == source['id']]
        self.assertIn('Player.Start', welcome['scope'])
        self.assertIn('Notifier.ShowAlert', welcome['scope'])
        self.assertIn('不能播放声音', source['reason'])
        for text in ('WelcomeApp', '讲义中的无声模拟环境', '课堂模拟的可播放环境', '不代表所有模拟器',
                     '离线模拟', 'Troubleshooting Connection Problems', 'index.html#V016', "default-src 'none'",
                     '@media print', 'size:A4'):
            self.assertIn(text, html)
        self.assertNotRegex(html, r'https?://|\b(?:Audio|AudioContext|speechSynthesis|fetch|XMLHttpRequest)\b|掌声|问候|变色')
        bank = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        pair = [q for q in bank['questions'] if q['id'].startswith(source['topic'] + '.r782-v016-')]
        self.assertEqual(len(pair), 2)
        for question in pair:
            for text in [question['feedback'], question['hint'], *question['options']]:
                self.assertNotIn(text, html)

    def test_start_tap_close_reset_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Install jsdom to replay offline controls')
        subprocess.run([node, '-e', DOM], cwd=ROOT, check=True, timeout=30)


if __name__ == '__main__':
    unittest.main()
