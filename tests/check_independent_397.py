"""Audit the independent question pairs and textbook scopes in two Git trees."""
import argparse
from collections import Counter, defaultdict
import json
import unicodedata

from check_graph_extension import CORE, analyze, files, load, require, resolve


BASE = "8ab05c932586d477d6a15f2457f8f8eafe7ec4f4"
EXPECTED = {"英语": 532}


def normalize(text):
    return "".join(unicodedata.normalize("NFKC", text).lower().split()).replace("−", "-")


def check(head):
    base, head = resolve(BASE), resolve(head)
    require(files(base) == files(head), "Changed catalog files")
    topics, edges, additions = {}, set(), defaultdict(list)
    original, scoped = defaultdict(set), defaultdict(set)
    ids, prompts, fresh_prompts = set(), set(), set()
    for filename in sorted(files(base)):
        old = json.loads(load(base, filename))
        new = json.loads(load(head, filename))
        offset = len(old["questions"])
        extra = new["questions"][offset:]
        del new["questions"][offset:]
        require(new == old, f"Existing data changed in {filename}")
        local = {t["id"] for t in old["topics"]}
        for t in old["topics"]:
            require(t["id"] not in topics, t["id"])
            topics[t["id"]] = t["subject"], t["grade"]
        for edge in old["links"]:
            edges.add((edge["prerequisite"], edge["unlocks"]))
        for q in old["questions"]:
            require(q["id"] not in ids, q["id"])
            ids.add(q["id"])
            prompts.add(normalize(q["prompt"]))
            pool = scoped if q.get("textbook_only") else original
            pool[q["topic"]].add(bool(q.get("transfer")))
        for q in extra:
            tid = q["topic"]
            require(tid in local and q["id"].startswith(tid + ".r397-"), q["id"])
            require(q["id"] not in ids and q["type"] == "choice" and not q.get("textbook_only"), q["id"])
            ids.add(q["id"])
            require(type(q["transfer"]) is bool and type(q["correct"]) is int, tid)
            require(len(q["options"]) == 4 and 0 <= q["correct"] < 4, tid)
            choices = {normalize(v) for v in q["options"]}
            require(len(choices) == 4 and "" not in choices, tid)
            require(all(normalize(q[k]) for k in ("prompt", "hint", "feedback")), tid)
            prompt = normalize(q["prompt"])
            require(prompt not in fresh_prompts, q["id"])
            fresh_prompts.add(prompt)
            additions[tid].append(q["transfer"])
    require(not fresh_prompts.intersection(prompts), "Reused a previous question")
    core = {tid for tid, (name, _) in topics.items() if name in CORE}
    missing = {tid for tid in core if original[tid] != {False, True}}
    for tid, flags in additions.items():
        require(tid in missing and not original[tid] and scoped[tid] == {False, True}, tid)
        require(flags == [False, True], tid)
    counts = Counter(topics[t][0] for t in additions)
    require(counts == EXPECTED, counts)
    graph = analyze(topics, edges)
    require(graph["missing"] == 0, graph)
    left = missing.difference(additions)
    require(not left and len(core) == 25822, "Expected both modes for all registered core topics")
    return dict(tree=head, before=len(missing), remaining=len(left), added=counts,
                pending=Counter(topics[t][0] for t in left), questions=len(fresh_prompts), graph=graph)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    print(json.dumps(check(parser.parse_args().head), ensure_ascii=False, indent=2))
