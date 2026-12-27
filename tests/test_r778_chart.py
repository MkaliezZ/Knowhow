"""Offline comparison of the ten regions and six lakes in the V048 release."""
import json
import os
from pathlib import Path
import re
import subprocess
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff/R778'


class WaterChart(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads((HERE / 'water.json').read_bytes())
        cls.html = (HERE / 'water.html').read_text(encoding='utf-8')

    def test_offline_assets_and_figure_values(self):
        page = self.html
        fig, table = self.data['figures'][1:3]
        source, = re.findall(r'<script id="readings" type="application/json">(.*?)</script>', page, re.S)
        values = json.loads(source)
        self.assertEqual(values['regions'], fig['rows'])
        self.assertEqual(values['lakes'], [{k: row[k] for k in ('name', 'index', 'quality')}
                                          for row in table['rows']])
        self.assertEqual(table['years'], [2025, 2024])
        self.assertEqual(re.findall(r'href="(.*?)"', page),
                         [fig['url'], table['url'], self.data['reference'], 'index.html'])
        self.assertNotRegex(page, r'(?i)\bsrc=|@import|url\(|fetch\(|XMLHttpRequest|data-key|答案|解析|feedback|correct')
        for text in ('2025 年 1—12 月', '无量纲', '个百分点', '刻度不同', '不能直接平均', '@media print'):
            self.assertIn(text, page)

    @unittest.skipUnless(os.getenv('NODE_PATH'), 'Set NODE_PATH to a directory containing jsdom')
    def test_all_selections(self):
        subprocess.run(['node', '-e', CHECK], input=self.html, text=True, check=True, timeout=30)


CHECK = r"""
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const {window}=new JSDOM(require('node:fs').readFileSync(0,'utf8'), {runScripts:'dangerously'});
const doc=window.document;
const byId=id=>doc.getElementById(id);
const {regions,lakes}=JSON.parse(byId('readings').textContent);
const change=(id,i)=>{
  const select=byId(id);
  select.selectedIndex=i;
  select.dispatchEvent(new window.Event('change',{bubbles:true}));
};
for(const id of ['a','b','lake']){
  const items=id==='lake'?lakes:regions;
  assert.deepEqual(Array.from(byId(id).options,x=>x.text),items.map(x=>x.name));
}
assert.equal(regions.length,10);
assert.equal(lakes.length,6);
for(let a=0;a<10;a++){
  change('a',a);
  for(let b=0;b<10;b++){
    change('b',b);
    for(const [key,scale] of [['good',100],['poor',2]]){
      const block=byId(key);
      const rows=block.querySelectorAll('.series');
      assert.equal(rows.length,2);
      [regions[a],regions[b]].forEach((r,i)=>{
        assert.ok(rows[i].firstChild.textContent.includes(r.name));
        assert.equal(rows[i].querySelector('.value').textContent,r[key].toFixed(1)+'%');
        const width=parseFloat(rows[i].querySelector('.fill').style.width);
        assert.ok(Math.abs(width*scale/100-r[key])<1e-8);
      });
      const diff=Math.round(10*regions[a][key])-Math.round(10*regions[b][key]);
      assert.ok(block.querySelector('.delta').textContent.endsWith((diff/10).toFixed(1)+' 个百分点'));
    }
  }
}
const columns=id=>Array.from(byId(id).querySelectorAll('td'),c=>c.textContent);
assert.deepEqual(Array.from(doc.querySelectorAll('thead th'),c=>c.textContent),['指标','2025 年','2024 年']);
lakes.forEach((r,i)=>{
  change('lake',i);
  assert.equal(byId('place').textContent,r.name);
  assert.deepEqual(columns('index'),r.index.map(n=>n.toFixed(1)));
  assert.deepEqual(columns('quality'),r.quality);
  assert.equal(byId('b').selectedIndex,9);
});
window.close();
"""


if __name__ == '__main__':
    unittest.main()
