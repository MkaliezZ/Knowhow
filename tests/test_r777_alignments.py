"""R777 geography question citations, relative to R776 commit 3046aa4a.

The archived R759 table and the eleven later geography pairs reconstruct the
R776 citation lists. Independent hashes cover the full pre-change standards,
the original question bank and its links. No repository history is required.
"""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

from r761_placements import before_r789


ROOT = Path(__file__).resolve().parents[1]
JUNIOR = "moe-junior-geography-2025"
SENIOR = "moe-senior-geography-2025"
UNMAPPED = {
    "geography.kaifeng-zhou-bridge-and-canal-urban-nucleation.urban-planning-basic",
    "geography.marine-hazard-sea-ice-wave-and-seasonal-exposure-maps.marine-28-basic",
}


def load(path):
    return json.loads((ROOT / path).read_bytes())


def digest(value):
    body = json.dumps(value, ensure_ascii=False, indent=2) + "\n"
    return sha256(body.encode("utf-8")).hexdigest()


def previous_citations():
    with ZipFile(ROOT / "handoff/R759/Knowhow-R759-handoff.zip") as archive:
        records = csv.DictReader(io.StringIO(archive.read("standards.csv").decode("utf-8-sig")))
        old = {(r["课标编号"], r["课标条目"]): r["题目编号"].split("|")
               for r in records if r["课标编号"] in (JUNIOR, SENIOR)}
    for release in (769, 773, 774, 775, 776):
        name = "data" if release == 773 else "alternates"
        for pair in load(f"handoff/R{release}/{name}.json"):
            if pair["subject"] == "地理":
                old[pair["standard"], pair["section"]].extend(pair["questions"])
    return old


class GeographyAlignments(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bank = load("content/subjects/geography.json")
        cls.standards = load("content/standards/geography.json")
        cls.changes = load("handoff/R777/alignments.json")
        cls.old = previous_citations()

    def test_original_material_and_exact_append_order(self):
        # Later releases may append unrelated questions and links.
        self.assertEqual(digest(self.bank["questions"][:6990]),
                         "6802fe2295ab9f6220546787a1c3275797486c2b38090030055d6e8a87659119")
        self.assertEqual(digest(self.bank["links"][:4544]),
                         "21a1f954ba13c70fa763bd8bb0d79171c1df809b115360d078c249fec852c656")
        self.assertEqual(digest([[r["id"], r["standard"], r["section"]] for r in self.changes]),
                         "65261067e92d8be5d768486773874db62523b7b4874b604f7f341340d80b87a4")
        additions = defaultdict(list)
        for row in self.changes:
            additions[row["standard"], row["section"]].append(row["id"])
        self.assertEqual(len(additions), 24)
        self.assertEqual(Counter(row["standard"] for row in self.changes), {JUNIOR: 4, SENIOR: 32})
        self.assertEqual(len(self.old), 269)
        baseline = {}
        for source in (JUNIOR, SENIOR):
            baseline[source] = []
            for row in self.standards[source]:
                key = source, row["section"]
                prior = self.old[key]
                expected = prior + additions.get(key, [])
                self.assertEqual(row["questions"][:len(expected)], expected, key)
                baseline[source].append(dict(row, questions=prior))
        self.assertEqual(digest(baseline), "f778b38d06dd175ad024a5768c8445153abdc12d6900d533f5e18a1a07bed04e")

    def test_only_supported_scan_questions_are_cited(self):
        topics = {t["id"]: t for t in self.bank["topics"]}
        questions = {q["id"]: q for q in self.bank["questions"]}
        pairs = []
        for scan in load("handoff/R777/scans.json"):
            for place in scan["placements"]:
                if place["topic"].startswith("geography."):
                    entry = before_r789(topics[place["topic"]])[place["index"]]
                    self.assertEqual(entry["reference"], scan["reference"])
                    if entry.get("diagnostic_questions"):
                        pairs.append(entry["diagnostic_questions"])
        selected = {q for pair in pairs for q in pair}
        self.assertEqual((len(pairs), len(selected)), (196, 389))
        old = {q for group in self.old.values() for q in group}
        self.assertEqual((len(old), len(old & selected)), (5833, 351))
        new = {r["id"] for r in self.changes}
        self.assertEqual(len(new), 36)
        self.assertEqual(selected - old, new | UNMAPPED)
        clauses = {(s, c["section"]): c for s, rows in self.standards.items() for c in rows}
        for row in self.changes:
            self.assertTrue(row["reason"].strip())
            key = row["standard"], row["section"]
            topic = questions[row["id"]]["topic"]
            self.assertIn(topic, clauses[key]["topics"])
            self.assertEqual([k for k, c in clauses.items() for q in c["questions"] if q == row["id"]], [key])
        cited = {q for c in clauses.values() for q in c["questions"]}
        self.assertEqual(len(selected & cited), 387)
        self.assertEqual(selected - cited, UNMAPPED)


if __name__ == "__main__":
    unittest.main()
