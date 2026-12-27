"""R775 · Archived SSTE catalog fields are bibliographic evidence only."""
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import unittest

HERE = Path(__file__).resolve().parents[1] / "handoff"
LOCAL = os.environ.get("R775_EVIDENCE")
DATA = json.loads((HERE / "R775/it.json").read_bytes())


class Catalog(unittest.TestCase):
    def test_pending_index_entries(self):
        old = json.loads((HERE / "R772/editions.json").read_bytes())["publisher"]
        pending = {r["id"]: r for r in json.loads((HERE / "R775/remaining.json").read_bytes())}
        self.assertIs(DATA["counts_as_original_page"], False)
        self.assertEqual(DATA["new_original_pages"], 0)
        for book, prior, ids in zip(DATA["books"], old, (range(20, 27), range(27, 30)), strict=True):
            self.assertEqual(book["ids"], [f"V{i:03}" for i in ids])
            self.assertEqual(book["publisher"], "上海科技教育出版社")
            self.assertEqual(book["chief_editor"], prior["editor"])
            for key in ("url", "published", "isbn"):
                self.assertEqual(book[key], prior[key])
            self.assertEqual(book["archived_url"], book["url"].replace("www.", "").replace("index.php/", ""))
            self.assertRegex(book["snapshot"], r"^https://web\.archive\.org/web/20260420\d{6}/" +
                             re.escape(book["archived_url"]) + "$")
            for key in ("edition", "printing", "printed", "pdf"):
                self.assertIsNone(book[key])
            self.assertEqual(book["sample"], {"selector": "#messages", "empty": True})
            self.assertEqual(book["attachments"], {"selector": "#fujian ul", "items": 0})
            for code in book["ids"]:
                row = pending[code]
                self.assertEqual((row["kind"], row["edition"], row["reference"]),
                                 ("index", "沪科教版普通高中信息技术", book["url"]))
                self.assertEqual("信息技术 " + row["volume"], book["title"])

    @unittest.skipUnless(LOCAL, "R775_EVIDENCE 未指定")
    def test_archived_fields_and_empty_panels(self):
        for book, filename in zip(DATA["books"], ("a-snap.html", "b-snap.html"), strict=True):
            raw = (Path(LOCAL) / "itcheck" / filename).read_bytes()
            self.assertEqual(sha256(raw).hexdigest(), book["sha256"])
            html = raw.decode("utf-8")
            url, stamp = re.search(r'__wm\.wombat\("([^"]+)","(\d+)"', html).groups()
            self.assertEqual(book["snapshot"], f"https://web.archive.org/web/{stamp}/{url}")
            block = re.search(b'<h4 class="text-danger">.*?</ul>', raw, re.S)[0]
            self.assertEqual(sha256(block).hexdigest(), book["metadata_sha256"])
            meta = " ".join(re.sub("<[^>]+>", "", block.decode()).split())
            self.assertTrue(meta.startswith(book["title"]))
            self.assertIn("ISBN：" + book["isbn"] + "/", meta)
            self.assertIn("著译者：" + book["chief_editor"] + "主编", meta.replace(" ", ""))
            self.assertIn("出版时间：" + book["published"], meta)
            self.assertIn("印次： 版次： 装帧：", meta)
            self.assertRegex(html, 'href="#messages"[^>]*>样章试读</a>')
            self.assertRegex(html, 'href="#fujian"[^>]*>附件下载</a>')
            self.assertRegex(html, r'id="messages">\s*</div>')
            self.assertRegex(html, r'id="fujian">\s*<ul class="list-unstyled">\s*</ul>\s*</div>')
            profile = html.split('id="profile">', 1)[1].split('</div>', 1)[0]
            self.assertIn("第一单元", profile)
            self.assertIn("第四单元", profile)


if __name__ == "__main__":
    unittest.main()
