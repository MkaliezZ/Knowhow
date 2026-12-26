"""Verify the four-standard offline index. Set R759_CHROME to also exercise Playwright."""
from collections import Counter
import csv
from html.parser import HTMLParser
import io
import json
import os
from pathlib import Path
from runpy import run_path
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R759'
BOOKS = {
    'moe-junior-geography-2025': ('geography', '初中地理', 98, 8),
    'moe-senior-geography-2025': ('geography', '高中地理', 171, 3),
    'moe-senior-information-technology-2025': ('information-technology-senior', '高中信息科技', 144, 7),
    'moe-science-2025': ('science', '义务教育科学', 516, 12),
}


class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows, self.links = [], []
        self.card = None

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if tag == 'article':
            self.card = dict(fields, links=[], text=[])
            self.rows.append(self.card)
        if tag == 'a':
            (self.card['links'] if self.card else self.links).append(fields['href'])

    def handle_endtag(self, tag):
        if tag == 'article':
            self.card = None

    def handle_data(self, text):
        if self.card:
            self.card['text'].append(text)


class StandardSearchR759(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.build = staticmethod(run_path(str(HERE / 'standards.py'))['files'])
        cls.files = cls.build()
        cls.html = cls.files['standards.html'].decode()
        cls.csv = list(csv.DictReader(io.StringIO(cls.files['standards.csv'].decode('utf-8-sig'))))

    def test_archive_modes_keep_exact_files(self):
        for release, mode in [('R759', True), ('R760', 'R760')]:
            with self.subTest(release=release), ZipFile(
                    HERE.parent / release / f'Knowhow-{release}-handoff.zip') as z:
                files = self.build(archived=mode)
                html = files['standards.html'].replace(b'R759', release.encode())
                self.assertEqual(html, z.read('standards.html'))
                self.assertEqual(files['standards.csv'], z.read('standards.csv'))
                if release == 'R759':
                    self.assertEqual(files['standards.csv'], (HERE / 'standards.csv').read_bytes())

    def test_all_links_and_counts_against_catalog(self):
        self.assertEqual(self.files.keys(), {'standards.html', 'standards.csv'})
        self.assertEqual(self.files, self.build())
        self.assertTrue(self.files['standards.csv'].startswith(b'\xef\xbb\xbf'))
        self.assertEqual(len(self.csv), 929)
        self.assertEqual(len({(r['课标编号'], r['课标条目']) for r in self.csv}), 929)
        images = {r['printed']: r['url'] for r in json.loads((HERE / 'standard-summary.json').read_bytes())['pages']}
        for code, (stem, label, count, spanning) in BOOKS.items():
            clauses = json.loads((ROOT / 'content/standards' / (stem + '.json')).read_bytes())[code]
            index = {c['section']: c for c in clauses}
            rows = [r for r in self.csv if r['课标编号'] == code]
            self.assertEqual(len(rows), count)
            self.assertEqual(sum(r['印刷起页'] != r['印刷末页'] for r in rows), spanning)
            self.assertCountEqual([r['课标条目'] for r in rows], index.keys())
            for row in rows:
                clause = index[row['课标条目']]
                pages = clause['printed_pages']
                self.assertEqual((row['课标'], row['学习目标']), (label, clause['outcome']))
                self.assertEqual((int(row['印刷起页']), int(row['印刷末页'])), (pages[0], pages[-1]))
                self.assertEqual(row['首页链接'], clause['reference'])
                for field, group in [('知识点', 'topics'), ('题目', 'questions')]:
                    self.assertEqual(row[field + '编号'].split('|'), clause[group])
                    self.assertEqual(int(row[field + '数']), len(set(clause[group])))
                if stem == 'science':
                    self.assertEqual((row['PDF起页'], row['PDF末页']), ('', ''))
                    self.assertEqual(row['学段'][:4], clause['section'][:4])
                    self.assertEqual(row['末页链接'], images[pages[-1]])
                else:
                    self.assertEqual(row['学段'], label[:2])
                    self.assertEqual((int(row['PDF起页']), int(row['PDF末页'])), (pages[0]+3, pages[-1]+3))
                    self.assertTrue(row['首页链接'].endswith(f'.pdf#page={pages[0]+3}'))
                    self.assertEqual(row['末页链接'], clause['reference'].partition('#')[0] + f'#page={pages[-1]+3}')

    def test_html_matches_every_csv_record(self):
        cards = Cards()
        cards.feed(self.html)
        cards.close()
        self.assertEqual(cards.links, ['index.html', 'standards.csv'])
        self.assertEqual(Counter(c['data-book'] for c in cards.rows), {k: v[2] for k, v in BOOKS.items()})
        for card, row in zip(cards.rows, self.csv, strict=True):
            self.assertEqual((card['data-book'], card['data-first'], card['data-last'], card['data-pdf']),
                             (row['课标编号'], row['印刷起页'], row['印刷末页'], row['PDF起页']))
            self.assertEqual(card['data-ids'], row['知识点编号'] + '|' + row['题目编号'])
            self.assertEqual(card['links'], list(dict.fromkeys([row['首页链接'], row['末页链接']])))
            self.assertIn(row['课标条目'], card['text'])
            self.assertIn(row['学习目标'], card['text'])
            self.assertIn(f"{row['知识点数']} 个知识点 · {row['题目数']} 道题", card['text'])
        self.assertNotRegex(self.html, r'\bsrc=|@import|fetch\(|XMLHttpRequest|<iframe|file://')
        self.assertIn('@media print', self.html)
        if chrome := os.environ.get('R759_CHROME'):
            subprocess.run(['node', '-e', BROWSER, chrome], input=self.files['standards.html'],
                           check=True, timeout=80)


BROWSER = r"""
const {chromium}=require('playwright-core'), assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.argv[1],headless:true});
 try{
  const p=await browser.newPage({viewport:{width:360,height:780}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e));
  await p.setContent(require('node:fs').readFileSync(0,'utf8'));
  const count=()=>p.locator('article:not([hidden])').count(), shown=()=>p.locator('article:visible').count();
  assert.equal(await count(),929);
  assert.equal(await shown(),20);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.selectOption('#standard','moe-science-2025');
  await p.fill('#page','２５');
  assert.equal(await count(),1);
  assert.equal(await p.locator('article:visible a').count(),2);
  await p.click('#clear');
  await p.selectOption('#kind','pdf');
  assert.equal(await count(),413);
  await p.selectOption('#standard','moe-junior-geography-2025');
  await p.fill('#page','35');
  assert.equal(await count(),3);
  assert.equal(await p.locator('article:visible a[href$="#page=35"]').count(),3);
  await p.fill('#page','-1');
  assert.equal(await count(),0);
  assert.ok(await p.isDisabled('#print'));
  await p.click('#clear');
  await p.fill('#keyword','geography.china-surface-water-monitoring-groups-denominators-and-sites.r759-water-basic');
  assert.equal(await count(),1);
  await p.fill('#keyword','环境保护   4.3');
  assert.equal(await count(),1);
  await p.fill('#keyword','第一学段');
  await p.selectOption('#standard','moe-science-2025');
  await p.click('#next');
  assert.equal(await p.textContent('#range'),'第 21–40 条');
  await p.emulateMedia({media:'print'});
  assert.equal(await shown(),59);
  await p.emulateMedia({media:'screen'});
  assert.equal(await shown(),20);
  assert.deepEqual(errors,[]);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
"""


if __name__ == '__main__':
    unittest.main()
