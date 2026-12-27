"""Replay the seven books, independent river activity, and teacher/source split."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R780'


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R780-handoff.zip') as z:
            cls.files = {n: z.read(n) for n in z.namelist()}
        cls.rows = table(cls.files['review.csv'])
        cls.scans = table(cls.files['images.csv'])
        cls.pages = json.loads(cls.files['teacher/pages.json'])

    def test_reproducible_and_scoped(self):
        self.assertEqual(self.files, run_path(str(HERE / 'build.py'))['documents']())
        for name in ('images.csv', 'review.csv', 'practice.csv', 'remaining.csv', 'remaining.json'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        old = json.loads((HERE.parent / 'R779/remaining.json').read_bytes())
        gaps = json.loads(self.files['remaining.json'])
        self.assertEqual(len(gaps), 144)
        changed = set()
        for row, prior in zip(gaps, old, strict=True):
            if row != prior:
                changed.add(row['id'])
                self.assertEqual(row, dict(prior, reason=row['reason'], sources=row['sources']))
                self.assertEqual(row['sources'][:len(prior['sources'])], prior['sources'])
                self.assertFalse(any(s['printed'] or s['pdf'] for s in row['sources']))
                self.assertIn(row['reason'], self.files['evidence.html'].decode())
        self.assertEqual(changed, {'V036', 'V050', 'V056', 'V057', 'V075', 'V206'})

    def test_new_pairs_close_the_exact_printed_subset(self):
        self.assertEqual(len(self.rows), 336)
        self.assertEqual(Counter(s['用途'] for s in self.scans), {'入口': 205, '补充': 53})
        self.assertEqual(len({s['原图'] for s in self.scans}), 258)
        printed = {s['原图']: s['印刷页'] for s in self.scans if s['印刷页']}
        self.assertEqual(len(printed), 62)
        pairs = [r for r in self.rows if r['题组']]
        self.assertEqual(len(pairs), 204)
        on_paper = [r for r in pairs if r['纸本页'].isdigit()]
        self.assertEqual(len(on_paper), 64)
        self.assertEqual(printed, {r['原书影']: r['纸本页'] for r in on_paper})
        old = table((HERE.parent / 'R779/review.csv').read_bytes())
        new = {p['id'] for p in self.pages[:-1]}
        self.assertEqual(old, [r for r in self.rows if r['题组'] not in new])
        self.assertEqual({r['题组'] for r in on_paper} & new, new)
        answers = table(self.files['teacher/answers.csv'])
        practice = table(self.files['practice.csv'])
        self.assertEqual(len(answers), 410)
        self.assertEqual(len({r['题号'] for r in answers}), 407)
        self.assertEqual(len({r['题号'] for r in practice if r['课标编号']}), 405)
        for p in self.pages:
            self.assertEqual([r['题号'] for r in answers if r['题组'] == p['id']], p['questions'])
            self.assertEqual([r['逐题条款'] for r in practice if r['题组'] == p['id']], [p['section']] * 2)

    def test_offline_links_and_roles(self):
        self.assertEqual({n for n in self.files if n.startswith('student/')},
                         {'student/' + name for name in ('index.html', 'river.html', 'spectrum.html')})
        for name, body in self.files.items():
            if not name.endswith('.html'):
                continue
            html = body.decode()
            if name.startswith('student/'):
                self.assertNotRegex(html, r'data-key=|<details|<a [^>]*https?://|answers\.csv|课标原件')
            for href in re.findall(r'href="([^"]+)"', html):
                if href.startswith('https://'):
                    continue
                path, _, anchor = href.partition('#')
                dst = str(Path(name).parent / path) if path else name
                self.assertIn(dst, self.files)
                if anchor:
                    self.assertIn(f'id="{anchor}"'.encode(), self.files[dst])
        river = self.files['river.html'].decode()
        for s in json.loads(self.files['teacher/nj.json'])['comparison']['stations']:
            self.assertIn(s['url'], river)
            for page in ('student/river.html', 'river.html'):
                row, = re.findall(f'<tr data-station="{s["id"]}">(.*?)</tr>', self.files[page].decode())
                self.assertEqual(re.findall('<td>(.*?)</td>', row), [str(s[k]) for k in ('date', 'figure', 'printed', 'pdf')])

    def test_interactions(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Install jsdom to replay offline controls')
        docs = {n: b.decode() for n, b in self.files.items() if n.endswith('.html')}
        subprocess.run([node, '-e', DOM], input=json.dumps(docs), cwd=ROOT, text=True, check=True, timeout=90)


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict');
const docs = JSON.parse(require('fs').readFileSync(0,'utf8'));
for (const prefix of ['', 'student/']) {
  for (const page of ['index.html','river.html','spectrum.html']) {
    const dom = new JSDOM(docs[prefix+page],{runScripts:'dangerously',url:'file:///'+prefix+page});
    const q = sel => dom.window.document.querySelector(sel);
    const change = (sel,v,ev='change') => {
      q(sel).value = v;
      q(sel).dispatchEvent(new dom.window.Event(ev,{bubbles:true}));
    };
    if (page === 'index.html') {
      const size = () => q('#which').options.length;
      const active = () => q('article:not([hidden])');
      assert.equal(size(),64);
      change('#scope','new');
      assert.equal(size(),8);
      change('#book','4');
      assert.equal(size(),3);
      assert.equal(active().id,'G4-55-1');
      q('#next').click();
      assert.equal(active().id,'G4-57-1');
      q('#prev').click();
      assert.equal(dom.window.location.hash,'#G4-55-1');
      active().querySelector('input').click();
      if (!prefix) {
        q('#check').click();
        assert.match(q('#result').textContent,/未答 1/);
      } else assert.equal(q('#check'),null);
      q('#clear').click();
      assert.equal(active().querySelector('input:checked'),null);
      change('#find','G7-31-1','input');
      assert.equal(active(),null);
      q('#expand').click();
      assert.equal(active().id,'G7-31-1');
      assert(!q('#spectrumHere').hidden);
      q('#reset').click();
      change('#scope','all');
      assert.equal(size(),204);
      q('#reset').click();
      dom.window.location.hash = '#G1-59-1';
      dom.window.onhashchange();
      assert.equal(q('#scope').value,'all');
      assert.equal(active().id,'G1-59-1');
    } else if (page === 'river.html') {
      const visible = () => dom.window.document.querySelectorAll('tr[data-station]:not([hidden])');
      assert.equal(visible().length,6);
      for (const row of visible()) {
        change('#station',row.dataset.station);
        assert.equal(visible().length,1);
        assert.equal(visible()[0],row);
      }
      q('#all').click();
      assert.equal(visible().length,6);
    } else {
      for (const [band,needle,broad,gap] of [['red','5%','3%','2'],['nir','26%','42%','16'],['green','10%','9%','1']]) {
        q('#'+band).click();
        assert.equal(q('#spectrum').dataset.band,band);
        assert.equal(q('#'+band).getAttribute('aria-pressed'),'true');
        assert.deepEqual(['#needle','#broad','#gap'].map(s=>q(s).textContent),[needle,broad,gap]);
      }
    }
    dom.window.close();
  }
}
"""


if __name__ == '__main__':
    unittest.main()
