"""Audit diagnostics and directed subject paths in the 17-subject catalog."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import zipfile

from audit_core import collect, csv_data, grouped, summarize
from check_graph_extension import CORE, analyze, require, resolve
from export_graph import routes


SUBJECTS = CORE | set("科学 信息科技 思想政治 劳动 综合实践活动 艺术 体育与健康 技术与工程".split())


def extended(tree):
    topics, titles, edges, pools = collect(tree)
    graph = analyze(topics, edges)
    paths = routes(topics, edges, subjects=SUBJECTS)
    peers = defaultdict(set)
    for a, b in edges:
        if topics[a][0] == topics[b][0]:
            peers[a].add(b)
            peers[b].add(a)
    rows = []
    for key in sorted(topics, key=lambda k: (*topics[k], k)):
        subject, grade = topics[key]
        if subject not in SUBJECTS:
            continue
        path = paths.get(key, ())
        if path:
            pairs = list(zip(path, path[1:]))
            require(key in (path[0], path[-1]), key)
            require(all(edge in edges for edge in pairs), key)
            require(all(topics[k][0] in SUBJECTS for k in path), key)
            require(sum(topics[u][0] != topics[v][0] for u, v in pairs) == 1, key)
        counts = pools[key]
        rows.append(dict(subject=subject, grade=grade, topic=key, title=titles[key],
                         basic=counts[False, False], transfer=counts[False, True],
                         same=len(peers[key]), steps=len(path) - 1 if path else None,
                         path=" → ".join(path), peer=" | ".join(sorted(peers[key]))))
    require({r["subject"] for r in rows} == SUBJECTS, "Missing subject")
    per_subject = {s: summarize([r for r in rows if r["subject"] == s]) for s in sorted(SUBJECTS)}
    return dict(tree=tree, graph=graph, extended=summarize(rows), subjects=per_subject), rows


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--head", default="HEAD")
    p.add_argument("--output", type=Path)
    p.add_argument("--enforce", action="store_true")
    args = p.parse_args()
    report, rows = extended(resolve(args.head))
    text = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output:
        with zipfile.ZipFile(args.output, "x", zipfile.ZIP_DEFLATED) as z:
            z.writestr("summary.json", text)
            z.writestr("by-grade.csv", csv_data(grouped(rows),
                       ["学科", "登记年级", "知识点数", "缺普通题对", "缺同科关联", "缺跨科路径", "直接跨科", "最长步数"]))
            z.writestr("topics.csv", csv_data(rows,
                       ["学科", "登记年级", "编号", "知识点", "普通基础", "普通迁移",
                        "同科关联数", "跨科步数", "知识依赖方向", "同科相邻编号"]))
    print(text)
    if args.enforce:
        require(not any(report["extended"][k] for k in ("missing_pair", "missing_same", "missing_path")),
                "Registered topics have gaps")


if __name__ == "__main__":
    main()
