"""Small graph fixtures for the nine-subject reachability rule."""
from graphlib import CycleError
import unittest

from check_graph_extension import analyze


class CorePaths(unittest.TestCase):
    def setUp(self):
        self.nodes = {
            "a": ("数学", 1), "b": ("数学", 1), "c": ("数学", 1),
            "d": ("英语", 1), "e": ("英语", 1), "z": ("科学", 1),
        }
        self.links = {("a", "b"), ("b", "c"), ("a", "z"), ("d", "e")}

    def test_external_link_does_not_mask_gap_or_allow_turnaround(self):
        # a -> b -> c <- d -> e. Only c and d have a directed core path.
        result = analyze(self.nodes, self.links | {("d", "c")})
        self.assertEqual(result["direct"], 3)
        self.assertEqual(result["direct_core"], 2)
        self.assertEqual(result["legacy_missing"], 2)
        self.assertEqual(result["missing"], 3)
        self.assertEqual(result["by_subject"], {"数学": 2, "英语": 1})

    def test_both_ends_can_use_the_same_directed_chain(self):
        # a -> b -> c -> d -> e. The extra a -> z cannot invalidate a.
        result = analyze(self.nodes, self.links | {("c", "d")})
        self.assertEqual(result["missing"], 0)
        self.assertEqual(result["direct_core"], 2)

    def test_cycle_is_rejected(self):
        with self.assertRaises(CycleError):
            analyze(self.nodes, self.links | {("c", "d"), ("c", "a")})

    def test_grade_inversion_is_rejected(self):
        self.nodes["b"] = ("数学", 2)
        with self.assertRaisesRegex(ValueError, "Grade inversion"):
            analyze(self.nodes, self.links | {("c", "d")})


if __name__ == "__main__":
    unittest.main()
