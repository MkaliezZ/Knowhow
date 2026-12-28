"""V036 网页、1930 年简本正文和图版。R797_EVIDENCE 可指向 target/R797。"""
from datetime import time
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv("R797_EVIDENCE")


def read(name):
    return json.loads((ROOT / name).read_bytes())


DATA = read("handoff/R797/cloud.json")
BOOK = DATA["book"]


class CloudComparison(unittest.TestCase):
    def test_exact_web_record_and_questions(self):
        row = next(r for r in read("handoff/R789/remaining.json") if r["id"] == "V036")
        self.assertEqual((DATA["id"], DATA["topic"], DATA["current"]["url"]),
                         (row["id"], row["topic"], row["reference"]))
        self.assertEqual(DATA["current"]["sha256"], row["sources"][0]["sha256"])
        self.assertFalse(DATA["counts_as_original_page"])
        self.assertEqual((DATA["printed"], DATA["pdf"]), (None, None))
        self.assertEqual(BOOK["url"], "https://cloudatlas.wmo.int/docs/ICA1930-optimized-for-web.pdf")
        self.assertEqual(BOOK["sha256"], "4459096e116d5c5aba6746316889f38d426d61a019702400e843fc8534b960bc")
        geo = read("content/subjects/geography.json")
        topic = next(t for t in geo["topics"] if t["id"] == row["topic"])
        pair = [q["id"] for q in DATA["questions"]]
        self.assertEqual(pair, [topic["id"] + ".r137-wmo-cumulus-" + s for s in ("basic", "transfer")])
        self.assertTrue(any(e["reference"] == row["reference"] and e.get("diagnostic_questions") == pair
                            for e in topic["editions"]))
        questions = {q["id"]: q for q in geo["questions"]}
        for qid, transfer, term in zip(pair, (False, True), ("观测序列", "垂直观测")):
            q = questions[qid]
            self.assertEqual((q["topic"], q["transfer"]), (row["topic"], transfer))
            self.assertIn(term, q["options"][q["correct"]])
        rules = read("content/standards/geography.json")["moe-senior-geography-2025"]
        rule = next(r for r in rules if r["section"] == DATA["section"])
        self.assertEqual((DATA["grade"], topic["grade"], rule["printed_pages"]), (12, 12, [27]))
        self.assertTrue(set(pair) <= set(rule["questions"]))

    def test_folios_and_sequences(self):
        self.assertEqual([(r["printed"], r["pdf"]) for r in BOOK["text"]],
                         [(15, 23), (16, 24), (24, 32), (None, 35), (29, 37), (34, 42)])
        contents = BOOK["text"][3]
        self.assertEqual((contents["contents_pdf"], contents["contents_start"]), (53, 27))
        self.assertEqual([(r["plate"], r["printed"], r["pdf"], r["frames"]) for r in BOOK["plates"]],
                         [(1, None, 59, 1), (8, None, 66, 6), (25, None, 83, 2)])
        single, sequence, views = BOOK["plates"]
        self.assertNotEqual(single["date"], views["date"])
        self.assertEqual((views["times"], views["views"]), (["10:46"] * 2, ["北", "东北偏东"]))
        start, end = (time.fromisoformat(t) for t in sequence["times"])
        delta = (end.hour - start.hour) * 60 + end.minute - start.minute
        self.assertEqual((sequence["minutes"], delta), (20, 20))
        self.assertEqual([q["plates"] for q in DATA["questions"]], [[1, 25], [8, 25]])
        guide = (ROOT / "handoff/R797/cloud.md").read_text(encoding="utf-8")
        self.assertIn(DATA["current"]["url"], guide)
        for n in (1, 32, 37, 42, 59, 66, 83):
            self.assertIn(f'({BOOK["url"]}#page={n})', guide)

    @unittest.skipUnless(LOCAL, "设置 R797_EVIDENCE 以核验网页与 1930 年扫描件")
    def test_local_sources(self):
        import pypdfium2 as pdfium

        def evidence(src):
            raw = (Path(LOCAL) / src["file"]).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), src["sha256"])
            return raw

        html = evidence(DATA["current"]).decode()
        lines = html.splitlines()
        self.assertIn("../docs/ICA1930-optimized-for-web.pdf", html)
        for line, term in ((380, "2.3.9.8"), (389, "stable layer"), (400, "over land"),
                           (401, "over the open oceans"), (452, "2017 Edition")):
            self.assertIn(term, lines[line - 1])
        # 扫描件 OCR 将 Pl. 等误识为 PI.，图号另查卷末图版目录。
        checks = {
            1: ("internationalmeteorologicalcommittee", "abridgededitionfortheuseofobservers"),
            23: ("15ixcumulus", "diurnalconvection"),
            24: ("16cspecies", "cumulushumilis"),
            32: ("24specifications", "singleisolatedobservationisinsufficient"),
            35: ("secondpartcloudcode", "middleoftheafternoon"),
            37: ("29either", "stratocumulusformedbytheflattening"),
            42: ("345altocumulus", "spreadingoutofthetopsofcumulus"),
            53: ("cumulusoffineweather27",),
            57: ("1l1cumulusoffineweather", "8l4stratocumulus"),
            58: ("25m6altocumulus",),
            59: ("parisaug12", "192513h03", "lookings"),
            66: ("barcelonanov23", "192512h40", "seriesis20minutes"),
            83: ("parissept25", "lookingnaltitude", "cumulogenitus"),
        }
        with pdfium.PdfDocument(evidence(BOOK)) as pdf:
            self.assertEqual(len(pdf), BOOK["pages"])
            for n, markers in checks.items():
                with self.subTest(pdf=n):
                    page = pdf[n - 1]
                    text = re.sub("[^a-z0-9]", "", page.get_textpage().get_text_range().lower())
                    for marker in markers:
                        self.assertIn(marker, text)
                    if n == 83:
                        self.assertEqual(text.count("192510h46"), 2)


if __name__ == "__main__":
    unittest.main()
