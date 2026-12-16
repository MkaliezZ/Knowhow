"""Regression tests for the source inventory."""
import json
import unittest
from unittest.mock import patch

from audit_sources import classify, inventory


class SourceAuditTest(unittest.TestCase):
    def test_no_editions(self):
        self.assertEqual(classify(set(), set()), "未登记版本")

    def test_missing_all_or_part(self):
        volumes = {("甲", "上"), ("乙", "上")}
        self.assertEqual(classify(volumes, volumes), "全部登记册次缺原页练习")
        self.assertEqual(classify(volumes, {("甲", "上")}), "部分登记册次缺原页练习")
        self.assertEqual(classify(volumes, set()), "每个登记册次均有原页练习")

    def test_unknown_volume(self):
        with self.assertRaises(ValueError):
            classify({("甲", "上")}, {("甲", "下")})

    @patch("audit_sources.SUBJECTS", {"数学"})
    @patch("audit_sources.files", return_value={"sample.json"})
    @patch("audit_sources.load")
    def test_repeat_location_and_report_mismatch(self, load, _files):
        entry = dict(name="甲", volume="上", diagnostic_questions=["q1"])
        topic = dict(id="t", title="折线图", subject="数学", grade=5, editions=[entry, entry])
        load.return_value = json.dumps(dict(topics=[topic]))
        counts = dict(topics=1, with_edition=1, with_page_anchored_practice=0)
        coverage = dict(subject_coverage={"数学": counts})
        volume = dict(subject="数学", edition="甲", volume="上", registered_topics=1,
                      missing_practice_topic_ids=["t"], with_page_anchored_practice=0, observation_only=0)
        table, topics, details = inventory("tree", coverage, [volume])
        self.assertEqual(len(details), 1)
        self.assertEqual(details[0]["questions"], 1)
        self.assertEqual(table[0]["no_page"], 1)
        self.assertEqual(topics[0]["registered"], 1)
        counts["with_page_anchored_practice"] = 1
        with self.assertRaises(ValueError):
            inventory("tree", coverage, [volume])


if __name__ == "__main__":
    unittest.main()
