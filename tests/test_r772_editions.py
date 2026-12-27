"""Verify the two catalogue records and the different page numbers of three curricula."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

HERE = Path(__file__).resolve().parents[1] / 'handoff/R772'
DOC = json.loads((HERE / 'editions.json').read_bytes())
CACHE = os.getenv('R772_EVIDENCE')
PRINTED = {'1.3': (34, 33), '1.4': (35, 33), '1.5': (35, 33), '1.6': (35, 33),
           '2.1': (36, 34), '2.6': (37, 35), '2.8': (37, 35)}


class Standards(unittest.TestCase):
    def test_catalogue_not_textbook(self):
        projects, _ = run_path(str(HERE / 'build.py'))['projects']()
        self.assertEqual([s['isbn'] for s in DOC['publisher']], ['978-7-5428-7825-0', '978-7-5428-7141-1'])
        self.assertEqual([s['basis'] for s in DOC['publisher']], ['2020', '2017'])
        self.assertEqual([(p['id'], p['start']) for p in projects if p['start']],
                         [('V027', 106), ('V028', 2), ('V029', 81)])
        for p in projects:
            self.assertFalse(p['counts_as_original_page'])
            self.assertIsNone(p['printed'])
            self.assertNotIn('#page=', p['reference'])

    def test_file_offsets_and_wording(self):
        self.assertEqual([c['clause'] for c in DOC['clauses']], list(PRINTED))
        for row in DOC['clauses']:
            key, versions = row['clause'], row['versions']
            then, now = PRINTED[key]
            for year, page, offset, direct in [('2017', then, 10, 9), ('2020', then, 8, 8), ('2025', now, 3, 3)]:
                f, v = DOC['standards'][year], versions[year]
                self.assertEqual((v['printed'], v['pdf'], v['link_pdf']), (page, page+offset, page+direct))
                self.assertEqual(v['url'], f.get('copy', f)['url'] + '#page=' + str(page+direct))
                self.assertRegex(v['clause_sha256'], '^[a-f0-9]{64}$')
            digests = [versions[y]['clause_sha256'] for y in ('2017','2020','2025')]
            self.assertEqual(digests[0], digests[1])
            self.assertEqual(digests[1] != digests[2], key in ('1.3','1.6'))

    @unittest.skipUnless(CACHE, 'Set R772_EVIDENCE for the downloaded publications')
    def test_publisher_and_archives(self):
        path = Path(CACHE) / 'main'
        for s in DOC['publisher']:
            raw = (path / s['file']).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), s['sha256'])
            text = ''.join(unescape(re.sub('<[^>]+>', ' ', raw.decode())).split())
            for marker in (s['isbn'], s['published'], s['editor']+'主编'):
                self.assertIn(marker, text)
            if s['basis'] == '2017':
                self.assertIn('信息技术课程标准（2017年版）选修2移动应用设计', text)
                for term, start in [('影响力', 2), ('数据存取', 81), ('风险与防控方法', 106)]:
                    self.assertRegex(text, term + '…+' + str(start) + '(?![0-9])')
            else:
                self.assertIn('信息技术课程标准（2017年版2020年修订）', text)
                for word in ['项目三用秦九韶', '项目五遍历文件系统','项目七解决钱币','项目八识别假币',
                             '项目九求解爬楼梯','项目十求解四皇后','项目十二计算排序','项目十三寻找重复']:
                    self.assertIn(word, text)
        for year, rec in DOC['standards'].items():
            for source in (rec, rec.get('copy', rec)):
                self.assertEqual(sha256((path/source['file']).read_bytes()).hexdigest(), source['sha256'])
            if year == '2020':
                with ZipFile(path / rec['file'], metadata_encoding='gbk') as z:
                    filename, = [f for f in z.namelist() if f.endswith('/'+rec['member'])]
                    self.assertEqual(z.read(filename), (path/rec['copy']['file']).read_bytes())
            if year == '2017' and shutil.which('bsdtar'):
                data = subprocess.check_output(['bsdtar','-xOf',str(path/rec['file']), '*/'+rec['member']])
                self.assertEqual(data, (path/'moe17.pdf').read_bytes())

    @unittest.skipUnless(CACHE, 'Set R772_EVIDENCE for the original text layers')
    def test_21_clause_readings(self):
        import pypdfium2 as pdf
        for year, f in DOC['standards'].items():
            file = {'2017': 'moe17.pdf', '2020': 'it20.pdf', '2025': 'it.pdf'}[year]
            path = Path(CACHE)/'main'/file
            self.assertEqual(sha256(path.read_bytes()).hexdigest(), f.get('pdf_sha256', f['sha256']))
            with pdf.PdfDocument(path) as d:
                for item in DOC['clauses']:
                    code = item['clause']
                    v = item['versions'][year]
                    text = ''.join(d[v['pdf']-1].get_textpage().get_text_bounded().split())
                    body, = re.findall(re.escape(code)+'[^。]+。', text)
                    self.assertEqual((len(body), sha256(body.encode()).hexdigest()),
                                     (v['chars'], v['clause_sha256']), (year, code))


if __name__ == '__main__':
    unittest.main()
