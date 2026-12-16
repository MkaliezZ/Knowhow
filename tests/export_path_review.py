"""Export shortest directed routes for the same topics in two subject sets."""
import argparse
import csv
import io
import json
from collections import Counter, defaultdict
from pathlib import Path
import zipfile

from audit_core import collect
from audit_extended import SUBJECTS
from check_graph_extension import CORE, require, resolve
from export_graph import practice, routes


def compare(topics, titles, edges, cards):
    core = routes(topics, edges, subjects=CORE)
    expanded = routes(topics, edges, subjects=SUBJECTS)
    same = defaultdict(set)
    for x, y in edges:
        if topics[x][0] == topics[y][0]:
            same[x].add(y)
            same[y].add(x)

    def describe(key, path, allowed):
        if not path:
            return ["", "", "", ""]
        pairs = list(zip(path, path[1:]))
        require(key in (path[0], path[-1]) and all(topics[k][0] in allowed for k in path), key)
        require(all(pair in edges for pair in pairs), key)
        crossings = [(x, y) for x, y in pairs if topics[x][0] != topics[y][0]]
        require(len(crossings) == 1, key)
        card = cards.get(crossings[0])
        lesson = f"{card['file']} #{card['number']}" if card else ""
        return [len(pairs), " → ".join(path),
                " → ".join(f"{topics[t][0]}《{titles[t]}》" for t in path), lesson]

    records = []
    for key in sorted(topics, key=lambda k: (*topics[k], k)):
        subject, grade = topics[key]
        if subject not in CORE:
            continue
        narrow = describe(key, core.get(key), CORE)
        wide = describe(key, expanded.get(key), SUBJECTS)
        if narrow[0]:
            require(wide[0] and wide[0] <= narrow[0], key)
        records.append([subject, grade, key, titles[key], " | ".join(sorted(same[key])),
                        *narrow, *wide])
    return records


def export(ref, output):
    tree = resolve(ref)
    topics, titles, edges, _ = collect(tree)
    rows = compare(topics, titles, edges, practice(tree, edges))
    header = ["学科", "登记年级", "编号", "知识点", "同科相邻编号"]
    for scope in ("九科", "十七科"):
        header.extend(scope + suffix for suffix in ("步数", "路径编号", "路径标题", "跨科任务"))
    summary = {"tree": tree, "topics": len(rows), "missing_same": sum(not r[4] for r in rows)}
    for label, index in (("core", 5), ("expanded", 9)):
        counts = Counter(row[index] for row in rows)
        summary[label] = {"missing": counts.pop("", 0), "steps": dict(sorted(counts.items()))}
    csv_file = io.StringIO(newline="")
    writer = csv.writer(csv_file)
    writer.writerow(header)
    writer.writerows(rows)
    with zipfile.ZipFile(output, "x", compression=zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("routes.csv", csv_file.getvalue().encode("utf-8-sig"))
        archive.writestr("summary.json", json.dumps(summary, indent=2))
    return summary


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--head", default="HEAD")
    args = parser.parse_args()
    print(json.dumps(export(args.head, args.output), indent=2))
