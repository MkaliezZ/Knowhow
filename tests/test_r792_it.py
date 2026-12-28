"""Keep course-submission guide folios separate from the two missing elective books."""
from collections import Counter
from hashlib import sha256
from importlib.util import find_spec
import json
import os
from pathlib import Path
import unittest
from urllib.parse import unquote


HERE = Path(__file__).resolve().parents[1] / 'handoff/R792'
DATA = json.loads((HERE / 'it.json').read_bytes())
GUIDE = DATA['guide']
EVIDENCE = os.getenv('R792_EVIDENCE')


class CourseGuide(unittest.TestCase):
    def test_electives_still_need_textbook_pages(self):
        self.assertEqual(DATA['requested'], '../R775/it.json')
        books = json.loads((HERE / DATA['requested']).read_bytes())['books']
        remaining = {r['id']: r for r in json.loads((HERE / 'remaining.json').read_bytes())}
        self.assertEqual(DATA['ids'], [f'V{i:03}' for i in range(20, 30)])
        self.assertEqual(DATA['ids'], [code for b in books for code in b['ids']])
        self.assertIs(DATA['counts_as_original_page'], False)
        self.assertIsNone(DATA['printed'])
        self.assertIsNone(DATA['pdf'])
        for book in books:
            self.assertEqual(book['chief_editor'], '郑骏')
            volume = book['title'].removeprefix('信息技术 ')
            self.assertNotIn(volume, GUIDE['volumes'])
            for code in book['ids']:
                row = remaining[code]
                self.assertEqual((row['kind'], row['reference'], row['volume']),
                                 ('index', book['url'], volume))
                self.assertIn(book['isbn'], row['sources'][0]['locator'])

    def test_catalogue_edition_and_counts(self):
        self.assertEqual(GUIDE['title'], '2026年基础教育精品课（学科课程）传课目录（高中）')
        self.assertEqual(GUIDE['published'], '2026-09-03')
        self.assertEqual(GUIDE['index'], 'https://jpk.basic.smartedu.cn/help/2687a6df-6b62-4070-9d7e-d5847da9cb7a')
        self.assertEqual(unquote(GUIDE['url']), 'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
                         '47122c63-12f7-42b4-a151-78f2aad85023.pkg/' + GUIDE['title'] + '_1788516925125.pdf')
        self.assertEqual(GUIDE['sha256'], '94c9197c144b34b69316f0e79edc8f1149941c062e517b1db676fbca29328115')
        self.assertEqual(GUIDE['pages'], 146)
        self.assertEqual(GUIDE['printed'], list(range(74, 83)))
        self.assertEqual(GUIDE['pdf'], GUIDE['printed'])
        self.assertEqual(GUIDE['volumes'], {
            '必修1 数据与计算': 29, '必修2 信息系统与社会': 41,
            '选择性必修1 数据与数据结构': 47, '选择性必修2 网络基础': 47,
            '选择性必修3 数据管理与分析': 47, '选择性必修4 人工智能初步': 46,
            '选择性必修5 三维设计与创意': 35, '选择性必修6 开源硬件项目设计': 30,
        })
        self.assertEqual((GUIDE['rows'], sum(GUIDE['volumes'].values())), (322, 322))

    @unittest.skipUnless(EVIDENCE, 'Set R792_EVIDENCE to verify the local guide')
    def test_local_pdf(self):
        raw = (Path(EVIDENCE) / GUIDE['file']).read_bytes()
        self.assertEqual(sha256(raw).hexdigest(), GUIDE['sha256'])
        if not find_spec('pypdfium2'):
            self.skipTest('SHA-256 matched. Install pypdfium2 to recount the rows.')
        import pypdfium2 as pdf
        volumes = Counter()
        leaves = []
        with pdf.PdfDocument(raw) as book:
            self.assertEqual(len(book), GUIDE['pages'])
            # Include both adjacent pages to check the version boundaries.
            for n in range(73, 84):
                page = book[n - 1]
                text = page.get_textpage().get_text_bounded()
                self.assertIn(f'第{n}页，共146页', ''.join(text.split()))
                rows = [line.split() for line in text.splitlines()]
                names = [' '.join(r[3:5]) for r in rows if r[:3] == ['高中', '信息技术', '沪科教版']]
                if names:
                    leaves.append(n)
                    volumes.update(names)
        self.assertEqual(leaves, GUIDE['pdf'])
        self.assertEqual(volumes, GUIDE['volumes'])


if __name__ == '__main__':
    unittest.main()
