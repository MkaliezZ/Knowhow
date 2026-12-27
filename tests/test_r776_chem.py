"""V031–032 · distinguish the screencast task from same-module example diagrams."""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import struct
import unittest

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "handoff/R776/chem.json").read_bytes())
LOCAL = os.environ.get("R776_EVIDENCE")


class RecycleEvidence(unittest.TestCase):
    def test_lesson_and_questions(self):
        old = {x["id"]: x for x in json.loads((ROOT / "handoff/R775/remaining.json").read_bytes())}
        subject = json.loads((ROOT / "content/subjects/chemistry.json").read_bytes())
        topics = {t["id"]: t for t in subject["topics"]}
        bank = {q["id"]: q for q in subject["questions"]}
        self.assertEqual([x["id"] for x in DATA["checks"]], ["V031", "V032"])
        answers = [("42%、60%", "24 mol/h"), ("乙分离两种物质", "回流 4 mol，新料 12 mol")]
        for row, keys in zip(DATA["checks"], answers, strict=True):
            entry = old[row["id"]]
            self.assertEqual((row["topic"], row["status"], DATA["lesson"]["url"]),
                             (entry["topic"], entry["status"], entry["reference"]))
            self.assertEqual((entry["kind"], row["printed"], row["pdf"]), ("web", None, None))
            self.assertIs(row["counts_as_original_page"], False)
            topic = topics[row["topic"]]
            self.assertEqual((topic["grade"], row["grade"]), (12, 12))
            pair = [topic["id"] + ".r739-web-recycle-" + k for k in ("basic", "transfer")]
            self.assertEqual(row["questions"], pair)
            self.assertTrue(any(e.get("diagnostic_questions") == pair and e["grade"] == 12
                                and e["reference"] == entry["reference"] for e in topic["editions"]))
            for i, (qid, key) in enumerate(zip(pair, keys, strict=True)):
                q = bank[qid]
                self.assertEqual((q["topic"], q["transfer"]), (topic["id"], bool(i)))
                self.assertIn(key, q["options"][q["correct"]])

    def test_distinct_sources(self):
        self.assertEqual(DATA["examples"]["url"], DATA["lesson"]["url"].replace(
            "recycle-mass-balances-screencasts/", "recycle-mass-balances-example-problems/"))
        idx = DATA["indexes"]
        self.assertEqual(idx["recycle"]["count"], 52)
        self.assertEqual(idx["recycle"]["formats"], {"png": 47, "cdf": 4, "xlsx": 1, "pdf": 0})
        self.assertEqual(idx["pdfs"]["count"], 4)
        self.assertNotIn("recycle", " ".join(idx["pdfs"]["slugs"]))
        self.assertEqual([(f["locator"], f["media_id"]) for f in DATA["figures"]],
                         [("Example Problem 1", 12854), ("Example Problem 4", 12948)])
        for item in (DATA["lesson"], DATA["examples"], *DATA["figures"], *idx.values()):
            self.assertTrue(item["url"].startswith("https://learncheme.com/"))
            self.assertRegex(item["sha256"], "^[0-9a-f]{64}$")

    @unittest.skipUnless(LOCAL, "R776_EVIDENCE 未指定")
    def test_media_and_page_snapshots(self):
        def read(record, name):
            raw = (Path(LOCAL) / "chem" / name).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), record["sha256"])
            return raw

        lesson = read(DATA["lesson"], "V031.html").decode()
        examples = read(DATA["examples"], "lc-example.html").decode()
        for key, page in (("lesson", lesson), ("examples", examples)):
            self.assertIn(f'rel="canonical" href="{DATA[key]["url"]}"', page)
            self.assertIn(DATA[key]["title"], page)
        for term in ("Important Equations", "Overall conversion", "Conversion in reactor",
                     "converted to product B", "a separation unit", "A is recycled"):
            self.assertIn(term, lesson)
        idx = DATA["indexes"]
        media = json.loads(read(idx["recycle"], "lc-media.json"))
        pdfs = json.loads(read(idx["pdfs"], "lcpdf.json"))
        by_id = {x["id"]: x for x in media}
        self.assertEqual(len(media), len(by_id))
        self.assertEqual(len(by_id), idx["recycle"]["count"])
        self.assertEqual(Counter(Path(i["source_url"]).suffix[1:] for i in media),
                         Counter(idx["recycle"]["formats"]))
        self.assertEqual(len(pdfs), idx["pdfs"]["count"])
        self.assertEqual([x["slug"] for x in pdfs], idx["pdfs"]["slugs"])
        self.assertTrue(all(x["source_url"].lower().endswith(".pdf") for x in pdfs))
        for fig, term in zip(DATA["figures"], ("evaporative crystallization", "coffee beans"), strict=True):
            self.assertEqual(by_id[fig["media_id"]]["source_url"], fig["url"])
            path = Path(fig["url"])
            section = examples.split(fig["locator"], 1)[1].split("Example Problem ", 1)[0]
            self.assertIn(term, section)
            self.assertIn("/elementor/thumbs/" + path.stem + "-", section)
            self.assertNotIn(path.stem, lesson)
            png = read(fig, path.name.lower())
            self.assertTrue(png.startswith(b"\x89PNG\r\n\x1a\n"))
            self.assertEqual(list(struct.unpack(">II", png[16:24])), fig["pixels"])


if __name__ == "__main__":
    unittest.main()
