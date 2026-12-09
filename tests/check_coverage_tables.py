"""Check the subject tables in STATUS.md against the built catalog and standards."""

import json
from pathlib import Path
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


def main(executable):
    report = json.loads(subprocess.check_output(
        [str(executable.resolve()), "coverage", "--enforce"], cwd=ROOT
    ))
    coverage = report["subject_coverage"]
    lines = (ROOT / "content/standards/STATUS.md").read_text(encoding="utf-8").splitlines()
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

    stages = table(lines, "| 学科 | 小学知识点／诊断题 |")
    for name, filename, compulsory, senior in [
        ("语文", "chinese", "zh-comp-2025", "zh-senior-2025"),
        ("数学", "math", "moe-math-2025", "moe-senior-math-2025"),
        ("英语", "english", "en-comp-2025", "en-senior-2025"),
    ]:
        path = ROOT / "content" / "standards" / f"{filename}.json"
        standards = json.loads(path.read_bytes())
        check_counts({name: stages[name][3:5]}, {
            name: [len(standards[compulsory]), len(standards[senior])]
        })
    print("九科与其他八科的覆盖统计、语数英课标登记行数均与当前数据一致。")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("用法：python tests/check_coverage_tables.py <已构建的 jenny-knowledge 路径>")
    main(Path(sys.argv[1]))
