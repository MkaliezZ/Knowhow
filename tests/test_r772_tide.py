"""V205 同名课例和公示文件不能确定人教版教材图2.28的印刷页。"""

from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.getenv("R772_EVIDENCE")
ARTIFACTS = (
    ("notice", "ykj13.pdf", "https://player.nxeduyun.com/uploads/editor/2019/11/29/15749886061350.pdf#page=94",
     "0d5f63a5832cbec45bcad74b65fc369c11d0fbd220d3cfe9ee84510ca989f5ad"),
    ("lesson_index", "lesson.html", "https://www.renjiaoshe.com/kewen/3441.html",
     "96b36134f3d649a317e3ef3acd2fbad16fa7e65eba510b335134f4711a7bacc2"),
    ("study_guide", "123896.html", "https://www.abcjiaoyu.com/ziyuan/123896.html",
     "73fcd3e1ae8e4134335479de657e847351878906c5346c5b9ed8e86934f606e2"),
    ("lesson_plan", "123907.html", "https://www.abcjiaoyu.com/ziyuan/123907.html",
     "0c027426f42b09cb2aed12d795bf8ae9c9ea69cef3b5596e1665cf21859d29ad"),
)


def read(name):
    return json.loads((ROOT / "handoff" / name).read_text(encoding="utf-8"))


class Tide(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read("R772/tide.json")

    def test_same_topic_still_pending(self):
        old, = (row for row in read("R771/remaining.json") if row["id"] == "V205")
        self.assertEqual(old["kind"], "pending")
        for field in ("id", "topic", "volume", "edition", "reference"):
            self.assertEqual(self.doc[field], old[field])
        self.assertEqual(self.doc["figure"], "图2.28")
        self.assertIn(self.doc["figure"], old["sources"][0]["locator"])
        self.assertIsNone(self.doc["printed"])
        self.assertIs(self.doc["counts_as_original_page"], False)
        self.assertIn("不推算印刷页", self.doc["scope"])

    def test_notice_is_not_a_textbook_page(self):
        notice, catalog = self.doc["sources"]
        guide, plan = self.doc["comparisons"]
        sources = [notice, catalog, guide, plan]
        for src, (kind, _, url, digest) in zip(sources, ARTIFACTS, strict=True):
            self.assertEqual((src["kind"], src["url"], src["sha256"]), (kind, url, digest))
            self.assertIsNone(src["printed"])
        self.assertEqual([src["pdf"] for src in sources], [94, None, None, None])
        self.assertIn("公示文件页序", notice["limit"])
        self.assertIn("人教2003课标版", notice["locator"])
        self.assertIn("仅核目录", catalog["limit"])
        self.assertIn("钱塘江大潮", guide["locator"])
        self.assertIn("不作两份独立佐证", plan["locator"])

    @unittest.skipUnless(EVIDENCE, "设置 R772_EVIDENCE 可核对公告及三份网页原件")
    def test_source_files(self):
        folder = Path(EVIDENCE) / "it"
        for _, name, _, digest in ARTIFACTS:
            self.assertEqual(sha256((folder / name).read_bytes()).hexdigest(), digest, name)
        catalog = (folder / "lesson.html").read_text(encoding="gb18030")
        self.assertIn("月相和潮汐变化", catalog)
        self.assertEqual(re.findall(r'class="shichang">([0-9:]+)<', catalog), ["35:58", "44:08"])
        for name in ("123896.html", "123907.html"):
            body = (folder / name).read_text(encoding="utf-8-sig")
            self.assertIn("月相和潮汐变化", body)
            start = body.index("月球与潮汐")
            section = body[start:body.index("人类活动", start)]
            for text in ("钱塘江大潮录像", "大潮与小潮", "对比表格"):
                self.assertIn(text, section)
            self.assertNotRegex(section, r"图\s*2[.．-]28|教材第\d+页")

    @unittest.skipUnless(EVIDENCE, "设置 R772_EVIDENCE 并安装 pypdfium2 可复读公示文件")
    def test_notice_rows(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest("公示文件摘要已另核，文字层复读需要 pypdfium2")
        with pypdfium2.PdfDocument(str(Path(EVIDENCE) / "it/ykj13.pdf")) as pdf:
            self.assertEqual(len(pdf), 313)
            title = "".join(pdf[0].get_textpage().get_text_bounded().split())
            self.assertIn(self.doc["sources"][0]["title"], title)
            page = "".join(pdf[93].get_textpage().get_text_bounded().split())
            self.assertEqual(page.count("人教2003课标版选修1宇宙与地球第二章太阳系与地月系-第三节月相和潮汐变化"), 2)
            for school in ("公主岭市第三中学", "建昌县第三高级中学"):
                self.assertIn(school, page)
                self.assertIn(school, self.doc["sources"][0]["locator"])
            self.assertNotIn("图2.28", page)


if __name__ == "__main__":
    unittest.main()
