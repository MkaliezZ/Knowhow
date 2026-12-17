"""R650 print-specific references and practice shared across verified reprints."""
import json
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

CONTENT = Path(__file__).resolve().parents[1] / "content"


class RosterAndSigns(unittest.TestCase):
    def check_lesson(self, file, key, grade, section, printed, slide, books):
        data = json.loads((CONTENT / "subjects" / f"{file}.json").read_bytes())
        topic, = [t for t in data["topics"] if t["id"] == key]
        self.assertEqual(topic["grade"], grade)
        questions = {q["id"]: q for q in data["questions"] if q["topic"] == key}
        ids = [key + ".basic", key + ".transfer"]
        self.assertEqual([questions[q]["transfer"] for q in ids], [False, True])
        for q in ids:
            self.assertIn(questions[q]["correct"], range(len(questions[q]["options"])))
        for book, label in books.items():
            edition, = [e for e in topic["editions"]
                        if parse_qs(urlsplit(e["reader"]).query)["contentId"] == [book]]
            self.assertIn(label, edition["name"])
            self.assertEqual(grade, edition["grade"])
            self.assertIn(f"印刷第 {printed} 页（国家平台第 {slide} 图）", edition["location"])
            self.assertIn(f"/{book}.t/", edition["reference"])
            self.assertTrue(edition["reference"].endswith(f"/image/{slide}.jpg"))
            self.assertEqual(ids, edition["diagnostic_questions"])
        subject = key.split(".")[0]
        standards = json.loads((CONTENT / "standards" / f"{subject}.json").read_bytes())
        self.assertTrue(any(section in row["section"] and key in row["topics"]
                            and set(ids) <= set(row["questions"])
                            for row in standards[topic["source"]]))
        incoming = {l["prerequisite"].split(".")[0] for l in data["links"] if l["unlocks"] == key}
        self.assertIn(subject, incoming)
        self.assertTrue(incoming - {subject})

    def test_roster_reprints(self):
        self.check_lesson("english-primary", "english.match-a-spoken-number-to-a-class-roster",
                          3, "一级 表15 理解性技能 3", 2, 7, {
                              "f38f12ef-f856-54dc-0064-af0a6441a88b": "2024年第1次印刷",
                              "85abe93c-f91e-0b0a-0afa-ebe2655e03a0": "2025年第2次印刷",
                              "be006a8b-9219-af51-5af4-659a04a2baae": "2026年第3次印刷",
                          })

    def test_hebei_signs(self):
        self.check_lesson("math", "math.infer-the-positive-direction-from-a-signed-example",
                          7, "第四学段 · 数与代数 · 内容要求 1. 数与式（1）有理数①", 3, 8, {
                              "bd6e3358-ba9e-455d-8042-53a9780287da": "冀教版数学",
                          })


if __name__ == "__main__":
    unittest.main()
