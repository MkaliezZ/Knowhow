"""Cross-check every offline link, multi-image reference, folio, and student exercise."""
from collections import Counter
import csv
import hashlib
import io
import json
import os
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R779'


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R779-handoff.zip') as z:
            cls.files = {n: z.read(n) for n in z.namelist()}
        cls.rows = table(cls.files['review.csv'])
        cls.scans = table(cls.files['images.csv'])

    def test_reproducible_and_scoped(self):
        self.assertEqual(self.files, run_path(str(HERE / 'build.py'))['documents']())
        for name in ('images', 'review', 'practice', 'remaining'):
            self.assertEqual(self.files[name + '.csv'], (HERE / (name + '.csv')).read_bytes())
        gaps = table(self.files['remaining.csv'])
        old = table((HERE.parent / 'R778/remaining.csv').read_bytes())
        self.assertEqual(gaps, [r for r in old if r['登记号'] != 'V079'])
        self.assertEqual(len(gaps), 144)
        self.assertEqual(len(self.rows), 328)
        labels = Counter((r['选修册'], r['章节']) for r in self.rows if r['章节'].startswith('课标单元'))
        self.assertEqual(labels, {('5', '课标单元（2025 年修订） · 选修3 自然灾害与防治'): 13,
                                  ('7', '课标单元（2025 年修订） · 选修8 地理信息技术应用'): 10})
        self.assertFalse(any(r['章节'].startswith('选修') for r in self.rows))
        self.assertEqual(sum(bool(r['题组']) for r in self.rows), 196)
        self.assertEqual(sum(r['纸本页'].isdigit() for r in self.rows), 88)
        self.assertEqual(sum(bool(r['题组']) and r['纸本页'].isdigit() for r in self.rows), 56)

    def test_all_print_and_image_labels(self):
        index = {(a['选修册'], a['书影编号']): a for a in self.scans}
        self.assertEqual((len(index), len(self.scans)), (258, 258))
        self.assertEqual(Counter(x['用途'] for x in self.scans), {'入口': 202, '补充': 56})
        self.assertEqual(len({s['原图'] for s in self.scans}), 258)
        sources = self.files['sources.html'].decode()
        used = set()
        for r in self.rows:
            key = r['选修册'], r['书影编号']
            s = index[key]
            self.assertEqual((r['原书影'], r['对应阅读页']), (s['原图'], s['阅读页']))
            self.assertEqual(r['纸本页'], s['印刷页'] or '纸本页另核')
            used.add(key)
            m = re.search(r'电子书影第([0-9、]+)页', r['定位说明'])
            if m:
                for n in m[1].split('、')[1:]:
                    other = index[r['选修册'], n]
                    label = '印刷第' + other['印刷页'] + '页' if other['印刷页'] else '未见页码'
                    self.assertIn(f'另见书影 {n}　{label}</a>', sources)
                    used.add((r['选修册'], n))
        self.assertEqual(used, set(index))
        for r in self.scans:
            self.assertIn('href="' + r['原图'] + '"', sources)
            self.assertRegex(r['图像SHA256'], r'^[0-9a-f]{64}$')
            self.assertEqual(bool(r['页脚位置']), bool(r['印刷页']))
            self.assertEqual(bool(r['页脚章或节']), bool(r['印刷页']))
            if r['阅读页']:
                self.assertIn('href="' + r['阅读页'] + '"', sources)
        self.assertEqual([index['4', i]['印刷页'] for i in ('55', '57', '59', '60', '61')],
                         ['55', '57', '59', '60', '61'])
        self.assertFalse(index['1', '59']['印刷页'])
        self.assertFalse(index['4', '64']['印刷页'])

    def test_student_separation_and_all_keys(self):
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(answers), 394)
        self.assertEqual(len({r['题号'] for r in answers}), 391)
        self.assertEqual({r['题号'] for r in answers}, {r['题号'] for r in table(self.files['practice.csv'])})
        self.assertEqual([n for n in sorted(self.files) if n.startswith('student/')],
                         ['student/air.html', 'student/index.html'])
        for name, keys in [('index.html', answers[:-2]), ('air.html', answers[-2:])]:
            doc = self.files[name].decode()
            pupil = self.files['student/' + name].decode()
            self.assertEqual(re.findall(r'<fieldset data-key="([A-D])">', doc), [r['答案'] for r in keys])
            self.assertEqual(pupil.count('<fieldset>'), len(keys))
            self.assertNotRegex(pupil, r'data-key|<details|href="https?://|http-equiv|teacher/|答案与解析')
            self.assertEqual(re.findall(r'<legend>.*?</legend>', doc), re.findall(r'<legend>.*?</legend>', pupil))
        for code in ('G4-59-1', 'G6-31-1'):
            for prefix in ('', 'student/'):
                self.assertIn(f'href="index.html#{code}"', self.files[prefix + 'air.html'].decode())
                self.assertIn(f'id="{code}"', self.files[prefix + 'index.html'].decode())
                self.assertIn('href="air.html"', self.files[prefix + 'index.html'].decode())

    if os.getenv('R779_EVIDENCE'):
        def test_extra_image_bytes(self):
            base = Path(os.environ['R779_EVIDENCE'])
            for s in self.scans:
                if s['用途'] != '补充':
                    continue
                folder = base / 'geo37'
                if s['选修册'] == '1':
                    path = base / 'extra1' / (s['书影编号'] + '.jpg')
                else:
                    path = folder / s['原图'].removeprefix('https://').replace('/', '-')
                self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), s['图像SHA256'], path)

    def test_wind_and_navigation(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Install jsdom to replay the offline controls')
        docs = [self.files[p + f].decode() for p in ('', 'student/') for f in ('air.html', 'index.html')]
        subprocess.run([node, '-e', DOM], input=json.dumps(docs), cwd=ROOT, text=True, check=True, timeout=65)


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict');
const docs = JSON.parse(require('fs').readFileSync(0,'utf8'));
for (const [i,html] of docs.entries()) {
  const dom = new JSDOM(html,{runScripts:'dangerously',url:'file:///index.html#G6-31-1'});
  const q = id => dom.window.document.querySelector(id);
  if (i%2===0) {
    const choice = q('#questions input');
    choice.click();
    for (const wind of ['east','west']) {
      q('#'+wind).click();
      assert.equal(q('#'+wind).getAttribute('aria-pressed'),'true');
      assert.equal(q('#map').dataset.wind, wind);
      assert.equal(q('#areaB').classList.contains('downwind'),wind==='west');
      assert.equal(q('#areaC').classList.contains('downwind'),wind==='east');
      assert(q('#windStatus').textContent.includes(wind==='east'?'丙区':'乙区'));
      assert(choice.checked);
    }
  } else {
    assert.equal(q('article:not([hidden])').id,'G6-31-1');
    assert(q('article:not([hidden]) .meta').textContent.includes('印刷第31页'));
    q('#find').value='G1-59-1';q('#find').oninput();
    assert(!q('article:not([hidden]) .meta').textContent.includes('印刷'));
  }
  dom.window.close();
}
"""


if __name__ == '__main__':
    unittest.main()
