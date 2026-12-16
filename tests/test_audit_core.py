"""Regression tests for the core audit. Run with python tests/test_audit_core.py."""
from collections import Counter
import unittest

from audit_core import CORE, audit, grouped, summarize


class CoreAuditTest(unittest.TestCase):
    def setUp(self):
        subjects = sorted(CORE)
        self.topics = {f"{i}-{j}": (s, 7) for i, s in enumerate(subjects) for j in range(2)}
        keys = list(self.topics)
        self.edges = set(zip(keys, keys[1:]))
        self.pools = {key: Counter({(False, False): 1, (False, True): 1}) for key in keys}

    def rows(self):
        return audit(self.topics, {k: k for k in self.topics}, self.edges, self.pools)[1]

    def test_page_transfer_cannot_replace_ordinary_transfer(self):
        self.pools["0-0"] = Counter({(False, False): 2, (True, True): 1})
        rows = self.rows()
        self.assertEqual(summarize(rows)["missing_pair"], 1)
        self.assertEqual(sum(r["missing_pair"] for r in grouped(rows)), 1)

    def test_unpractised_topic_is_still_counted(self):
        del self.pools["0-0"]
        self.assertEqual(summarize(self.rows())["missing_pair"], 1)

    def test_indirect_route_keeps_direction(self):
        rows = {r["topic"]: r for r in self.rows()}
        self.assertEqual(rows["0-0"]["path"], "0-0 → 0-1 → 1-0")
        self.assertEqual(rows["0-0"]["steps"], 2)
        self.assertEqual(rows["1-0"]["steps"], 1)
        self.assertEqual(summarize(list(rows.values()))["missing_path"], 0)

    def test_same_grade_cycle_is_rejected(self):
        self.edges.add(("0-1", "0-0"))
        with self.assertRaises(ValueError):
            self.rows()


if __name__ == "__main__":
    unittest.main()
