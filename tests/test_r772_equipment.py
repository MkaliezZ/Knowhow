"""R772 选修教材待核项与装备标准的课堂对读。可设 R772_EVIDENCE=target/R772。"""

from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.getenv("R772_EVIDENCE")
MOE = "https://www.moe.gov.cn/srcsite/A06/s3732/202507/W020250701322477433806.pdf"
DIGEST = "dc21ee94feb9fd1c937c8f16b24a77581dcdccd8793b5ceb1e1f18ce040806f6"
STANDARD = "moe-senior-information-technology-2025"
SSTE = "https://www.sste.com/index.php/Tsub2.html?materials="
PUBLISHER = (
    ("IT2.html", "2&orderway=desc", "教学资源第1页", 18,
     "04069e26edcc132eb52104ba874d15877b86ed433988852cebd939fe6f2a1898"),
    ("IT2p2.html", "2&orderway=desc&apage4=2", "教学资源第2页", 12,
     "e3b49aae16d20e976644c6c6a8cf9da9e204bc0b99ece65743779a83d8143648"),
    ("IT5.html", "5&orderway=desc#home", "数字化学习", 8,
     "8e511f771cf5f41c79dee8cbc788c16c8fefceeda879a0216d0c07c5902b8c3f"),
)
# 课标条号、课标印页、装备标准印页、对读依据、活动关键词、须另给的条件。
ITEMS = (
    ("1.6", 33, 51, "主题", "效率", "辅助空间"),
    ("1.5", 33, 51, "方法", "贪心", "反例"),
    ("1.5", 33, 51, "方法", "分治", "拆分规则"),
    ("1.3", 33, 52, "情境", "伪代码", "没有秦九韶算法"),
    ("1.5", 33, 51, "方法", "动态规划", "递推式"),
    ("1.5", 33, 51, "方法", "回溯", "四皇后"),
    ("1.4", 33, 51, "方法", "二叉树遍历", "具体树形"),
    ("2.8", 35, 53, "情境", "个人日记", "未规定权限、本机副本或导出规则"),
    ("2.1", 34, 53, "情境", "远程环境监测", "办理流程"),
    ("2.6", 35, 53, "主题", "保存与查询", "冷启动"),
)


def read(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


class Equipment(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read("handoff/R772/equipment.json")

    def test_equipment_pages_and_appendix(self):
        doc = self.doc
        self.assertEqual((doc["title"], doc["issuer"], doc["code"], doc["date"]),
                         ("普通高中信息技术教学装备配置标准", "中华人民共和国教育部",
                          "JY/T 0659—2025", "2025-06-12"))
        self.assertEqual((doc["url"], doc["sha256"]), (MOE, DIGEST))
        self.assertEqual(doc["new_original_pages"], 0)
        self.assertIn("十项继续待核", doc["scope"])
        expected = (
            (51, 59, "表2", ["50512013101"], "选配学习资源"),
            (52, 60, "表2", ["30312001001"], "选配展示教具"),
            (53, 61, "表2", ["20108006101"], "基本配备"),
            (56, 64, "表A.1", [], "器材序号"),
        )
        for src, (page, leaf, table, codes, keyword) in zip(doc["sources"], expected, strict=True):
            with self.subTest(page=page):
                self.assertEqual((src["printed"], src["pdf"], src["table"], src["codes"]),
                                 (page, leaf, table, codes))
                self.assertEqual((src["url"], src["sha256"]), (f"{MOE}#page={leaf}", DIGEST))
                self.assertIn(keyword, src["locator"])
        self.assertEqual(doc["sources"][-1]["serials"], [81, 82, 83])

    def test_items_remain_catalog_entries(self):
        pending = {x["id"]: x for x in read("handoff/R771/remaining.json")}
        topics = {t["id"]: t for t in read("content/subjects/information-technology-senior.json")["topics"]}
        std = read("content/standards/information-technology-senior.json")[STANDARD]
        for n, (item, expected) in enumerate(zip(self.doc["items"], ITEMS, strict=True), 20):
            with self.subTest(n=n):
                number, page, equipment, kind, activity, limit = expected
                key = f"V{n:03d}"
                row = pending[key]
                self.assertEqual(row["kind"], "index")
                for field in ("id", "topic", "edition", "volume", "reference"):
                    self.assertEqual(item[field], row[field])
                self.assertIsNone(item["printed"])
                self.assertIs(item["counts_as_original_page"], False)
                self.assertEqual((item["source_page"], item["scope"]), (equipment, kind))
                self.assertIn(activity, item["use"])
                self.assertIn(limit, item["limit"])
                topic = topics[item["topic"]]
                self.assertEqual((topic["title"], topic["grade"], topic["source"]),
                                 (item["title"], 12, STANDARD))
                volume = "选修1 算法初步" if n < 27 else "选修2 移动应用设计"
                self.assertEqual(item["volume"], volume)
                editions = [x for x in topic["editions"] if x["name"] == row["edition"]
                            and x["volume"] == volume and x["reference"] == row["reference"]]
                self.assertEqual(len(editions), 1)
                self.assertEqual((editions[0]["grade"], item["grade"]), (12, 12))
                self.assertEqual(item["standard"], STANDARD)
                section = f"选修模块 {volume[2:]} · 内容要求 {number} · 印刷第{page}页"
                self.assertEqual(item["section"], section)
                clauses = [x for x in std if x["section"] == section and item["topic"] in x["topics"]]
                self.assertEqual([x["printed_pages"] for x in clauses], [[page]])

    def test_publisher_checks(self):
        for check, (_, query, section, total, digest) in zip(self.doc["publisher_checks"], PUBLISHER, strict=True):
            self.assertEqual((check["url"], check["locator"], check["count"], check["sha256"]),
                             (SSTE + query, section, total, digest))
            self.assertIn("选修学生书", check["limit"])
        self.assertIn("出版社书目", self.doc["publisher_checks"][-1]["limit"])

    @unittest.skipUnless(EVIDENCE, "设置 R772_EVIDENCE 可核验教育部原件和三份出版社网页")
    def test_raw_sources(self):
        folder = Path(EVIDENCE) / "it"
        pdf = (folder / "moe.pdf").read_bytes()
        self.assertTrue(pdf.startswith(b"%PDF-"))
        self.assertEqual(sha256(pdf).hexdigest(), DIGEST)
        for name, _, _, count, digest in PUBLISHER:
            raw = (folder / name).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), digest, name)
            html = raw.decode("utf-8")
            if name == "IT5.html":
                cards = re.findall(r'<h6 class="textlast">([^<]+)', html)
                self.assertEqual(len(cards), count)
                self.assertEqual(sum(x.startswith("必修") for x in cards), 2)
                self.assertEqual(sum(x.startswith("选择性必修") for x in cards), 6)
                for book, title in ((2979, "算法初步"), (2388, "移动应用设计")):
                    self.assertRegex(html, rf'href="/index.php/books1/{book}.html"[^>]*><strong>[^<]+{title}')
            else:
                entries = re.findall(r"<li>(\[[^<]+)", html)
                self.assertEqual(len(entries), count)
                self.assertFalse(any(x.startswith("[选修") for x in entries))
                self.assertEqual(sum("[教学课件]" in x for x in entries), 16 if count == 18 else 2)
                self.assertEqual(sum(x.startswith("[选择性必修") for x in entries), 0 if count == 18 else 6)

    @unittest.skipUnless(EVIDENCE, "设置 R772_EVIDENCE 并安装 pypdfium2 可按文件页复核")
    def test_pdf_locators(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest("原件 SHA 可独立核验，复读 PDF 文字层另需 pypdfium2")
        with pypdfium2.PdfDocument(str(Path(EVIDENCE) / "it/moe.pdf")) as pdf:
            self.assertEqual(len(pdf), 65)
            for leaf, tokens in {
                1: ("JY/T0659—2025", self.doc["title"], "2025–06–12"),
                59: ("51表2", "50512013101", "算法效率分析", "二叉树", "贪心", "分治", "动态规划", "回溯"),
                60: ("52JY/T", "表2", "30312001001", "汉诺塔", "回文数", "递归", "伪代码"),
                61: ("53表2", "20108006101", "个人日记本", "查询", "保存", "远程环境监测"),
                64: ("56表A.1", "81算法初步", "82展示教具", "83移动应用设计"),
            }.items():
                page = pdf[leaf - 1]
                text = "".join(page.get_textpage().get_text_bounded().split())
                for token in tokens:
                    self.assertIn(token, text, leaf)
                if leaf == 60:
                    self.assertNotIn("秦九韶", text)
                if leaf == 61:
                    for word in ("移动购物", "权限", "导出", "冷启动"):
                        self.assertNotIn(word, text)
                page.close()


if __name__ == "__main__":
    unittest.main()
