"""Check the R380 through R384 books, topics and their graph links."""
import argparse
from collections import Counter
import json
import re
from urllib.parse import parse_qs, urlsplit

from check_graph_extension import analyze, files, load, require, resolve

BASE = "5a13a76af73c6ebaf1d0b470bd8567a96e8dace4"
INDEX = "content/textbooks/five-four-r380.json"


R383 = "538e6f871931571b48ba487d30e249f915c1b80f"
R382 = "62df853cd5fc4a1df5b944589cd04b7c964bc28d"
R381 = "c0d4c7631bfa706da90b4b1e65c463139a2312e5"
R380 = "0754b928831c90e66a429d011a412c5f0e4a2a80"


PARENTS = {380: BASE, 381: R380, 382: R381, 383: R382, 384: R383}
PAGES = {
    380: {"数学": 28, "英语": 21, "地理": 18, "物理": 18},
    381: {"数学": 42, "英语": 29, "生物": 23, "道德与法治": 24},
    382: {"数学": 42, "英语": 31, "物理": 35, "地理": 33},
    383: {"数学": 35, "英语": 36, "生物": 35, "道德与法治": 35},
    384: {"数学": 42, "英语": 36, "物理": 36, "地理": 36},
}
# Prefix, grade, added topics, added edges, core topics after integration
MATH = {
    380: (None, None, 0, 0, 25738),
    381: ("math.sh54-1b-", 1, 11, 25, 25749),
    382: ("math.sh54-2a-", 2, 17, 34, 25766),
    383: ("math.sh54-2b-", 2, 17, 34, 25783),
    384: ("math.sh54-3a-", 3, 20, 40, 25803),
}


# Resource, first book page, platform image offset and unnumbered section openers.
R384_PAGES = {
    "数学": ("c5a37cee-b62d-396e-526c-c101aa443029", 1, 7, set()),
    "英语": ("1391ae53-2733-4d84-b178-a3b8def79ffd", 2, 6, set()),
    "物理": ("8dedea4f-93b1-529b-bcb8-f3ce4be71279", 1, 5, set()),
    "地理": ("c1973d41-899f-de55-7c7a-7c69c2c96d03", 10, 4, {12, 18, 32, 34, 40}),
}


def check(head, batch=384):
    base, head = resolve(PARENTS[batch]), resolve(head)
    prefix, year, topic_count, link_count, core = MATH[batch]
    new_ids = set()
    added_links = []
    names = files(base)
    require(files(head) == names, "Subject files changed")
    manifest = json.loads(load(head, INDEX.replace("380", str(batch))))
    require(set(manifest) <= names and len(manifest) == 4, "Book list")
    topics, edges, ids, seen = {}, set(), set(), set()
    counts = Counter()
    for name in sorted(names):
        old_bytes, new_bytes = load(base, name), load(head, name)
        new = json.loads(new_bytes)
        for row in new["topics"]:
            key = row["id"]
            require(key not in topics, key)
            topics[key] = row["subject"], row["grade"]
        for edge in new["links"]:
            pair = edge["prerequisite"], edge["unlocks"]
            require(pair not in edges, pair)
            edges.add(pair)
        for question in new["questions"]:
            require(question["id"] not in ids, question["id"])
            ids.add(question["id"])
        if name not in manifest:
            require(old_bytes == new_bytes, f"Unexpected change {name}")
            continue
        old = json.loads(old_bytes)
        book = manifest[name]
        additions = new["questions"][len(old["questions"]):]
        if prefix and book["subject"] == "数学":
            extra = new["topics"][len(old["topics"]):]
            added_links = new["links"][len(old["links"]):]
            for t in extra:
                require(t["id"].startswith(prefix) and
                        t["subject"] == "数学" and t["grade"] == year, t["id"])
                new_ids.add(t["id"])
                old["topics"].append(dict(t, editions=[]))
            old["links"].extend(added_links)
        index = {t["id"]: t for t in old["topics"]}
        pages = book["placements"]
        require(len(additions) == 2 * len(pages), name)
        seen_chapters = set()
        for i, page in enumerate(pages):
            key, entry = page["topic"], page["entry"]
            subject, grade = topics[key]
            require(subject == book["subject"] and grade == entry["grade"], key)
            require(key not in seen and entry["chapter"] not in seen_chapters, key)
            seen.add(key)
            seen_chapters.add(entry["chapter"])
            require(re.fullmatch("[a-f0-9]{64}", page["sha256"]), key)
            if batch == 384:
                resource, first, offset, unnumbered = R384_PAGES[subject]
                require(book["book"] == resource and page["printed"] == first + i, key)
                require(page["leaf"] == first + i + offset, key)
                require(("目录页序" in entry["location"]) == (first + i in unnumbered), key)
            if i:
                for field in ("leaf", "printed"):
                    step = 2 if batch == 383 and subject == "道德与法治" and pages[i-1]["printed"] == 24 else 1
                    require(page[field] == pages[i-1][field] + step, (key, field))
            reader = urlsplit(entry["reader"])
            require(reader.hostname == "basic.smartedu.cn" and
                    parse_qs(reader.query).get("contentId") == [book["book"]], key)
            pic = urlsplit(entry["reference"])
            require(re.fullmatch(r"r[123]-ndr\.ykt\.cbern\.com\.cn", pic.hostname or "") and
                    f"/{book['book']}.t/" in pic.path and
                    pic.path.endswith(f"/image/{page['leaf']}.jpg"), key)
            require(re.search(rf"第\s*{page['printed']}\s*页", entry["location"]), key)
            pair = additions[2*i:2*i+2]
            require(entry["diagnostic_questions"] == [q["id"] for q in pair], key)
            for j, q in enumerate(pair):
                require(q["topic"] == key and q.get("textbook_only", False) is (key not in new_ids) and
                        q["transfer"] is bool(j) and q["type"] == "choice" and
                        len(set(q["options"])) == len(q["options"]) == 4 and
                        0 <= q["correct"] < 4 and all(q[k].strip() for k in
                        ("prompt", "feedback", "hint")), q["id"])
            index[key]["editions"].append(entry)
            counts[subject] += 1
        old["questions"].extend(additions)
        require(old == new, f"Changes outside the registered additions in {name}")
    require(counts == PAGES[batch], counts)
    require(len(new_ids) == topic_count and new_ids <= seen, "Added topics")
    require(len(added_links) == link_count, "Added links")
    destinations = {"英语", "语文", "道德与法治"}
    if batch >= 383:
        destinations.add("地理")
    if batch >= 384:
        destinations.update({"物理", "生物"})
    for edge in added_links:
        require(edge["reason"].strip() and
                {edge["prerequisite"], edge["unlocks"]} & new_ids, edge)
    for k in new_ids:
        require(any(b == k and topics[a][0] == "数学" for a, b in edges), k)
        require(any(a == k and topics[b][0] in destinations for a, b in edges), k)
    graph = analyze(topics, edges)
    require(graph["missing"] == 0 and graph["core"] == core, graph)
    return dict(tree=head, new_topics=len(new_ids), new_links=len(added_links), activities=counts, new_questions=len(seen)*2, graph=graph)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    parser.add_argument("--batch", type=int, choices=sorted(PARENTS), default=384)
    args = parser.parse_args()
    print(json.dumps(check(args.head, args.batch), ensure_ascii=False, indent=2))
