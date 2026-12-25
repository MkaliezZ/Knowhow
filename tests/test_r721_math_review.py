"""Offline checks for R721 textbook selections that precede a mathematics topic's main grade."""

from collections import Counter, defaultdict
import hashlib
import json
import re
import unittest
from zipfile import ZipFile

from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / "handoff/R721/math-review.json"
ARCHIVE = CONTENT.parent / "handoff/R720/Knowhow-R720-grades-1-9.zip"
JUNIOR = "moe-math-2025"
SENIOR = "moe-senior-math-2025"
CHANGED = {13, 26, 30, 33, 35, 39, 50, 59, 70, 76, 89, 98, 116, 119, 121}
CHAPTER_OPENERS = {16, 39, 89, 94, 135}
# Printed page, platform image/PDF page and digest of the reviewed JPEG or whole PDF.
SCANS = "a3f6f6396787126e52de6bddd93c1ada4d4807e20c41577ca03f4d3b211a4ffa"
# Use selected text (or numeric value), so distractor ordering does not matter.
ANSWERS = "a2b21cf7df8f5679a6fcc6b6457a192f7fb1f563129db514a1c70de3f2671e51"


def digest(rows):
    return hashlib.sha256(json.dumps(rows, separators=(",", ":")).encode()).hexdigest()


def identity(topic, grade, entry):
    return topic, grade, entry["volume"], entry["unit"], entry.get("chapter"), entry["reference"]


class MathReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = sorted(read(RECORD), key=lambda row: row["index"])
        keys = {row[field] for row in cls.rows for field in ("topic", "same", "via", "cross") if row[field]}
        qids = {qid for row in cls.rows for qid in row["diagnostic_questions"]}
        cls.topics, cls.questions, cls.practice = {}, {}, set()
        cls.reasons = defaultdict(set)
        cls.placements = {}
        for path in [CONTENT / "curriculum.json", *sorted((CONTENT / "subjects").glob("*.json"))]:
            bank = read(path)
            for t in bank["topics"]:
                if t["id"] in keys:
                    cls.topics[t["id"]] = t
                if t["subject"] != "数学":
                    continue
                for e in t["editions"]:
                    grade = e.get("grade", t["grade"])
                    if 7 <= grade <= 9 and grade < t["grade"]:
                        cls.placements[identity(t["id"], grade, e)] = e
            for q in bank["questions"]:
                if q["id"] in qids:
                    cls.questions[q["id"]] = q
                if q["topic"] in keys and not q.get("preview"):
                    cls.practice.add(q["topic"])
            for link in bank["links"]:
                pair = frozenset((link["prerequisite"], link["unlocks"]))
                if pair <= keys:
                    cls.reasons[pair].add(link["reason"])
        standards = read("standards/math.json")
        cls.sections = {(source, row["section"]): row for source in (JUNIOR, SENIOR)
                        for row in standards[source]}

    def test_reviewed_entries_and_aliases(self):
        self.assertEqual([r["index"] for r in self.rows], list(range(137)))
        self.assertEqual(len({r["topic"] for r in self.rows}), 97)
        self.assertEqual(Counter(r["grade"] for r in self.rows), {7: 131, 8: 4, 9: 2})
        self.assertEqual(Counter(r["action"] for r in self.rows), {"保留": 120, "改题": 15, "回填": 2})
        self.assertEqual(Counter(r["placement"] for r in self.rows),
                         {"本册选练": 111, "章首导入": 5, "复习": 15, "跨学段衔接": 6})
        self.assertEqual(sum("五四学制" in r["edition"] for r in self.rows), 30)
        self.assertEqual(len({tuple(r["diagnostic_questions"]) for r in self.rows}), 134)
        registered = set()
        for r in self.rows:
            key = identity(r["topic"], r["grade"], r)
            registered.add(key)
            entry = self.placements[key]
            t = self.topics[r["topic"]]
            self.assertEqual((t["grade"], t["title"]), (r["topic_grade"], r["title"]))
            self.assertEqual(entry["name"], r["edition"])
            self.assertEqual(entry["location"], r["location"])
            self.assertTrue(r["chapter"] and r["guide"] and r["evidence"] and r["checked"])
            self.assertEqual(entry["diagnostic_questions"], r["diagnostic_questions"])
        self.assertEqual(len(registered), 137)
        # Later releases may add other topics. Every original placement remains usable.
        self.assertLessEqual(registered, self.placements.keys())
        self.assertEqual(self.rows[8]["unit"], "第二十二章 函数")
        self.assertEqual(self.rows[10]["chapter"], "第二十四章 数据的分析")
        for a, b in ((8, 9), (10, 11), (114, 115)):
            for field in ("topic", "diagnostic_questions", "checked_reference", "sha256"):
                self.assertEqual(self.rows[a][field], self.rows[b][field])
            self.assertNotEqual(self.rows[a]["chapter"], self.rows[b]["chapter"])

    def test_source_identity_and_numbering(self):
        self.assertEqual(len({r["checked_reference"] for r in self.rows}), 134)
        self.assertEqual(digest([(r["printed"], r["figure"], r["sha256"]) for r in self.rows]), SCANS)
        for r in self.rows:
            self.assertEqual(r["figure"] - r["printed"], 6 if r["edition"].startswith("北师大") else 7)
            self.assertEqual(r["index"] in CHAPTER_OPENERS, "无页脚" in r["numbering"])
            self.assertEqual(r["hash_of"], "PDF" if r["index"] in (126, 127) else "JPEG")
            for field in ("reference", "checked_reference"):
                url = r[field]
                self.assertTrue(url.startswith("https://"))
                self.assertRegex(url, rf"(?:/image/{r['figure']}\.jpg|#page={r['figure']})$")
            if r["index"] in (9, 11):
                book = re.search(r"/pdf/([^#]+)#page=", r["reference"])[1]
                self.assertIn("/assets/" + book + ".t/", r["checked_reference"])
            else:
                self.assertEqual(r["reference"], r["checked_reference"])

    def test_answers_revisions_and_standards(self):
        answers, added = {}, Counter()
        for r in self.rows:
            source = SENIOR if r["topic_grade"] > 9 else JUNIOR
            self.assertEqual(r["source"], source)
            section = self.sections[source, r["section"]]
            self.assertIn(r["topic"], section["topics"])
            self.assertIn((JUNIOR, r["classroom_section"]), self.sections)
            self.assertTrue(r["classroom_section"].startswith("第四学段"))
            self.assertEqual(source == JUNIOR, r["classroom_section"] == r["section"])
            self.assertEqual(len(r["diagnostic_questions"]), 2)
            self.assertLessEqual(set(r["added"]), set(r["diagnostic_questions"]))
            added[source] += len(r["added"])
            for mode, qid in zip([False, True], r["diagnostic_questions"]):
                self.assertIn(qid, section["questions"])
                q = self.questions[qid]
                self.assertEqual((q["topic"], q["transfer"]), (r["topic"], mode))
                self.assertFalse(q.get("preview"))
                answers[qid] = q["options"][q["correct"]] if q["type"] == "choice" else q["value"]
            self.assertEqual(len(r["changes"]), int(r["index"] in CHANGED))
            for change in r["changes"]:
                self.assertIn(change["id"], r["diagnostic_questions"])
                self.assertEqual(change["index"], r["index"])
                self.assertEqual(change["before"].keys(), change["after"].keys())
                self.assertFalse({"correct", "value", "id", "topic", "transfer"} & change["after"].keys())
                self.assertNotEqual(change["before"], change["after"])
                for field, value in change["after"].items():
                    self.assertEqual(self.questions[change["id"]][field], value)
        self.assertEqual(len(answers), 268)
        self.assertEqual(digest(sorted(answers.items())), ANSWERS)
        self.assertEqual(added, {JUNIOR: 251, SENIOR: 4})
        self.assertEqual(sum(bool(r["added"]) for r in self.rows), 129)
        self.assertIn("(3x−2)", self.rows[70]["changes"][0]["after"]["prompt"])
        self.assertIn("系数", self.rows[59]["changes"][0]["after"]["options"][2])

    def test_revisions_are_outside_the_previous_grade_bundle(self):
        changed = [c for r in self.rows for c in r["changes"]]
        self.assertEqual(len(changed), 15)
        with ZipFile(ARCHIVE) as bundle:
            pages = [name for name in bundle.namelist() if "/数学/" in name and name.endswith(".csv")]
            self.assertTrue(pages)
            for name in pages:
                data = bundle.read(name)
                for change in changed:
                    self.assertEqual(change["in_r720"], [])
                    self.assertFalse(change["id"].encode() in data, (name, change["id"]))
                    if "prompt" in change["before"]:
                        self.assertFalse(change["before"]["prompt"].encode() in data, (name, change["id"]))

    def test_routes_are_real_and_have_practice(self):
        for r in self.rows:
            for name in ("same", "via", "cross"):
                target = r[name]
                if name == "via" and not target:
                    continue
                self.assertIn(target, self.practice)
                self.assertEqual(self.topics[target]["grade"], r[name + "_grade"])
                self.assertEqual(self.topics[target]["subject"] == "数学", name != "cross")
                start = r["via"] if name == "cross" and r["via"] else r["topic"]
                self.assertIn(r[name + "_reason"], self.reasons[frozenset((start, target))])
            for name in ("same", "cross"):
                last = r[name + "_grade"]
                if name == "cross" and r["via"]:
                    last = max(last, r["via_grade"])
                self.assertEqual(r[name + "_use"], "教师参考" if last > r["grade"] else "本册可查")
        self.assertEqual(sum(bool(r["via"]) for r in self.rows), 48)
        for i in (114, 115):
            self.assertEqual(self.rows[i]["cross"], "geography.relative-elevation-from-common-sea-level-datum")
        self.assertEqual(self.rows[127]["via"], "math.compare-distances-on-a-constructed-perpendicular-bisector")
        self.assertEqual(self.rows[127]["cross"], "physics.sk8u-mirror-record")


if __name__ == "__main__":
    unittest.main()
