"""复核两份地方报告与原网页的关系，原件核查无需联网。"""
import hashlib
import json
import os
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.environ.get("R802_EVIDENCE")


def read(file):
    return {r["id"]: r for r in json.loads((ROOT / "handoff" / file).read_text(encoding="utf-8"))}


ROWS = read("R802/atlas.json")


class Atlas(unittest.TestCase):
    def test_identity_and_pagination(self):
        native = read("R770/native.json")
        pending = read("R792/remaining.json")
        self.assertEqual(list(ROWS), ["V051", "V053"])
        for key, row in ROWS.items():
            for field in ("reference", "topic", "questions", "grade"):
                self.assertEqual(row[field], native[key][field])
            self.assertEqual(row["section"], native[key]["curriculum"]["section"])
            self.assertEqual(pending[key]["reference"], row["reference"])
            self.assertFalse(row["counts_as_original_page"])
            self.assertEqual((row["printed"], row["pdf"]), (None, None))
            sources = row["sources"]
            self.assertEqual(sources[0]["url"], row["reference"])
            self.assertEqual([(s["printed"], s["pdf"]) for s in sources if s["pdf"] or s["printed"]],
                             [("4-17", 99)] if key == "V051" else [(None, 184)])
            for item in sources:
                self.assertRegex(item["sha256"], r"^[a-f0-9]{64}$")
        old = read("R770/imagery.json")["V053"]["sources"][1:]
        images = ROWS["V053"]["sources"][2:]
        self.assertEqual([i["position"] for i in images], ["上", "下"])
        for field in ("url", "sha256", "platform", "date", "instrument"):
            self.assertEqual([i[field] for i in images], [i[field] for i in old])

    @unittest.skipUnless(EVIDENCE, "R802_EVIDENCE 未设置")
    def test_local_sources(self):
        import pypdfium2 as pdf
        from PIL import Image, ImageChops, ImageStat

        for key, row in ROWS.items():
            paths = [Path(EVIDENCE) / item["file"] for item in row["sources"]]
            for path, item in zip(paths, row["sources"]):
                with path.open("rb") as stream:
                    self.assertEqual(hashlib.file_digest(stream, "sha256").hexdigest(), item["sha256"])
            web = paths[0].read_text(encoding="utf-8")
            report = row["sources"][1]
            with pdf.PdfDocument(str(paths[1])) as doc:
                self.assertEqual(len(doc), report["pages"])
                page = doc[report["pdf"] - 1]
                text = " ".join(page.get_textpage().get_text_bounded().split())
                if key == "V051":
                    for token in ("4-17", "Table 4-22.", "84 National Integrated", row["reference"].split("#")[0]):
                        self.assertIn(token, text)
                    labels = re.findall(r"<h5>(\w+) Drought</h5>.*?<p>(When [^<]+?)\.</p>",
                                        web.split('id="types-of-drought"')[1], re.S)[:5]
                    self.assertEqual(len(labels), 5)
                    at = text.index("Table 4-22. Types")
                    for name, phrase in labels:
                        revised = phrase.replace("an area", "the area").replace("is affected", "are affected")
                        at = text.index(f"{name} Occurs {revised.lower()}", at)
                else:
                    for token in ("Figure 4-3", "February 01, 2023", "April 30, 2023", "NASA Earth Observatory"):
                        self.assertIn(token, text)
                    self.assertIn("Landsat 9", web)
                    self.assertIn("Landsat 8", web)
                    images = list(page.get_objects(filter=[pdf.raw.FPDF_PAGEOBJ_IMAGE]))
                    self.assertEqual(len(images), 2)
                    images.sort(key=lambda obj: -obj.get_bounds()[1])
                    self.assertGreater(images[0].get_bounds()[1], images[1].get_bounds()[3])
                    for i, obj in enumerate(images):
                        target = obj.get_bitmap().to_pil().convert("RGB")
                        self.assertEqual(target.size, (660, 596))
                        for j, path in enumerate(paths[2:]):
                            self.assertIn(row["sources"][j+2]["url"].split("/")[-1], web)
                            with Image.open(path) as original:
                                self.assertEqual(original.size, (1741, 1572))
                                delta = ImageChops.difference(target.resize((72, 65)), original.resize((72, 65)))
                                error = sum(ImageStat.Stat(delta).mean) / 3
                                if i == j:
                                    self.assertLess(error, 2)
                                else:
                                    self.assertGreater(error, 30)


if __name__ == "__main__":
    unittest.main()
