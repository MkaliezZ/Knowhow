"""R774 · 教育部精品课公布名单的学段、学科与册别边界。"""
from collections import Counter, defaultdict
from hashlib import sha256
import json
import os
from pathlib import Path
import unittest

HERE = Path(__file__).resolve().parents[1] / "handoff/R774"
DOC = json.loads((HERE / "it.json").read_text(encoding="utf-8"))


class Catalog(unittest.TestCase):
    def test_scope(self):
        pending = json.loads((HERE / "remaining.json").read_text(encoding="utf-8"))
        targets = {k: name for name, ids in DOC["targets"].items() for k in ids}
        self.assertEqual(sorted(targets), [f"V{i:03}" for i in range(20, 30)])
        self.assertEqual({x["id"]: x["volume"] for x in pending if x["id"] in targets
                          and x["kind"] == "index" and x["edition"] == "沪科教版普通高中信息技术"}, targets)
        self.assertEqual(sum(DOC["versions"].values()), 57)
        self.assertEqual(DOC["versions"]["沪科教版"], 10)
        self.assertEqual(sorted(sum(DOC["volume_rows"].values(), [])), list(range(2710, 2720)))
        self.assertTrue(DOC["targets"].keys().isdisjoint(DOC["volume_rows"]))

    @unittest.skipUnless(os.environ.get("R774_EVIDENCE"), "未提供 2025 年公布名单")
    def test_original(self):
        path = Path(os.environ["R774_EVIDENCE"]) / "it/2025.xlsx"
        self.assertEqual(sha256(path.read_bytes()).hexdigest(), DOC["sha256"])
        try:
            from openpyxl import load_workbook
        except ImportError:
            self.skipTest("逐行复核需要 openpyxl")
        source = load_workbook(path, read_only=True, data_only=True)
        try:
            rows = source[DOC["sheet"]].iter_rows(max_col=4, values_only=True)
            self.assertEqual(next(rows)[0], DOC["title"])
            self.assertEqual(list(next(rows)), DOC["columns"])
            group = [(n, r[2], r[3]) for n, r in enumerate(rows, 3)
                     if r[:2] == (DOC["stage"], DOC["subject"])]
        finally:
            source.close()
        a, b = DOC["rows"]
        self.assertEqual([n for n, _, _ in group], list(range(a, b + 1)))
        self.assertEqual(Counter(v for _, v, _ in group), DOC["versions"])
        volumes = defaultdict(list)
        for n, version, volume in group:
            if version == DOC["version"]:
                volumes[volume].append(n)
        self.assertEqual(volumes, DOC["volume_rows"])


if __name__ == "__main__":
    unittest.main()
