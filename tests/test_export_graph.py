"""Route selection must follow one direction and use only core crossings."""
import unittest

from unittest.mock import patch
from export_graph import routes, practice


class Paths(unittest.TestCase):
    topics = {k: ("数学", 7) for k in "abcd"}
    topics.update(e=("物理", 8), f=("英语", 7), g=("科学", 8))

    def test_no_turn_or_noncore_shortcut(self):
        paths = routes(self.topics, {("a", "b"), ("c", "b"), ("c", "e"), ("a", "g")})
        self.assertEqual(paths, {"c": ("c", "e"), "e": ("c", "e")})

    def test_closest_end_and_original_direction(self):
        chain = {("f", "a"), ("a", "b"), ("b", "c"), ("c", "d"), ("d", "e")}
        paths = routes(self.topics, chain)
        self.assertEqual(paths["b"], ("f", "a", "b"))
        self.assertEqual(paths["c"], ("c", "d", "e"))
        self.assertNotIn("g", paths)

    def test_pilot_is_not_a_registered_edge(self):
        name = "content/textbooks/cross-subject-practice-r"
        with patch("export_graph.git", return_value=(name+"368.md\n"+name+"370.md").encode()), \
                patch("export_graph.load", return_value="Title\n## 1. Test\n`a` → `e`".encode()) as read:
            self.assertEqual(practice("tree", {("a", "e")})[("a", "e")]["number"], 1)
            read.assert_called_once_with("tree", name+"370.md")

    def test_tie_is_stable(self):
        edges = [("a", "f"), ("a", "e"), ("a", "g")]
        self.assertEqual(routes(self.topics, edges), routes(self.topics, edges[::-1]))
        self.assertEqual(routes(self.topics, edges)["a"], ("a", "e"))


if __name__ == "__main__":
    unittest.main()
