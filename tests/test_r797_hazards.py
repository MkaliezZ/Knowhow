"""R797 · 高三地理三组对读。R797_EVIDENCE 指向含 hazards/ 的文件夹。"""
import gzip
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unittest
from urllib.parse import urldefrag, unquote

ROOT = Path(__file__).resolve().parents[1]
HANDOFF = ROOT / "handoff/R797"
EVIDENCE = os.environ.get("R797_EVIDENCE")


def read(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def digest(data):
    return hashlib.sha256(data).hexdigest()


def plaintext(raw):
    if raw.startswith(b"\x1f\x8b"):
        raw = gzip.decompress(raw)
    return re.sub(r"\s+", "", html.unescape(re.sub("<[^>]*>", "", raw.decode())))


class Hazards(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = read(HANDOFF / "hazards.json")

    def test_original_entries_and_question_bounds(self):
        old = {x["id"]: x for x in read("handoff/R788/anchors.json")}
        gaps = {x["id"]: x for x in read("handoff/R792/remaining.json")}
        subject = read("content/subjects/geography.json")
        topics = {t["id"]: t for t in subject["topics"]}
        bank = {q["id"]: q for q in subject["questions"]}
        standards = read("content/standards/geography.json")["moe-senior-geography-2025"]
        answers = [("时段和对应灾种", "可比的多年资料"), ("直接经济损失作为分母", "核定损失"),
                   ("26034.0＋1195.3", "3683.8÷5944.5约62.0%")]
        self.assertEqual([x["id"] for x in self.rows], ["V041", "V042", "V044"])
        for x, pair in zip(self.rows, answers):
            key = x["id"]
            for field in ("reference", "topic", "title", "subject", "grade", "index", "questions"):
                self.assertEqual(x[field], old[key][field])
            self.assertEqual(x["grade"], 12)
            self.assertFalse(x["counts_as_original_page"])
            self.assertIsNone(x["pdf"])
            self.assertIsNone(x["printed"])
            self.assertEqual(x["current"]["sha256"], old[key]["sha256"])
            self.assertEqual(x["current"]["url"], urldefrag(x["reference"]).url)
            self.assertEqual(x["reference"], gaps[key]["reference"])
            e = topics[x["topic"]]["editions"][x["index"]]
            self.assertEqual(e["reference"], x["reference"])
            self.assertEqual(x["questions"], e["diagnostic_questions"])
            self.assertEqual(len(x["questions"]), 2)
            clause, = [s for s in standards if s["section"] == x["section"]]
            self.assertEqual(clause["printed_pages"], [21 if key == "V044" else 20])
            for qid, phrase in zip(x["questions"], pair):
                q = bank[qid]
                self.assertEqual(q["topic"], x["topic"])
                self.assertIn(qid, clause["questions"])
                self.assertIn(phrase, q["options"][q["correct"]])
        self.assertEqual(260340 + 11953, 272293)
        self.assertEqual(round(3683.8 * 100 / 5944.5, 1), 62.0)
        self.assertNotEqual(round(3683.8 * 100 / 27229.3, 1), 62.0)

    def test_comparison_locations(self):
        guide = (HANDOFF / "hazards.md").read_text(encoding="utf-8")
        expected = [
            ("期刊另文", 20, 2, 8, 47, "9dcc41f23c4593533a9fabe28eeb04d464849edad36a91aa8bdc368823621c73"),
            ("单句逐字相同", "8-1-44", 45, 134, 61, "80508f3d6f0428bf621ef8d9642ef766db4d9f48db65392c3a9d932cbede9823"),
            ("另一篇报道", 4, None, None, 596, "998081a1ea53cae78704c5f82130a2f48b8ff1e6035fd3dc1b5add1764d4a745"),
        ]
        for x, (level, page, leaf, pages, length, sha) in zip(self.rows, expected):
            c = x["comparison"]
            self.assertIn(level, x["level"])
            self.assertEqual((c["printed"], c["pdf"], c["pages"]), (page, leaf, pages))
            self.assertEqual(c["sha256"], sha)
            self.assertEqual(x["match"]["chars"], length)
            self.assertRegex(x["match"]["sha256"], "^[a-f0-9]{64}$")
            self.assertIn(x["reference"], guide)
            self.assertIn(c["url"] + (f"#page={leaf}" if leaf else ""), guide)
            for obj in (x["current"], c, x.get("digital"), x.get("dispatch")):
                if obj:
                    self.assertRegex(obj["file"], r"^hazards/[a-z]+\.(html|jpg|pdf)$")
                    self.assertIn(obj["url"], guide)
                    self.assertRegex(obj["sha256"], "^[a-f0-9]{64}$")
        self.assertIn("台风残余环流", unquote(self.rows[0]["comparison"]["url"]))
        self.assertTrue(self.rows[1]["comparison"]["url"].endswith("/002172_20260512_AMHP.pdf"))
        self.assertEqual(self.rows[2]["comparison"]["url"],
                         "https://images.shobserver.cn/jfrb/files/20260701/page_040701.jpg")

    @unittest.skipUnless(EVIDENCE, "可设置 R797_EVIDENCE 复查网页、整版书影及两个 PDF")
    def test_local_sources(self):
        import pypdfium2 as pdfium

        def load(src):
            content = (Path(EVIDENCE) / src["file"]).read_bytes()
            self.assertEqual(digest(content), src["sha256"])
            return content

        for x in self.rows:
            c, span = x["comparison"], x["match"]
            origin = plaintext(load(x["current"]))
            content = load(c)
            if c["pdf"]:
                with pdfium.PdfDocument(content) as doc:
                    self.assertEqual(len(doc), c["pages"])
                    page = doc[c["pdf"] - 1]
                    text = re.sub(r"\s+", "", page.get_textpage().get_text_bounded())
                left, right = origin, text
                if x["id"] == "V041":
                    self.assertTrue(text.startswith("20水旱灾害防御"))
                    self.assertIn(c["doi"], text)
                    self.assertIn("一、研究背景", text)
                    self.assertIn("2.8个，秋台风强度偏强", text)
                    self.assertIn("2.8个。夏季台风强度", origin)
                else:
                    self.assertIn("8-1-44", text[:40])
                    self.assertIn("及应急管理部发布数据", text)
            else:
                self.assertTrue(content.startswith(b"\xff\xd8"))
                raw = load(x["digital"])
                left, right = plaintext(load(x["dispatch"])), plaintext(raw)
                self.assertIn("解放日报04版国内", raw.decode())
                self.assertIn("2026-07-01", right)
                self.assertIn('i_040701.jpg', raw.decode())
                self.assertIn("人均综合用水量", left)
                self.assertNotIn("人均综合用水量", right)
                for t in (left, right, origin):
                    for token in ("27229.3", "26034", "8105.6", "1195.3", "5944.5", "3683.8"):
                        self.assertIn(token, t)
                self.assertIn("62.0%", origin)
                self.assertIn("62%", right)
            for t in (left, right):
                start = t.index(span["from"])
                end = t.index(span["through"], start) + len(span["through"])
                self.assertEqual(end - start, span["chars"])
                self.assertEqual(digest(t[start:end].encode()), span["sha256"])


if __name__ == "__main__":
    unittest.main()
