"""Check the four R393 previews, the inherited practice pools and the graph."""
import argparse
import unicodedata
from collections import Counter
import json
import re
from urllib.parse import parse_qs, urlsplit

from check_graph_extension import analyze, files, load, require, resolve

BASE = "3542bcb88f1f38266d2932a6bfd770d9c56e6f25"
INDEX = "content/textbooks/five-four-r393.json"
BOOKS = {
    # Subject, catalog ID, grade, last page, cover offset, inferred page numbers
    "english": ("英语", "65ab4fe2-acb4-4001-b510-4e5e15022987", 4, 41, 8, set()),
    "geography": ("地理", "5af3920e-d1b0-74ce-9b02-46edfe8586a5", 7, 42, 4, {4, 6, 22, 24, 12}),
    "civics8": ("道德与法治", "87605985-2343-4f12-b4bc-c51a17dff568", 8, 42, 7, {1, 21}),
    "civics9": ("道德与法治", "a6342782-d271-4dea-851f-f7c11b0d20ac", 9, 44, 5, {1, 27}),
}


def normalize_option(text):
    """Match catalog::normalize_answer before publishing choice questions."""
    return "".join(unicodedata.normalize("NFKC", text).lower().split()).replace("−", "-")


def validate_book(tag, book):
    subject, uid, grade, count, offset, inferred = BOOKS[tag]
    require(book["subject"] == subject and book["book"] == uid, tag)
    require(len(book["placements"]) == count, tag)
    chapters = set()
    for number, page in enumerate(book["placements"], 4 if tag == "geography" else 1):
        entry = page["entry"]
        require(page["printed"] == number and page["leaf"] == number + offset, page["topic"])
        require(page["inferred"] is (number in inferred), page["topic"])
        require(entry["grade"] == grade and entry["band"] == ("小学" if grade == 4 else "初中"), tag)
        require("五四学制" in entry["name"] and entry["volume"] == book["volume"], tag)
        require(entry["name"] == book["edition"] and entry["chapter"] not in chapters, tag)
        chapters.add(entry["chapter"])
        require(re.search(rf"第\s*{number}\s*页", entry["location"]), entry["location"])
        require(bool(re.search("无页脚|未印页码", entry["location"])) == (number in inferred), entry["location"])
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
        if name == "content/subjects/civics.json":
            for node in new["topics"][len(old["topics"]):]:
                require(node["id"].startswith("civics.pep54-9b-") and node["grade"] == 9
                        and node["subject"] == "道德与法治" and node["band"] == "初中", node["id"])
                new_nodes.add(node["id"])
                old["topics"].append(dict(node, editions=[]))
            new_links.extend(new["links"][len(old["links"]):])
            old["links"].extend(new_links)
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
                require(q["topic"] == key and q["id"].startswith(key + ".r393-")
                        and q["transfer"] is bool(j) and q["type"] == "choice"
                        and q.get("textbook_only", False) is (key not in new_nodes), q["id"])
                require(0 <= q["correct"] < 4 and len({normalize_option(v) for v in q["options"]}) == len(q["options"]) == 4
                        and all(normalize_option(v) for v in [*q["options"], q["prompt"], q["feedback"], q["hint"]])
                        and q["prompt"] not in prompts, q["id"])
                if q.get("textbook_only"):
                    isolated.add(q["id"])
                prompts.add(q["prompt"])
            counts[subject] += 1
            seen.add(key)
        old["questions"].extend(additions)
        require(old == new, f"Unregistered edit in {name}")
    require(not by_file and len(isolated) == 330 and len(seen) == 146 and len(prompts) == 338, counts)
    require(len(new_nodes) == 4 and new_nodes <= seen and len(new_links) == 8, new_nodes)
    for link in new_links:
        a, b = link["prerequisite"], link["unlocks"]
        require(bool({a, b} & new_nodes) and topics[a][1] < topics[b][1]
                and link["strength"] == "helpful" and link["reason"].strip(), link)
    for key in new_nodes:
        peers = {b if a == key else a for a, b in edges if key in (a, b)}
        require(len(peers) == 2 and len({topics[p][0] for p in peers} & {"英语", "地理", "历史"}) == 1
                and any(topics[p][0] == "道德与法治" for p in peers), key)
    graph = analyze(topics, edges)
    require(graph["missing"] == 0 and graph["core"] == 25822, graph)
    return dict(tree=head, activities=counts, distinct_topics=len(seen), new_questions=len(prompts),
                scoped_questions=len(isolated), graph=graph)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    print(json.dumps(check(parser.parse_args().head), ensure_ascii=False, indent=2))
