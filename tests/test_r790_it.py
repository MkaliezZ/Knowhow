"""Distinguish SSTE's two older public files from the two registered electives."""
from hashlib import file_digest
from importlib.util import find_spec
import json
import os
from pathlib import Path
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff'
EVIDENCE = os.getenv('R790_EVIDENCE')
BOOKS = (
    ('算法与程序设计', 120, '17580a42456c10310186ccec37e9cd490d7beb7189a9805b6f64525729dd4239'),
    ('多媒体技术应用', 52, '14d1f7477419471474b3115e83392e9ec2729f85a7081f3bf79d036b0fe6a945'),
)


def load(name):
    return json.loads((HERE / name).read_bytes())


class OlderElectives(unittest.TestCase):
    def test_two_distinct_series(self):
        current = load('R775/it.json')['books']
        gaps = {row['id']: row for row in load('R789/remaining.json')}
        catalog = load('R790/it.json')
        self.assertIs(catalog['counts_as_original_page'], False)
        self.assertEqual(catalog['requested'], '../R775/it.json')
        old = catalog['books']
        for n, (source, requested, spec) in enumerate(zip(old, current, BOOKS, strict=True), 1):
            title, length, digest = spec
            self.assertEqual(source['title'], f'信息技术 选修{n} {title}')
            self.assertEqual(source['series'], '普通高中课程标准实验教科书')
            self.assertEqual(source['grades'], [10, 11])
            self.assertEqual((source['editor'], requested['chief_editor']), ('应吉康', '郑骏'))
            self.assertEqual(source['publisher'], requested['publisher'])
            self.assertNotEqual(source['title'], requested['title'])
            self.assertIsNone(source['isbn'])
            self.assertIsNone(source['imprint'])
            self.assertEqual((source['pages'], source['sha256']), (length, digest))
            self.assertEqual(source['source'], f'https://www.sste.com/kj/resource/XINXIJISHUXUANXIU{n}.pdf')
            self.assertEqual(source['file'], f'it/previous{n}.pdf')
            for code in requested['ids']:
                self.assertEqual((gaps[code]['kind'], gaps[code]['reference']), ('index', requested['url']))
            if EVIDENCE:
                path = Path(EVIDENCE) / source['file']
                with path.open('rb') as f:
                    self.assertEqual(file_digest(f, 'sha256').hexdigest(), digest)
                if find_spec('pypdfium2'):
                    self.check_text(path, length, title, n)
        self.assertCountEqual([(r['printed'], r['pdf']) for r in old[0]['notes']],
                              [(20, 28), (9, 17), (95, 103), (112, 120)])
        self.assertCountEqual([(r['printed'], r['pdf']) for r in old[1]['notes']], [(17, 25), (44, 52)])
        v020, = [r for r in load('R790/pages.json') if r['original'] == 'V020']
        self.assertEqual((v020['printed'], v020['pdf'], v020['sha256']), (20, 28, BOOKS[0][2]))
        self.assertEqual(v020['reference'], old[0]['source'] + '#page=28')

    def check_text(self, path, length, title, n):
        import pypdfium2 as pdf
        marks = {1: [title, '高一高二年级用', '普通高中课程标准实验教科书', '上海科技教育出版社'],
                 2: ['主编：应吉康']}
        if n == 1:
            marks.update({7: ['排序和查找', '递归法'], 17: ['三斜求积'],
                          28: ['99次加法', '运行速度快和占用的存储空间小', '20沪科教版'],
                          103: ['模块化程序设计', '95沪科教版'], 120: ['评价112沪科教版']})
        else:
            marks.update({25: ['图1-9', '图1-10', '17沪科教版'], 52: ['44沪科教版']})
        with pdf.PdfDocument(path) as book:
            self.assertEqual(len(book), length)
            for leaf, phrases in marks.items():
                page = book[leaf-1]
                text = ''.join(page.get_textpage().get_text_bounded().split())
                for phrase in phrases:
                    self.assertIn(phrase, text, leaf)


if __name__ == '__main__':
    unittest.main()
