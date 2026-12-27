"""R773 党章网页与纸本的逐页对读。设置 R773_EVIDENCE=target/R773 可复读原件。"""

from hashlib import sha256
import html
import json
import os
from pathlib import Path
import re
import unicodedata
import unittest


ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = os.getenv("R773_EVIDENCE")
RECORD = json.loads((ROOT / "handoff/R773/charter.json").read_text(encoding="utf-8"))
WEB = "https://www.12371.cn/special/zggcdzc/zggcdzcqw/"
PDF = "https://download.12371.cn/wenjian/2022/11/1/djcbesddz.pdf"
BODY_SHA = "09c6a0250ea9de28700e6a76dff32813c97157489f514db4b2c29feaea43730b"


def digest(text):
    return sha256(text.encode("utf-8")).hexdigest()


class Charter(unittest.TestCase):
    def test_sources_and_locators(self):
        old = json.loads((ROOT / "handoff/R771/remaining.json").read_text(encoding="utf-8"))
        row = next(x for x in old if x["id"] == RECORD["id"] == "V069")
        self.assertEqual((RECORD["topic"], RECORD["title"]), (row["topic"], row["volume"]))
        web, doc = RECORD["original"], RECORD["document"]
        self.assertEqual(web["url"], WEB)
        self.assertEqual(row["reference"], WEB)
        self.assertEqual(web["sha256"], row["sources"][0]["sha256"])
        self.assertIsNone(web["printed"])
        self.assertIsNone(web["pdf"])
        self.assertEqual((doc["url"], doc["page_count"]), (PDF, 47))
        self.assertEqual(doc["sha256"], "0b75acd4280e0b331ac479996411b0dd652350f8fce903d117fcb942028167cc")
        self.assertIn("2022 年 10 月 22 日", RECORD["edition"])
        targets = [(1, "zonggang", "总纲首段", "性质"), (16, "zonggang", "第四项", "宗旨"),
                   (19, "diyizhang", "第二条", "党员")]
        for anchor, (n, name, label, clue) in zip(RECORD["anchors"], targets, strict=True):
            self.assertEqual((anchor["printed"], anchor["pdf"]), (f"{n:03}", n))
            self.assertEqual(anchor["url"], f"{PDF}#page={n}")
            self.assertEqual(anchor["web"], f"{WEB}#{name}")
            self.assertIn(label, anchor["locator"])
            self.assertIn(clue, anchor["use"])

    def test_complete_page_index(self):
        comparison = RECORD["comparison"]
        self.assertEqual(comparison["sha256"], BODY_SHA)
        self.assertEqual([comparison[k] for k in ("han", "ideographic_zero", "punctuation", "length")],
                         [18555, 1, 1857, 20413])
        pages = RECORD["pages"]
        self.assertEqual(len(pages), 47)
        start = 0
        for n, page in enumerate(pages, 1):
            self.assertEqual((page["printed"], page["pdf"], page["start"]), (f"{n:03}", n, start))
            self.assertGreater(page["end"], start)
            start = page["end"]
        self.assertEqual(start, comparison["length"])
        self.assertEqual(digest("".join(p["sha256"] for p in pages)),
                         "1fc89b76431504efd1d0fe49f8894ea0c1a6a8867b6afc57af3df1de9a5ac0dd")

    @unittest.skipUnless(EVIDENCE, "设置 R773_EVIDENCE 可核原件与网页逐页摘要")
    def test_web_text_and_hashes(self):
        folder = Path(EVIDENCE) / "main"
        for name, key in (("party.pdf", "document"), ("V069", "original")):
            self.assertEqual(sha256((folder / name).read_bytes()).hexdigest(), RECORD[key]["sha256"])
        source = (folder / "V069").read_text(encoding="utf-8")
        self.assertIn("中国共产党第二十次全国代表大会部分修改2022年10月22日通过", source)
        text = source.split("<a name=zonggang>", 1)[1]
        self.assertIn("<a name=diyizhang>", text)
        text = re.sub(r"<script\b.*?</script>", "", text, flags=re.S | re.I)
        text = "".join(html.unescape(re.sub(r"<[^>]+>", "", text)).split())
        self.assertTrue(text.startswith("总纲中国共产党是"))
        last = "制作和使用党徽党旗。"
        body = text[2:text.index(last) + len(last)]
        self.assertEqual(digest(body), BODY_SHA)
        self.assertEqual(len(re.findall(r"[\u4e00-\u9fff]", body)), 18555)
        self.assertEqual(body.count("〇"), 1)
        self.assertEqual(sum(unicodedata.category(c).startswith("P") for c in body), 1857)
        for page in RECORD["pages"]:
            segment = body[page["start"]:page["end"]]
            self.assertEqual(digest(segment), page["sha256"], page["printed"])

    @unittest.skipUnless(EVIDENCE, "设置 R773_EVIDENCE 并安装 pypdfium2 可复读 PDF")
    def test_pdf_page_boundaries(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest("PDF 逐页回放需要 pypdfium2")
        parts = []
        with pypdfium2.PdfDocument(str(Path(EVIDENCE) / "main/party.pdf")) as doc:
            self.assertEqual(len(doc), 47)
            for page, entry in zip(doc, RECORD["pages"], strict=True):
                text = "".join(page.get_textpage().get_text_bounded().split())
                self.assertEqual(text[-3:], entry["printed"].translate(str.maketrans("0123456789", "０１２３４５６７８９")))
                text = text[:-3]
                if entry["pdf"] == 1:
                    title, text = text.split("总纲", 1)
                    self.assertEqual(title, "中国共产党章程（中国共产党第二十次全国代表大会部分修改，２０２２年１０月２２日通过）")
                self.assertEqual(digest(text), entry["sha256"], entry["printed"])
                parts.append(text)
        self.assertEqual(digest("".join(parts)), BODY_SHA)
        self.assertTrue(parts[0].startswith("中国共产党是中国工人阶级的先锋队"))
        self.assertIn("二〇三五年", parts[6])
        self.assertIn("第四，坚持全心全意为人民服务。", parts[15])
        self.assertIn("中国共产党党员必须全心全意为人民服务", parts[18].split("第二条", 1)[1])
        self.assertIn("第五十五条", parts[46])


if __name__ == "__main__":
    unittest.main()
