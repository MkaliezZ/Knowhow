"""Deterministic tests for delayed Windows cache release after Edge exits."""

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import edge_smoke_process as edge


class ProfileCleanupTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.work = Path(temp.name).resolve()
        self.profile = self.work / "edge-simulated"
        self.profile.mkdir()
        self.now = 0
        self.enterContext(patch.object(edge.time, "monotonic", lambda: self.now))
        self.enterContext(patch.object(edge.time, "sleep", self.advance))
        self.enterContext(patch.object(edge, "is_reparse", return_value=False))

    def advance(self, seconds):
        self.now += seconds

    def locked(self, *args, **kwargs):
        error = PermissionError("DawnGraphiteCache/data_0")
        error.winerror = 5
        raise error

    def test_delayed_cache_release(self):
        report = self.work / "report.json"
        report.write_text("{}", encoding="utf8")
        remove = edge.shutil.rmtree

        def delayed(*args, **kwargs):
            if self.now < 16:
                self.locked()
            remove(*args, **kwargs)

        with patch.object(edge.shutil, "rmtree", delayed):
            edge.remove_profile(self.work, self.profile)
        self.assertFalse(self.profile.exists())
        self.assertTrue(report.is_file())
        self.assertLess(self.now, 17)

    def test_permanent_lock_fails_at_deadline(self):
        with patch.object(edge.shutil, "rmtree", self.locked):
            with self.assertRaises(PermissionError):
                edge.remove_profile(self.work, self.profile)
        self.assertEqual(self.now, edge.PROFILE_CLEANUP_SECONDS)

    def test_recheck_profile_before_retry(self):
        with patch.object(edge, "is_reparse", side_effect=[False, True]):
            with patch.object(edge.shutil, "rmtree", side_effect=self.locked) as remove:
                with self.assertRaises(ValueError):
                    edge.remove_profile(self.work, self.profile)
                self.assertEqual(remove.call_count, 1)


if __name__ == "__main__":
    unittest.main()
