"""Index lesson references without treating a textbook citation as a page review."""

import argparse
import csv
import io
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = (
    "english-primary english-junior-grade7 english-junior-grade8 english-junior-grade9 "
    "math physics chemistry biology science history geography civics "
    "information-technology arts physical-education labor integrated-practice"
).split()
HEADER = ("学科", "来源名称", "册次或范围", "资料适用年级", "年级依据",
          "原库主题数", "定位条数", "有链接的定位", "有题号的定位", "涉及原题数")


def grade_of(row):
    """The source may describe a range or a stage independent of the reader's grade."""
    if row.get("grade"):
        return str(row["grade"]), "单年级", 1 <= row["grade"] <= 9
    if row.get("grade_range"):
        years = row["grade_range"]
        return "–".join(map(str, years)), "范围", min(years) <= 9 and max(years) >= 1
    return str(row.get("band", "")), "未标单年级", True


def make_index():
    table = defaultdict(lambda: [set(), 0, 0, 0, set()])
    topics = set()
    skipped = 0
    for file in FILES:
        with (ROOT / "content" / "subjects" / (file + ".json")).open(encoding="utf8") as stream:
            source = json.load(stream)
        for topic in source["topics"]:
            if not 1 <= topic["grade"] <= 9:
                continue
            key = topic["id"]
            if key in topics:
                raise ValueError("Duplicate topic " + key)
            topics.add(key)
            for row in topic["editions"]:
                grade, basis, in_scope = grade_of(row)
                if not in_scope:
                    skipped += 1
                    continue
                section = topic["subject"], row["name"], row["volume"], grade, basis
                record = table[section]
                record[0].add(key)
                record[1] += 1
                record[2] += str(row.get("reference", "")).startswith(("https://", "http://"))
                questions = row.get("diagnostic_questions", [])
                record[3] += bool(questions)
                record[4].update(questions)
    rows = [(*index, len(keys), count, links, paired, len(qids))
            for index, (keys, count, links, paired, qids) in sorted(table.items())]
    registered = sum(row[6] for row in rows)
    if len(topics) != 18192 or registered + skipped != 80487:
        raise ValueError("Check R899 snapshot scope before changing the source index")
    print(f"{len(topics)} topics, {registered} references in {len(rows)} groups, "
          f"{skipped} references outside grades 1–9")
    result = io.StringIO()
    csv.writer(result, lineterminator="\n").writerows([HEADER, *rows])
    return result.getvalue().encode("utf-8-sig")


def review_pages(folder, lessons=None):
    """Count reviewed pages separately from lesson references and practice pairs."""
    with (folder / "page-review.csv").open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    pages, decisions, reviewed, linked = set(), defaultdict(int), set(), set()
    for row in rows:
        subject, volume, page = row["subject"], row["volume"], int(row["printed_page"])
        key = subject, volume, page
        if key in pages or not all(row[k] for k in ("book", "book_grade", "chapter", "reason")):
            raise ValueError(f"Duplicate or incomplete page {key}")
        pages.add(key)
        state, outcome = row["status"], row["decision"]
        decisions[outcome] += 1
        ids = row["matched_topic"].split("|") if row["matched_topic"] else []
        if state not in {"已审", "未审", "缺原页"}:
            raise ValueError(f"Unknown page status {key}")
        if state == "已审":
            if not row["anchor"] or outcome not in {"既有覆盖", "新增", "不单列", "待核", "有证缺口"}:
                raise ValueError(f"Missing review decision or anchor {key}")
            reviewed.add(key)
        elif outcome != "待核" or ids:
            raise ValueError(f"Unreviewed page marked as covered {key}")
        if state != "缺原页" and not re.fullmatch("[0-9a-f]{64}", row["sha256"]):
            raise ValueError(f"Missing source fingerprint {key}")
        if outcome in {"既有覆盖", "新增"} and not ids:
            raise ValueError(f"Coverage requires a topic {key}")
        if subject == "pe" and (int(row["image"]) != page + 5 or volume[0] != row["book_grade"]):
            raise ValueError(f"Wrong PE grade or page offset {key}")
        url = row["source_url"]
        if not re.fullmatch(r"https://r[123]-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/"
                            r"(assets|thematic_course)/[^/]+/zh-CN/\d+/transcode/image/" +
                            str(int(row["image"])) + r"\.jpg", url):
            raise ValueError(f"Wrong source URL {key}")
        for target in ids:
            if not target.startswith(subject + ".") or (lessons is not None and target not in lessons):
                raise ValueError(f"Unknown review target {target} on {key}")
            if outcome == "新增":
                if lessons is not None and lessons[target] != [int(row["book_grade"]), url]:
                    raise ValueError(f"New lesson disagrees with its source {target} on {key}")
                linked.add(target)
    required = {("pe", vol, p) for vol, size in (("7a", 51), ("7b", 55), ("8a", 51), ("8b", 60))
                for p in range(1, size + 1)}
    if not required.issubset(pages) or len(pages) != len(required) + 56:
        raise ValueError("Expected all four PE volumes and 56 R898 art source pages")
    if lessons is not None:
        expected = {key for key in lessons if key.startswith(("pe.r899.", "arts.r898."))}
        if linked != expected:
            raise ValueError(f"Missing or unexpected page links {linked ^ expected}")
    print(f"{len(reviewed)}/{len(pages)} pages checked, decisions {dict(decisions)}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Regenerate the edition index")
    parser.add_argument("--lessons", action="store_true", help="Check lesson IDs and sources from stdin")
    args = parser.parse_args()
    folder = ROOT / "handoff" / "R899"
    review_pages(folder, json.load(sys.stdin) if args.lessons else None)
    if args.lessons:
        return
    index = folder / "edition-index.csv"
    data = make_index()
    if args.write:
        index.write_bytes(data)
    if index.read_bytes() != data:
        raise ValueError("R899 edition index no longer matches the subject files")


if __name__ == "__main__":
    main()
