import unittest

from export_path_review import compare


class PathReview(unittest.TestCase):
    def test_compares_same_population_and_preserves_direction(self):
        topics = {"a": ("数学", 7), "b": ("数学", 8), "c": ("物理", 9),
                  "d": ("艺术", 6), "e": ("地理", 9)}
        titles = {k: k.upper() for k in topics}
        edges = {("a", "b"), ("b", "c"), ("d", "a")}
        cards = {("b", "c"): {"file": "guide.md", "number": 2}}
        rows = {r[2]: r for r in compare(topics, titles, edges, cards)}
        self.assertEqual(set(rows), {"a", "b", "c", "e"})
        self.assertEqual(rows["a"][4:7], ["b", 2, "a → b → c"])
        self.assertEqual(rows["a"][8:11], ["guide.md #2", 1, "d → a"])
        self.assertEqual(rows["a"][12], "")
        self.assertEqual(rows["e"][4:], [""] * 9)


if __name__ == "__main__":
    unittest.main()
