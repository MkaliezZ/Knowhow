"""V034 · Rutgers' printer-friendly HTML and current guide share three passages."""
from hashlib import sha256
from html import unescape
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "handoff/R776/history.json").read_bytes())
LOCAL = os.environ.get("R776_EVIDENCE")
FILES = {"current": "V034.html", "guide2005": "wr20050922051745.html",
         "print2005": "printer20050427174012.html", "print2007": "printer20070102094816.html"}


def normalized(value):
    return re.sub("[^a-z0-9]", "", unescape(re.sub("<[^>]+>", " ", value)).lower())


class RutgersGuide(unittest.TestCase):
    def test_original_web_lesson(self):
        entries = json.loads((ROOT / "handoff/R775/remaining.json").read_bytes())
        old = next(x for x in entries if x["id"] == "V034")
        docs = DATA["documents"]
        self.assertEqual((DATA["id"], DATA["topic"], DATA["status"], docs["current"]["url"]),
                         (old["id"], old["topic"], old["status"], old["reference"]))
        self.assertEqual((old["kind"], DATA["printed"], DATA["pdf"]), ("web", None, None))
        self.assertIs(DATA["counts_as_original_page"], False)
        subject = json.loads((ROOT / "content/subjects/history.json").read_bytes())
        topic = next(x for x in subject["topics"] if x["id"] == old["topic"])
        self.assertEqual((topic["grade"], DATA["grade"]), (12, 12))
        pair = [topic["id"] + ".r739-rutgers-" + x for x in ("journal-basic", "order-transfer")]
        self.assertEqual(DATA["questions"], pair)
        self.assertTrue(any(x.get("diagnostic_questions") == pair and x["reference"] == old["reference"]
                            and x["grade"] == 12 for x in topic["editions"]))
        bank = {q["id"]: q for q in subject["questions"]}
        for i, (qid, key) in enumerate(zip(pair, ("第4期，第16页", "其余九家待查"), strict=True)):
            q = bank[qid]
            self.assertEqual((q["topic"], q["transfer"]), (topic["id"], bool(i)))
            self.assertIn(key, q["options"][q["correct"]])

    def test_snapshots_and_passage_ranges(self):
        docs = DATA["documents"]
        self.assertEqual(docs.keys(), FILES.keys())
        self.assertEqual(DATA["authors"], ["Matt Matsuda", "John Gillis"])
        for key, doc in docs.items():
            self.assertRegex(doc["sha256"], "^[a-f0-9]{64}$")
            if key == "current":
                continue
            stem = "writingguideprint" if key.startswith("print") else "writingguide"
            self.assertEqual(doc["url"], f"http://history.rutgers.edu:80/undergrad/{stem}.htm")
            stamp = re.search(r"(\d{14})", FILES[key])[1]
            self.assertEqual(doc["snapshot"], f"https://web.archive.org/web/{stamp}/" + doc["url"])
        self.assertEqual([p["characters"] for p in DATA["passages"]], [994, 599, 186])
        for i, p in enumerate(DATA["passages"], 1):
            self.assertTrue(p["section"].startswith(f"Section {i} · "))
            self.assertEqual(p["lines"].keys(), FILES.keys())
            self.assertEqual(p["lines"]["print2005"], p["lines"]["print2007"])
            self.assertRegex(p["sha256"], "^[a-f0-9]{64}$")

    @unittest.skipUnless(LOCAL, "R776_EVIDENCE 未指定")
    def test_archived_printer_link_and_normalized_excerpts(self):
        for key, name in FILES.items():
            raw = (Path(LOCAL) / "chem" / name).read_bytes()
            doc = DATA["documents"][key]
            self.assertEqual(sha256(raw).hexdigest(), doc["sha256"])
            page = raw.decode("utf-8" if key == "current" else "latin-1")
            if key != "current":
                url, stamp = re.search(r'__wm\.wombat\("([^"]+)","(\d+)"', page).groups()
                self.assertEqual(doc["snapshot"], f"https://web.archive.org/web/{stamp}/{url}")
            lines = page.splitlines()
            if key == "guide2005":
                self.assertIn('for printer friendly version click <a href="writingguideprint.htm">', lines[315])
            if key.startswith("print"):
                self.assertNotRegex(page.lower(), r"page-break-|@page\b|\.pdf\b")
            self.assertIn(normalized(" and ".join(DATA["authors"])), normalized(page))
            for p in DATA["passages"]:
                first, last = p["lines"][key]
                section = normalized("\n".join(lines[first - 1:last]))
                start, stop = normalized(p["begin"]), normalized(p["end"])
                left = section.index(start)
                right = section.index(stop, left) + len(stop)
                self.assertLess(left, len(normalized(lines[first - 1])))
                self.assertGreater(right, len(section) - len(normalized(lines[last - 1])))
                section = section[left:right]
                self.assertEqual(len(section), p["characters"])
                self.assertEqual(sha256(section.encode("ascii")).hexdigest(), p["sha256"])


if __name__ == "__main__":
    unittest.main()
