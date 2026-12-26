"""Offline tests for the read-only R753 source recheck."""
from contextlib import redirect_stdout
from hashlib import sha256
from io import StringIO
import json
from pathlib import Path
from runpy import run_path
import unittest


HERE = Path(__file__).resolve().parents[1] / 'handoff/R753'
CHECK = run_path(str(HERE / 'check_priority.py'))


def entry(uid, volume='下册', level='小学'):
    tags = {'zxxxd': level, 'zxxxk': '英语', 'zxxnj': '六年级', 'zxxcc': volume, 'zxxbb': '人教版（主编：吴欣）'}
    return {'id': uid, 'title': '英语', 'tag_list': [
        {'tag_dimension_id': k, 'tag_name': v} for k, v in tags.items()]}


class CatalogCheck(unittest.TestCase):
    def setUp(self):
        self.data = {
            'manifest': json.dumps({'module': 'tch_material', 'urls': 'part'}).encode(),
            'part': json.dumps([entry('wanted'), entry('upper', '上册'), entry('other', level='初中')]).encode(),
            'math': b'ratio'
        }
        self.refs = {k: {'url': u, 'sha256': sha256(self.data[u]).hexdigest()}
                     for k, u in zip(('C0', 'C1', 'M1'), self.data, strict=True)}

    def compare(self, expected):
        stream = StringIO()
        with redirect_stdout(stream):
            self.assertEqual(CHECK['compare'](self.refs, self.data.__getitem__), expected)
        return stream.getvalue()

    def test_reference_list_and_catalog_filter(self):
        self.assertEqual(set(CHECK['sources']()), {'C0', 'C1', 'C2', 'C3', 'C4', 'M1', 'S0', 'cover', 'contents'})
        output = self.compare(0)
        self.assertIn('wanted', output)
        self.assertNotIn('upper', output)
        self.assertNotIn('other', output)

    def test_change_is_not_page_confirmation(self):
        self.data['math'] = b'updated'
        self.assertIn('M1 内容已变', self.compare(1))

    def test_changed_manifest_stops_old_catalog_count(self):
        self.data['manifest'] = json.dumps({'module': 'tch_material', 'urls': 'part,extra'}).encode()
        self.assertNotIn('wanted', self.compare(2))

    def test_incomplete_catalog_never_reports_zero_books(self):
        for response in (None, b'<html>error</html>'):
            if response is None:
                del self.data['part']
            else:
                self.data['part'] = response
            self.assertNotIn('小学英语六下目录条数', self.compare(2))


if __name__ == '__main__':
    unittest.main()
