"""Verify the R400 catalog delta against its parent snapshot."""
import argparse
from collections import Counter
import json
import re
import unicodedata

from audit_extended import extended
from check_graph_extension import files, load, require, resolve


BASE = "f36abb7b26fa88ef35938ee81ed96dfbe0eadfd4"


def norm(value):
    return "".join(unicodedata.normalize("NFKC", value).lower().split()).replace("−", "-")


def check(head):
    head = resolve(head)
    before, old = extended(BASE)
    after, new = extended(head)
    gaps = {r["topic"] for r in old if not r["path"]}
    ordinary = {r["topic"] for r in old if not r["basic"] and not r["transfer"]}
    require(len(gaps) == 188 and len(ordinary) == 24, "Unexpected baseline")
    require(files(BASE) == files(head), "Catalog files differ")
    edges, modes, ids, prompts, added = {}, Counter(), set(), set(), set()
    for name in sorted(files(BASE)):
        original = json.loads(load(BASE, name))
        data = json.loads(load(head, name))
        n, m = len(original["questions"]), len(original["links"])
        questions, links = data["questions"][n:], data["links"][m:]
        del data["questions"][n:], data["links"][m:]
        require(original == data, f"Pre-existing material changed in {name}")
        for q in original["questions"]:
            ids.add(q["id"])
            prompts.add(norm(q["prompt"]))
        for q in questions:
            tid = q["topic"]
            require(tid in ordinary and not q.get("textbook_only"), tid)
            require(q["id"].startswith(tid + ".r400-") and q["id"] not in ids, q["id"])
            ids.add(q["id"])
            prompt = norm(q["prompt"])
            require(prompt and prompt not in added and q["hint"].strip() and q["feedback"].strip(), tid)
            added.add(prompt)
            options = {norm(o) for o in q["options"]}
            require(q["type"] == "choice" and len(q["options"]) == len(options) == 4 and "" not in options, tid)
            require(type(q["correct"]) is int and 0 <= q["correct"] < 4, tid)
            modes[tid, q["transfer"]] += 1
        for edge in links:
            key = (edge["prerequisite"], edge["unlocks"])
            require(edge["strength"] == "helpful" and key not in edges, key)
            edges[key] = edge["reason"]
    require(not added & prompts and len(added) == 48, "Prompt reuse or count mismatch")
    require(modes == Counter((t, m) for t in ordinary for m in (True, False)), "Pair mismatch")
    index = {r["topic"]: r for r in new}
    used = Counter()
    guide = load(head, "content/textbooks/cross-subject-practice-r400.md").decode()
    cards = guide.split("\n## ")[1:]
    require(len(cards) == len(edges) == len(gaps), "Guide length mismatch")
    for num, card in enumerate(cards, 1):
        pairs = re.findall(r"`([^`\n]+)` → `([^`\n]+)`", card)
        require(len(pairs) == 1 and pairs[0] in edges, num)
        a, b = pairs[0]
        require(index[a]["subject"] != index[b]["subject"] and index[a]["grade"] < index[b]["grade"], num)
        require(card.startswith(f"{num}. ") and card.count("<details>") == 1 and "</details>" in card, num)
        why = edges.pop((a, b))
        require(why in card and card.partition("</summary>")[2].partition(why)[0].strip(), num)
        used.update(gaps & {a, b})
    require(used == Counter(gaps) and not edges, "Each previously missing endpoint must occur once")
    require(all(index[k]["steps"] == 1 for k in gaps), "Missing direct route")
    require(all(after["extended"][k] == 0 for k in ("missing_path", "missing_pair", "missing_same")), "Gap")
    return dict(head=head, before=before["extended"], after=after["extended"],
                cards=len(cards), questions=len(added), graph=after["graph"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    print(json.dumps(check(parser.parse_args().head), ensure_ascii=False, indent=2))
