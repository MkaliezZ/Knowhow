"""V033 offline model. NODE_PATH enables jsdom, R774_EVIDENCE enables EIA archive replay."""
from collections import Counter
from fractions import Fraction
from hashlib import sha256
from io import BytesIO
import json
import os
from pathlib import Path
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R774'
LOCAL = os.environ.get('R774_EVIDENCE')
DATA = json.loads((HERE / 'power.json').read_bytes())
SOURCE = json.loads((HERE / 'energy.json').read_bytes())
UNITS = DATA['units']


def assess(row, mw, minutes):
    demand = Fraction(str(mw))
    results = []
    for field, need in [('mw', demand), ('mwh', demand * minutes / 60)]:
        n = row[field]
        results.append('unknown' if n is None else 'yes' if Fraction(str(n)) >= need else 'no')
    return results


class Power(unittest.TestCase):
    def test_units_and_two_independent_constraints(self):
        self.assertEqual(DATA['source'], SOURCE['archive']['url'])
        self.assertTrue(DATA['source'].endswith('/eia8602016.zip'))
        rows = {u['row']: u for u in UNITS}
        self.assertEqual(list(rows), sorted(rows))
        self.assertEqual(len(rows), len(UNITS))
        self.assertEqual(len(rows), 67)
        self.assertEqual([r for r, u in rows.items() if None in (u['mwh'], u['mw'])], [18])
        self.assertEqual((rows[18]['mw'], rows[18]['mwh']), (None, None))
        self.assertEqual(rows[72]['plant'], rows[73]['plant'])
        self.assertEqual([rows[r]['id'] for r in (72, 73)], ['013A', '013B'])
        self.assertTrue(all(round(u[k], 1) == u[k] for u in UNITS for k in ('mw', 'mwh') if u[k] is not None))
        outcomes = {r: tuple(assess(u, 15, 60)) for r, u in rows.items()}
        self.assertEqual(Counter(outcomes.values()), {('yes', 'yes'): 9, ('yes', 'no'): 8, ('no', 'yes'): 4,
                                                     ('no', 'no'): 45, ('unknown', 'unknown'): 1})
        self.assertEqual([outcomes[k] for k in (3, 5, 39)], [('yes', 'yes'), ('yes', 'no'), ('no', 'yes')])
        self.assertEqual([assess(rows[k], 15, 30) for k in (5, 39)], [['yes', 'yes'], ['no', 'yes']])

    @unittest.skipUnless(LOCAL, 'R774_EVIDENCE=target/R774')
    def test_original_operable_sheet(self):
        try:
            import openpyxl
        except ImportError:
            self.skipTest('Use openpyxl to recheck the EIA sheet')
        archive = Path(LOCAL) / 'main/860.zip'
        self.assertEqual(sha256(archive.read_bytes()).hexdigest(), SOURCE['archive']['sha256'])
        with ZipFile(archive) as container:
            workbook = container.read(SOURCE['member'])
        self.assertEqual(sha256(workbook).hexdigest(), SOURCE['member_sha256'])
        book = openpyxl.load_workbook(BytesIO(workbook), read_only=True, data_only=True)
        try:
            rows = list(book['Operable'].values)
        finally:
            book.close()
        self.assertEqual([rows[1][i] for i in (3, 4, 6, 8, 17, 19)], [
            'Plant Name', 'State', 'Generator ID', 'Technology',
            'Nameplate Energy Capacity (MWh)', 'Maximum Discharge Rate (MW)'])
        self.assertEqual(len(rows) - 2, SOURCE['rows'])
        def metric(value):
            return None if value is None or not str(value).strip() else float(value)
        actual = [dict(row=i, plant=r[3], state=r[4], id=str(r[6]), mwh=metric(r[17]), mw=metric(r[19]))
                  for i, r in enumerate(rows, 1) if r[8] == 'Batteries']
        self.assertEqual(actual, UNITS)

    def test_controls_chart_and_list(self):
        template = (HERE / 'power.html.in').read_text(encoding='utf-8')
        self.assertEqual(template.count('const data=__POWER__;'), 1)
        self.assertIn('href="index.html#V033"', template)
        self.assertIn('@page{size:A4', template)
        self.assertIn('2018 年地区平均值', template)
        self.assertNotIn('<script src=', template)
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        html = template.replace('__POWER__', json.dumps(DATA, ensure_ascii=False))
        tasks = [[mw, minutes, [assess(u, mw, minutes) for u in UNITS]]
                 for mw, minutes in [(15, 60), (15, 30), (30, 40), (30, 41), (30.1, 1), (16.2, 40), (0.1, 1), (100, 1440)]]
        subprocess.run([node, '-e', DOM], input=json.dumps([html, DATA, tasks], ensure_ascii=False),
                       text=True, cwd=ROOT, timeout=30, check=True)


DOM = r"""
const assert=require('node:assert/strict'), {JSDOM}=require('jsdom')
const [html,data,tasks]=JSON.parse(require('fs').readFileSync(0,'utf8'))
const {window}=new JSDOM(html,{runScripts:'dangerously'})
const d=window.document, el=id=>d.getElementById(id)
const change=(id,value)=>{
  el(id).value=String(value)
  el(id).dispatchEvent(new window.Event(id==='unit'?'change':'input',{bubbles:true}))
}
const list=[...d.querySelectorAll('#records button')]
assert.equal(el('source').href,data.source)
assert.deepEqual(list.map(b=>+b.dataset.row),data.units.map(u=>u.row))
assert.deepEqual([...el('unit').options].map(o=>+o.value),data.units.map(u=>u.row))
assert.deepEqual([el('mw').value,el('minutes').value,el('unit').value],['15','60','3'])
assert.equal(el('summary').textContent,'共 67 条记录 · 两项均满足 9 · 不足 57 · 无法判断 1')
for(const [mw,t,expected] of tasks){
  change('mw',mw);change('minutes',t)
  assert.equal(el('print').disabled,false)
  expected.forEach((pair,i)=>{
    const state=pair.includes('no')?'no':pair.includes('unknown')?'unknown':'yes'
    assert.equal(list[i].dataset.state,state)
    const u=data.units[i]
    assert.ok(list[i].textContent.includes(u.plant+' · '+u.id))
    if(mw===15 && t===60 || [3,5,18,39].includes(u.row)){
      change('unit',u.row)
      assert.equal(el('plant').textContent,u.plant)
      assert.deepEqual([el('power').dataset.state,el('energy').dataset.state],pair)
      assert.equal(el('verdict').dataset.state,state)
      for(const [name,value] of [['power',u.mw],['energy',u.mwh]]){
        const root=el(name), fill=root.querySelector('.track span'), marker=root.querySelector('.track b')
        if(value==null){
          assert.equal(root.querySelector('strong').textContent,'未填')
          assert.match(root.querySelector('.check').textContent,/无法判断/)
          assert.equal(fill.style.width,'')
        }else{
          const gap=parseFloat(fill.style.width)-parseFloat(marker.style.left)
          assert.equal(gap>=-1e-9,root.dataset.state==='yes')
        }
      }
    }
  })
}
for(const [id,value] of [['mw',''],['mw','0'],['mw','1.11'],['minutes','-1'],['minutes','1.5']]){
  el('reset').click(); change(id,value)
  assert.equal(el('print').disabled,true)
  assert.equal(el('verdict').dataset.state,'invalid')
  assert.ok(!el('result').textContent.includes('NaN'))
}
el('reset').click()
assert.deepEqual([el('mw').value,el('minutes').value],['15','60'])
for(const n of [5,39,18]) {
  d.querySelector('#quick button[data-row="'+n+'"]').click()
  assert.equal(el('unit').value,String(n))
}
for(const id of ['013A','013B']){
  el('showAll').click()
  assert.ok(el('one').hidden && !el('all').hidden)
  list.find(b=>b.textContent.includes(id)).click()
  assert.ok(!el('one').hidden && el('all').hidden)
  assert.ok(el('tag').textContent.endsWith(id))
}
let prints=0
window.print=()=>prints++
el('showAll').click(); el('print').click(); el('showOne').click()
assert.equal(prints,1)
assert.equal(el('unit').value,'73')
window.close()
"""


if __name__ == '__main__':
    unittest.main()
