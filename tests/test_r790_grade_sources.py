"""Cross-check the grade-matched science index against archived page evidence."""
import csv
import json
import unittest
from functools import cache
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / "handoff/R790"
STANDARDS = "handoff/R759/standard-summary.json"


def read_table(name):
    with (HERE / name).open(encoding="utf-8-sig", newline="") as fp:
        return list(csv.DictReader(fp))


@cache
def evidence(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


class GradeSources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.grades = read_table("grades.csv")
        cls.rows = read_table("grade-sources.csv")

    def test_selection_and_standards(self):
        codes = [f"V{i}" for i in range(147, 178)]
        self.assertEqual([g["id"] for g in self.grades], codes)
        self.assertEqual([r["题组"] for r in self.rows], codes)
        self.assertEqual(sum(bool(r["平台图号"]) for r in self.rows), 4)
        pages = {p["url"]: p for p in evidence(STANDARDS)["pages"]}
        fields = {"年级": "grade", "教材": "name", "册次": "volume", "章节": "chapter",
                  "印刷页": "printed", "教材原件": "reference", "课标原件": "standard_reference",
                  "配题课标印刷页": "standard_page"}
        for g, r in zip(self.grades, self.rows, strict=True):
            with self.subTest(code=g["id"]):
                for col, key in fields.items():
                    self.assertEqual(r[col], g[key])
                self.assertEqual(r["课标核查记录"], STANDARDS)
                std = pages[r["课标原件"]]
                self.assertEqual(str(std["printed"]), r["配题课标印刷页"])
                self.assertEqual(std["sha256"], r["课标原件SHA-256"])
                self.assertTrue(r["说明"].strip())

    def test_book_records_and_alternate(self):
        for g, r in zip(self.grades, self.rows, strict=True):
            code = g["id"]
            with self.subTest(code=code):
                # R760 has two V166 entries. Require the exact URL including the page.
                self.assertRegex(r["核查记录"], r"^handoff/R\d{3}/(?:books|alternates|pages)\.json$")
                rec, = [entry for entry in evidence(r["核查记录"])
                        if entry["id"] == code and entry.get("url", entry.get("reference")) == g["reference"]]
                self.assertEqual(rec.get("edition", rec.get("name")), g["name"])
                self.assertEqual(rec["volume"], g["volume"])
                self.assertEqual(rec["grade"], int(g["grade"]))
                if "questions" in rec:
                    self.assertEqual(rec["topic"], g["topic"])
                    self.assertEqual(rec["questions"], [g["basic"], g["transfer"]])
                main = rec["sources"][0] if rec.get("sources") else rec
                self.assertEqual(main.get("url", main.get("reference")), r["教材原件"])
                self.assertEqual(main["sha256"], r["教材原件SHA-256"])
                self.assertRegex(main["sha256"], r"^[0-9a-f]{64}$")
                self.assertTrue(r["原页定位"].strip())
                self.assertIn(r["原页定位"], main.get("seen") or main.get("locator") or main["location"])
                leaf = main.get("pdf") or main.get("image") or main.get("leaf")
                self.assertEqual(leaf, int(g["leaf"]))
                extra = rec["support"] if code == "V171" else []
                printed = [main["printed"]] + [p["printed"] for p in extra]
                self.assertEqual("、".join(map(str, printed)), r["印刷页"])
                if g["format"] == "image":
                    self.assertTrue(r["教材原件"].endswith(f"/image/{leaf}.jpg"))
                    self.assertEqual((r["平台图号"], r["PDF页"]), (str(leaf), ""))
                else:
                    self.assertTrue(r["教材原件"].endswith(f"#page={leaf}"))
                    files = [leaf] + [p["pdf"] for p in extra]
                    self.assertEqual((r["平台图号"], r["PDF页"]), ("", "、".join(map(str, files))))
                backup = rec.get("matching_pdf", {})
                self.assertEqual(bool(backup), code == "V169")
                for col, key in (("同页备用PDF", "url"), ("备用PDF页", "pdf"), ("备用PDF SHA-256", "sha256")):
                    self.assertEqual(r[col], str(backup.get(key, "")))


if __name__ == "__main__":
    unittest.main()
