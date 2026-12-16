import unittest

from check_graph_extension import check_new_endpoints


class NewEndpoints(unittest.TestCase):
    def setUp(self):
        self.topics = {"a": ("数学", 3), "b": ("地理", 7), "c": ("数学", 4),
                       "d": ("地理", 6), "e": ("历史", 8)}
        self.old = {("a", "c"), ("d", "b")}
        self.added = {("a", "b")}

    def verify(self, old, added):
        check_new_endpoints(self.topics, old | added, added)

    def test_fresh_pair(self):
        self.verify(self.old, self.added)

    def test_existing_direct_endpoint(self):
        with self.assertRaisesRegex(ValueError, "Already direct"):
            self.verify(self.old | {("b", "e")}, self.added)

    def test_indirect_path_in_combined_batch(self):
        with self.assertRaisesRegex(ValueError, "Alternate path"):
            self.verify(self.old, self.added | {("c", "d")})

    def test_endpoint_reused(self):
        with self.assertRaisesRegex(ValueError, "Repeated endpoint"):
            self.verify(self.old, self.added | {("a", "e")})

    def test_grade_order(self):
        with self.assertRaisesRegex(ValueError, "increasing grade"):
            self.verify(self.old, {("b", "a")})
