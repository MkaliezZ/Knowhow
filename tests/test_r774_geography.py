"""V039、V045 的网页、另刊及读图边界。可选 R774_EVIDENCE=target/R774。"""

from hashlib import sha256
import html
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1] / "handoff"
LOCAL = os.getenv("R774_EVIDENCE")
DATA = json.loads((ROOT / "R774/geography.json").read_bytes())
GAS, SCHOOL = DATA["V039"], DATA["V045"]


def web_text(item):
    raw = (Path(LOCAL) / item["file"]).read_text(encoding="utf-8")
    raw = re.sub(r"<(script|style)\b.*?</\1>", "", raw, flags=re.I | re.S)
    return "".join(html.unescape(re.sub(r"<[^>]*>", "", raw)).split())


class Geography(unittest.TestCase):
    def test_original_and_print_are_separate(self):
        old = {row["id"]: row for row in json.loads((ROOT / "R773/remaining.json").read_bytes())}
        self.assertEqual(set(DATA), {"V039", "V045"})
        for code, row in DATA.items():
            registered, web, book = old[code], row["web"], row["book"]
            self.assertEqual(row["topic"], registered["topic"])
            self.assertEqual(web["url"], registered["reference"])
            self.assertEqual(web["sha256"], registered["sources"][0]["sha256"])
            self.assertEqual((web["printed"], web["pdf"]), (None, None))
            self.assertNotEqual(book["url"], web["url"])
            self.assertIn(str(book["printed"]), row["limit"])
        gas, school = GAS["book"], SCHOOL["book"]
        self.assertEqual((gas["printed"], gas["pdf"], gas["pages"]), (24, 2, 6))
        self.assertEqual(gas["doi"], "10.12143/j.ztgc.2022.03.003")
        self.assertEqual(gas["url"], "https://tkgc.ijournals.cn/tkgcen/article/pdf/20210297")
        self.assertEqual(gas["sha256"], "4a6f25dd5e002d8819c3f945f221cf8c5929c642451c45c3e8d948b7895ec94b")
        self.assertEqual((school["printed"], school["pdf"], school["pages"]), (48, 56, 164))
        self.assertEqual(school["url"], "https://yjglj.beijing.gov.cn/yjglzt/4561231.pdf")
        self.assertEqual(school["sha256"], "27bd8e9d8b2fd50ef46746f7beea0fd2b945ef59a1128f0484feecf403fbc990")
        self.assertIn("科学技术部", school["compiler"])
        scenes = {s["location"]: s["features"] for s in SCHOOL["scenes"]}
        self.assertIn("课桌", scenes["教室"])
        self.assertIn("球门", scenes["操场"])
        self.assertIn("并列", SCHOOL["comparison"])
        self.assertIn("不能证明", SCHOOL["limit"])
        extra = SCHOOL["supplement"]
        self.assertEqual((extra["printed"], extra["pdf"]), (None, [3, 4]))

    def test_trial_windows_and_rounding(self):
        first, second = GAS["tests"]
        self.assertEqual((first["year"], first["days"], first["total_m3"]), (2017, 60, 309000))
        self.assertEqual((second["year"], second["days"], second["total_m3"]), (2020, 30, 861400))
        self.assertEqual(first["daily_peak_m3"], 35000)
        self.assertEqual((first["daily_mean_m3"], second["daily_mean_m3"]), (5151, 28700))
        self.assertEqual(round(first["daily_mean_m3"] * first["days"], -3), first["total_m3"])
        self.assertEqual(round(second["total_m3"] / second["days"], -2), second["daily_mean_m3"])
        self.assertEqual(round(second["daily_mean_m3"] / first["daily_mean_m3"], 2), GAS["mean_ratio"])
        self.assertEqual(GAS["mean_ratio"], 5.57)
        self.assertIn("储量", GAS["limit"])

    @unittest.skipUnless(LOCAL, "设置 R774_EVIDENCE 可核原件及两份网页")
    def test_files_and_web(self):
        for row in DATA.values():
            for item in row.values():
                if isinstance(item, dict) and "file" in item:
                    path = Path(LOCAL) / item["file"]
                    self.assertEqual(path.stat().st_size, item["size"])
                    with path.open("rb") as f:
                        h = sha256()
                        for block in iter(lambda: f.read(1 << 20), b""):
                            h.update(block)
                    self.assertEqual(h.hexdigest(), item["sha256"], path.name)
        gas = web_text(GAS["web"])
        self.assertIn("60天，累计产气30.9万立方米", gas)
        self.assertIn("30天，累计产气86.14万立方米，日均产气2.87万立方米", gas)
        self.assertIn("由中国地质调查局主管", web_text(GAS["journal"]))
        self.assertIn(GAS["book"]["title"] + "[J].钻探工程,2022,49(3):23-28", web_text(GAS["catalog"]))
        school = web_text(SCHOOL["web"])
        self.assertIn(SCHOOL["web"]["published"].replace(" ", ""), school)
        classroom = school.split("(2)教室内的避震行动", 1)[1].split("(3)", 1)[0]
        self.assertLess(classroom.index("地震发生过程中"), classroom.index("地震停止后"))
        self.assertIn("师生震后", classroom)

    @unittest.skipUnless(LOCAL, "设置 R774_EVIDENCE 并安装 pypdfium2 可复读原页")
    def test_pdf_markers(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest("原件摘要可独立核实，PDF 文字层另需 pypdfium2")

        def read(item, *leaves):
            with pypdfium2.PdfDocument(str(Path(LOCAL) / item["file"])) as doc:
                self.assertEqual(len(doc), item["pages"])
                return ["".join(doc[n - 1].get_textpage().get_text_bounded().split()) for n in leaves]

        cover, page = read(GAS["book"], 1, 2)
        for part in [GAS["book"]["doi"], GAS["book"]["title"], "第49卷第3期", *GAS["book"]["authors"]]:
            self.assertIn(part, cover)
        self.assertTrue(page.endswith("24"))
        for part in ["60d", "30.9万m3", "5151m3", "3.5万m3", "连续产气30d", "86.14万m3",
                     "日均产气2.87万m3", "5.57倍", "离商业开采"]:
            self.assertIn(part, page)
        # 此书的部分汉字无正常映射。仅检查可读标记，图示以已核 SHA 对应的原页为准。
        section, book = read(SCHOOL["book"], 3, 56)
        self.assertIn("震时应急避险", section)
        self.assertTrue(book.startswith("48"))
        self.assertIn("正在教室时", book)
        self.assertIn("课桌和讲台", book)
        p3, p4 = read(SCHOOL["supplement"], 3, 4)
        self.assertLess(p3.index("（一）应急避震"), p3.index("（二）紧急疏散"))
        self.assertIn("清点人数", p4)


if __name__ == "__main__":
    unittest.main()
