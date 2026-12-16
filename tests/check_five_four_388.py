"""Check the four R388 previews, the inherited practice pools and the graph."""
import argparse
from collections import Counter
import json
import re
from urllib.parse import parse_qs, urlsplit

from check_graph_extension import analyze, files, load, require, resolve

BASE = "f82c261909f09eb70180298db28d7936c39b3809"
INDEX = "content/textbooks/five-four-r388.json"
BOOKS = {
    # Subject, catalog ID, grade, last page, cover offset, inferred page numbers
    "math": ("数学", "84695cf7-446d-1d28-3285-6b42d31003e6", 6, 42, 7, {1}),
    "english": ("英语", "5a309d2f-bd77-40ea-2407-86d2cb46c1c7", 3, 40, 9, set()),
    "geography": ("地理", "6c51008a-0590-4f88-952f-e3b5fc635111", 6, 44, 5, {5, 29}),
    "civics": ("道德与法治", "f5c8772a-7d8d-446e-8c34-d8ad92d79dac", 9, 42, 7, {1, 29}),
}


def validate_book(tag, book):
    subject, uid, grade, count, offset, inferred = BOOKS[tag]
    require(book["subject"] == subject and book["book"] == uid, tag)
    require(len(book["placements"]) == count, tag)
    chapters = set()
    for number, page in enumerate(book["placements"], 1):
        entry = page["entry"]
        require(page["printed"] == number and page["leaf"] == number + offset, page["topic"])
        require(page["inferred"] is (number in inferred), page["topic"])
        require(entry["grade"] == grade and entry["band"] == ("小学" if grade == 3 else "初中"), tag)
        require("五四学制" in entry["name"] and entry["volume"] == book["volume"], tag)
        require(entry["name"] == book["edition"] and entry["chapter"] not in chapters, tag)
        chapters.add(entry["chapter"])
        require(re.search(rf"第\s*{number}\s*页", entry["location"]), entry["location"])
        require(("印刷第" not in entry["location"]) == (number in inferred), entry["location"])
        require(re.fullmatch("[a-f0-9]{64}", page["sha256"]), tag)
        site = urlsplit(entry["reader"])
        require(site.scheme == "https" and site.hostname == "basic.smartedu.cn"
                and parse_qs(site.query).get("contentId") == [uid], entry["reader"])
        image = urlsplit(entry["reference"])
        require(image.scheme == "https" and re.fullmatch(r"r[123]-ndr\.ykt\.cbern\.com\.cn", image.netloc)
                and f"/{uid}.t/" in image.path and not image.fragment
                and image.path.endswith(f"/transcode/image/{number + offset}.jpg"), entry["reference"])


def check(head):
    base, head = resolve(BASE), resolve(head)
    manifest = json.loads(load(head, INDEX))
    require(manifest.keys() == BOOKS.keys() and files(base) == files(head), INDEX)
    by_file = {}
    for tag, book in manifest.items():
        validate_book(tag, book)
        for page in book["placements"]:
            by_file.setdefault(page["file"], []).append((book["subject"], page))
    topics, edges, new_nodes, new_links = {}, set(), set(), []
    seen, prompts, isolated, all_ids = set(), set(), set(), set()
    counts = Counter()
    for name in sorted(files(head)):
        new = json.loads(load(head, name))
        for t in new["topics"]:
            require(t["id"] not in topics, t["id"])
            topics[t["id"]] = t["subject"], t["grade"]
        for edge in new["links"]:
            pair = edge["prerequisite"], edge["unlocks"]
            require(pair not in edges, pair)
            edges.add(pair)
        for q in new["questions"]:
            require(q["id"] not in all_ids, q["id"])
            all_ids.add(q["id"])
        old = json.loads(load(base, name))
        if name == "content/subjects/math.json":
            for node in new["topics"][len(old["topics"]):]:
                require(node["id"].startswith("math.sh54-6a-") and node["grade"] == 6
                        and node["subject"] == "数学" and node["band"] == "初中", node["id"])
                new_nodes.add(node["id"])
                old["topics"].append(dict(node, editions=[]))
            new_links.extend(new["links"][len(old["links"]):])
            old["links"].extend(new_links)
        for q in old["questions"]:
            if ".supplement-386-" in q["id"]:
                require(not q.get("textbook_only"), q["id"])
                q["textbook_only"] = True
                isolated.add(q["id"])
        index = {t["id"]: t for t in old["topics"]}
        additions = new["questions"][len(old["questions"]):]
        pages = by_file.pop(name, [])
        require(len(additions) == 2 * len(pages), name)
        for i, (subject, page) in enumerate(pages):
            key, entry = page["topic"], page["entry"]
            t = index[key]
            require(t["subject"] == subject and page["title"] == t["title"]
                    and page["canonical_grade"] == t["grade"], key)
            require(not any(all(e.get(k) == entry[k] for k in ("name", "volume", "chapter"))
                            for e in t["editions"]), entry["chapter"])
            t["editions"].append(entry)
            pair = additions[2*i:2*i+2]
            require(entry["diagnostic_questions"] == [q["id"] for q in pair], key)
            for j, q in enumerate(pair):
                require(q["topic"] == key and q["id"].startswith(key + ".r388-")
                        and q["transfer"] is bool(j) and q["type"] == "choice"
                        and q.get("textbook_only", False) is (key not in new_nodes), q["id"])
                require(0 <= q["correct"] < 4 and len(set(q["options"])) == len(q["options"]) == 4
                        and all(v.strip() for v in [*q["options"], q["prompt"], q["feedback"], q["hint"]])
                        and q["prompt"] not in prompts, q["id"])
                prompts.add(q["prompt"])
            counts[subject] += 1
            seen.add(key)
        old["questions"].extend(additions)
        require(old == new, f"Unregistered edit in {name}")
    require(not by_file and len(isolated) == 72 and len(seen) == 148 and len(prompts) == 336, counts)
    require(len(new_nodes) == 3 and new_nodes <= seen and len(new_links) == 6, new_nodes)
    for link in new_links:
        a, b = link["prerequisite"], link["unlocks"]
        require(bool({a, b} & new_nodes) and topics[a][1] < topics[b][1]
                and link["strength"] == "helpful" and link["reason"].strip(), link)
    for key in new_nodes:
        peers = {b if a == key else a for a, b in edges if key in (a, b)}
        require(len(peers) == 2 and len({topics[p][0] for p in peers} & {"地理", "物理"}) == 1
                and any(topics[p][0] == "数学" for p in peers), key)
    graph = analyze(topics, edges)
    require(graph["missing"] == 0 and graph["core"] == 25806, graph)
    return dict(tree=head, activities=counts, distinct_topics=len(seen), new_questions=len(prompts),
                scoped_questions=len(isolated), graph=graph)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    print(json.dumps(check(parser.parse_args().head), ensure_ascii=False, indent=2))
