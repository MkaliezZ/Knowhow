"""V205 网页分页、原图容器与教材页码的区分。支持 R773_EVIDENCE=target/R773。"""

from hashlib import sha256
import json
import os
from pathlib import Path
import re
import struct
import unittest
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.getenv("R773_EVIDENCE")
REFERENCE = "https://www.dljs.net/uploads/allimg/rjxx1/59.jpg"
SCREEN_DIGEST = "fd989bfe908d154895df9dd283b32830ec6b18ebdb9fa3cc6168ea554a5abb50"


def read(path):
    return json.loads((ROOT / "handoff" / path).read_text(encoding="utf-8"))


class TideScreens(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.doc = read("R773/tide.json")

    def test_previous_source_is_still_unpaged(self):
        old = read("R772/tide.json")
        for field in ("id", "topic", "edition", "volume", "reference", "figure"):
            self.assertEqual(self.doc[field], old[field])
        self.assertEqual(self.doc["id"], "V205")
        self.assertEqual(self.doc["figure"], "图2.28")
        self.assertIsNone(self.doc["printed"])
        self.assertIsNone(self.doc["pdf"])
        self.assertIs(self.doc["counts_as_original_page"], False)
        self.assertIn("网页分页", self.doc["scope"])
        self.assertIn("不作教材页码", self.doc["limit"])
        self.assertIn("继续待核", self.doc["limit"])
        img = self.doc["image"]
        self.assertEqual(img["url"], REFERENCE)
        self.assertEqual((img["size"], img["width"], img["height"]), (71086, 560, 780))
        self.assertEqual(img["container"], "WebP")
        self.assertEqual(img["chunks"], [{"type": "VP8 ", "size": 71066}])
        for group in (read("R753/tide-sources.json")["original"], read("R758/tide.json")["sources"]):
            row, = (x for x in group if x["url"] == REFERENCE)
            self.assertEqual(img["sha256"], row["sha256"])
            self.assertIsNone(row["printed"])
            self.assertIn(self.doc["figure"], row["locator"])

    def test_web_screen_order_and_historical_link(self):
        screens = self.doc["screens"]
        self.assertEqual(len(screens), 14)
        for i, screen in enumerate(screens):
            site = "www" if i < 7 else "m"
            seq = i % 7 + 1
            suffix = "" if seq == 1 else f"_{seq}"
            self.assertEqual(set(screen), {"url", "sha256", "web_screen", "image_number"})
            self.assertEqual(screen["url"], f"https://{site}.dljs.net/dlkb/431/16168{suffix}.html")
            self.assertEqual((screen["web_screen"], screen["image_number"]), (seq, seq + 55))
            self.assertRegex(screen["sha256"], r"^[a-f0-9]{64}$")
        # 固定顺序为电脑端 1–7，手机端 1–7。摘要按原始字节拼接。
        self.assertEqual(sha256(b"".join(bytes.fromhex(x["sha256"]) for x in screens)).hexdigest(),
                         SCREEN_DIGEST)
        archived, = (x for x in read("R753/tide-sources.json")["additional"]
                     if x["url"] == screens[3]["url"])
        self.assertEqual(screens[3]["sha256"], archived["sha256"])
        self.assertIsNone(archived["printed"])
        self.assertEqual([s["web_screen"] for s in screens if s["image_number"] == 59], [4, 4])

    @unittest.skipUnless(EVIDENCE, "设置 R773_EVIDENCE 可逐屏核对两端 HTML")
    def test_fourteen_original_web_screens(self):
        folder = Path(EVIDENCE) / "tide"
        for screen in self.doc["screens"]:
            with self.subTest(url=screen["url"]):
                site = "www" if screen["url"].startswith("https://www.") else "m"
                seq = screen["web_screen"]
                raw = (folder / f"chapter-{site}-{seq}.html").read_bytes()
                self.assertEqual(sha256(raw).hexdigest(), screen["sha256"])
                html = raw.decode("gb18030")
                self.assertIn("月相和潮汐变化", html)
                self.assertIn("共7页", html)
                self.assertIn(f'class="thisclass"><a href=\'#\'>{seq}</a>', html)
                if site == "www":
                    self.assertIn("2010-07-25", html)
                    self.assertIn("<small>来源:</small>未知", html)
                self.assertNotRegex(html, r"(?i)\.pdf|\.docx?\b|mso-|WordDocument|xmlns:w=|page-break-(before|after)")
                src, = re.findall(r'<img [^>]*src="([^"]*?/rjxx1/[0-9]+\.jpg)"', html)
                url = urljoin(screen["url"], src).replace("http://", "https://", 1)
                self.assertEqual(url, REFERENCE.replace("59.jpg", f"{screen['image_number']}.jpg"))
                if seq == 4:
                    self.assertEqual(url, self.doc["image"]["url"])

    @unittest.skipUnless(EVIDENCE, "设置 R773_EVIDENCE 可复核图59的实际文件格式")
    def test_image_payload_has_no_additional_chunk_or_trailer(self):
        blob = (Path(EVIDENCE) / "tide/uploads_allimg_rjxx1_59.jpg").read_bytes()
        img = self.doc["image"]
        self.assertEqual(sha256(blob).hexdigest(), img["sha256"])
        self.assertEqual(len(blob), img["size"])
        riff, size, webp, chunk, payload_size = struct.unpack_from("<4sI4s4sI", blob)
        self.assertEqual((riff, webp, chunk), (b"RIFF", b"WEBP", b"VP8 "))
        self.assertEqual(size + 8, len(blob))
        self.assertEqual(payload_size, img["chunks"][0]["size"])
        self.assertEqual(20 + payload_size + payload_size % 2, len(blob))
        self.assertEqual(blob[23:26], b"\x9d\x01\x2a")
        width, height = struct.unpack_from("<HH", blob, 26)
        self.assertEqual((width & 0x3FFF, height & 0x3FFF), (img["width"], img["height"]))


if __name__ == "__main__":
    unittest.main()
