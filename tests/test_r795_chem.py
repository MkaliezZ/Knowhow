"""Check the module's diagrams and the power/energy comparison without networking."""
import hashlib
import json
import os
import re
import unittest
from decimal import Decimal
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]


def load(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


DATA = load("handoff/R795/chem.json")
SOURCES = DATA["sources"]


def battery_records(book, sheet):
    # These two sheets in the archived 2017-10 file have the same column order.
    ns = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    strings = ["".join(s.itertext()) for s in ET.fromstring(book.read("xl/sharedStrings.xml"))]
    with book.open(f"xl/worksheets/sheet{sheet}.xml") as xml:
        for _, row in ET.iterparse(xml):
            if row.tag != ns + "row":
                continue
            n = int(row.get("r"))
            values = {}
            for c in row:
                col = c.get("r").rstrip("0123456789")
                if col in {"I", "L", "N", "O", "P"} and (v := c.findtext(ns + "v")):
                    values[col] = strings[int(v)] if c.get("t") == "s" else v
            if n >= 3 and values.get("L") == "Batteries" and values.get("N") == "BA":
                yield n, int(values["P"]), int(values["O"]), Decimal(values["I"])
            row.clear()


class ChemistrySources(unittest.TestCase):
    def test_originals_and_existing_pairs(self):
        anchors = {r["id"]: r for r in load("handoff/R788/anchors.json")}
        remaining = {r["id"]: r for r in load("handoff/R792/remaining.json")}
        subject = load("content/subjects/chemistry.json")
        topics = {t["id"]: t for t in subject["topics"]}
        bank = {q["id"]: q for q in subject["questions"]}
        standards = load("content/standards/chemistry.json")
        self.assertEqual([r["id"] for r in DATA["items"]], ["V031", "V032", "V033"])
        self.assertEqual({s for r in DATA["items"] for s in r["sources"]}, set(SOURCES))
        for r in DATA["items"]:
            base = anchors[r["id"]]
            for k in base.keys() & r.keys():
                self.assertEqual(r[k], base[k], (r["id"], k))
            self.assertEqual(remaining[r["id"]]["reference"], r["reference"])
            self.assertEqual((r["subject"], r["grade"], r["printed"], r["pdf"],
                              r["counts_as_original_page"]), ("化学", 12, None, None, False))
            self.assertEqual(SOURCES[r["sources"][0]]["url"], r["reference"])
            e = topics[r["topic"]]["editions"][r["index"]]
            self.assertEqual((e["reference"], e["diagnostic_questions"]), (r["reference"], r["questions"]))
            self.assertEqual([(bank[q]["topic"], bank[q]["transfer"]) for q in r["questions"]],
                             [(r["topic"], False), (r["topic"], True)])
            entry, = [s for s in standards[r["standard"]] if s["section"] == r["section"]]
            self.assertIn(r["topic"], entry["topics"])
            self.assertTrue(set(r["questions"]) <= set(entry["questions"]))

    def test_figure_identity_and_units(self):
        old = load("handoff/R749/chemistry.json")[0]
        repost = load("handoff/R762/chemistry.json")["republication"]
        self.assertEqual(SOURCES["repost"]["url"], repost["url"])
        for key, source in zip(["annual", "map", "inventory", "report"],
                               old["original_figures"] + old["monthly_sources"][:1] + old["sources"][:1], strict=True):
            self.assertEqual(SOURCES[key]["sha256"], source["sha256"])
            self.assertEqual(SOURCES[key]["url"].split("#")[0], source["url"].split("#")[0])
        md = (ROOT / "handoff/R795/chem.md").read_text(encoding="utf-8")
        for key, s in SOURCES.items():
            self.assertIn(f"({s['url']})", md)
            self.assertRegex(s["sha256"], r"^[0-9a-f]{64}$")
            self.assertEqual((s["printed"], s["pdf"]), (5, 11) if key == "report" else (None, None))
        self.assertTrue(SOURCES["report"]["url"].endswith("#page=11"))
        self.assertEqual(DATA["regions"], {"PJM": {"mw": 278, "mwh": 269}, "CAISO": {"mw": 130, "mwh": 381}})
        self.assertEqual([(v.get("count") or len(v["rows"]), v["mw"]) for v in DATA["capacity"].values()],
                         [(18, 132.7), (4, 22.3), (8, 69)])

    def test_cached_originals(self):
        if not (root := os.getenv("R795_EVIDENCE")):
            return
        files = {k: Path(root) / s["file"] for k, s in SOURCES.items()}
        for k, path in files.items():
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), SOURCES[k]["sha256"], k)
        html = {k: f.read_text(encoding="utf-8") for k, f in files.items() if f.suffix == ".html"}
        self.assertIn('<iframe src="' + SOURCES["model"]["url"] + '"', html["simulation"])
        self.assertIn(SOURCES["diagram"]["url"] + " 1349w", html["concept"])
        self.assertIn(urlsplit(SOURCES["key"]["url"]).path, html["summary"])
        for symbol, denominator in (("x_S", "r"), ("x_O", "A")):
            line, = [t for t in html["model"].splitlines() if symbol + " =" in t]
            self.assertIn(r"}{\dot{n}_{" + denominator + r",\text{in}}}", line)
        for name in ("article", "repost"):
            urls = [urljoin(SOURCES[name]["url"], s) for s in re.findall(r'<img\b[^>]*?\ssrc="([^"]+)"', html[name])]
            self.assertEqual([s for s in urls if "/2018.01.08/" in s], [SOURCES[k]["url"] for k in ("annual", "map")])
        with ZipFile(files["inventory"]) as book:
            operating = list(battery_records(book, 1))
            planned = list(battery_records(book, 2))
        self.assertEqual((len(operating), round(sum(r[3] for r in operating), 1)), (86, Decimal("695.4")))
        periods = {"operating_2017_jan_oct": [r for r in operating if r[1] == 2017 and r[2] <= 10],
                   "planned_2017_nov_dec": [r for r in planned if r[1] == 2017 and r[2] in (11, 12)],
                   "planned_2018": [r for r in planned if r[1] == 2018]}
        for name, records in periods.items():
            expected = DATA["capacity"][name]
            if "rows" in expected:
                self.assertEqual([r[0] for r in records], expected["rows"])
            else:
                self.assertEqual(len(records), expected["count"])
            self.assertEqual(round(sum(r[3] for r in records), 1), Decimal(str(expected["mw"])))


if __name__ == "__main__":
    unittest.main()
