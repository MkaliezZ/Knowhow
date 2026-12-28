"""V046 and V047 share one web interview, not the folios of later reports."""
import csv
import hashlib
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff'
DOC = json.loads((H / 'R796/reports.json').read_text(encoding='utf-8'))


class Reports(unittest.TestCase):
    def test_web_practice(self):
        anchors = {x['id']: x for x in json.loads((H / 'R788/anchors.json').read_text(encoding='utf-8'))}
        with (H / 'R792/remaining.csv').open(encoding='utf-8-sig', newline='') as f:
            gaps = {x['登记号']: x for x in csv.DictReader(f)}
        self.assertEqual((DOC['subject'], DOC['grade']), ('地理', 12))
        self.assertIsNone(DOC['printed'])
        self.assertIsNone(DOC['pdf'])
        self.assertIs(DOC['counts_as_original_page'], False)
        self.assertEqual([x['id'] for x in DOC['entries']], ['V046', 'V047'])
        for row, question in zip(DOC['entries'], ['问题四', '问题二']):
            a, g = anchors[row['id']], gaps[row['id']]
            self.assertEqual(row, {k: a[k] for k in ('id', 'topic', 'questions', 'locator')})
            self.assertTrue(row['locator'].startswith(question))
            self.assertEqual((g['知识点编号'], g['原登记链接']), (row['topic'], DOC['original']['url']))
            self.assertEqual((a['url'], a['sha256']), (DOC['original']['url'], DOC['original']['sha256']))

    def test_later_publications(self):
        text = (H / 'R796/reports.md').read_text(encoding='utf-8')
        for key, date, pages in [('original', '2020-02-11', []), ('monthly', '2020-03-24', []),
                                 ('weekly', '2020-02-16', [(5, 5)]),
                                 ('kei', '2020-12-31', [(58, 84), (169, 195)])]:
            src = DOC[key]
            self.assertEqual(src['date'], date)
            self.assertRegex(src['sha256'], r'^[0-9a-f]{64}$')
            self.assertEqual([(p['printed'], p['pdf']) for p in src['pages']], pages)
            if not pages:
                self.assertIn('(' + src['url'] + ')', text)
            for page in src['pages']:
                self.assertEqual(page['reader'], f"{src['url']}#page={page['pdf']}")
                self.assertIn('(' + page['reader'] + ')', text)
            if root := os.getenv('R796_EVIDENCE'):
                raw = (Path(root) / src['file']).read_bytes()
                self.assertEqual(hashlib.sha256(raw).hexdigest(), src['sha256'])
                if pages:
                    self.assertTrue(raw.startswith(b'%PDF-'))
                elif key == 'monthly':
                    self.assertRegex(re.sub(r'<[^>]*>|\s', '', raw.decode()), r'1-2月，全国337个[^。]+NO2浓度为25微克/立方米，同比下降21.9%')
                else:
                    self.assertIn('14日随着较强冷空气南下', raw.decode())
                    self.assertIn('分别下降了77%和39%', raw.decode())


if __name__ == '__main__':
    unittest.main()
