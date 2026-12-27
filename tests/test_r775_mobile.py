"""R775 · Verify the five lesson links, their handouts and three starter projects."""
from base64 import b64decode
from hashlib import sha256
from io import BytesIO
import json
import os
from pathlib import Path
import re
import unittest
from xml.etree import ElementTree
from zipfile import ZipFile

HANDOFF = Path(__file__).resolve().parents[1] / "handoff"
LOCAL = os.environ.get("R775_EVIDENCE")
PAGES = {
    "V012": ("tinydb", 7, 7, []),
    "V013": ("clicker", None, 7, [6]),
    "V014": ("data", None, 9, [7]),
    "V015": ("tinydb", 6, 6, []),
    "V016": ("emulators", None, 1, []),
}
FILES = {"tinydb": ("V0120.pdf", 8), "clicker": ("click.pdf", 12),
         "data": ("V0141.pdf", 10), "emulators": ("V0160.pdf", 2)}
MARKERS = {
    "tinydb": {6: ("destinationsLatLong", "TinyDB", "Testing the App"),
               7: ("Delete Locations", "SelectedIndex", "both lists")},
    "clicker": {6: ("Asynchronous Retrieval", "TinyDB"),
                7: ("GotValue", "DataChanged", "tag", "value")},
    "data": {7: ("Error Checking", "empty text"), 9: ("weather key", "main key")},
    "emulators": {1: ("alternative emulators", "Genymotion", "virtual device")},
}


def read(name):
    return json.loads((HANDOFF / name).read_bytes())


class Mobile(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.info = read("R775/mobile.json")
        cls.versions = {p["id"]: p for p in read("R767/mobile.json")["checks"]}
        cls.docs = cls.info["documents"]
        cls.checks = cls.info["checks"]

    def test_sources_are_distinct_from_runestone_pages(self):
        self.assertEqual([r["id"] for r in self.checks], list(PAGES))
        self.assertEqual(set(self.docs), set(FILES))
        self.assertEqual([r["id"] for r in self.info["templates"]], ["V013", "V014", "V016"])
        for row in self.checks:
            old = self.versions[row["id"]]
            self.assertEqual(row["topic"], old["topic"])
            self.assertEqual(row["original"], old["original"]["url"])
            self.assertEqual(row["chapter"], old["original"]["chapter"])
            self.assertIs(row["direct_lesson"], row["id"] != "V016")
            self.assertEqual((row["document"], row["printed"], row["pdf"], row["related_pdf"]),
                             PAGES[row["id"]])
            doc = self.docs[row["document"]]
            self.assertEqual(doc["pages"], FILES[row["document"]][1])
            self.assertRegex(doc["sha256"], "^[0-9a-f]{64}$")
            key = re.search(r"(?:/d/|open\?id=)([\w-]+)", doc["link"])[1]
            self.assertEqual(doc["url"], f"https://docs.google.com/document/d/{key}/export?format=pdf")
        self.assertEqual(self.docs["emulators"]["label"], "Other emulators")
        self.assertIn("未注明", self.docs["emulators"]["role"])

    def source(self, filename, record):
        raw = (Path(LOCAL) / "mobile" / filename).read_bytes()
        self.assertEqual(sha256(raw).hexdigest(), record["sha256"], filename)
        return raw

    @unittest.skipUnless(LOCAL, "R775_EVIDENCE 未指定")
    def test_link_targets_and_export_digests(self):
        for row in self.checks:
            code = row["id"]
            source = self.source(code + "original.rst", self.versions[code]["original"]).decode()
            doc = self.docs[row["document"]]
            self.assertRegex(source, 'href="' + re.escape(doc["link"]) + '"[^>]*>' +
                             re.escape(doc["label"]) + '</a>')
            if code == "V013":
                teacher = self.source("V013teacher.rst", self.versions[code]["teacher"]).decode()
                self.assertIn(doc["url"].split("export?")[0] + "edit", teacher)
        for key, (filename, _) in FILES.items():
            self.assertTrue(self.source(filename, self.docs[key]).startswith(b"%PDF-"))

    @unittest.skipUnless(LOCAL, "R775_EVIDENCE 未指定")
    def test_pdf_lesson_names_and_page_contents(self):
        try:
            from pypdf import PdfReader
        except ImportError:
            self.skipTest("逐页提取需要 pypdf")
        for key, (filename, count) in FILES.items():
            doc = self.docs[key]
            pdf = PdfReader(BytesIO(self.source(filename, doc)))
            self.assertEqual(pdf.metadata.title, doc["title"])
            self.assertEqual(len(pdf.pages), count)
            for page, words in MARKERS[key].items():
                text = " ".join(pdf.pages[page - 1].extract_text().split())
                for word in words:
                    self.assertIn(word, text, (key, page))
                if key == "tinydb":
                    self.assertTrue(text.endswith(f" {page}"))
                if key == "emulators":
                    self.assertNotIn("Mobile CSP", text)
                else:
                    self.assertIn("Mobile CSP | Student Lesson", text)

    @unittest.skipUnless(LOCAL, "R775_EVIDENCE 未指定")
    def test_project_templates_without_running_apps(self):
        welcome = self.info["welcome"]
        for item in self.info["templates"]:
            code = item["id"]
            source = self.source(code + "original.rst", self.versions[code]["original"]).decode()
            self.assertIn("?repo=" + item["url"].removeprefix("https://"), source)
            raw = self.source(code + "0.asc", item)
            with ZipFile(BytesIO(b64decode(raw, validate=True))) as project:
                for ext, field in (("scm", "screen_sha256"), ("bky", "blocks_sha256")):
                    name, = [n for n in project.namelist() if n.endswith("/Screen1." + ext)]
                    data = project.read(name)
                    self.assertEqual(sha256(data).hexdigest(), item[field])
                blocks = ElementTree.fromstring(data).findall("{*}block")
                if code == "V016":
                    properties = project.read("youngandroidproject/project.properties").decode()
                    self.assertIn("tutorialurl=" + welcome["url"].replace("https:", "http:"), properties)
                    events = {}
                    for block in blocks:
                        trigger = block.find("{*}mutation")
                        events[trigger.get("instance_name"), trigger.get("event_name")] = [
                            (a.get("component_type"), a.get("method_name"))
                            for a in block.findall(".//{*}mutation") if a.get("method_name")]
                    self.assertEqual(events, {("Screen1", "Initialize"): [("Player", "Start")],
                                              ("ButtonLogo", "Click"): [("Notifier", "ShowAlert")]})
                else:
                    self.assertFalse(blocks)
                if code == "V014":
                    self.assertIn("assets/StateDataCDC.csv", project.namelist())
                    self.assertIn("assets/us_states.geojson", project.namelist())
        html = self.source("welcome.html", welcome).decode()
        for token in (welcome["title"], "Mobile CSP logo", "hello message"):
            self.assertIn(token, html)


if __name__ == "__main__":
    unittest.main()
