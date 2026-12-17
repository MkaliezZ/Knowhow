"""R649 textbook identity, page anchors, stage alignment and paired practice."""
import json
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

CONTENT = Path(__file__).resolve().parents[1] / "content"


class CivicsPrimaryPages(unittest.TestCase):
    def test_selected_pages(self):
        data = json.loads((CONTENT / "subjects/civics.json").read_text(encoding="utf-8"))
        standards = json.loads((CONTENT / "standards/civics.json").read_text(encoding="utf-8"))
        topics = {t["id"]: t for t in data["topics"]}
        questions = {q["id"]: q for q in data["questions"]}
        cases = [
            ("return-a-school-greeting", 1, "一年级上册", "f3aae044-a6fe-4141-a778-7f57df62673f", 3, 8, 18),
            ("connect-neighborhood-changes-to-daily-errands", 3, "三年级下册", "feed11fe-4e18-4ff0-9567-9df9eb5314db", 4, 9, 26),
            ("scope-a-public-facility-survey", 5, "五年级下册", "2b637f8b-046b-449f-be01-16f26e4a8c64", 5, 8, 28),
        ]
        for slug, grade, volume, book, printed, pdf, standard in cases:
            with self.subTest(volume=volume):
                key = "civics." + slug
                topic = topics[key]
                self.assertEqual(topic["grade"], grade)
                edition, = [e for e in topic["editions"]
                            if parse_qs(urlsplit(e.get("reader", "")).query).get("contentId") == [book]]
                self.assertIn("五四学制", edition["name"])
                self.assertEqual((edition["grade"], edition["volume"]), (grade, volume))
                self.assertIn(f"印刷第 {printed} 页", edition["location"])
                self.assertEqual(edition["reference"], f"https://jks-ai.bdfz.net/pdf/{book}#page={pdf}")
                ids = edition["diagnostic_questions"]
                pair = [questions[q] for q in ids]
                self.assertCountEqual([q["transfer"] for q in pair], [True, False])
                for q in pair:
                    self.assertEqual(q["topic"], key)
                    self.assertIn(q["correct"], range(len(q["options"])))
                self.assertTrue(any(
                    key in row["topics"] and set(ids) <= set(row["questions"])
                    and row["stage"] == (grade + 1) // 2 and standard in row["printed_pages"]
                    for row in standards[topic["source"]]
                ))
                neighbors = {link["prerequisite"] for link in data["links"] if link["unlocks"] == key}
                self.assertTrue(neighbors & topics.keys())
                self.assertTrue(any(n.startswith(("chinese.", "math.")) for n in neighbors))


if __name__ == "__main__":
    unittest.main()
