"""Check the R760 science readings without network or a compiled executable."""
from collections import Counter
from hashlib import file_digest, sha256
import json
import os
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit
import unittest


ROOT = Path(__file__).resolve().parents[1]
CACHE = os.getenv("R760_SCIENCE_EVIDENCE")
AXLE = "science.axle-radius-effort-application"
TRAVEL = "science.trace-evidence-for-tool-effort-and-travel"
SCIENCE = "moe-science-2025"
EDITION = ("name", "volume", "grade", "unit", "chapter", "location", "reference", "reader")

# (source, printed folio) -> book, page in file or image number, other evidence
# pages, curriculum folio, chapter, evidence on the page, skill in the clause.
PAGES = {
    ("V147", 10): ("su", 17, [1, 2, 3, 6], 20, "金属", "金、银、铜、铁、铝", "金属"),
    ("V157", 14): ("axle", 21, [1, 3, 19, 20], 44, "轮轴的平衡条件", "图1.2.9", "轮轴"),
    ("V161", 22): ("jk2017", 27, [1, 65, 5, 26], 49, "感受我们的呼吸", "气管与肺", "呼吸路线"),
    ("V161", 54): ("jk-", 61, [1, 3, 6], 49, "单元小结", "气管和食管", "进食路线"),
    ("V162", 20): ("g8", 26, [1, 3, 6], 49, "凤仙花的一生", "研讨第1问", "植物生长条件"),
    ("V163", 70): ("g29", 75, [1, 3, 5], 91, "磁铁的两极", "磁力使列车悬浮", "模型"),
    ("V164", 31): ("g29", 36, [1, 3, 5], 43, "运动的快慢", "斜坡中间和最高处", "动能"),
    ("V164", 55): ("jk2017", 60, [1, 65, 5, 59], 43, "运动的小车", "撞击前后", "动能"),
    ("V166", 7): ("s5-", 12, [1, 3, 4, 13], 85, "保护土壤资源", "植物覆盖", "保护土壤"),
    ("V166", 63): ("g1", 68, [1, 3, 5], 85, "地球上的水资源", "活动4", "用水记录"),
    ("V168", 59): ("g8", 65, [1, 3, 6], 85, "岩石、土壤和我们", "石英", "矿产资源用途"),
}
# Identifiers are from the book covers and source documents, not the topic titles.
BOOKS = {
    "su": ("world", "苏教版（2022课标）", "二年级上册", "b2411d42-9897-4020-92f3-22584a50a93c"),
    "axle": ("main", "华东师范大学出版社《科学》（2022年版课程标准修订教材）",
             "科学九年级上册", "cf9bb0e2-e5a6-433b-940c-050d70f4f614"),
    "jk-": ("primary", "教科版（2022课标）", "四年级上册", "de850b37-08a3-40d5-8aa7-7791f08179e0"),
    "s5-": ("main", "冀人版（2017课标）", "四年级下册", "e3000ce5-1651-4bf5-bb2e-80a660617dce"),
    "jk2017": ("primary", "教科版（2017课标）", "四年级上册", None),
    "g8": ("main", "教科版（2017课标）", "四年级下册", "99186490-5b29-4767-aca5-b6386ec98960"),
    "g29": ("main", "苏教版（2022课标）", "四年级上册", "a6abc204-e747-498a-bd3e-d1bac687d306"),
    "g1": ("main", "人教/鄂教版（2022课标）", "四年级上册", "dc128ba8-658e-4b17-bdc9-f1de1b81d211"),
}

# Independently read answers in basic / transfer order. Include the task inputs
# as well as the solution so swapping similar lessons cannot pass on choice index.
ANSWERS = {
    10: (("木头、银、塑料", "银手镯"), ("锤头用铁", "壶身和锤头")),
    14: (("3倍", f"{60 // 3}牛"), ("半径为原来2倍", "力减半，路程变为原来的2倍")),
    22: (("吸气", "气管"), ("口腔呼出", "肺→气管→口腔")),
    54: (("胃→空格→大肠", "小肠"), ("口腔→气管→胃", "把气管换成食管")),
    20: (("见光的时间", "两盆每天见光时间不同，品种、土壤、水量和温度等保持相同"),
         ("从6厘米变到9厘米、从9厘米变到10厘米", f"这一周甲组平均长高{9-6}厘米，乙组长高{10-9}厘米")),
    70: (("导轨表面", "利用磁力让车体悬浮在导轨上"),
         ("没有计时或载重数据", "模型能演示悬浮，真车的载客量还要查实际记录")),
    31: (("比较小车的动能", "木块被撞后沿同一桌面滑行的距离"),
         ("7、8、9厘米", f"从坡顶滑下时木块平均多滑{(7+8+9-4-5-6)//3}厘米，撞击效果更明显")),
    55: (("比较哪两个标记", "木块前端在撞击前和停下后的位置"),
         ("6厘米刻度移到14厘米", f"球推动纸盒向前滑了{14-6}厘米")),
    7: (("没有草", "用相同的土，坡度相同，用同样的方法浇等量的水"),
        ("2克泥沙，没草的一箱流出8克", "这次有草的一箱流走的泥沙更少")),
    63: (("检修", "水龙头已经拧紧，夜间仍在滴水"),
         ("10分钟接到漏水60毫升，修理后5分钟接到20毫升", f"每分钟从{60//10}毫升减到{20//5}毫升，滴漏减少了")),
    59: (("芯片", "石英等矿物→硅→芯片"),
         ("14块新石料和6块合适的边角料", f"做出同样多的样板，乙少用了{20-14}块新石料")),
}


def load(path):
    return json.loads((ROOT / path).read_bytes())


class ScienceReadings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = load("handoff/R760/pages.json")
        cls.source = {x["id"]: x for x in load("handoff/R747/standards.json")}
        cls.subject = load("content/subjects/science.json")
        cls.topics = {t["id"]: t for t in cls.subject["topics"]}
        cls.bank = {q["id"]: q for q in cls.subject["questions"]}
        cls.clauses = {c["section"]: c for c in load("content/standards/science.json")[SCIENCE]}

    def test_page_pool_and_proofs(self):
        self.assertCountEqual(((r["id"], r["printed"]) for r in self.pages), list(PAGES))
        files, urls = {}, set()
        for r in self.pages:
            key = r["id"], r["printed"]
            book, leaf, extra, _, chapter, mark, _ = PAGES[key]
            folder, name, volume, asset = BOOKS[book]
            is_pdf = book in ("g1", "g8", "g29", "jk2017")
            with self.subTest(page=key):
                self.assertEqual((r["dir"], r["name"], r["volume"]), (folder, name, volume))
                self.assertEqual(r["format"], "PDF" if is_pdf else "平台原图")
                self.assertEqual(r["leaf"], leaf)
                self.assertIn(chapter, r["chapter"])
                self.assertIn(f"印刷第{r['printed']}页", r["chapter"])
                self.assertIn(mark, r["location"])
                if asset:
                    reader = urlsplit(r["reader"])
                    self.assertEqual((reader.scheme, reader.netloc, reader.path),
                                     ("https", "basic.smartedu.cn", "/tchMaterial/detail"))
                    self.assertEqual(parse_qs(reader.query)["contentId"], [asset])
                else:
                    self.assertEqual(unquote(r["reader"]),
                                     "https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/"
                                     "b35804db4dd3cc473f5fb1b3cb4fb669d596fffb/小学/科学/教科版/义务教育教科书·科学四年级上册.pdf")
                main = r["proofs"][0]
                self.assertEqual((main["url"], main["sha256"], main["file"]),
                                 (r["reference"], r["sha256"], r["file"]))
                for proof, n in zip(r["proofs"], [leaf, *extra], strict=True):
                    if is_pdf:
                        base = f"https://jks-ai.bdfz.net/pdf/{asset}" if asset else r["reader"]
                        self.assertEqual(proof["url"], f"{base}#page={n}")
                        filename = book + ".pdf"
                    else:
                        self.assertRegex(proof["url"], rf"^https://r[123]-ndr\.ykt\.cbern\.com\.cn/"
                                         rf"edu_product/esp/assets/{asset}\.t/zh-CN/\d+/transcode/image/{n}\.jpg$")
                        filename = f"{book}{n}.jpg"
                    self.assertEqual(proof["file"], filename)
                    self.assertTrue(proof["locator"].strip())
                    urls.add(proof["url"])
                    path = f"{folder}/{filename}"
                    self.assertEqual(files.setdefault(path, proof["sha256"]), proof["sha256"])
        self.assertEqual((len(urls), len(files)), (40, 23))
        # SHA256SUMS of the 23 distinct cached books, covers and page images.
        manifest = "".join(f"{digest}  {path}\n" for path, digest in sorted(files.items()))
        self.assertEqual(sha256(manifest.encode()).hexdigest(),
                         "367112835a4bf4640445266ab09cfe930d3a71372fc40227cc07499c40332c95")

    @unittest.skipUnless(CACHE, "set R760_SCIENCE_EVIDENCE to the R760 download directory")
    def test_local_evidence(self):
        seen = {}
        for r in self.pages:
            for proof in r["proofs"]:
                path = Path(CACHE) / r["dir"] / proof["file"]
                if path not in seen:
                    with path.open("rb") as stream:
                        seen[path] = file_digest(stream, "sha256").hexdigest()
                self.assertEqual(seen[path], proof["sha256"], str(path))
        self.assertEqual(len(seen), 23)

    def test_editions_and_curriculum(self):
        for r in self.pages:
            key = r["id"], r["printed"]
            old = self.source[r["id"]]
            _, _, _, folio, _, _, skill = PAGES[key]
            topic = self.topics[r["topic"]]
            with self.subTest(page=key):
                grade = {"V147": 2, "V157": 9}.get(r["id"], 4)
                topic_grade = 8 if r["id"] == "V157" else grade
                self.assertEqual((r["subject"], r["standard"], r["grade"], r["topic_grade"]),
                                 ("科学", SCIENCE, grade, topic_grade))
                self.assertEqual((topic["title"], int(topic["grade"])), (r["title"], topic_grade))
                self.assertEqual(r["topic"], TRAVEL if r["id"] == "V157" else old["topic"])
                expected = {field: r[field] for field in EDITION}
                expected.update(band="初中" if grade == 9 else "小学", diagnostic_questions=r["questions"])
                self.assertEqual(topic["editions"][r["index"]], expected)
                clause = self.clauses[r["section"]]
                self.assertEqual(old["printed"], folio)
                self.assertEqual((clause["printed_pages"], clause["reference"]), ([folio], old["url"]))
                self.assertTrue(r["section"].startswith(f"{old['stage']} · 印刷第{folio}页 · "))
                self.assertIn(skill, r["section"])
                self.assertIn(skill, clause["outcome"])
                self.assertIn(topic["id"], clause["topics"])
                for q in r["questions"]:
                    self.assertEqual(clause["questions"].count(q), 1)

    def test_questions_and_solutions(self):
        questions = [q for r in self.pages for q in r["questions"]]
        self.assertEqual(len(set(questions)), 22)
        self.assertCountEqual(questions, (q["id"] for q in self.subject["questions"] if ".r760-" in q["id"]))
        uses = Counter(q for topic in self.subject["topics"] for ed in topic["editions"]
                       for q in ed.get("diagnostic_questions", []))
        for r in self.pages:
            pid = r["printed"]
            for i, mode in enumerate(("basic", "transfer")):
                qid = f"{r['topic']}.r760-p{pid}-{mode}"
                with self.subTest(qid=qid):
                    self.assertEqual(r["questions"][i], qid)
                    self.assertEqual(uses[qid], 1)
                    q = self.bank[qid]
                    self.assertEqual((q["topic"], q["type"]), (r["topic"], "choice"))
                    self.assertIs(q["textbook_only"], True)
                    self.assertIs(q.get("transfer", False), bool(i))
                    self.assertTrue(q["hint"].strip() and q["feedback"].strip())
                    self.assertEqual(len({x.strip() for x in q["options"] if x.strip()}), 3)
                    self.assertEqual(len(q["options"]), 3)
                    self.assertIn(q["correct"], range(3))
                    premise, answer = ANSWERS[pid][i]
                    self.assertIn(premise, q["prompt"])
                    self.assertEqual(q["options"][q["correct"]], answer)

    def test_wheel_and_axle_is_a_later_application(self):
        self.assertEqual((self.source["V157"]["topic"], self.source["V157"]["topic_grade"]), (AXLE, 6))
        item = next(x for x in self.pages if x["id"] == "V157")
        editions = self.topics[TRAVEL]["editions"]
        for folio, index, figures in ((12, 3, ("图1.2.1", "图1.2.2", "螺丝刀")),
                                      (13, 4, ("图1.2.5", "辘轳", "第14页图1.2.9")),
                                      (14, 6, ("图1.2.9", "轮半径", "轴半径"))):
            ed = editions[index]
            self.assertEqual((ed["grade"], ed["volume"], ed["name"]), (9, item["volume"], item["name"]))
            self.assertIn("第二节 轮轴与滑轮", ed["chapter"])
            self.assertEqual(ed["reference"], item["reference"].rsplit("/", 1)[0] + f"/{folio+7}.jpg")
            self.assertTrue(ed["location"].startswith(f"印刷第{folio}页（国家平台第{folio+7}图）"))
            for label in figures:
                self.assertIn(label, ed["location"])
            if folio != 14:
                self.assertNotIn("diagnostic_questions", ed)
                self.assertNotIn("半径和绳端距离", ed["location"])

    def test_existing_plan_questions_get_a_second_anchor(self):
        (r,) = [x for x in load("handoff/R760/reuse.json") if x["id"] == "V159"]
        (old,) = [x for x in load("handoff/R757/alternates.json") if x["id"] == "V159"]
        for field in ("topic", "name", "grade", "volume", "reference", "printed", "leaf", "questions"):
            self.assertEqual(r[field], old[field])
        self.assertEqual((r["printed"], r["leaf"], r["grade"]), (57, 62, 4))
        self.assertEqual(r["sha256"], old["sources"][0]["sha256"])
        self.assertEqual(r["section"], "第二学段 · 印刷第12页 · 学段目标：探究实践（5）")
        self.assertEqual(self.topics[r["topic"]]["editions"][old["index"]]["diagnostic_questions"], r["questions"])
        for section, page, url in ((r["section"], 12, self.source["V159"]["url"]),
                                   (old["section"], 113, old["standard_sources"][0]["url"])):
            clause = self.clauses[section]
            self.assertEqual((clause["printed_pages"], clause["reference"]), ([page], url))
            self.assertIn(r["topic"], clause["topics"])
            for qid, text in zip(r["questions"], ("相同时刻量影长", "读数、单位和时间"), strict=True):
                self.assertEqual(clause["questions"].count(qid), 1)
                q = self.bank[qid]
                self.assertEqual(q["topic"], r["topic"])
                self.assertIn(text, q["options"][q["correct"]])

    def test_direct_links(self):
        expected = {
            (AXLE, TRAVEL): ("施力点", "负载"),
            (AXLE, "physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle"):
                ("圈数相同", "距离"),
            ("science.pinhole-inverted-light-path", "physics.sk8u-mohist-image"): ("倒像", "小孔成像"),
            ("civics.verify-recycling-by-matching-material-and-the-provided-label",
             "science.recoverable-material-sort-by-rule"): ("标识", "洁净"),
        }
        links = load("handoff/R760/links.json")
        self.assertCountEqual(((x["prerequisite"], x["unlocks"]) for x in links), list(expected))
        grades = {k: int(t["grade"]) for k, t in self.topics.items()}
        for subject in ("physics", "civics"):
            grades.update((t["id"], int(t["grade"])) for t in load(f"content/subjects/{subject}.json")["topics"])
        for link in links:
            a, b = link["prerequisite"], link["unlocks"]
            self.assertEqual(self.subject["links"].count(link), 1)
            self.assertEqual(link["strength"], "helpful")
            self.assertLessEqual(grades[a], grades[b])
            for word in expected[a, b]:
                self.assertIn(word, link["reason"])


if __name__ == "__main__":
    unittest.main()
