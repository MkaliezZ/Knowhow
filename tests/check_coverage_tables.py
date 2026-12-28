"""Check the subject tables in STATUS.md against the built catalog and standards."""

from collections import Counter
import json
from pathlib import Path
import re
import subprocess
import sys


ROOT = Path(__file__).resolve().parents[1]
PRIORITY = "英语 数学 语文 物理 化学 生物 历史 地理 道德与法治".split()
OTHER = "科学 信息科技 体育与健康 艺术 高中思想政治 劳动 技术与工程 综合实践活动".split()


def table(lines, header):
    starts = [i for i, line in enumerate(lines) if line.startswith(header)]
    if len(starts) != 1:
        raise ValueError(f"预期一张表：{header}，找到 {len(starts)} 张")
    rows = {}
    for line in lines[starts[0] + 2:]:
        if not line.startswith("|"):
            break
        name, *values = [cell.strip() for cell in line.strip("|").split("|")]
        if name in rows:
            raise ValueError(f"{header} 中重复的行：{name}")
        rows[name] = values
    return rows


def check_counts(rows, expected):
    if set(rows) != set(expected):
        raise ValueError(f"表中科目不匹配：{set(rows) ^ set(expected)}")
    for name, values in expected.items():
        actual = [int(cell.replace(",", "")) for cell in rows[name]]
        if actual != values:
            raise ValueError(f"{name}：表中 {actual}，当前数据 {values}")


def check_subject_totals(lines, report):
    rows = table(lines, "| 学科 | 已有知识点 | 诊断题 |")
    total = rows.pop("**合计**")
    expected = {}
    for name, counts in report["subject_coverage"].items():
        label = "生物学" if name == "生物" else name
        expected[label] = [
            counts["topics"], counts["diagnostic_questions"],
            counts["topics"] - counts["with_edition"],
        ]
    check_counts({name: [r[0], r[1], r[3]] for name, r in rows.items()}, expected)
    sums = [sum(int(r[i].replace(",", "")) for r in rows.values()) for i in range(4)]
    check_counts({"合计": [cell.strip("*") for cell in total]}, {"合计": sums})
    return sums[2]


def check_catalog_summary(report, registered_2025):
    status = "content/standards/STATUS.md"
    check_summary_count(status, r"含展示例题共 ([\d,]+) 道", report["questions"])
    check_summary_count(status, r"剔除 ([\d,]+) 道展示例题", report["practice_examples"])
    check_summary_count(status, r"([\d,]+) 个知识点均配有至少一道基础题和一道迁移题", report["diagnostic_ready"])
    check_summary_count(status, r"([\d,]+) 项学前与幼小衔接目标提供自然活动观察", report["observation_ready"])

    # The table counts 2025 sources. The catalog also counts the earlier editions
    # and the 37 integrated activities, without counting their themes a second time.
    def count(filename, source):
        path = ROOT / "content" / "standards" / f"{filename}.json"
        return len(json.loads(path.read_bytes())[source])

    subtotal = (registered_2025 + count("math", "moe-math-2022")
                + count("technology-engineering", "moe-senior-general-technology-2020")
                + count("integrated-practice", "activities")
                + count("russian-compulsory", "ru-compulsory-2022"))
    arts = count("arts-senior", "moe-senior-arts-2020")
    check_summary_count(status, r"课标、课程方案及示例共 ([\d,]+) 项", subtotal + arts)
    check_summary_count(status, r"除高中艺术 2020 年修订本 ([\d,]+) 项外", arts)
    check_summary_count(status, r"项外，其余 ([\d,]+) 项包括义务教育数学", subtotal)


def check_volume_table(lines, executable):
    volumes = json.loads(subprocess.check_output(
        [str(executable.resolve()), "coverage", "--by-volume"], cwd=ROOT
    ))
    expected = {}
    for label in PRIORITY + OTHER:
        subject = "思想政治" if label == "高中思想政治" else label
        rows = [volume for volume in volumes if volume["subject"] == subject]
        gaps = [len(row["missing_practice_topic_ids"]) for row in rows]
        expected[label] = [len(rows), sum(count > 0 for count in gaps), sum(gaps)]
    check_counts(table(lines, "| 学科 | 已登记版本与册次组合 |"), expected)
    status = "content/standards/STATUS.md"
    check_summary_count(status, r"九门优先学科还有 ([\d,]+) 个在库知识点与册次组合待配",
                        sum(expected[label][2] for label in PRIORITY))
    check_summary_count(status, r"其余八门普通学科共有 ([\d,]+) 个知识点与册次组合待配",
                        sum(expected[label][2] for label in OTHER))


def check_summary_count(document, pattern, expected):
    text = (ROOT / document).read_text(encoding="utf-8")
    values = [int(value.replace(",", "")) for value in re.findall(pattern, text)]
    if values != [expected]:
        raise ValueError(f"{document} 的覆盖摘要计数为 {values}，应为 {expected}")


def check_question_tables(geo_grade, bio_grade, it_module, question_topics):
    """Count each cited question once, grouped by the topic it belongs to."""
    def counts(filename, groups):
        path = ROOT / "content/standards" / filename
        sources = json.loads(path.with_suffix(".json").read_bytes())
        cited = {qid for rows in sources.values() for row in rows for qid in row["questions"]}
        topics = Counter(groups.values())
        bank = Counter(groups[t] for t in question_topics.values() if t in groups)
        direct = Counter(groups[question_topics[q]] for q in cited)
        return [topics, bank, direct]

    def grade_table(filename, grades):
        columns = counts(filename, grades)
        doc = ROOT / "content/standards" / f"{filename}.md"
        rows = table(doc.read_text(encoding="utf-8").splitlines(), "| 学习年级 | 知识点 | 诊断题 |")
        total = rows.pop("**合计**")
        check_counts(rows, {str(g): [col[g] for col in columns] for g in columns[0]})
        check_counts({filename: [v.strip("*") for v in total]},
                     {filename: [sum(col.values()) for col in columns]})
        return columns

    geo = "content/standards/geography.md"
    columns = grade_table("geography", geo_grade)
    check_summary_count(geo, r"地理收录 [\d,]+ 个知识点和 ([\d,]+) 道诊断题", sum(columns[1].values()))
    check_summary_count(geo, r"按题号去重，([\d,]+) 道题直接关联课标条目", sum(columns[2].values()))

    bio = "content/standards/biology.md"
    topics, bank, direct = grade_table("biology", bio_grade)
    check_summary_count(bio, r"生物已登记 ([\d,]+) 个知识点", sum(topics.values()))
    check_summary_count(bio, r"生物已登记 [\d,]+ 个知识点和 ([\d,]+) 道诊断题", sum(bank.values()))
    check_summary_count(bio, r"其中 ([\d,]+) 道由课标条目直接列出", sum(direct.values()))
    standards = json.loads((ROOT / bio).with_suffix(".json").read_bytes())
    for stage, key in (("初中", "moe-biology-2025"), ("高中", "moe-senior-biology-2025")):
        cited = {qid for row in standards[key] for qid in row["questions"]}
        check_summary_count(bio, rf"{stage}{len(standards[key])}项包括[^。]+。([\d,]+) 道不同的题目", len(cited))

    it = "content/standards/information-technology-senior.md"
    topics, bank, direct = counts("information-technology-senior", it_module)
    rows = table((ROOT / it).read_text(encoding="utf-8").splitlines(), "| 模块 | 建议年级 | 编号内容要求 |")
    check_counts({name.split()[-1]: values[2:] for name, values in rows.items()},
                 {unit: [topics[unit], direct[unit]] for unit in topics})
    check_summary_count(it, r"这些点共可练 ([\d,]+) 道题", sum(bank.values()))
    check_summary_count(it, r"高中知识点和 ([\d,]+) 道诊断题", sum(direct.values()))
    status = "content/standards/STATUS.md"
    check_summary_count(status, r"高中知识点共有 ([\d,]+) 道诊断题", sum(bank.values()))
    check_summary_count(status, r"其中 ([\d,]+) 道由本版课标条款直接引用", sum(direct.values()))


def check_relations(lines, report, topics, links):
    """Count distinct endpoints in each subject and both directions of each link."""
    same, cross, core = set(), set(), set()
    cross_count = 0
    for first, second in links:
        a, b = topics[first][0], topics[second][0]
        if a == b:
            same.update((first, second))
        else:
            cross_count += 1
            cross.update((first, second))
            if a in PRIORITY and b in PRIORITY:
                core.update((first, second))
    if (len(links), cross_count) != (report["links"], report["cross_subject_links"]):
        raise ValueError("当前关联条数与发布版不一致")

    counts = [Counter(topics[k][0] for k in keys) for keys in (topics, same, cross)]
    header = "| 学科 | 在库知识点 | 有同科关系 | 有直接跨科关系 |"
    split = lines.index("## 其余八门普通学科的图谱关系")
    priority = {s: [column[s] for column in counts] for s in PRIORITY}
    priority["合计"] = [sum(column) for column in zip(*priority.values())]
    check_counts(table(lines[:split], header), priority)
    other = [s.removeprefix("高中") for s in OTHER]
    check_counts(table(lines[split:], header), {s: [column[s] for column in counts] for s in other})
    status = "content/standards/STATUS.md"
    check_summary_count(status, r"限定在九科内，([\d,]+) 个知识点直接连接另一科", len(core))
    check_summary_count(status, r"计入库内其他学科后，直接跨科的知识点有 ([\d,]+) 个", priority["合计"][2])
    check_summary_count(status, r"全库有 ([\d,]+) 条有向关系", len(links))
    check_summary_count(status, r"包括 ([\d,]+) 条学科内关系与", len(links) - cross_count)
    check_summary_count(status, r"条学科内关系与 ([\d,]+) 条跨学科关系", cross_count)


def main(executable):
    report = json.loads(subprocess.check_output(
        [str(executable.resolve()), "coverage", "--enforce"], cwd=ROOT
    ))
    coverage = report["subject_coverage"]
    lines = (ROOT / "content/standards/STATUS.md").read_text(encoding="utf-8").splitlines()
    registered_2025 = check_subject_totals(lines, report)
    check_catalog_summary(report, registered_2025)
    check_volume_table(lines, executable)
    priority = {}
    for name in PRIORITY:
        counts = coverage[name]
        values = [counts[key] for key in (
            "topics", "diagnostic_questions", "linked_topics",
            "with_page_reference", "with_page_anchored_practice",
        )]
        priority[name] = values + [values[0] - values[-1]]
    priority["合计"] = [sum(column) for column in zip(*priority.values())]
    check_counts(table(lines, "| 优先学科 | 在库知识点 |"), priority)

    other = {}
    for name in OTHER:
        counts = coverage["思想政治" if name == "高中思想政治" else name]
        topics = counts["topics"]
        paired = counts["with_page_anchored_practice"]
        other[name] = [topics, counts["with_page_reference"], paired, topics - paired]
    check_counts(table(lines, "| 学科 | 在库知识点 | 已有原页定位 |"), other)
    other_total = sum(counts[0] for counts in other.values())
    other_paired = sum(counts[2] for counts in other.values())
    for document, topic_unit, question_unit in [
        ("README.md", "个知识点", "道诊断题"),
        ("README.en.md", "topics", "diagnostic questions"),
    ]:
        for unit, count in zip((topic_unit, question_unit), priority["合计"][:2]):
            check_summary_count(document, rf"\*\*([\d,]+) {unit}\*\*", count)
    for document in ("docs/usage.md", "content/standards/STATUS.md", "handoff/windows/PROMPT.md"):
        check_summary_count(document, r"其余八门普通学科的 ([\d,]+) 个在库点中", other_total)
        check_summary_count(document, r"其余八门普通学科的 [\d,]+ 个在库点中，([\d,]+) 个已有同页题组", other_paired)
    for name in ("艺术", "科学", "信息科技", "体育与健康"):
        check_summary_count("handoff/windows/PROMPT.md", rf"{name} ([\d,]+) 个已配对", other[name][2])
    science = coverage["科学"]
    science_doc = "content/standards/science.md"
    status_doc = "content/standards/STATUS.md"
    check_summary_count(science_doc, r"科学已登记 ([\d,]+) 个知识点", science["topics"])
    check_summary_count(science_doc, r"覆盖小学一年级至初中九年级，共有 ([\d,]+) 道诊断题", science["diagnostic_questions"])
    check_summary_count(science_doc, r"([\d,]+) 个知识点可从同一原页选入基础题和迁移题", science["with_page_anchored_practice"])
    check_summary_count(status_doc, r"science\.md\)收录 ([\d,]+) 个知识点", science["topics"])
    check_summary_count(status_doc, r"science\.md\)收录 [\d,]+ 个知识点和 ([\d,]+) 道诊断题", science["diagnostic_questions"])
    history = coverage["历史"]
    history_doc = "content/standards/history.md"
    check_summary_count(history_doc, r"历史已登记 ([\d,]+) 个知识点", history["topics"])
    check_summary_count(history_doc, r"覆盖七至十二年级，共有 ([\d,]+) 道诊断题", history["diagnostic_questions"])
    civics = coverage["道德与法治"]
    check_summary_count(status_doc, r"义教道德与法治全部 ([\d,]+) 个在库知识点已有同页定向题组", civics["topics"])
    check_summary_count(status_doc, r"义教道德与法治全部 ([\d,]+) 个在库知识点已有同页定向题组", civics["with_page_anchored_practice"])

    stages = table(lines, "| 学科 | 小学知识点／诊断题 |")
    topic_stages = {}
    question_topics = {}
    geo_grade, bio_grade, it_module = {}, {}, {}
    links = []
    content = ROOT / "content"
    for path in [content / "curriculum.json", *sorted((content / "subjects").glob("*.json"))]:
        pack = json.loads(path.read_bytes())
        geo_grade.update({t["id"]: t["grade"] for t in pack["topics"] if t["subject"] == "地理"})
        bio_grade.update({t["id"]: t["grade"] for t in pack["topics"] if t["subject"] == "生物"})
        it_module.update({t["id"]: t["unit"] for t in pack["topics"]
                          if t["subject"] == "信息科技" and t["band"] == "高中"})
        topic_stages.update({t["id"]: (t["subject"], t["band"]) for t in pack["topics"]})
        question_topics.update({q["id"]: q["topic"] for q in pack["questions"] if not q.get("preview")})
        links.extend((e["prerequisite"], e["unlocks"]) for e in pack["links"])
    check_relations(lines, report, topic_stages, links)
    check_question_tables(geo_grade, bio_grade, it_module, question_topics)
    topics_by_stage = Counter(topic_stages.values())
    questions_by_stage = Counter(topic_stages[topic] for topic in question_topics.values())
    for name, filename, compulsory, senior in [
        ("语文", "chinese", "zh-comp-2025", "zh-senior-2025"),
        ("数学", "math", "moe-math-2025", "moe-senior-math-2025"),
        ("英语", "english", "en-comp-2025", "en-senior-2025"),
    ]:
        path = ROOT / "content" / "standards" / f"{filename}.json"
        standards = json.loads(path.read_bytes())
        direct = {
            question_topics[q] for source in (compulsory, senior)
            for row in standards[source] for q in row["questions"]
        }
        counts = []
        for stage in ("小学", "初中", "高中"):
            counts.extend([topics_by_stage[name, stage], questions_by_stage[name, stage]])
        counts.extend([len(standards[compulsory]), len(standards[senior]),
                       len(direct), coverage[name]["topics"]])
        values = [value for cell in stages[name] for value in cell.split("／")]
        check_counts({name: values}, {name: counts})
    print("全科总表、十七科分册缺口、同科与跨科关联、九科与其他八科覆盖统计、语数英学段、地理和生物年级与高中信息科技模块题数均与当前数据一致。")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("用法：python tests/check_coverage_tables.py <已构建的 jenny-knowledge 路径>")
    main(Path(sys.argv[1]))
