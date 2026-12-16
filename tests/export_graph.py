"""Export a Git catalog as GraphML and a searchable, directed core-path index."""
import argparse
from collections import defaultdict, deque
import json
from pathlib import Path
import re
from xml.etree import ElementTree as ET
import zipfile

from check_graph_extension import CORE, analyze, files, git, load, require, resolve


def routes(topics, edges, subjects=CORE):
    """Multi-source BFS in each direction. Keep arrows in learning order."""
    best = {}
    for reverse in (False, True):
        same = defaultdict(list)
        paths = {}
        for a, b in sorted(edges):
            if reverse:
                a, b = b, a
            sa, sb = topics[a][0], topics[b][0]
            if sa not in subjects or sb not in subjects:
                continue
            if sa == sb:
                same[b].append(a)
            else:
                paths.setdefault(a, (a, b))
        queue = deque(sorted(paths))
        while queue:
            key = queue.popleft()
            for other in same[key]:
                if other not in paths:
                    paths[other] = (other,) + paths[key]
                    queue.append(other)
        for key, path in paths.items():
            if key not in best or len(path) < len(best[key]):
                best[key] = path[::-1] if reverse else path
    return best


def practice(tree, edges):
    catalog = {}
    names = git("ls-tree", "-r", "--name-only", tree, "content/textbooks").decode()
    for name in names.splitlines():
        match = re.fullmatch(r"content/textbooks/cross-subject-practice-r(\d+)\.md", name)
        # Earlier pilots contain proposed exercises without registered graph links.
        if not match or int(match[1]) < 370:
            continue
        for number, part in enumerate(load(tree, name).decode().split("\n## ")[1:], 1):
            pairs = re.findall(r"`([^`\n]+)` → `([^`\n]+)`", part)
            require(len(pairs) == 1 and pairs[0] in edges, f"Bad pair in {name} #{number}")
            key = pairs[0]
            require(key not in catalog, f"Repeated exercise {key}")
            catalog[key] = {"file": name, "number": number}
    return catalog


def export(ref, output):
    tree = resolve(ref)
    titles, topics, edges = {}, {}, {}
    for name in sorted(files(tree)):
        data = json.loads(load(tree, name))
        for topic in data["topics"]:
            key = topic["id"]
            require(key not in topics, f"Duplicate topic {key}")
            topics[key] = (topic["subject"], topic["grade"])
            titles[key] = topic["title"]
        for edge in data["links"]:
            key = (edge["prerequisite"], edge["unlocks"])
            require(key not in edges, f"Duplicate link {key}")
            edges[key] = edge
    counts = analyze(topics, set(edges))
    paths = routes(topics, edges)
    require(len(paths) + counts["missing"] == counts["core"], "Route count mismatch")
    cards = practice(tree, edges)
    neighbors = defaultdict(set)
    ids = {key: f"n{i}" for i, key in enumerate(sorted(topics))}
    root = ET.Element("graphml", xmlns="http://graphml.graphdrawing.org/xmlns")
    for scope, fields in [("node", "topic title subject grade"),
                          ("edge", "kind strength reason exercise")]:
        for field in fields.split():
            typ = "int" if field == "grade" else "string"
            ET.SubElement(root, "key", {"for": scope, "id": field,
                                        "attr.name": field, "attr.type": typ})
    graph = ET.SubElement(root, "graph", edgedefault="directed", id="catalog")

    def add(element, **fields):
        for field, value in fields.items():
            ET.SubElement(element, "data", key=field).text = str(value)

    for key, code in ids.items():
        subject, grade = topics[key]
        add(ET.SubElement(graph, "node", id=code), topic=key, title=titles[key],
            subject=subject, grade=grade)
    for i, (a, b) in enumerate(sorted(edges)):
        edge = edges[a, b]
        same = topics[a][0] == topics[b][0]
        if same:
            neighbors[a].add(b)
            neighbors[b].add(a)
        element = ET.SubElement(graph, "edge", source=ids[a], target=ids[b], id=f"e{i}")
        add(element, kind="同科" if same else "跨科", strength=edge["strength"],
            reason=edge["reason"])
        if (a, b) in cards:
            card = cards[a, b]
            add(element, exercise=f"{card['file']} #{card['number']}")

    def describe(key):
        return dict(id=key, title=titles[key], subject=topics[key][0], grade=topics[key][1])

    summary = dict(tree=tree, counts=counts, exercises=len(cards))
    with zipfile.ZipFile(output, "x", compression=zipfile.ZIP_DEFLATED) as out:
        out.writestr("catalog.graphml", ET.tostring(root, encoding="utf-8", xml_declaration=True))
        out.writestr("summary.json", json.dumps(summary, ensure_ascii=False, indent=2))
        with out.open("core.jsonl", "w") as stream:
            for key in ids:
                if topics[key][0] not in CORE:
                    continue
                path = paths.get(key, ())
                lessons = [cards[pair] for pair in zip(path, path[1:]) if pair in cards]
                row = dict(**describe(key), same=sorted(neighbors[key]),
                           path=[describe(x) for x in path], practice=lessons)
                stream.write((json.dumps(row, ensure_ascii=False) + "\n").encode("utf-8"))
    return summary


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New ZIP path, never overwritten")
    parser.add_argument("--head", default="HEAD", help="Git revision or tree")
    args = parser.parse_args()
    print(json.dumps(export(args.head, args.output), ensure_ascii=False, indent=2))
