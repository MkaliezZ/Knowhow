"""V142 · compare the archived patient edition only at the two cited passages."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv("R776_EVIDENCE")


def read(path):
    return json.loads((ROOT / path).read_bytes())


DATA = read("handoff/R776/biology.json")
WEB, BOOK = DATA["original"], DATA["book"]
ENTRY, = [a for a in read("handoff/R776/alternates.json") if a["id"] == "V142"]
STANDARD, = ENTRY["standard_sources"]


def clean(text):
    return "".join(text.split())


def excerpts(html):
    for passage in DATA["passages"]:
        heading, body = passage["web_ids"]
        pattern = (fr'<h4 id="{heading}"[^>]*>(.*?)</h4>\s*'
                   fr'<p id="{body}"[^>]*>(.*?)</p>')
        (title, text), = re.findall(pattern, html, re.S)
        yield title, clean(unescape(re.sub(r"<[^>]+>", "", title + text)))


class ScreeningReader(unittest.TestCase):
    def test_archived_file_and_original_web_section(self):
        original, = [r for r in read("handoff/R775/remaining.json") if r["id"] == DATA["id"]]
        self.assertEqual((original["kind"], original["reference"], original["sources"][0]["sha256"]),
                         ("web", WEB["url"], WEB["sha256"]))
        self.assertEqual((DATA["id"], DATA["reference"], DATA["topic"]),
                         ("V142", WEB["url"], original["topic"]))
        self.assertIs(DATA["counts_as_original_page"], False)
        self.assertEqual((WEB["updated"], WEB["printed"], WEB["pdf"]), ("2023-10-20", None, None))
        self.assertEqual((BOOK["updated"], BOOK["printed"], BOOK["pdf"], BOOK["pages"], BOOK["date_pdf"]),
                         ("2017-04-25", None, 2, 11, 11))
        self.assertEqual(BOOK["reference"], BOOK["url"] + "#page=2")
        self.assertEqual((ENTRY["reference"], ENTRY["reader"], ENTRY["printed"], ENTRY["leaf"]),
                         (BOOK["reference"], WEB["url"], None, 2))
        source, = ENTRY["sources"]
        self.assertEqual((source["url"], source["sha256"], source["printed"], source["pdf"]),
                         (BOOK["reference"], BOOK["sha256"], None, 2))
        self.assertEqual([(p["heading"], p["web_ids"], p["pdf"], p["characters"]) for p in DATA["passages"]],
                         [("False-positive", ["_54", "_55"], 2, 255),
                          ("False-negative", ["_51", "_52"], 2, 238)])
        for p in (BOOK, WEB, STANDARD, *DATA["passages"]):
            self.assertRegex(p["sha256"], "^[0-9a-f]{64}$")

    def test_edition_grade_and_standard(self):
        bank = read("content/subjects/biology.json")
        topic, = [t for t in bank["topics"] if t["id"] == DATA["topic"]]
        self.assertEqual((ENTRY["topic"], ENTRY["title"], topic["subject"]),
                         (topic["id"], topic["title"], "生物"))
        self.assertEqual((topic["grade"], DATA["grade"], ENTRY["grade"], ENTRY["topic_grade"], ENTRY["end_grade"]),
                         (10, 10, 10, 10, 10))
        self.assertEqual(ENTRY["index"], 6)
        self.assertEqual(topic["editions"][3]["reference"], WEB["url"])
        edition = topic["editions"][ENTRY["index"]]
        for key in ("name", "volume", "grade", "band", "unit", "chapter", "location", "reference", "reader"):
            self.assertEqual(edition[key], ENTRY[key], key)
        self.assertIn("2017年4月25日", edition["volume"])
        self.assertIn("无印刷页号", edition["location"])
        pair = [topic["id"] + ".r776-v142-" + tag for tag in ("basic", "transfer")]
        for actual in (DATA["questions"], ENTRY["questions"], edition["diagnostic_questions"]):
            self.assertEqual(actual, pair)
        self.assertEqual(ENTRY["standard"], "moe-senior-biology-2025")
        self.assertEqual(ENTRY["section"], "必修2 遗传与进化 · 内容要求3.3.6（第 18 页）")
        self.assertEqual((STANDARD["printed"], STANDARD["pdf"]), (18, 21))
        standards = read("content/standards/biology.json")[ENTRY["standard"]]
        clause, = [s for s in standards if s["section"] == ENTRY["section"]]
        self.assertEqual((clause["reference"], clause["printed_pages"]), (STANDARD["url"], [18]))
        self.assertTrue(STANDARD["url"].endswith("#page=21"))
        self.assertIn(topic["id"], clause["topics"])
        self.assertEqual([q for q in clause["questions"] if q in pair], pair)
        questions = {q["id"]: q for q in bank["questions"]}
        basic, transfer = (questions[q] for q in pair)
        for i, q in enumerate((basic, transfer)):
            self.assertEqual((q["topic"], q["transfer"], q["textbook_only"], q["type"]),
                             (topic["id"], bool(i), True, "choice"))
        self.assertIn("课堂模拟", basic["prompt"])
        records = re.findall(r"([甲乙丙丁])初筛([阳阴])性、核实(不?存在)", basic["prompt"])
        self.assertEqual(len(records), 4)
        mismatches = {(sign, result): code for code, sign, result in records}
        answer = mismatches["阳", "不存在"] + "、" + mismatches["阴", "存在"]
        self.assertEqual(basic["options"][basic["correct"]], answer)
        self.assertIn("虚构", transfer["prompt"])
        self.assertIn("阴性记录尚未核实", transfer["prompt"])
        total, confirmed, unknown = map(int, re.findall(r"\d+", transfer["prompt"]))
        self.assertEqual((total, confirmed, unknown), (12, 9, 88))
        self.assertEqual(transfer["options"][transfer["correct"]],
                         f"有{total - confirmed}条假阳性，假阴性条数暂不能确定")

    @unittest.skipUnless(LOCAL, "R776_EVIDENCE 未指定")
    def test_raw_hashes_and_web_text(self):
        folder = Path(LOCAL) / "main"
        for filename, source in (("V142", WEB), ("pdq18.pdf", BOOK), ("biology.pdf", STANDARD)):
            self.assertEqual(sha256((folder / filename).read_bytes()).hexdigest(), source["sha256"])
        html = (folder / "V142").read_text(encoding="utf-8")
        self.assertRegex(html, r'Updated:</strong>\s*<time datetime="2023-10-20T[^"]*">October 20, 2023</time>')
        self.assertRegex(html, r'<section id="_53">\s*<h4 id="_54"')
        for p, (title, text) in zip(DATA["passages"], excerpts(html), strict=True):
            self.assertEqual(" ".join(title.split()), p["heading"] + " test results are possible.")
            self.assertEqual(len(text), p["characters"])
            self.assertEqual(sha256(text.encode("utf-8")).hexdigest(), p["sha256"])

    @unittest.skipUnless(LOCAL, "R776_EVIDENCE 未指定")
    def test_pdf_text_pages_and_date(self):
        try:
            from pypdf import PdfReader
        except ImportError:
            self.skipTest("复核 PDF 文字层另需 pypdf")
        folder = Path(LOCAL) / "main"
        # PDFium replaces a line-ending hyphen by U+0002. Keep the actual
        # punctuation from pypdf and strip whitespace only.
        reader = PdfReader(folder / "pdq18.pdf")
        self.assertEqual(len(reader.pages), BOOK["pages"])
        self.assertTrue(reader.pages[0].extract_text().startswith(BOOK["title"]))
        self.assertIn("Updated: April 25, 2017", reader.pages[-1].extract_text())
        second = clean(reader.pages[BOOK["pdf"] - 1].extract_text())
        html = (folder / "V142").read_text(encoding="utf-8")
        for _, text in excerpts(html):
            self.assertEqual(second.count(text), 1)
        page = PdfReader(folder / "biology.pdf").pages[STANDARD["pdf"] - 1].extract_text()
        self.assertTrue(clean(page).startswith("18普通高中生物学课程标准"))
        self.assertIn("3.3.6举例说明人类遗传病", clean(page))


if __name__ == "__main__":
    unittest.main()
