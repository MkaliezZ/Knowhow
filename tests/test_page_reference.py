"""Keep textbook page, PDF page and platform image identifiers independent."""
import unittest

from page_reference import page_numbers


class PageNumbers(unittest.TestCase):
    def test_single_lettered_folio_is_not_a_pdf_leaf(self):
        url = 'book.pdf#page=8'
        for label, expected in [('A1042', 'A1042'), ('B9', 'B9'), ('A0', ''), ('A01', ''),
                                ('a1042', ''), ('A1042–A1043', ''), ('A1042–1043', '')]:
            with self.subTest(label=label):
                location = f'印刷第{label}页（PDF第8页）'
                self.assertEqual(page_numbers(dict(location=location, reference=url)), (expected, ''))
        with self.assertRaisesRegex(ValueError, 'PDF page'):
            page_numbers(dict(location='印刷第A1042页（PDF第8页）', reference='book.pdf#page=1042'))

    def test_platform_labels(self):
        url = 'https://example.org/transcode/image/144.jpg'
        for location in ['印刷第133页（国家平台第144图）。说明',
                         '印刷第 133 页（国家平台第 144 图，本册原图）',
                         '印刷第 133 页 · 说明 · 国家平台第 144 图',
                         '印刷第 133 页 · 说明']:
            with self.subTest(location=location):
                self.assertEqual(page_numbers(dict(location=location, reference=url)), ('133', '144'))

    def test_missing_page_is_not_inferred(self):
        self.assertEqual(page_numbers(dict(location='目录 第3课',
                                           reference='https://example.org/transcode/image/8.jpg')), ('', '8'))
        self.assertEqual(page_numbers(dict(location='印刷第 76 页 · 活动',
                                           reference='https://example.org/82.jpg')), ('76', ''))
        self.assertEqual(page_numbers(dict(location='目录第25页（国家平台第33图）。图中未印页码。',
                                           reference='https://example.org/transcode/image/33.jpg')), ('', '33'))

    def test_student_book_ranges(self):
        url = 'https://example.org/transcode/image/150.jpg'
        for page in ['139', '139–141']:
            location = f'学生用书印刷第 {page} 页。活动说明'
            self.assertEqual(page_numbers(dict(location=location, reference=url)), (page, '150'))
        with self.assertRaisesRegex(ValueError, 'Reversed'):
            page_numbers(dict(location='印刷第 141–139 页', reference=url))

    def test_book_and_platform_labels(self):
        for label in ['教材第 40 页', '五四学制语文四年级上册第 40 页', '第17课印刷第 40 页']:
            self.assertEqual(page_numbers(dict(location=label + '（PDF 文件第 45 页）',
                                               reference='book.pdf#page=45')), ('40', ''))
        location = '印刷第108页（国家平台图113）'
        self.assertEqual(page_numbers(dict(location=location, reference='reader#page=113')), ('108', '113'))
        self.assertEqual(page_numbers(dict(location=location, reference='https://example.org/transcode/image/113.jpg')),
                         ('108', '113'))
        with self.assertRaisesRegex(ValueError, 'Platform image'):
            page_numbers(dict(location=location, reference='reader#page=114'))

    def test_pdf_and_preview_are_distinct(self):
        location = '印刷第5页（PDF第8页，国家平台第10图）'
        self.assertEqual(page_numbers(dict(location=location, reference='book.pdf#page=8')), ('5', '10'))
        with self.assertRaisesRegex(ValueError, 'PDF page'):
            page_numbers(dict(location=location, reference='book.pdf#page=10'))
        with self.assertRaisesRegex(ValueError, 'Preview number'):
            page_numbers(dict(location='印刷第5页（国家平台第10图）',
                              reference='https://example.org/transcode/image/9.jpg'))


if __name__ == '__main__':
    unittest.main()
