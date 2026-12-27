"""V036《国际云图》三版对照。可用 R775_EVIDENCE=target/R775 重放本地原件。"""
from hashlib import sha256
import html
import json
import os
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
LOCAL = os.getenv("R775_EVIDENCE")


def read(path):
    return json.loads((ROOT / path).read_bytes())


DATA = read("handoff/R775/cloud.json")
PASSAGES = DATA["passages"]


def digest(text):
    return sha256(text.encode()).hexdigest()


def letters(text):
    return re.sub("[^a-z]", "", text.lower())


def source_lines(key):
    raw = (Path(LOCAL) / "geo" / DATA[key]["file"]).read_text(encoding="utf-8")
    return [html.unescape(re.sub(r"<[^>]*>", "", s)) for s in raw.splitlines()]


class CloudAtlas(unittest.TestCase):
    def test_edition_and_practice(self):
        first = read("handoff/R748/clouds.json")
        translation = read("handoff/R753/cloud.json")
        history = next(r for r in read("handoff/R760/world.json")["checks"] if r["id"] == "V036")
        self.assertEqual((DATA["id"], DATA["topic"]), ("V036", first["topic"]))
        for key, old in (("current", first["current"]), ("translation", translation["translation"]),
                         ("book", history["comparisons"][0]), ("revised", first["comparison_text"])):
            self.assertEqual(DATA[key]["url"], old["url"].split("#")[0])
            self.assertEqual(DATA[key]["sha256"], old["sha256"])
        self.assertFalse(DATA["counts_as_original_page"])
        for obj in (DATA, DATA["current"]):
            self.assertEqual((obj["printed"], obj["pdf"]), (None, None))
        for key, n, leaf, size in (("book", 39, 58, 177), ("revised", 48, 72, 180)):
            src = DATA[key]
            self.assertEqual((src["printed"], src["pdf"], src["pages"]), (n, leaf, size))
            self.assertEqual(src["reference"], src["url"] + f"#page={leaf}")
        geo = read("content/subjects/geography.json")
        topic = next(t for t in geo["topics"] if t["id"] == DATA["topic"])
        self.assertEqual(topic["grade"], 12)
        old_pair = history["original"]["questions"]
        self.assertTrue(any(e["reference"] == DATA["current"]["url"] and
                            e.get("diagnostic_questions") == old_pair for e in topic["editions"]))
        rules = read("content/standards/geography.json")["moe-senior-geography-2025"]
        rule = next(r for r in rules if r["section"] == DATA["section"])
        self.assertEqual(rule["printed_pages"], [27])
        self.assertTrue(set(old_pair) <= set(rule["questions"]))

    def test_comparison_scope(self):
        self.assertEqual([row["label"] for row in PASSAGES],
                         ["积云形成", "陆地日变化", "开阔海面", "沿岸昼夜", "稳定层", "垂直发展", "热带条件", "光照与外观"])
        self.assertEqual(sum(row["print_letters"] for row in PASSAGES), 3079)
        self.assertEqual(digest("".join(r["print_sha256"] + r["web_sha256"] for r in PASSAGES)),
                         "870e31bfd21ef5e705b463a89a25d8ac95af7dae78dff4e6cdfd6ab79a3b2ddd")
        self.assertEqual(PASSAGES[3]["lines_2017"], [402])
        self.assertIn("信风逆温", PASSAGES[6]["note"])
        self.assertIn("地形抬升", PASSAGES[5]["note"])
        self.assertIn("未单列", DATA["translation"]["locator"])

    @unittest.skipUnless(LOCAL, "设置 R775_EVIDENCE 可核对五份原件及网页分段")
    def test_source_files(self):
        for key in ("current", "translation", "book", "revised", "notice"):
            item = DATA[key]
            raw = (Path(LOCAL) / "geo" / item["file"]).read_bytes()
            self.assertEqual(len(raw), item["size"])
            self.assertEqual(sha256(raw).hexdigest(), item["sha256"])
        web = source_lines("current")
        self.assertIn("2.3.9.8", web[379])
        self.assertIn("2017 Edition", web[451])
        for row in PASSAGES:
            text = letters("".join(web[n-1] for n in row["lines_2017"]))
            self.assertEqual((len(text), digest(text)), (row["web_letters"], row["web_sha256"]))
        for word in ("over the land by day", "sea breeze", "over the sea by night", "land breeze"):
            self.assertIn(word, web[401])
        self.assertIn("trade wind inversion", web[391])
        self.assertIn("orographic lift", web[395])
        self.assertIn("momentary", web[388])
        zh = source_lines("translation")
        self.assertIn("开阔的海洋", zh[407])
        self.assertIn("照度", zh[410])
        self.assertNotRegex("".join(zh[403:410]), "陆风|海风|沿岸")
        self.assertIn("replacing a hard cover publication", source_lines("notice")[866])

    @unittest.skipUnless(LOCAL, "设置 R775_EVIDENCE 并安装 pypdfium2 可复读纸本")
    def test_printed_passages(self):
        try:
            import pypdfium2
        except ImportError:
            self.skipTest("复读文字层另需 pypdfium2")
        for key, year in (("book", "1956"), ("revised", "1975")):
            item = DATA[key]
            leaf, printed = item["pdf"], item["printed"]
            with pypdfium2.PdfDocument(str(Path(LOCAL) / "geo" / item["file"])) as doc:
                self.assertEqual(len(doc), item["pages"])
                self.assertIn(year, doc[item["title_pdf"]-1].get_textpage().get_text_bounded())
                pages = {n: doc[n-1].get_textpage().get_text_bounded().splitlines() for n in (leaf-1, leaf)}
            self.assertIn("EXPLANATORY REMARKS", pages[leaf-1][34])
            self.assertIn(str(printed-1), pages[leaf-1][0].split())
            self.assertIn(str(printed), pages[leaf][0].split())
            for index, row in enumerate(PASSAGES):
                number, first, last = row["lines_" + year]
                self.assertEqual(number, leaf-1 if index == 0 else leaf)
                text = letters("".join(pages[number][first-1:last]))
                self.assertEqual((len(text), digest(text)), (row["print_letters"], row["print_sha256"]))
                if index == 3:
                    self.assertRegex(text, r"mayformoverthelandbyday.*seabreeze.*overtheseabynight.*landbreeze")
            self.assertNotRegex(letters("".join(pages[leaf])), "tradewindinversion|orographiclift")


if __name__ == "__main__":
    unittest.main()
