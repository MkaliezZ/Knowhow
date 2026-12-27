"""R770 reads display colours and signal paths without packaging NASA images."""
import hashlib
from html import escape, unescape
import json
import os
from pathlib import Path
import re
import runpy
import shutil
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R770'
CACHE = os.getenv('R770_EVIDENCE')
SAMPLES = [
    [(66, 37, [232, 103, 99], [153, 206, 111]), (176, 233, [24, 159, 160], [35, 36, 165]),
     (527, 383, [220, 182, 150], [34, 188, 155]), (676, 429, [232, 109, 95], [167, 204, 107])],
    [(700, 360, [149, 127, 86], [20, 30, 78]), (550, 460, [17, 30, 60], [19, 31, 81]),
     (860, 94, [93, 218, 61], [94, 210, 54]), (630, 1260, [190, 186, 84], [16, 21, 51])],
]


def read(file):
    return json.loads(file.read_bytes())


class Imagery(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HERE / 'imagery.json')
        cls.page = runpy.run_path(str(HERE / 'imagery.py'))['documents']()['imagery.html'].decode()

    def test_three_web_placements_six_original_questions(self):
        registered = {r['id']: r for r in read(HERE.parent / 'R769/remaining.json')}
        subject = read(ROOT / 'content/subjects/geography.json')
        topics = {t['id']: t for t in subject['topics']}
        bank = {q['id']: q for q in subject['questions']}
        clauses = read(ROOT / 'content/standards/geography.json')['moe-senior-geography-2025']
        self.assertEqual([r['id'] for r in self.rows], ['V052', 'V053', 'V054'])
        self.assertIn('href="index.html"', self.page)
        self.assertNotRegex(self.page, r'(?i)<(?:img|iframe|image)\b|\bsrc=|data:image|fetch\(')
        cards = dict(re.findall(r'<article id="(V\d+)">(.*?)</article>', self.page, re.S))
        for row in self.rows:
            code = row['id']
            card = cards[code]
            old = registered[code]
            self.assertFalse(row['counts_as_original_page'])
            self.assertEqual((row['topic'], row['reference'], row['grade']), (old['topic'], old['reference'], 12))
            self.assertEqual(row['sources'][0]['url'], old['sources'][0]['url'])
            for obj in [row, *row['sources']]:
                self.assertEqual((obj['printed'], obj['pdf']), (None, None))
            for src in row['sources']:
                self.assertIn('href="' + escape(src['url']) + '"', card)
                self.assertRegex(src['sha256'], r'^[a-f0-9]{64}$')
            for key in ('credit', 'scope', 'guide'):
                self.assertIn(escape(row[key]), card)
            t = topics[row['topic']]
            edition, = [e for e in t['editions'] if e['reference'] == row['reference']
                        and e.get('diagnostic_questions') == row['questions']]
            self.assertEqual(edition['grade'], 12)
            clause, = [c for c in clauses if c['section'] == row['section']]
            self.assertTrue(clause['section'].endswith('8.7' if code == 'V054' else '8.8'))
            self.assertEqual((row['standard_url'], row['standard_pages']), (clause['reference'], [26]))
            self.assertEqual(clause['printed_pages'], [26])
            self.assertIn(t['id'], clause['topics'])
            self.assertEqual(len(row['questions']), 2)
            for i, key in enumerate(row['questions']):
                q = bank[key]
                self.assertIn(key, clause['questions'])
                self.assertEqual((q['topic'], q['transfer']), (row['topic'], bool(i)))
                self.assertIn(escape(q['prompt']), card)
                for mark in q.get('figure', {}).get('marks', []):
                    if mark['type'] == 'label':
                        self.assertIn('>' + escape(mark['text']) + '<', card)
                self.assertIn(chr(65 + q['correct']) + '　' + escape(q['feedback']), card)

    def test_full_image_links_channels_and_dates(self):
        algeria, tulare, sensors = self.rows
        assets = [s for row in self.rows for s in row['sources'][1:]]
        self.assertEqual([(s['width'], s['height']) for s in assets],
                         [(720, 480)] * 2 + [(1741, 1572)] * 2 + [(1500, 578)])
        self.assertEqual([s['bands'] for s in assets[:2]],
                         [['近红外', '红光', '绿光'], ['短波红外', '近红外', '绿光']])
        for item, suffix in zip(assets[:2], ('nir', 'swir'), strict=True):
            self.assertTrue(item['url'].endswith('/falsecolor/images/algeria_oli_2014001_' + suffix + '.jpg'))
        self.assertTrue(algeria['reference'].endswith('#hds-sidebar-nav-5'))
        archive = read(HERE.parent / 'R753/tulare.json')['observations']
        for asset, obs in zip(tulare['sources'][1:], archive, strict=True):
            self.assertEqual((asset['date'], asset['platform'], asset['instrument'], asset['url']),
                             (obs['date'], obs['platform'], obs['instrument_in_caption'], obs['nasa_figure']))
        web, diagram = sensors['sources']
        self.assertIn('/20251213090523/', web['url'])
        self.assertEqual(diagram['url'], 'https://web.archive.org/web/20251201041122im_/' + diagram['origin'])
        self.assertIn('active-passive-remote-sensing.png?VersionId=', diagram['origin'])
        self.assertEqual(self.page.count('class="incoming"'), 2)
        self.assertEqual(self.page.count('class="returning"'), 2)
        self.assertIn('不能用作地表反射率', self.page)
        data = re.findall('data-points="([^"]+)"', self.page)
        for row, points, expected in zip(self.rows[:2], data, SAMPLES, strict=True):
            self.assertEqual(json.loads(unescape(points)), row['samples'])
            self.assertEqual([(s['x'], s['y'], *s['rgb']) for s in row['samples']], expected)

    @unittest.skipUnless(CACHE, 'Set R770_EVIDENCE for local NASA source replay')
    def test_eight_files_and_captions(self):
        folder = Path(CACHE) / 'nasa'
        for row in self.rows:
            web, *assets = row['sources']
            html = (folder / web['file']).read_text(encoding='utf-8')
            for src in row['sources']:
                raw = (folder / src['file']).read_bytes()
                self.assertEqual(hashlib.sha256(raw).hexdigest(), src['sha256'], src['file'])
            for src in assets:
                self.assertTrue(src.get('origin', src['url']) in html, src['file'])
            text = unescape(re.sub('<[^>]+>', '', html))
            if row['id'] == 'V052':
                self.assertTrue('id="hds-sidebar-nav-5"' in html)
            for phrase in {
                'V052': ['Near infrared, red, green',
                         'Shortwave infrared, near infrared, and green', 'Algeria', 'Robert Simmon'],
                'V053': ['(OLI) on Landsat 8', 'OLI-2 on Landsat 9', 'February 1', 'April 30, 2023',
                         'water (dark blue)', 'Lauren Dauphin'],
                'V054': ['Passive and Active Instruments', 'Credit: NASA Earthdata', 'dense cloud cover'],
            }[row['id']]:
                self.assertTrue(phrase in text, phrase)

    @unittest.skipUnless(CACHE, 'Set R770_EVIDENCE for local NASA source replay')
    def test_recompute_display_samples(self):
        try:
            from PIL import Image
        except ImportError:
            self.skipTest('Optional Pillow JPEG decoder')
        for row in self.rows:
            for i, source in enumerate(row['sources'][1:]):
                with Image.open(Path(CACHE) / 'nasa' / source['file']) as image:
                    self.assertEqual(image.size, (source['width'], source['height']))
                    for point in row.get('samples', []):
                        x, y = point['x'], point['y']
                        pixels = [image.getpixel((u, v)) for u in range(x - 4, x + 5) for v in range(y - 4, y + 5)]
                        self.assertEqual([round(sum(c) / 81) for c in zip(*pixels)], point['rgb'][i])

    def test_switching(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=ROOT,
                                      capture_output=True).returncode:
            self.skipTest('Optional jsdom interaction check')
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, check=True, timeout=20,
                       input=json.dumps({'html': self.page, 'rows': self.rows}))


DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {html,rows} = JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const {window} = new JSDOM(html, {url:'file:///imagery.html#V054',runScripts:'dangerously'});
const d = window.document;
assert.equal(d.querySelector('article:not([hidden])').id,'V054');
let printed;
window.print = () => printed = d.querySelector('article:not([hidden])').id;
for (const r of rows) {
  d.querySelector('nav a[href="#'+r.id+'"]').click();
  const panels = d.querySelectorAll('article:not([hidden])');
  assert.equal(panels.length,1);
  const p = panels[0];
  assert.equal(p.id,r.id);
  assert.equal(window.location.hash,'#'+r.id);
  const buttons = p.querySelectorAll('.switch button');
  assert.equal(buttons.length,(r.samples || r.steps).length);
  buttons.forEach((button,i)=>{
    button.click();
    const row = (r.samples || r.steps)[i];
    assert.equal(p.querySelector('.note').textContent,row.note);
    assert.equal(p.querySelectorAll('[aria-pressed="true"]').length,1);
    if (r.steps) assert.equal(p.querySelector('[data-paths]').dataset.step,String(i));
    else {
      assert.ok(p.querySelector('.position').textContent.includes('('+row.x+', '+row.y+')'));
      const inks = p.querySelectorAll('.ink');
      assert.equal(inks.length,2);
      inks.forEach((el,j)=>assert.equal(el.style.backgroundColor,'rgb('+row.rgb[j].join(', ')+')'));
    }
  });
  d.getElementById('print').click();
  assert.equal(printed,r.id);
}
window.close();
"""

if __name__ == '__main__':
    unittest.main()
