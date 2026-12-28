"""Cross-check all displayed print numbers, including pages without exercises."""
from collections import Counter
import csv
from pathlib import Path
from runpy import run_path
import unittest

HERE = Path(__file__).resolve().parents[1]/'handoff/R806'
AUDIT = run_path(str(HERE/'audit.py'))


def table(name):
    with (HERE/name).open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))


class GuidePages(unittest.TestCase):
    def test_every_page(self):
        pages = table('pages.csv')
        self.assertEqual(len(pages),1217)
        self.assertEqual(len({r['书影'] for r in pages}),1217)
        exceptions = {(2,2),(3,127),(4,124)}
        for g in AUDIT['confirm']():
            n = g['grade']
            rows = [r for r in pages if int(r['用书年级'])==n]
            for j,(row,digest) in enumerate(zip(rows,g['images'],strict=True),1):
                print_no = j - (2 if n==2 else 1)
                if (n,j)==(6,8):
                    print_no = 6
                expected = '' if j==1 or (n,j) in exceptions else str(print_no)
                self.assertEqual((int(row['平台图号']), row['实印页码'],row['书影'],row['书影SHA-256']),
                                 (j,expected,g['prefix']+str(j)+'.jpg',digest))
        self.assertEqual(sum(bool(r['实印页码']) for r in pages),1205)
        self.assertEqual(sum(bool(r['登记号']) for r in pages),479)

    def test_reject_inferred_seven(self):
        info = AUDIT['read'](HERE/'guides.json')[5]
        book = AUDIT['read'](HERE.parent/'R805/guides.json')[5]
        prior = AUDIT['folios']()
        AUDIT['validate'](book,info,prior)
        info['printed'][7] = 7
        with self.assertRaisesRegex(ValueError,'六年级目录'):
            AUDIT['validate'](book,info,prior)

    def test_all_openings_and_decks(self):
        rows = table('lessons.csv')
        self.assertEqual(Counter(int(r['用书年级']) for r in rows),
                         dict(enumerate([18,20,30,30,30,34,30,30,30],1)))
        self.assertEqual(len({r['配套课件'] for r in rows}),252)
        self.assertEqual(sum(int(r['幻灯片数']) for r in rows),4705)
        self.assertEqual(sum(bool(r['课件PDF']) for r in rows),56)
        pages = {r['书影']:r for r in table('pages.csv')}
        for row in rows:
            p = pages[row['起页书影']]
            self.assertEqual((row['用书年级'],row['起始图号'],row['起始印刷页']),
                             (p['用书年级'],p['平台图号'],p['实印页码']))
        labels = {(g['grade'],j) for g in AUDIT['confirm']() for j,d in enumerate(g['decks'],1)
                  if AUDIT['normalized'](AUDIT['title'](g,j)) != AUDIT['normalized'](d['name'])}
        self.assertEqual(labels,{(1,11),(2,4),(5,18),(5,19),(9,20)})


if __name__ == '__main__':
    unittest.main()
