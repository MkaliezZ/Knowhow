"""Verify the portable teacher and student readers and the original-source ledger."""
import csv
from html import unescape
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
HERE = ROOT / 'handoff/R781'


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R781-handoff.zip') as archive:
            cls.files = {n: archive.read(n) for n in archive.namelist()}

    def test_rebuild_and_scope(self):
        self.assertEqual(self.files, run_path(str(HERE / 'build.py'))['documents']())
        for name in ('remaining.csv', 'remaining.json', 'review.csv'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        gaps = json.loads(self.files['remaining.json'])
        self.assertEqual(len(gaps), 144)
        prior = json.loads((HERE.parent / 'R780/remaining.json').read_bytes())
        new = {r['id']: r for r in json.loads(self.files['teacher/marine.json'])}
        self.assertEqual(set(new), {'V038', 'V039', 'V040'})
        for now, old in zip(gaps, prior, strict=True):
            if old['id'] in new:
                evidence = new[old['id']]
                old['reason'] = evidence['reason']
                self.assertEqual(now['sources'][:len(old['sources'])], old['sources'])
                self.assertFalse(any(s['printed'] or s['pdf'] for s in now['sources']))
                self.assertIn(evidence['original']['sha256'], [s['sha256'] for s in now['sources']])
                old['sources'] = now['sources']
            self.assertEqual(now, old)

    def test_book_page_pairs(self):
        rows = table(self.files['review.csv'])
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual(len(rows), 8)
        self.assertEqual(len(answers), 16)
        self.assertEqual(len({r['题号'] for r in answers}), 16)
        folios = {'V038': ('4', ''), 'V039': ('4', '2'), 'V040': ('12', '10'),
                  'V040A': ('3', '3'), 'V040B': ('5', '5')}
        self.assertEqual({r['题组'] for r in rows}, set(folios) | {'V038-web', 'V039-web', 'V040-web'})
        for row in rows:
            key = row['题组']
            self.assertEqual((row['印刷页'], row['PDF页']), folios.get(key, ('', '')))
            self.assertEqual(row['课标印刷页'], '19')
            self.assertTrue(row['课标原件'].endswith('#page=22'))
            self.assertEqual([row['基础题号'], row['迁移题号']], [r['题号'] for r in answers if r['题组'] == key])
            self.assertIn(row['原件'], unescape(self.files['sources.html'].decode()))
        for prefix in ('', 'student/'):
            html = self.files[prefix + 'index.html'].decode()
            self.assertEqual(html.count('<fieldset'), 16)
            self.assertEqual(html.count('<article '), 8)
            self.assertEqual(re.findall('data-key="([A-D])"', html), [] if prefix else [r['答案'] for r in answers])

    def test_link_targets_and_student_separation(self):
        self.assertEqual({k for k in self.files if k.startswith('student/')},
                         {'student/index.html', 'student/reader.css', 'student/survey.html'})
        for name, data in self.files.items():
            if not name.endswith('.html'):
                continue
            body = data.decode()
            student = name.startswith('student/')
            if student:
                self.assertNotRegex(body, r'data-key=|<details|答案与解析|teacher/|answers\.csv|id="check"')
            for href in re.findall(r'href="([^"]+)"', body):
                if href.startswith('https://'):
                    self.assertFalse(student)
                    continue
                path, _, anchor = href.partition('#')
                file = str(Path(name).parent / path) if path else name
                self.assertIn(file, self.files)
                if anchor:
                    self.assertIn(f'id="{anchor}"'.encode(), self.files[file])

    def test_navigation(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Install jsdom to exercise local-file controls')
        docs = [self.files[prefix + 'index.html'].decode() for prefix in ('', 'student/')]
        subprocess.run([node, '-e', DOM], cwd=ROOT, text=True, input=json.dumps(docs), check=True, timeout=60)


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict');
const docs = JSON.parse(require('fs').readFileSync(0, 'utf8'));
async function test(html, student) {
  const dom = new JSDOM(html, {url:'file:///index.html#V040',runScripts:'dangerously',
                               beforeParse(w) {w.scrollTo = () => {};}});
  const w = dom.window, q = selector => w.document.querySelector(selector);
  const active = () => q('article:not([hidden])');
  function jump(action) {
    return new Promise(resolve => {
      w.addEventListener('hashchange',resolve,{once:true});
      action();
    });
  }
  assert.equal(active().id,'V040');
  assert.equal(q('#which').options.length,8);
  assert.equal(!!q('#check'), !student);
  await jump(() => q('#V040 a[href="#V040B"]').click());
  assert.equal(active().id,'V040B');
  assert(q('#next').disabled);
  await jump(() => q('#prev').click());
  assert.equal(active().id,'V040A');
  await jump(() => {q('#which').selectedIndex=0;q('#which').onchange();});
  assert.equal(active().id,'V038');
  assert(q('#prev').disabled);
  active().querySelector('input[value="B"]').click();
  if (!student) {
    q('#check').click();
    assert.match(q('#result').textContent,/答对 1.*未答 1/);
    w.onbeforeprint();
    assert.equal(w.document.querySelectorAll('details[open]').length,2);
    w.onafterprint();
    assert.equal(w.document.querySelectorAll('details[open]').length,0);
  }
  await jump(() => q('#next').click());
  assert.equal(active().id,'V038-web');
  assert.equal(active().querySelector('input:checked'),null);
  await jump(() => q('#prev').click());
  assert.equal(active().querySelector('input:checked').value,'B');
  q('#clear').click();
  assert.equal(active().querySelector('input:checked'),null);
  w.close();
}
const guard=setTimeout(()=>{throw new Error('No navigation event')},15000);
Promise.all(docs.map(test)).then(()=>clearTimeout(guard));
"""


if __name__ == '__main__':
    unittest.main()
