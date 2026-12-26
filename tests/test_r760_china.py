"""Offline checks for four web records. R760_CHINA_EVIDENCE enables raw HTML replay."""
import hashlib
import html
import json
import os
from pathlib import Path
import re
import unittest


HANDOFF = Path(__file__).resolve().parents[1] / "handoff"
CACHE = os.environ.get("R760_CHINA_EVIDENCE")
AIR_TITLE = "京津冀及周边地区再现重污染 五位专家集中解答污染成因"
ALTERNATES = {
    "V039": ("R756", 10, None),
    "V045": ("R757", 113, 118),
    "V046": ("R755", 4475, 5),
    "V047": ("R755", 4480, 10),
}
WEB = {
    "ww.cgs": ("www.cgs.gov.cn/ywdt/ddyw/202003/t20200326_819153.html",
               "66d0bc3b6400791e3fa9f0c5b0d91a6bf26be7ab871f863d09061e475c7b859d"),
    "sz2": ("www.sz.gov.cn/hdjl/ywzsk/jyj/fwxx/xxaqgl/content/post_8802671.html",
            "41c6617536cb1060806863233bcd37658668caef45b25dbd67d6e08c524a5bd7"),
    "wh": ("www.mee.gov.cn/xxgk2018/xxgk/xxgk15/202002/t20200211_762584_wh.html",
           "51a173d96151db8df3798dd897ede2cad947f5d1c35fcfb1f893c8ed21aaa648"),
    "gmw": ("kepu.gmw.cn/eco/2020-02/11/content_33545619.htm",
            "1f06aea74299c43327cc3cca6b968e7c0b236cdc5bc099c1a7f99a250d317dc6"),
    "air-directory": ("www.mee.gov.cn/ywgz/dqhjbh/dqhjzlgl/index_20.shtml",
                      "3130407266bee7da0a62570ea4bc3277d588466ed373648fad92756f289530ef"),
    "cy": ("www.mee.gov.cn/ywgz/dqhjbh/dqhjzlgl/202002/t20200212_762688.shtml",
           "fe2aebeb1118805bbd926253edb81cef3ff731e5c69208919ad100e5091ef123"),
}


def records(path):
    return {r["id"]: r for r in json.loads((HANDOFF / path).read_bytes())}


def compact(source):
    visible = re.sub(r"<(style|script).*?</\1>", "", source, flags=re.S)
    return "".join(html.unescape(re.sub(r"<[^>]*>", "", visible)).split())


class ChinaEvidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = json.loads((HANDOFF / "R760/china.json").read_bytes())
        cls.items = data["items"]
        cls.marine, cls.sz, cls.air = data["marine"], data["shenzhen"], data["air"]
        cls.web = {"ww.cgs": cls.marine["comparison"], "sz2": cls.sz["mirror"],
                   "wh": cls.air["index"], "gmw": cls.air["mirror"],
                   "air-directory": cls.air["directory"], "cy": cls.air["comparison"]}

    def test_originals_and_alternates(self):
        old = records("R754/remaining.json")
        self.assertEqual([r["id"] for r in self.items], list(ALTERNATES))
        for r in self.items:
            key = r["id"]
            with self.subTest(key):
                self.assertEqual(r["kind"], "web")
                for field in ("topic", "edition", "volume", "kind"):
                    self.assertEqual(r[field], old[key][field])
                original = r["original"]
                self.assertEqual(original["url"], old[key]["reference"])
                for field, expected in old[key]["sources"][0].items():
                    self.assertEqual(original[field], expected)
                self.assertIsNone(original["printed"])
                self.assertIsNone(original["pdf"])
                release, printed, pdf = ALTERNATES[key]
                alt = records(release + "/alternates.json")[key]
                self.assertEqual(alt["topic"], r["topic"])
                self.assertEqual((alt["printed"], alt["sources"][0]["pdf"]), (printed, pdf))
                self.assertNotEqual(original["url"], alt["reference"])
                self.assertEqual(r["alternate"], dict(release=release, printed=printed,
                                                  pdf=pdf, url=alt["reference"]))
                self.assertTrue(r["reading"] and r["limit"])

    def test_provenance_and_readings(self):
        for key, x in self.web.items():
            path, sha = WEB[key]
            self.assertEqual((x["url"], x["sha256"]), ("https://" + path, sha))
            self.assertIsNone(x["printed"])
            self.assertIsNone(x["pdf"])
        sea, school, weather, traffic = self.items
        self.assertEqual(self.marine["ids"], ["V039"])
        self.assertEqual(sea["original"]["title"], "我国海域天然气水合物勘查开采之路")
        self.assertIsNone(sea["original"]["published"])
        self.assertEqual(self.web["ww.cgs"]["author"], "王立彬")
        self.assertNotEqual(sea["original"]["title"], self.web["ww.cgs"]["title"])
        for number in ("30.9", "86.14", f"{86.14 / 30:.2f}"):
            self.assertIn(number, sea["reading"])
        self.assertEqual(self.sz["ids"], ["V045"])
        for x in (school["original"], self.web["sz2"]):
            self.assertEqual((x["title"], x["source"], x["published"]),
                             ("地震逃生指南", "深圳市教育局", "2021-05-25 10:47"))
        self.assertEqual((self.sz["characters"], self.sz["body_sha256"]),
                         (625, "8c79196b6c3660a5a15446fc95ed43d68cdb980980eb94dc609212a161b3a9bc"))
        self.assertEqual(self.air["ids"], ["V046", "V047"])
        for x in (weather["original"], traffic["original"], self.web["wh"], self.web["gmw"]):
            self.assertEqual(x["title"], AIR_TITLE)
            self.assertEqual(x["published"][:10], "2020-02-11")
        self.assertEqual(self.web["wh"]["number"], "000014672/2020-00190")
        self.assertEqual(self.web["gmw"]["credit"], "张佳兴")
        self.assertEqual(self.web["gmw"]["source"], "光明网")
        self.assertEqual(self.web["cy"]["author"], "张敏")
        self.assertEqual(self.web["cy"]["published"], "2020-02-12")
        self.assertNotEqual(self.web["cy"]["title"], AIR_TITLE)
        self.assertEqual((self.air["characters"], self.air["body_sha256"]),
                         (4779, "ed95f7cb24f24e6b5ad090212a889427245c84167d054ec0a51a3702a8056f87"))
        self.assertEqual(weather["original"]["url"], traffic["original"]["url"])
        for word in ("问题四", "桂海林", "11—13 日", "预报"):
            self.assertIn(word, weather["reading"])
        for word in ("问题二", "徐洪磊", "77%", "39%", "粗估", "2+26", "同比降约 30%"):
            self.assertIn(word, traffic["reading"])

    def test_title_search_scope(self):
        paper = self.air["newspaper"]
        self.assertEqual(paper["title"], "光明日报")
        self.assertEqual(len(paper["issues"]), 2)
        for day, issue in enumerate(paper["issues"], 11):
            self.assertEqual(issue["date"], f"2020-02-{day}")
            self.assertEqual(issue["url"], f"https://epaper.gmw.cn/gmrb/html/2020-02/{day}/nbs.D110000gmrb_01.htm")
            self.assertEqual((issue["pages"], issue["titles"]), (16, 59))
            self.assertRegex(issue["sha256"], r"^[0-9a-f]{64}$")
        self.assertIn("仅比对题名", paper["finding"])
        self.assertIn("未取得同期《科技日报》", paper["finding"])

    @unittest.skipUnless(CACHE, "set R760_CHINA_EVIDENCE for local HTML")
    def test_archived_text_and_issue_digests(self):
        folder = Path(CACHE)
        pages = {}
        for stem, item in {**self.web, **{x["id"]: x["original"] for x in self.items[:3]}}.items():
            raw = (folder / (stem + ".html")).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), item["sha256"], stem)
            pages[stem] = raw.decode("utf-8")
            self.assertIn(item["title"].replace(" ", ""), compact(pages[stem]))
        years = re.findall(r"(\d{4})年，", compact(pages["V039"]))
        self.assertEqual(years, "1999 2002 2004 2007 2009 2011 2013 2014 2015 2016 2017 2018 2019 2020".split())
        for name in ("V045", "sz2"):
            (line,) = [line for line in pages[name].splitlines() if "教室内的避震行动" in line]
            body = compact(line)
            self.assertEqual(re.findall(r"\((\d)\)", body), list("12345"))
            self.assertEqual(len(body), self.sz["characters"])
            self.assertEqual(hashlib.sha256(body.encode()).hexdigest(), self.sz["body_sha256"])
        self.assertIn(self.web["wh"]["number"], pages["wh"])
        for name in ("V046", "wh", "gmw"):
            page = compact(pages[name])
            start = page.index("今年春节以来，京津冀")
            last = "不断改善环境空气质量。"
            end = page.index(last, start) + len(last)
            body = page[start:end]
            self.assertEqual(len(body), self.air["characters"])
            self.assertEqual(hashlib.sha256(body.encode()).hexdigest(), self.air["body_sha256"])
            self.assertEqual(page[end:].startswith("（张佳兴）"), name == "gmw")
            second = body[body.index("问题二："):body.index("问题三：")]
            self.assertIn("徐洪磊", second)
            self.assertIn("77%和39%", second)
            self.assertIn("桂海林", body[body.index("问题四："):])
        for issue in self.air["newspaper"]["issues"]:
            digest = hashlib.sha256()
            titles = []
            for p in range(1, issue["pages"] + 1):
                suffix = f"p{p}" if p > 1 else ""
                raw = (folder / f"gm{issue['date'][-2:]}{suffix}.html").read_bytes()
                digest.update(raw)
                titles.extend(re.findall(r"<a href=nw\.D110000gmrb_\d+_\d+-\d+\.htm>(.*?)</a>", raw.decode()))
            self.assertEqual(digest.hexdigest(), issue["sha256"])
            self.assertEqual(len(titles), issue["titles"])
            self.assertNotRegex("\n".join(titles), "污染|空气质量|京津冀|雾霾|五位专家|张佳兴")


if __name__ == "__main__":
    unittest.main()
