"""Check workbook contents, distinct source roles and offline grade filters."""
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

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R767'


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R767-handoff.zip') as archive:
            cls.files = {n: archive.read(n).decode('utf-8-sig') for n in archive.namelist()}

    def rows(self, name):
        return list(csv.DictReader(io.StringIO(self.files[name], newline='')))

    def test_tables_and_archive(self):
        copies = ['review.csv', 'remaining.csv', 'originals.csv'] + [
            'teacher/' + k + '.json' for k in ('pages', 'remaining', 'alternates', 'mobile', 'tide', 'comparisons')]
        self.assertCountEqual(self.files, copies + ['index.html', 'student/index.html', 'teacher/answers.csv',
                                                   'originals.html'])
        for name in copies:
            self.assertEqual(self.files[name], (HERE / Path(name).name).read_bytes().decode('utf-8-sig'), name)
        prev = json.loads((HERE.parent / 'R766/remaining.json').read_bytes())
        todo = json.loads(self.files['teacher/remaining.json'])
        self.assertEqual(todo, [p for p in prev if p['id'] not in {'V098', 'V217', 'V220'}])
        self.assertEqual(len(todo), 164)
        self.assertEqual(len({p['topic'] for p in todo}), 155)
        self.assertEqual(len({(p['subject'], p['edition'], p['volume']) for p in todo}), 89)
        fields = 'id subject edition volume topic status reason reference'.split()
        self.assertEqual([list(r.values()) for r in self.rows('remaining.csv')], [[p[k] for k in fields] for p in todo])
        for name, html in self.files.items():
            if not name.endswith('.html'):
                continue
            for href in re.findall(r'href="([^"]+)"', html):
                if href.startswith(('https://', 'http://')):
                    continue
                path, _, anchor = href.partition('#')
                local = str(Path(name).parent / path) if path else name
                self.assertIn(local, self.files)
                if anchor:
                    self.assertIn(f'id="{anchor}"', self.files[local])

    def test_answers_and_unpaginated_sources(self):
        references = self.rows('review.csv')
        self.assertEqual([r['组号'] for r in references], ['V206', 'V217', 'V098', 'V220'])
        keys = [r[k] for r in references for k in ('基础题号', '迁移题号')]
        answers = self.rows('teacher/answers.csv')
        self.assertEqual([a['题号'] for a in answers], keys)
        pupil = self.files['student/index.html']
        for q in answers:
            self.assertIn(escape(q['题干']), pupil)
            self.assertNotIn(q['题号'], pupil)
            self.assertNotIn(escape(q['讲解']), pupil)
            self.assertIn(escape(q['讲解']), self.files['index.html'])
        originals = self.rows('originals.csv')
        self.assertEqual([r['登记号'] for r in originals if r['本轮新增挂接'] == '是'], ['V206', 'V014', 'V015'])
        self.assertEqual(len(originals), 6)
        for r in originals:
            for field in ('基础题号', '迁移题号'):
                key = r[field]
                self.assertIn(key, self.files['originals.html'])
                keys.append(key)
        self.assertEqual(len(set(keys)), 20)
        self.assertEqual(self.files['originals.html'].count('<svg '), 2)
        self.assertEqual(self.files['originals.html'].count('class="answer"'), 12)

    def test_interaction(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to the directory containing jsdom')
        html = [self.files[p] for p in ('index.html', 'student/index.html', 'originals.html')]
        subprocess.run([node, '-e', DOM], input=json.dumps(html), text=True, check=True, cwd=ROOT, timeout=20)


DOM = r"""
const assert = require('node:assert/strict')
const {JSDOM}=require('jsdom')
const docs=JSON.parse(require('fs').readFileSync(0,'utf8')).map(s=>new JSDOM(s,{runScripts:'dangerously'}).window.document)
function set(d,id,value){
  const box=d.getElementById(id)
  box.value=String(value)
  box.dispatchEvent(new d.defaultView.Event('change'))
}
for (const [i,d] of docs.slice(0,2).entries()){
  const count=()=>d.querySelectorAll('article:not([hidden])').length
  for (const [grade,n] of [[6,1],[10,1],[11,3],[12,2]]){
    set(d,i?'grade':'year',grade)
    assert.equal(count(),n)
  }
  d.getElementById(i?'reset':'clear').click()
  for (const [grade,n] of [[6,1],[10,1],[11,2],[12,3]]){
    set(d,'review',grade)
    assert.equal(count(),n)
  }
}
const d=docs[2], buttons=d.querySelectorAll('#plot button')
assert.equal(buttons.length,13)
const readings=[1960,1720,1470,1240,1100,1090,1200,1320,1430,1540,1600,1680,1640]
for (const clock of [1,0]) for(const unit of [10,1]){
  set(d,'clock',clock)
  set(d,'unit',unit)
  buttons.forEach((b,i)=>{
    b.click()
    const line=d.querySelector('#readout').textContent
    const hour=String(i+clock*8).padStart(2,'0')
    assert.ok(line.includes(hour+':00，'+readings[i]/unit+(unit===1?' 毫米':' 厘米')))
    assert.ok(line.includes('第'+(304+Math.floor(i/12))+'行，第'+(i%12+1)+'个读数'))
    assert.equal(d.querySelectorAll('tr.selected').length,1)
    assert.equal(d.querySelector('tr.selected').rowIndex,i+1)
    assert.equal(b.getAttribute('aria-pressed'),'true')
  })
}
"""

if __name__ == '__main__':
    unittest.main()
