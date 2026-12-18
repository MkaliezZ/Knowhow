import unittest

from verify_smartedu_catalog import match


class CatalogMetadata(unittest.TestCase):
    def setUp(self):
        self.book = ["a", "英语", "小学", "人教大同版", "三年级", "上册", "英语三上"]
        self.record = {"id": "a", "title": self.book[-1],
                       "tag_list": [{"tag_name": v} for v in self.book[1:6]],
                       "provider_list": [{"name": "大同出版传媒有限公司"}]}

    def test_multiple_printings_keep_independent_ids(self):
        books = [self.book, ["b", *self.book[1:]]]
        actual = match(books, [dict(self.record, id="b"), self.record])
        self.assertEqual([(row[0], row[-1]) for row in actual], [("a", 2), ("b", 2)])
        changed = dict(self.record, id="b", provider_list=[{"name": "另一家提供单位"}])
        self.assertEqual([r[-1] for r in match(books, [self.record, changed])], [1, 1])

    def test_identity_and_titles_must_match(self):
        for resources in ([], [self.record, self.record], [dict(self.record, id="b")],
                          [dict(self.record, title="英语三下")], [dict(self.record, provider_list=[])]):
            with self.subTest(resources=resources), self.assertRaises(ValueError):
                match([self.book], resources)

    def test_each_classification_is_required(self):
        for i in range(1, 6):
            changed = self.book.copy()
            changed[i] = "不匹配"
            with self.subTest(field=i), self.assertRaises(ValueError):
                match([changed], [self.record])


if __name__ == "__main__":
    unittest.main()


class CatalogPreviews(unittest.TestCase):
    def test_mixed_assets_and_page_identity(self):
        from check_smartedu_previews import check_pages, preview_index
        first = "https://example.org/assets/a.t/zh-CN/123/transcode/image/1.jpg"
        shared = "https://example.org/assets_document/b.t/zh-CN/124/transcode/image/2.jpg"
        preview = {"Slide1": first, "Slide2": shared}
        book = {"id": "a", "custom_properties": {"preview": preview}}
        index, exceptions = preview_index([book])
        self.assertEqual(exceptions, [("a", 2, "b", shared)])
        pair = dict(book="a", slide=2, reference=shared, comparison="a",
                    comparison_slide=1, comparison_reference=first)
        check_pages(index, [pair])
        for change in (dict(book="b"), dict(slide=1), dict(comparison_reference=shared)):
            with self.assertRaises(ValueError):
                check_pages(index, [dict(pair, **change)])
        with self.assertRaises(ValueError):
            preview_index([book, book])
        preview["Slide2"] = first
        with self.assertRaises(ValueError):
            preview_index([book])
