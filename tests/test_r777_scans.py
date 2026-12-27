"""Check the seven historical geography readers. Image numbers are not folios."""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest
from r761_placements import before_r779
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv("R777_EVIDENCE")
SITE = "https://www.dljs.net"
# Reader directory, distinct images, verified readers, catalog rows, exercise pairs.
BOOKS = {
    1: (431, 42, 14, 56, 30),
    2: (430, 41, 16, 70, 44),
    3: (429, 35, 20, 69, 43),
    4: (435, 27, 4, 49, 25),
    5: (428, 19, 19, 31, 18),
    6: (427, 20, 20, 26, 19),
    7: (426, 18, 17, 27, 17),
}


def load(path):
    return json.loads((ROOT / path).read_bytes())


SCANS = load("handoff/R777/scans.json")


def first_image(html):
    # Match the first img at the start of the article, even if there are
    # identical filenames among the recommendations below it.
    src, = re.findall(rb'<div class="content">\s*(?:</p>\s*)?(?:<center>\s*)?'
                      rb'<img\b[^>]*?\ssrc="([^"]+)"', html)
    return urljoin(SITE, src.decode("ascii"))


class GeographyScans(unittest.TestCase):
    def test_index_and_reader_targets(self):
        by_image = {(r["book"], r["image"]): r for r in SCANS}
        self.assertEqual((len(SCANS), len(by_image), len({r["reference"] for r in SCANS})), (202,) * 3)
        self.assertEqual(Counter(r["verified_in"] for r in SCANS),
                         {None: 92, "R777": 108, "R773": 1, "R758": 1})
        self.assertEqual(len({r["reader"] for r in SCANS if r["reader"]}), 110)
        self.assertEqual(Counter(r["book"] for r in SCANS if r["image_sha256"]), {1: 42, 2: 18})
        for (book, image), r in by_image.items():
            self.assertIsNone(r["printed"])
            self.assertTrue(r["placements"])
            filename = f"{image:02}" if book == 7 and image in (4, 5) else str(image)
            self.assertEqual(r["reference"], f"{SITE}/uploads/allimg/rjxx{book}/{filename}.jpg")
            if r["image_sha256"] is not None:
                self.assertRegex(r["image_sha256"], r"^[a-f0-9]{64}$")
            if r["verified_in"] is None:
                self.assertEqual((r["reader"], r["reader_sha256"]), (None, None))
            else:
                prefix = re.escape(f"{SITE}/dlkb/{BOOKS[book][0]}/")
                self.assertRegex(r["reader"], rf"^{prefix}\d+(?:_\d+)?\.html$")
                self.assertRegex(r["reader_sha256"], r"^[a-f0-9]{64}$")

        tide = load("handoff/R773/tide.json")
        self.assertEqual(by_image[1, 59]["image_sha256"], tide["image"]["sha256"])
        self.assertEqual(by_image[1, 62]["verified_in"], "R773")
        for screen in tide["screens"]:
            key = (1, screen["image_number"])
            if key in by_image and screen["url"].startswith(SITE + "/"):
                row = by_image[key]
                self.assertEqual((row["reader"], row["reader_sha256"]), (screen["url"], screen["sha256"]))
        exploration = load("handoff/R758/marine.json")["exploration"]
        reader = exploration["reader_sources"][-1]
        r = by_image[2, 8]
        self.assertEqual((r["verified_in"], r["reference"], r["reader"], r["reader_sha256"]),
                         ("R758", exploration["reference"], reader["url"], reader["sha256"]))
        self.assertIn("/rjxx2/8.jpg", reader["locator"])

    def test_all_catalog_rows_and_ordered_pairs(self):
        editions, questions = {}, {}
        for subject in ("geography", "science"):
            data = load(f"content/subjects/{subject}.json")
            editions.update({(t["id"], i): e for t in data["topics"] for i, e in enumerate(before_r779(t))
                             if "dljs.net" in (e.get("reference") or "")})
            questions.update({q["id"]: q for q in data["questions"]})
        self.assertEqual(len(editions), 328)
        seen, paired, pairs = set(), set(), []
        totals = {b: [0] * 4 for b in BOOKS}
        readers = Counter()
        for r in SCANS:
            b, n = r["book"], r["image"]
            totals[b][0] += 1
            totals[b][1] += bool(r["reader"])
            for slot in r["placements"]:
                key = (slot["topic"], slot["index"])
                self.assertNotIn(key, seen)
                seen.add(key)
                e = editions[key]
                totals[b][2] += 1
                self.assertEqual((e["reference"], e.get("reader")), (r["reference"], r["reader"]))
                self.assertEqual(e["grade"], 12)
                self.assertIn(f"选修{b} ", e["volume"])
                readers["same" if slot["previous_reader"] == r["reader"] else
                        "retargeted" if r["reader"] else "image_only"] += 1
                if key[0].startswith("science."):
                    self.assertEqual((key, b, n), (("science.ephemeral-tide-repeat-record", 1), 1, 59))
                    self.assertIn("图 2.28", e["location"])
                    self.assertIn("印刷页待核", e["location"])
                    self.assertFalse(e.get("diagnostic_questions"))
                    continue
                self.assertRegex(e["location"], rf"^电子书影第{n}(?:、\d+)*页（按文件编号定位(?:，未见印刷页脚)?）")
                self.assertNotRegex(e["location"] + e["chapter"], r"印刷第\s*\d+| · 第\s*\d+\s*页 · ")
                if not e.get("diagnostic_questions"):
                    continue
                totals[b][3] += 1
                self.assertIn(f" · 书影{n} · ", e["chapter"])
                self.assertTrue(e["location"].startswith(f"电子书影第{n}页"))
                pair = tuple(e["diagnostic_questions"])
                pairs.append(pair)
                paired.add(r["reference"])
                for qid, transfer in zip(pair, (False, True), strict=True):
                    q = questions[qid]
                    self.assertEqual((q["topic"], q["transfer"]), (key[0], transfer))
                    self.assertFalse(q.get("preview"))
        self.assertEqual(seen, editions.keys())
        self.assertEqual(totals, {b: list(fields[1:]) for b, fields in BOOKS.items()})
        self.assertEqual(readers, {"same": 116, "retargeted": 102, "image_only": 110})
        self.assertEqual((len(paired), len(pairs), len(set(pairs))), (178, 196, 195))
        uses = Counter(qid for pair in pairs for qid in pair)
        self.assertEqual((len(uses), Counter(uses.values())), (389, {1: 386, 2: 3}))

    if LOCAL:
        def test_cached_images_and_reader_bodies(self):
            web = Path(LOCAL) / "main/web"
            for r in SCANS:
                if r["image_sha256"]:
                    path = web / f"rjxx{r['book']}_{r['reference'].rsplit('/', 1)[1]}"
                    self.assertEqual(sha256(path.read_bytes()).hexdigest(), r["image_sha256"], path)
                if r["verified_in"] == "R777":
                    path = web / r["reader"].rsplit("/", 1)[1]
                    html = path.read_bytes()
                    self.assertEqual(sha256(html).hexdigest(), r["reader_sha256"], path)
                    self.assertEqual(first_image(html), r["reference"], path)


if __name__ == "__main__":
    unittest.main()
