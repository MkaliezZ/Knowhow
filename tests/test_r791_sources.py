"""Check book, folio, platform image and application indexes independently."""
from collections import Counter, defaultdict
import copy
import json
import os
from pathlib import Path
from runpy import run_path
import unittest
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R791'
AUDIT = run_path(str(HERE / 'verify.py'))
ORIGINALS = os.getenv('R791_ORIGINALS')


class ScienceSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.books = AUDIT['table'](HERE / 'books.csv')
        cls.scans = AUDIT['table'](HERE / 'folios.csv')
        cls.pages = json.loads(AUDIT['INDEX'].read_bytes())

    def test_book_and_page_inventory(self):
        self.assertEqual(AUDIT['index'](self.books, self.scans), self.pages)
        self.assertEqual(len(self.books), 51)
        self.assertEqual(len(self.pages), 428)
        self.assertEqual(sum(int(b['核对页数']) for b in self.books), 391)
        images = defaultdict(set)
        folios = defaultdict(set)
        for row in self.scans:
            ref = row['平台原图']
            uid = urlsplit(ref).path.split('/assets/')[1].split('.')[0]
            self.assertEqual(uid, row['教材编号'])
            self.assertTrue(ref.endswith('/image/' + row['平台图号'] + '.jpg'))
            images[uid, row['平台图号']].add(row['原图SHA-256'])
            folios[uid, row['印刷页']].add(row['PDF页'])
        self.assertEqual((len(images), len(folios)), (391, 391))
        self.assertTrue(all(len(s) == 1 for s in [*images.values(), *folios.values()]))

    def test_references_and_practice_counts(self):
        data = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        links = [(t['id'], e) for t in data['topics'] for e in t['editions']
                 if e.get('reference') in self.pages]
        self.assertEqual(len(links), 699)
        self.assertEqual(len({key for key, e in links}), 298)
        self.assertEqual(sum(e['reader'] == self.pages[e['reference']]['url'] for _, e in links), 123)
        selected = [e for _, e in links if e.get('diagnostic_questions')]
        self.assertEqual(Counter(e['grade'] for e in selected),
                         {1: 4, 2: 16, 3: 27, 4: 19, 5: 54, 6: 46, 7: 125, 8: 199, 9: 90})
        self.assertEqual(len({self.pages[e['reference']]['url'] for e in selected}), 325)
        self.assertEqual(len({tuple(e['diagnostic_questions']) for e in selected}), 355)
        self.assertEqual(len({q for e in selected for q in e['diagnostic_questions']}), 708)

    def test_four_grade_matched_scans(self):
        previous = AUDIT['table'](HERE.parent / 'R790/grade-sources.csv')
        paired = [(r, self.pages[r['教材原件']]) for r in previous if r['平台图号']]
        self.assertEqual([(r['题组'], p['printed'], p['pdf']) for r, p in paired],
                         [('V147', 10, 17), ('V148', 31, 39), ('V151', 61, 69), ('V169', 31, 36)])
        by_image = {s['平台原图']: s for s in self.scans}
        by_volume = {b['整册原件']: b for b in self.books}
        for row, page in paired:
            s = by_image[row['教材原件']]
            self.assertEqual(s['原图SHA-256'], row['教材原件SHA-256'])
            if row['同页备用PDF']:
                self.assertEqual(row['同页备用PDF'], page['url'])
                self.assertEqual(row['备用PDF SHA-256'], by_volume[page['url'].split('#')[0]]['整册SHA-256'])

    def test_wrong_book_and_page_are_rejected(self):
        for col, value in [('平台图号', '999'), ('印刷页', '999'), ('PDF页', '0'), ('教材编号', 'other'),
                           ('整册对应页', self.scans[-1]['整册对应页']), ('原图SHA-256', 'short')]:
            with self.subTest(field=col), self.assertRaises(ValueError):
                bad = copy.deepcopy(self.scans)
                bad[0][col] = value
                AUDIT['index'](self.books, bad)

    @unittest.skipUnless(ORIGINALS, 'Set R791_ORIGINALS to a local folder of original books and scans')
    def test_physical_sources(self):
        AUDIT['check_files'](Path(ORIGINALS), self.books, self.scans)


if __name__ == '__main__':
    unittest.main()
