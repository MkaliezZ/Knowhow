"""Trace all science index entries to audited textbook and curriculum files."""
from collections import Counter
import csv
import hashlib
import json
import os
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R768'


def read(path):
    return json.loads(path.read_bytes())


def table(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


class Audit(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = read(HERE / 'audit.json')
        cls.by_url = {s['url']: s for s in cls.files}
        cls.rows = table(HERE / 'grades.csv')

    def test_manifest(self):
        self.assertEqual(len(self.files), 44)
        for key in ('url', 'file', 'sha256'):
            self.assertEqual(len({s[key] for s in self.files}), 44, key)
        self.assertEqual(Counter(Path(s['file']).suffix for s in self.files),
                         {'.pdf': 13, '.jpg': 12, '.webp': 19})
        locators = set()
        for src in self.files:
            self.assertRegex(src['file'], r'^(?:audit/)?V\d{3}B?(?:教|课|-\d+)?\.(pdf|jpg|webp)$')
            self.assertRegex(src['sha256'], r'^[a-f0-9]{64}$')
            self.assertRegex(src['url'], r'^https://[^#\s]+$')
            if src['file'].endswith('.webp'):
                self.assertNotIn('pages', src)
                continue
            self.assertTrue(src['pages'])
            for page in src['pages']:
                self.assertTrue(page['locator'].strip(), page)
                locators.add(page['locator'])
        self.assertEqual(len(locators), 35)

    def test_book_pages_and_question_pairs(self):
        self.assertEqual([r['登记号'] for r in self.rows], [f'V{i}' for i in range(147, 178)])
        old = {r['组号']: r for r in table(HERE.parent / 'R760/review.csv')}
        new = {r['id']: r for r in read(HERE / 'alternates.json')}
        self.assertEqual(new.keys(), {'V157', 'V158', 'V167'})
        # These three pairs use multiple pages of a single PDF, including non-contiguous pages.
        multi = {p['id']: p for rev in ('R756', 'R757')
                 for p in read(HERE.parent / rev / 'alternates.json')
                 if p['id'] in ('V153', 'V160', 'V171')}
        expected, questions = [], []
        for row in self.rows:
            code = row['登记号']
            pair = [row['基础题号'], row['迁移题号']]
            questions.extend(pair)
            if code in new:
                entry = new[code]
                self.assertEqual(pair, entry['questions'])
                self.assertEqual(row['教材原页'], entry['reference'])
                self.assertEqual(row['教材原件SHA256'], entry['sources'][0]['sha256'])
                self.assertEqual(row['教材印刷页'], str(entry['printed']))
                self.assertEqual(row['文件页或平台图'], f"平台原图{entry['leaf']}")
            else:
                prev = old[row['组号']]
                self.assertEqual({k: row[k] for k in prev}, prev, code)
            urls = [row['教材原页'], *row['其余页链接'].split()]
            printed = list(map(int, row['教材印刷页'].split('、')))
            kind = 'PDF' if '#page=' in urls[0] else '平台原图'
            leaves = list(map(int, row['文件页或平台图'].removeprefix(kind).split('、')))
            if code in multi:
                self.assertEqual(pair, multi[code]['questions'])
                self.assertEqual(list(zip(printed, leaves, urls, strict=True)),
                                 [(s['printed'], s['pdf'], s['url']) for s in multi[code]['sources']])
            else:
                self.assertEqual(len(urls), 1)
            for number, leaf, url in zip(printed, leaves, urls, strict=True):
                source = self.by_url[url.partition('#')[0]]
                self.assertEqual(source['sha256'], row['教材原件SHA256'], code)
                if kind == 'PDF':
                    self.assertTrue(source['file'].endswith('.pdf'))
                    self.assertEqual(url, f"{source['url']}#page={leaf}")
                else:
                    self.assertTrue(source['file'].endswith('.jpg'))
                    self.assertTrue(url.endswith(f'/image/{leaf}.jpg'), url)
                expected.append((code, number, leaf, source['url']))
        self.assertEqual((len(expected), len(set(questions))), (35, 62))
        self.assertCountEqual(expected, [(p['id'], p['printed'], p['leaf'], src['url'])
                                         for src in self.files for p in src.get('pages', [])])

    def test_registered_and_assigned_curriculum_pages(self):
        registered = {p['id']: p for p in read(HERE.parent / 'R747/standards.json')}
        proofs = {p['url']: p for p in read(HERE.parent / 'R759/standard-summary.json')['pages']}
        rules = read(ROOT / 'content/standards/science.json')['moe-science-2025']
        used = set()
        for row in self.rows:
            code = row['登记号']
            record = registered[code]
            rule, = [s for s in rules if s['section'] == row['配题课标条款']]
            topic = row['科学知识点']
            self.assertEqual((record['topic'], str(record['grade'])), (topic, row['登记年级']))
            self.assertIn(topic, rule['topics'])
            self.assertIn(row['基础题号'], rule['questions'])
            self.assertIn(row['迁移题号'], rule['questions'])
            self.assertEqual(row['课标书影'], record['url'])
            self.assertEqual(row['配题课标原页'], rule['reference'])
            self.assertEqual(row['登记课标SHA256'], record['sha256'])
            self.assertEqual((row['课标书影'] != row['配题课标原页']), code in ('V157', 'V158'))
            for url, digest, pages in (
                    (row['课标书影'], row['登记课标SHA256'], [record['printed']]),
                    (row['配题课标原页'], row['配题课标SHA256'], rule['printed_pages'])):
                self.assertEqual(pages, [proofs[url]['printed']], code)
                self.assertEqual(digest, proofs[url]['sha256'])
                self.assertEqual(digest, self.by_url[url]['sha256'])
                used.add(url)
        self.assertEqual(used, {s['url'] for s in self.files if s['file'].endswith('.webp')})

    @unittest.skipUnless(os.environ.get('R768_EVIDENCE'), 'Optional local science originals')
    def test_original_files(self):
        base = Path(os.environ['R768_EVIDENCE']) / 'main'
        for src in self.files:
            with self.subTest(name=src['file']), (base / src['file']).open('rb') as stream:
                self.assertEqual(hashlib.file_digest(stream, 'sha256').hexdigest(), src['sha256'])


if __name__ == '__main__':
    unittest.main()
