"""R775 · compare the live lists, simulated save and reopen in jsdom."""
from pathlib import Path
import shutil
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "handoff/R775/tinydb.html"


class TinyDB(unittest.TestCase):
    def test_offline(self):
        html = PAGE.read_text(encoding="utf-8")
        self.assertIn('href="index.html"', html)
        self.assertIn('@page{size:A4', html)
        for forbidden in ("<script src", "https://", "fetch(", "localStorage", "indexedDB",
                          "sessionStorage", "答题", "正确答案", "teacher/"):
            self.assertNotIn(forbidden, html)

    def test_delete_save_reopen(self):
        node = shutil.which("node")
        if not node or subprocess.run([node, "-e", "require.resolve('jsdom')"], cwd=ROOT, capture_output=True).returncode:
            self.skipTest("NODE_PATH 指向安装 jsdom 的 node_modules")
        subprocess.run([node, "-e", r"""
const fs = require('fs'), {JSDOM}=require('jsdom'), assert=require('node:assert/strict');
const {window:w} = new JSDOM(fs.readFileSync(process.argv[1],'utf8'),{runScripts:'dangerously'});
const el=id=>w.document.getElementById(id), press=id=>el(id).click();
const rows=id=>Array.from(el(id).rows,r=>Array.from(r.cells,c=>c.textContent).slice(1));
const live=()=>rows('working'), saved=()=>rows('saved'), base=saved();
assert.equal(base.length,4);
assert.equal(el('place').selectedIndex,1);
assert.deepEqual(live(),base);
press('single');
const shifted=[base[0],[base[2][0],base[1][1]],[base[3][0],base[2][1]],['缺项',base[3][1]]];
assert.deepEqual(live(),shifted);
assert.deepEqual(saved(),base);
assert.match(el('workCheck').textContent,/2 行错位，1 行缺项/);
press('save'); press('open');
assert.deepEqual(live(),shifted);
assert.deepEqual(saved(),shifted);
assert.equal(el('saveCheck').dataset.issue,'true');
press('reset');
for(let i=0;i<4;i++){
  const select=el('place');
  select.selectedIndex=i;select.dispatchEvent(new w.Event('change'));
  assert(el('working').rows[i].classList.contains('selected'));
  const rest=base.filter((_,k)=>k!==i);
  press('both');assert.deepEqual(live(),rest);assert.deepEqual(saved(),base);
  press('open');assert.deepEqual(live(),base);
  el('place').selectedIndex=i;
  press('both');press('save');press('open');
  assert.deepEqual(saved(),rest);assert.deepEqual(live(),rest);
  assert.equal(el('workCheck').dataset.issue,'false');
  press('single');assert.deepEqual(saved(),rest);
  press('reset');assert.deepEqual(saved(),base);
}
for(let i=0;i<4;i++) press('both');
assert(el('both').disabled && el('single').disabled && el('place').disabled);
press('save');press('open');
assert.equal(el('working').textContent,'两表均为空');
let printed=0;w.print=()=>printed++;
press('print');assert.equal(printed,1);
w.close();
""", str(PAGE)], cwd=ROOT, check=True, timeout=30)


if __name__ == "__main__":
    unittest.main()
