"""Check old read-only locators against the actual editions and separate R795 practices."""

import csv
import hashlib
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def load(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def table(path):
    with (ROOT / path).open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


# Section start, subject evidence and extra evidence are independent of the practice page.
# Each pair is (printed page, PDF leaf), read from this edition rather than inferred.
CHECKS = {
    "P1642": ("old0", "第2节 密度", (113, 118), (114, 119), []),
    "P1647": ("old1", "第1节 牛顿第一定律", (16, 20), (17, 21), []),
    "P1648": ("old1", "第2节 阿基米德原理", (53, 57), (53, 57), []),
    "P1649": ("old1", "第2节 阿基米德原理", (53, 57), (55, 59), []),
    "P1645": ("e5618f17", "第1节 质量", (139, 146), (143, 150), []),
    "P1646": ("e5618f17", "第2节 密度", (144, 151), (145, 152), []),
    "P1651": ("aec6de38", "第3节 摩擦力", (27, 32), (27, 32), []),
    "P1652": ("aec6de38", "第4节 同一直线上二力的合成", (33, 38), (35, 40), []),
    "P1653": ("aec6de38", "第1节 压强", (40, 45), (40, 45), [(41, 46)]),
    "P1655": ("aec6de38", "第2节 液体的压强", (45, 50), (47, 52), []),
    "P1656": ("aec6de38", "第2节 阿基米德原理", (68, 73), (68, 73), []),
    "P1658": ("aec6de38", "第3节 物体的浮沉条件及应用", (73, 78), (76, 81), [(71, 76)]),
    "S0001": ("science-3l", "第19课 测试与改进", (59, 61), (60, 62), [(59, 61), (61, 63)]),
}
PEP = {
    "1250823": ("9787107245008", "f5ea31322b5fc925ed0d357e2d8b8551b14c664bd166ff5ca8fe7396649b332b"),
    "1250782": ("25323-2", "ad9eb4c44be2b01ae03f4ecd0be6fef0d18e26319458610615c928553c2394df"),
    "1250712": ("9787107253232", "5e5f645bdd1cf05f9c42381305cfaa34797af7ff50d94d72e69f8f79cf37813f"),
}


def position(entry):
    return entry["printed"], entry["pdf"]


class LegacyTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = load("handoff/R798/legacy.json")
        cls.sources, cls.rows = data["sources"], data["rows"]
        cls.books = {b["教材编号"][:8]: b for b in table("handoff/R794/books.csv")}

    def test_books_and_catalogs(self):
        files = {v[0] for v in CHECKS.values()} | set(PEP) | {
            "e5618f17-catalog", "aec6de38-catalog", "science-index"}
        self.assertEqual(set(self.sources), files)
        for k, (isbn, digest) in PEP.items():
            s = self.sources[k]
            self.assertEqual(s["url"], f"https://www.pep.com.cn/products/jc/czjks/201510/t20151026_{k}.shtml")
            self.assertIn(isbn, s["locator"])
            self.assertEqual(s["sha256"], digest)
        for k in ("old0", "old1", "e5618f17", "aec6de38"):
            ref, book = self.books[k], self.sources[k]
            self.assertEqual((book["url"], book["sha256"], book["pages"]),
                             (ref["整册地址"], ref["整册SHA-256"], int(ref["文件页数"])))
            if ref["平台记录"]:
                cat = self.sources[k + "-catalog"]
                self.assertEqual((cat["url"], cat["sha256"], cat["locator"]),
                                 (ref["平台记录"], ref["记录SHA-256"], ref["平台题名"]))
        for key, short in (("science-3l", "3l"), ("science-index", "index")):
            ref = load("handoff/R783/books.json")[short]
            self.assertEqual((self.sources[key]["url"], self.sources[key]["sha256"]),
                             (ref["url"], ref["sha256"]))
        self.assertEqual(position(self.sources["science-index"]), (33, 33))
        self.assertIn("2011RE3XKX0619", self.sources["science-index"]["locator"])
        self.assertIn("2019年9月第1版", self.sources["science-3l"]["edition"])
        self.assertIn("印次留空", self.sources["science-3l"]["edition"])
        self.assertEqual({k: (b["copyright_pdf"], b["contents_pdf"]) for k, b in
                          self.sources.items() if "pages" in b},
                         {"old0": (3, [5]), "old1": (2, [3, 4]), "e5618f17": (3, [6]),
                          "aec6de38": (3, [4, 5]), "science-3l": (2, [3])})

    def test_old_records_and_reading_pages(self):
        topics = {t["id"]: t for t in load("content/curriculum.json")["topics"]
                  if t["subject"] in {"物理", "科学"}}
        indices = {(t["id"], i) for t in topics.values() for i, e in enumerate(t["editions"])
                   if not e.get("diagnostic_questions") and urlsplit(e["reference"]).hostname in
                   {"www.pep.com.cn", "basic.smartedu.cn", "fz.ahnu.edu.cn"}}
        self.assertCountEqual([(r["topic"], r["index"]) for r in self.rows], indices)
        self.assertCountEqual([r["practice"]["code"] for r in self.rows], CHECKS.keys())
        for r in self.rows:
            t, code = topics[r["topic"]], r["practice"]["code"]
            e = t["editions"][r["index"]]
            with self.subTest(code=code):
                self.assertEqual(e, r["previous"])
                self.assertFalse(e.get("diagnostic_questions"))
                self.assertEqual((r["title"], r["topic_grade"], r["subject"], r["grade"]),
                                 (t["title"], t["grade"], t["subject"], e.get("grade", t["grade"])))
                self.assertEqual((r["book"], r["chapter"], position(r["start"]), position(r),
                                  list(map(position, r["supplements"]))), CHECKS[code])
                catalog, book = self.sources[r["catalog"]], self.sources[r["book"]]
                if code == "S0001":
                    self.assertEqual((r["scope"], r["grade"], r["topic_grade"]), ("context", 3, 4))
                    self.assertEqual(e["reference"], catalog["url"] + "#page=33")
                    self.assertIn("未明示", r["note"])
                    self.assertTrue(e["location"].startswith("第六单元 · 第19课 测试与改进。"))
                    self.assertIn("传课目录第33页", e["location"])
                    self.assertIn("学生用书印刷第59–61页（PDF第61–63页）", e["location"])
                    self.assertEqual(r["start"]["url"], r["supplements"][0]["url"])
                    self.assertIn("测试与改进", r["supplements"][0]["note"])
                    self.assertIn("未给出", r["supplements"][1]["note"])
                    self.assertIn("第5课", r["practice"]["chapter"])
                    self.assertEqual(position(r["practice"]), (17, 19))
                else:
                    self.assertEqual((r["scope"], r["grade"], r["topic_grade"]), ("direct", 8, 8))
                    b = self.books[r["book"]]
                    self.assertEqual((e["name"], e["volume"]), (b["教材"], b["册次"]))
                    if r["book"].startswith("old"):
                        self.assertEqual(catalog["url"], e["reference"])
                        self.assertEqual(r["unit"].split(" ", 1)[1], e["location"])
                    else:
                        self.assertEqual(parse_qs(urlsplit(e["reference"]).query)["contentId"], [b["教材编号"]])
                        self.assertEqual(r["catalog"], r["book"] + "-catalog")
                        self.assertEqual(r["unit"], e["chapter"])
                        self.assertEqual(e["location"], f"第{r['start']['printed']}页起 · {e['unit']}")
                        self.assertEqual(e["unit"], r["chapter"].split(" ", 1)[1])
                for p in (r, r["start"], *r["supplements"], r["practice"]):
                    self.assertLessEqual(p["pdf"], book["pages"])
                    self.assertEqual(p["url"], book["url"] + f"#page={p['pdf']}")

    def test_only_unlocated_r795_entries_and_guide_links(self):
        old = {(x["知识点"], int(x["登记序号"])): x
               for file, field in (("physics", "书中页"), ("primary", "印刷页"))
               for x in table(f"handoff/R795/{file}.csv") if not x[field]}
        self.assertCountEqual([(r["topic"], r["index"]) for r in self.rows], old.keys())
        guide = (ROOT / "handoff/R798/legacy.md").read_text(encoding="utf-8")
        for r in self.rows:
            old_row = old[r["topic"], r["index"]]
            self.assertEqual(old_row["原登记"], r["previous"]["reference"])
            self.assertFalse(old_row["基础题"] or old_row["迁移题"])
            if "教材编号" in old_row:
                self.assertEqual(old_row["教材编号"][:8], r["book"])
            self.assertIn(r["practice"]["code"], guide)
            for p in (r, *r["supplements"], r["practice"]):
                self.assertIn(f"]({p['url']})", guide)

    def test_practice_stays_on_its_own_page(self):
        bank = load("content/curriculum.json")
        topics = {t["id"]: t for t in bank["topics"]}
        questions = {q["id"]: q for q in bank["questions"] + load("content/subjects/science.json")["questions"]}
        index = load("content/textbooks/core-pages.json")
        readers = {x["题组"]: x for x in table("handoff/R795/readings.csv") if x["是否主入口"] == "是"}
        for r in self.rows:
            p = r["practice"]
            with self.subTest(code=p["code"]):
                src = readers[p["code"]]
                self.assertEqual((r["topic"], p["index"], p["chapter"], p["printed"], p["pdf"]),
                                 (src["知识点编号"], int(src["登记索引"]), src["章节"],
                                  int(src["书中页"]), int(src["PDF 页"])))
                e = topics[r["topic"]]["editions"][p["index"]]
                for key in ("name", "volume"):
                    self.assertEqual(e[key], r["previous"][key])
                self.assertEqual((e["chapter"], e["reference"]), (p["chapter"], p["reference"]))
                self.assertEqual(position(index[r["topic"].split(".")[0]][e["reference"]]), position(p))
                self.assertEqual(p["questions"], [src["基础题"], src["迁移题"]])
                self.assertEqual(e["diagnostic_questions"], p["questions"])
                self.assertEqual([(questions[q]["topic"], questions[q]["transfer"]) for q in p["questions"]],
                                 [(r["topic"], False), (r["topic"], True)])

    def test_optional_originals(self):
        evidence = os.getenv("R798_EVIDENCE")
        for k, ref in self.sources.items():
            self.assertRegex(ref["sha256"], r"^[a-f0-9]{64}$")
            file = Path(ref["file"])
            self.assertEqual(file.parent, Path("audit"))
            if not evidence:
                continue
            path = Path(evidence) / file
            with path.open("rb") as f:
                self.assertEqual(hashlib.file_digest(f, "sha256").hexdigest(), ref["sha256"], k)
            if k in PEP:
                text = re.sub(r"\s+", "", re.sub(r"<[^>]*>", "", path.read_text(encoding="utf-8")))
                self.assertIn(PEP[k][0], text)
                for r in self.rows:
                    if r["catalog"] == k:
                        self.assertIn(r["chapter"].replace(" ", ""), text)
            elif k.endswith("-catalog"):
                meta = json.loads(path.read_bytes())
                self.assertEqual((meta["id"], meta["title"]),
                                 (self.books[k[:8]]["教材编号"], ref["locator"]))


if __name__ == "__main__":
    unittest.main()
