"""R807 网页和对读材料的离线核对。仅用本库的 JSON 和 Markdown。"""

import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / "handoff/R807"
# 原登记下标。V038 和 V043 共用知识点，V053 和 V054 另有同网址登记。
TABLES = {
    "china": ("items", {"V038": 6, "V043": 7}, 7),
    "earth": ("entries", {"V050": 3, "V051": 4, "V052": 3, "V053": 3, "V054": 3, "V056": 5}, 26),
    "chronicle": ("records", {"V065": 1, "V074": 1}, 9),
}


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def objects(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from objects(child)
    elif isinstance(value, list):
        for child in value:
            yield from objects(child)


class Evidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = {name: load(HERE / f"{name}.json") for name in TABLES}
        cls.docs = {name: (HERE / f"{name}.md").read_text(encoding="utf-8") for name in TABLES}

    def test_registered_entries_and_question_owners(self):
        pending = {r["id"]: r for r in load(HERE.parent / "R792/remaining.json")}
        used = []
        for stem, subject, grade, names in (("geography", "地理", 12, ("china", "earth")),
                                            ("politics", "思想政治", 10, ("chronicle",))):
            bank = load(ROOT / f"content/subjects/{stem}.json")
            topics = {t["id"]: t for t in bank["topics"]}
            owners = {q["id"]: q["topic"] for q in bank["questions"]}
            for name in names:
                key, indices, _ = TABLES[name]
                rows = self.data[name][key]
                self.assertEqual([r["id"] for r in rows], list(indices))
                for r in rows:
                    code = r["id"]
                    with self.subTest(code=code):
                        self.assertIn(code, self.docs[name])
                        old = pending[code]
                        self.assertEqual(old["kind"], "index" if code == "V065" else "web")
                        self.assertEqual((old["subject"], old["topic"]), (subject, r["topic"]))
                        topic = topics[r["topic"]]
                        if name != "china":
                            self.assertEqual(r["index"], indices[code])
                        entry = topic["editions"][indices[code]]
                        self.assertEqual((entry["name"], entry["volume"]), (old["edition"], old["volume"]))
                        self.assertEqual(entry.get("grade", topic["grade"]), grade)
                        self.assertEqual(r["reference"], old["reference"])
                        self.assertEqual(r["reference"], entry["reference"])
                        self.assertEqual(r["questions"], entry.get("diagnostic_questions", []))
                        self.assertEqual(len(r["questions"]), 0 if code == "V065" else 2)
                        for qid in r["questions"]:
                            self.assertEqual(owners[qid], topic["id"])
                            used.append(qid)
                        if name == "earth":
                            self.assertEqual(r["reader"], entry["reader"])
                        self.assertIsNone(r["printed"])
                        self.assertIsNone(r["pdf"])
                        self.assertIs(r["counts_as_original_page"], False)
        self.assertEqual(len(set(used)), 18)

    def test_source_manifest_and_digest_format(self):
        self.assertIsNone(self.data["chronicle"]["verification"]["original"]["body_sha256"])
        for name, (_, _, count) in TABLES.items():
            files = set()
            for obj in objects(self.data[name]):
                for k, value in obj.items():
                    if k.endswith("sha256") and k != "body_sha256":
                        self.assertRegex(value, r"^[0-9a-f]{64}\Z")
                if "file" in obj:
                    path = Path(obj["file"])
                    self.assertEqual(path.parent, Path(name))
                    self.assertRegex(obj["url"], r"^https://[^/\s]+/\S+$")
                    self.assertIn("sha256", obj)
                    files.add(path)
            self.assertEqual(len(files), count, name)

    def test_china_announcements_and_separate_minutes(self):
        data, md = self.data["china"], self.docs["china"]
        first, second = data["items"]
        self.assertEqual(first["topic"], second["topic"])
        for r in data["items"]:
            self.assertIn(r["reference"], md)
            source = r["source"]
            self.assertTrue(source["url"].endswith(r["reference"].partition("#")[0]))
            self.assertIsNone(source["printed"])
            self.assertIsNone(source["pdf"])
        self.assertTrue(second["source"]["original"].endswith("_01228.html"))
        related = data["related_release"]
        self.assertTrue(related["original"].endswith("_01230.html"))
        self.assertTrue(related["url"].endswith(related["original"]))
        self.assertIn(related["original"], md)
        self.assertIn(data["related_web"]["url"], md)
        cases = [("121713950X01120250508", 3, 23, [18]), ("121703968X01120250509", 22, 33, [208, 212])]
        for report, (meeting, page, length, numbers) in zip(data["reports"], cases, strict=True):
            self.assertEqual((report["printed"], report["pdf"], report["total_pdf_pages"]), (page, page, length))
            base = "https://kokkai.ndl.go.jp/simple/"
            self.assertEqual(report["url"], f"{base}dispPDF?minId={meeting}#page={page}")
            self.assertIn(report["url"], md)
            transcript = report["transcript"]["url"]
            self.assertEqual(transcript, f"{base}detail?minId={meeting}")
            self.assertEqual([s["number"] for s in report["speeches"]], numbers)
            for speech in report["speeches"]:
                self.assertEqual(speech["url"], f"{transcript}#s{speech['number']}")
                self.assertIn(speech["url"], md)
                self.assertIs(speech["matches_printed_minutes"], True)

    def test_sky_photos_and_questions(self):
        text = (HERE / "sky.md").read_text(encoding="utf-8")
        record = next(r for r in load(HERE.parent / "R791/passages.json") if r["id"] == "V037")
        topics = load(ROOT / "content/subjects/geography.json")["topics"]
        topic = next(t for t in topics if t["id"] == record["topic"])
        entry = topic["editions"][record["index"]]
        self.assertEqual(entry["diagnostic_questions"], record["questions"])
        self.assertIn(entry["reader"], text)
        self.assertIn(record["sources"][0]["sha256"], text)
        for key in record["questions"]:
            self.assertIn(key, text)
        for n, size, sha in [(1, 2105974, "bd74f0efb203f1f1dd1cc879aad7d15231f939c52816f95cb821abecdd7cc44c"),
                             (6, 807802, "2ed640678bd057ad32c6ab4ac13820ca00e76ab0a9763657fd9cbb038e2e7a4b")]:
            line = next(x for x in text.splitlines() if x.startswith(f"| [第 {n} 图"))
            self.assertIn("https://ls.nefu.edu.cn/virtual_attach_file.vsb?", line)
            self.assertIn("&nid=8892", line)
            self.assertIn(f"| {size} |", line)
            self.assertIn(sha, line)
        self.assertFalse(record["counts_as_original_page"])

    def test_earth_readers_and_nasa_sources(self):
        md = self.docs["earth"]
        rows = self.data["earth"]["entries"]
        paragraphs = [[9, 10], [16, 17, 18, 19, 20], [31, 33, 34, 36, 43], [3, 4, 11], [86, 87, 88, 89], [6, 7, 8]]
        for row, p in zip(rows, paragraphs, strict=True):
            self.assertEqual(row["text"]["p"], p)
            self.assertEqual(row["page"]["url"], row["reader"].partition("#")[0])
            self.assertTrue(row["page"]["url"].endswith(row["reference"].partition("#")[0]))
            self.assertIn(row.get("short", row["page"])["url"], md)
        for row, node in zip(rows[:2] + rows[-2:], (209, 56, 9566, 288022), strict=True):
            self.assertEqual(row["node"], f"node/{node}")
            if "short" in row:
                self.assertTrue(row["short"]["url"].endswith("/" + row["node"]))
                self.assertEqual(row["short"]["sha256"], row["page"]["sha256"])
            else:
                self.assertTrue(row["page"]["url"].startswith("https://web.archive.org/web/"))
        originals = {x["id"]: x["sources"][1:] for x in load(HERE.parent / "R770/imagery.json")}
        for row, post, captions, media in ((rows[2], 1029518, 19, [1030523, 1030539]),
                                           (rows[3], 1062560, 4, [1062545, 1062543, 1062549, 1062547])):
            self.assertEqual(row["post_id"], post)
            self.assertEqual(row["post"]["url"], f"https://science.nasa.gov/wp-json/wp/v2/posts/{post}")
            self.assertIn(row["post"]["url"], md)
            comparison = row["compare"]
            self.assertEqual(comparison["captions"], captions)
            self.assertEqual(comparison["post_text_sha256"] == comparison["page_text_sha256"], row["id"] == "V053")
            self.assertEqual([a["media_id"] for a in row["assets"]], media)
            old = [a["R770_original"] for a in row["assets"] if "R770_original" in a]
            self.assertEqual([(a["url"], a["sha256"]) for a in old],
                             [(a["url"], a["sha256"]) for a in originals[row["id"]]])

    def test_chronicle_web_evidence_and_book_folios(self):
        data, md = self.data["chronicle"], self.docs["chronicle"]
        index, excerpt = data["records"]
        original = data["verification"]["original"]
        self.assertEqual(original["url"], index["reference"])
        self.assertIs(original["direct_body"], False)
        self.assertTrue(original["url"].endswith("_244895.html"))
        self.assertTrue(data["verification"]["other_link"]["target"].endswith("_244878.html"))
        self.assertEqual(data["sources"]["ndrc"]["url"], excerpt["reference"])
        for src in [original, data["verification"]["other_link"], *data["sources"].values()]:
            self.assertIn(src["url"], md)
        book = load(HERE.parent / "R792/chronicle.json")
        self.assertEqual({k: data["book"][k] for k in book["book"]}, book["book"])
        self.assertEqual(data["book"]["reader"], book["reader"]["url"])
        scans = {a["image"]: a for a in book["images"]}
        leaves = data["book"]["images_checked"]
        self.assertEqual([s["image"] for s in leaves], [69, 70, 86, 115, 116])
        for leaf in leaves:
            for field in ("printed", "url", "sha256"):
                self.assertEqual(leaf[field], scans[leaf["image"]][field])
            self.assertIn(leaf["url"], md)
        wire = load(HERE.parent / "R797/chronicle.json")
        self.assertEqual(data["sources"]["ndrc"]["sha256"], wire["excerpt"]["sha256"])
        for r, old in zip(data["records"], wire["records"], strict=True):
            self.assertEqual((r["id"], r["questions"]), (old["id"], old["questions"]))
            dates = {e["date"]: e["sha256"] for e in r["entries"]}
            for entry in old["comparison"]["entries"]:
                self.assertEqual(dates[entry["date"]], entry["wire_sha256"])
        self.assertEqual([e["paragraphs"] for e in index["entries"]],
                         [{"hb": 247, "gz": 244}, {"hb": 324, "gz": 321}])
        self.assertEqual([e["paragraphs"] for e in excerpt["entries"]],
                         [{"hb": 465 + n, "gz": 462 + n, "ndrc": 7 + n} for n in range(5)])
        for entry, images in zip(index["entries"] + excerpt["entries"],
                                 [[69, 70], [86], [115], [115], [115], [115, 116], [116]], strict=True):
            self.assertEqual(entry["book_images"], images)
            self.assertEqual(entry["book_printed"], [scans[image]["printed"] for image in images])


if __name__ == "__main__":
    unittest.main()
