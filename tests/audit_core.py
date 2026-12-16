"""Audit ordinary diagnostic pairs and directed routes for the registered core catalog."""
import argparse
from collections import Counter, defaultdict
import csv
import io
import json
from pathlib import Path
import zipfile

from check_graph_extension import CORE, analyze, files, load, require, resolve
from export_graph import routes


def collect(tree):
    topics, titles, edges, ids = {}, {}, set(), set()
    pools = defaultdict(Counter)
    for name in sorted(files(tree)):
        data = json.loads(load(tree, name))
        for t in data["topics"]:
            key = t["id"]
            require(key not in topics, f"Duplicate topic {key}")
            topics[key] = t["subject"], t["grade"]
            titles[key] = t["title"]
        for edge in data["links"]:
            pair = edge["prerequisite"], edge["unlocks"]
            require(pair not in edges, f"Duplicate link {pair}")
            edges.add(pair)
        for q in data["questions"]:
            require(q["id"] not in ids, q["id"])
            ids.add(q["id"])
            scoped = q.get("textbook_only", False)
            transfer = q.get("transfer", False)
            require(type(scoped) is bool and type(transfer) is bool, q["id"])
            pools[q["topic"]][scoped, transfer] += 1
    require(not pools.keys() - topics.keys(), "Question without a registered topic")
    return topics, titles, edges, pools


def audit(topics, titles, edges, pools):
    graph = analyze(topics, edges)
    paths = routes(topics, edges)
    require({s for s, _ in topics.values()} >= CORE, "Missing core subject")
    same = Counter()
    for a, b in edges:
        if topics[a][0] == topics[b][0]:
            same.update((a, b))
    rows = []
    for key in sorted(topics, key=lambda t: (*topics[t], t)):
        subject, grade = topics[key]
        if subject not in CORE:
            continue
        # Count the two pools separately. A page-bound item cannot fill an ordinary gap.
        counts = pools.get(key, Counter())
        path = paths.get(key, ())
        if path:
            require(key in (path[0], path[-1]), key)
            steps = list(zip(path, path[1:]))
            require(all(pair in edges for pair in steps), key)
            require(sum(topics[a][0] != topics[b][0] for a, b in steps) == 1, key)
            require(all(topics[t][0] in CORE for t in path), key)
        rows.append(dict(subject=subject, grade=grade, topic=key, title=titles[key],
                         basic=counts[False, False], transfer=counts[False, True],
                         scoped_basic=counts[True, False], scoped_transfer=counts[True, True],
                         same=same[key], steps=len(path) - 1 if path else None,
                         path=" → ".join(path)))
    require(sum(r["steps"] == 1 for r in rows) == graph["direct_core"], "Direct count mismatch")
    require(sum(not r["path"] for r in rows) == graph["missing"], "Route count mismatch")
    return graph, rows


def summarize(rows):
    return dict(registered=len(rows),
                missing_pair=sum(not (r["basic"] and r["transfer"]) for r in rows),
                missing_same=sum(not r["same"] for r in rows),
                missing_path=sum(not r["path"] for r in rows),
                direct=sum(r["steps"] == 1 for r in rows),
                longest=max((r["steps"] or 0 for r in rows), default=0))


def grouped(rows):
    groups = defaultdict(list)
    for row in rows:
        groups[row["subject"], row["grade"]].append(row)
    return [dict(subject=s, grade=g, **summarize(group))
            for (s, g), group in sorted(groups.items())]


def csv_data(rows, labels):
    out = io.StringIO(newline="")
    writer = csv.writer(out)
    writer.writerow(labels)
    for row in rows:
        require(len(row) == len(labels), "Bad column count")
        writer.writerow([("'" + v if isinstance(v, str) and v.startswith(("=", "+", "-", "@")) else v)
                         for v in row.values()])
    return out.getvalue().encode("utf-8-sig")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--head", default="HEAD", help="Git commit or tree")
    p.add_argument("--output", type=Path, help="New ZIP with individual and grouped CSV files")
    p.add_argument("--enforce", action="store_true", help="Fail if a pair or a graph route is missing")
    args = p.parse_args()
    tree = resolve(args.head)
    graph, rows = audit(*collect(tree))
    report = dict(tree=tree, graph=graph, core=summarize(rows))
    text = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output:
        with zipfile.ZipFile(args.output, "x", zipfile.ZIP_DEFLATED) as z:
            z.writestr("summary.json", text)
            z.writestr("by-grade.csv", csv_data(grouped(rows),
                       ["学科", "登记年级", "知识点数", "缺普通题对", "缺同科关联", "缺跨科路径", "直接跨科", "最长步数"]))
            z.writestr("topics.csv", csv_data(rows,
                       ["学科", "登记年级", "编号", "知识点", "普通基础", "普通迁移", "教材基础", "教材迁移",
                        "同科关联数", "跨科步数", "知识依赖方向"]))
    print(text)
    if args.enforce:
        require(not any(report["core"][k] for k in ("missing_pair", "missing_same", "missing_path")),
                "Registered core catalog has gaps")


if __name__ == "__main__":
    main()
