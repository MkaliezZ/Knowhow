"""List registered topics and editions still lacking page-linked practice."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import zipfile

from audit_core import csv_data
from audit_extended import SUBJECTS
from check_graph_extension import files, load, require, resolve


def classify(registered, missing):
    require(missing <= registered, "Unknown volume in coverage report")
    if not registered:
        return "未登记版本"
    if registered == missing:
        return "全部登记册次缺原页练习"
    if missing:
        return "部分登记册次缺原页练习"
    return "每个登记册次均有原页练习"


def inventory(tree, coverage, volumes):
    rows = {}
    expected = defaultdict(set)
    for name in sorted(files(tree)):
        for t in json.loads(load(tree, name))["topics"]:
            if t["subject"] not in SUBJECTS:
                continue
            key = t["id"]
            require(key not in rows, key)
            rows[key] = t
            for e in t.get("editions", []):
                expected[t["subject"], e["name"], e["volume"]].add(key)

    pending = defaultdict(set)
    seen = set()
    for v in volumes:
        if v["subject"] not in SUBJECTS:
            continue
        label = v["subject"], v["edition"], v["volume"]
        require(label in expected and label not in seen, label)
        seen.add(label)
        ids = expected[label]
        missing = set(v["missing_practice_topic_ids"])
        require(len(ids) == v["registered_topics"] and missing <= ids, label)
        require(len(missing) == len(v["missing_practice_topic_ids"]), label)
        require(len(missing) + v["with_page_anchored_practice"] + v["observation_only"] == len(ids), label)
        require(v["observation_only"] == 0, "Review observation-only volumes separately")
        for key in missing:
            pending[key].add(label[1:])
    require(seen == expected.keys(), "Volume inventory mismatch")

    summaries, details = [], []
    by_subject = defaultdict(Counter)
    for key in sorted(rows, key=lambda k: (rows[k]["subject"], rows[k]["grade"], k)):
        t = rows[key]
        entries = defaultdict(list)
        for e in t.get("editions", []):
            entries[e["name"], e["volume"]].append(e)
        subject = t["subject"]
        missing = pending[key]
        status = classify(set(entries), missing)
        by_subject[subject][status] += 1
        if entries and not missing:
            continue
        summaries.append(dict(subject=subject, grade=t["grade"], key=key, title=t["title"],
                              status=status, registered=len(entries), missing=len(missing),
                              source=t.get("source", "")))
        for edition, volume in sorted(missing):
            items = entries[edition, volume]
            refs = sorted({e.get("reference") for e in items if e.get("reference")})
            loc = sorted({e.get("location") for e in items if e.get("location")})
            numbers = {q for e in items for q in e.get("diagnostic_questions", [])}
            details.append(dict(subject=subject, edition=edition, volume=volume, key=key,
                                title=t["title"], status=status, questions=len(numbers),
                                locations=" | ".join(loc), references=" | ".join(refs)))

    table = []
    for subject in sorted(SUBJECTS):
        counts = by_subject[subject]
        total = sum(counts.values())
        absent = counts["未登记版本"]
        no_page = counts["全部登记册次缺原页练习"]
        partial = counts["部分登记册次缺原页练习"]
        known = coverage["subject_coverage"][subject]
        require(total == known["topics"] and total - absent == known["with_edition"], subject)
        require(total - absent - no_page == known["with_page_anchored_practice"], subject)
        table.append(dict(subject=subject, total=total, absent=absent, no_page=no_page,
                          partial=partial, covered=total - absent - no_page - partial,
                          volume_gaps=sum(v["subject"] == subject for v in details)))
    return table, summaries, details


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    parser.add_argument("coverage", type=Path)
    parser.add_argument("volumes", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    tree = resolve(args.head)
    raw = [f.read_bytes() for f in (args.coverage, args.volumes)]
    table, topics, volumes = inventory(tree, *map(json.loads, raw))
    report = dict(tree=tree, coverage_sha256=hashlib.sha256(raw[0]).hexdigest(),
                  volumes_sha256=hashlib.sha256(raw[1]).hexdigest(),
                  topics=sum(r["total"] for r in table),
                  without_edition=sum(r["absent"] for r in table),
                  no_covered_edition=sum(r["no_page"] for r in table),
                  partially_covered=sum(r["partial"] for r in table),
                  volume_gaps=len(volumes))
    text = json.dumps(report, ensure_ascii=False, indent=2)
    with zipfile.ZipFile(args.output, "x", zipfile.ZIP_DEFLATED) as z:
        z.writestr("summary.json", text)
        z.writestr("subjects.csv", csv_data(table,
                   ["学科", "知识点数", "未登记版本", "全部登记册次缺原页练习", "部分登记册次缺原页练习",
                    "每个登记册次均有原页练习", "缺口册次与知识点组合数"]))
        z.writestr("review-topics.csv", csv_data(topics,
                   ["学科", "登记年级", "知识点编号", "知识点", "核对类别", "登记册次", "待核册次", "来源标识"]))
        z.writestr("review-volumes.csv", csv_data(volumes,
                   ["学科", "版本", "册次", "知识点编号", "知识点", "核对类别", "已登记题号数", "原定位", "原链接"]))
    print(text)


if __name__ == "__main__":
    main()
