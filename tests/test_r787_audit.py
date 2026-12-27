"""R787. Source checks that cannot supply the missing original page."""
from hashlib import sha256
import json
import os
from pathlib import Path
from xml.etree import ElementTree
from zipfile import ZipFile
import re
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff/R787'
EVIDENCE = os.environ.get('R787_EVIDENCE')


class SourceChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.checks = json.loads((HERE / 'source-checks.json').read_bytes())
        cls.gaps = {r['id']: r for r in json.loads((HERE.parent / 'R785/remaining.json').read_bytes())}
        cls.by_id = {i: row for row in cls.checks for i in row['ids']}

    def test_distinguish_registrations_from_related_readings(self):
        wanted = [16, *range(20, 33), 52, 158, 167, 205]
        self.assertEqual([i for r in self.checks for i in r['ids']], [f'V{n:03}' for n in wanted])
        for code, row in self.by_id.items():
            self.assertEqual(row['volume'], self.gaps[code]['volume'])
            self.assertEqual(row['kind'], self.gaps[code]['kind'])
            self.assertIsNone(row['printed'])
            self.assertIs(row['counts_as_original_page'], False)
        sources = [s for r in self.checks for s in r['sources']]
        self.assertEqual(len(sources), 41)
        self.assertEqual(len({s['url'] for s in sources}), len(sources))
        for src in sources:
            self.assertTrue(src['url'].startswith('https://'))
            self.assertRegex(src['sha256'], r'^[a-f0-9]{64}$')
            self.assertRegex(src['file'], r'^(it|tide|geo|main)/[a-zA-Z0-9_-]+[.][a-z0-9]+$')
        extra, = self.by_id['V158']['sources']
        self.assertEqual((extra['printed'], extra['pdf']), (10, 15))
        self.assertTrue(extra['url'].endswith('#page=15'))
        workbook = json.loads((HERE / 'pages.json').read_bytes())
        v158, = [r for r in workbook if r['id'] == 'V158']
        self.assertNotEqual(extra['sha256'], v158['sha256'])
        self.assertEqual((v158['grade'], v158['printed'], v158['pdf']), (8, 23, 30))

    def test_versions_and_catalogs(self):
        revisions = self.by_id['V016']['sources']
        self.assertEqual([r['role'] for r in revisions], ['student'] * 9 + ['teacher'] * 4)
        for r in revisions:
            self.assertIn('/' + r['commit'] + '/', r['url'])
            self.assertRegex(r['commit'], r'^[a-f0-9]{40}$')
        for code, isbn, count in [('V020', '978-7-5428-7825-0', 2), ('V027', '978-7-5428-7141-1', 4)]:
            book = self.by_id[code]
            self.assertEqual(book['isbn'], isbn)
            self.assertEqual(len(book['sources']), count)
            for source in book['sources']:
                self.assertEqual(source['isbn'], [isbn])
                self.assertEqual(len(source['illustrations']), 1)
        tide = self.by_id['V205']['sources']
        self.assertEqual(len(tide), 9)
        for src in tide[:6]:
            self.assertIn('地理2', src['title'])
            self.assertNotIn('选修1', src['title'])
        for src in tide[-2:]:
            self.assertIn('宇宙与地球', src['label'])

    @unittest.skipUnless(EVIDENCE, 'Set R787_EVIDENCE to check the source snapshots')
    def test_snapshot_contents(self):
        def verified(src):
            data = (Path(EVIDENCE) / src['file']).read_bytes()
            self.assertEqual(sha256(data).hexdigest(), src['sha256'], src['file'])
            return data

        for row in self.checks:
            for src in row['sources']:
                data = verified(src)
                if 'role' in src:
                    self.assertEqual(b'Welcome App' in data, src['welcome'])
                if 'isbn' in src:
                    self.assertIn(row['isbn'].encode(), data)
        chemistry = self.by_id['V031']
        tree = json.loads(verified(chemistry['sources'][0]))
        self.assertFalse(tree['truncated'])
        self.assertEqual(tree['sha'], chemistry['tree_commit'])
        self.assertEqual(len(tree['tree']), chemistry['entries'])
        self.assertEqual(sum(t['path'].lower().endswith('.pdf') for t in tree['tree']), chemistry['pdf_paths'])
        _, ministry, province = self.by_id['V167']['sources']
        self.assertEqual(ministry['sha256'], province['sha256'])
        with ZipFile(Path(EVIDENCE) / ministry['file']) as archive:
            doc = ElementTree.fromstring(archive.read('word/document.xml'))
        row = doc.find('.//{*}tbl').findall('{*}tr')[6]
        text = ''.join(node.text or '' for node in row.iterfind('.//{*}t'))
        self.assertEqual(sha256(text.encode()).hexdigest(), ministry['row_sha256'])
        self.assertIn('4－6年级探究资源的“变废为宝”', text)
        self.assertIn('种类、数量和来源', text)
        school = verified(self.by_id['V167']['sources'][0]).decode()
        contents = re.sub(r'<[^>]*>|\s+', '', school)
        for phrase in ['高段为4—6年级', '垃圾分类图示', '四分类', '废旧塑料瓶', '废纸/纸盒']:
            self.assertIn(phrase, contents)
