"""Verify the graph-only extension from the R369 catalog using two Git trees."""
import argparse
from collections import Counter, defaultdict
from graphlib import TopologicalSorter
import json
import re
import subprocess


CORE = set("英语 数学 语文 物理 化学 生物 历史 地理 道德与法治".split())
BASE = "e6b70b32255b774cecfd352847301b5411377341"


def git(*args):
    return subprocess.check_output(["git", *args])


def require(ok, message):
    if not ok:
        raise ValueError(message)


def resolve(ref):
    return git("rev-parse", "--verify", "--end-of-options", ref + "^{tree}").decode().strip()


def files(ref):
    names = git("ls-tree", "-r", "--name-only", ref, "content/subjects").decode()
    return {"content/curriculum.json"} | {p for p in names.splitlines() if p.endswith(".json")}


def load(ref, name):
    return git("show", ref + ":" + name)


def extend(old, new, name):
    before, after = old.pop("links"), new.pop("links")
    require(old == new, f"Non-link content differs in {name}")
    require(after[:len(before)] == before, f"Old links changed in {name}")
    return after, after[len(before):]


def analyze(topics, edges):
    graph = TopologicalSorter()
    adjacent = defaultdict(set)
    direct = set()
    same = set()
    core = {k for k, (subject, _) in topics.items() if subject in CORE}
    # Walk a same-subject chain in a single direction to or from a core crossing.
    outgoing, incoming = defaultdict(set), defaultdict(set)
    sources, targets = set(), set()
    cross = 0
    for a, b in edges:
        sa, ga = topics[a]
        sb, gb = topics[b]
        require(ga <= gb, f"Grade inversion {a} -> {b}")
        graph.add(b, a)
        adjacent[a].add(b)
        adjacent[b].add(a)
        if sa == sb:
            same.update((a, b))
            outgoing[a].add(b)
            incoming[b].add(a)
        else:
            cross += 1
            direct.update((a, b))
            if a in core and b in core:
                sources.add(a)
                targets.add(b)
    require(len(list(graph.static_order())) == len(topics), "Isolated topic")
    require(core <= same, "Core topic without a same-subject link")

    def walk(start, neighbors):
        seen = set(start)
        stack = list(start)
        while stack:
            for item in neighbors[stack.pop()]:
                if item not in seen:
                    seen.add(item)
                    stack.append(item)
        return seen

    require(len(walk([next(iter(topics))], adjacent)) == len(topics), "Disconnected graph")
    missing = core - walk(sources, incoming) - walk(targets, outgoing)
    return dict(topics=len(topics), links=len(edges), cross=cross, core=len(core),
                direct=len(core & direct), direct_core=len(sources | targets),
                legacy_missing=len(missing - direct), missing=len(missing),
                by_subject=dict(Counter(topics[k][0] for k in missing).most_common()))


def check(base, head):
    base, head = resolve(base), resolve(head)
    names = files(base)
    require(names == files(head), "Subject manifest changed")
    topics, edges, additions = {}, set(), {}
    for name in sorted(names):
        old = json.loads(load(base, name))
        new = json.loads(load(head, name))
        links, extra = extend(old, new, name)
        for row in new["topics"]:
            key = row["id"]
            require(key not in topics, f"Duplicate topic {key}")
            topics[key] = row["subject"], row["grade"]
        for edge in links:
            key = edge["prerequisite"], edge["unlocks"]
            require(key not in edges and edge["reason"].strip(), f"Duplicate or empty edge {key}")
            edges.add(key)
        for edge in extra:
            key = edge["prerequisite"], edge["unlocks"]
            require(edge["strength"] == "helpful", f"Unexpected requirement {key}")
            additions[key] = edge["reason"]
    for a, b in additions:
        sa, sb = topics[a][0], topics[b][0]
        require(sa != sb and {sa, sb} <= CORE, f"Unexpected extension {a} -> {b}")
    guides = git("ls-tree", "-r", "--name-only", head, "content/textbooks").decode()
    audited = set()
    counts = {}
    for name in guides.splitlines():
        match = re.fullmatch(r"content/textbooks/cross-subject-practice-r(\d+)\.md", name)
        if not match or int(match[1]) < 370:
            continue
        cards = load(head, name).decode().split("\n## ")[1:]
        for number, card in enumerate(cards, 1):
            pairs = re.findall(r"`([^`\n]+)` → `([^`\n]+)`", card)
            require(len(pairs) == 1 and pairs[0] not in audited, f"Bad reference in {name} #{number}")
            key = pairs[0]
            require(key in additions and additions[key] in card, f"Reason mismatch {key}")
            require(card.startswith(f"{number}. ") and card.count("<details>") == 1
                    and card.count("</details>") == 1, f"Broken exercise in {name} #{number}")
            question, answer = card.split("<details>")
            prompt = question.partition("\n\n")[2].strip()
            answer_text = answer.partition("</summary>")[2].split(additions[key], 1)[0].strip()
            require(prompt and answer_text, f"Missing prompt or answer in {name} #{number}")
            audited.add(key)
        counts[match[1]] = len(cards)
    require(audited == additions.keys() and audited, "Missing or extra exercise references")
    before = analyze(topics, edges - additions.keys())
    after = analyze(topics, edges)
    require(after["missing"] <= before["missing"], "New core path gaps")
    require(before["links"] == 69444 and before["topics"] == 41811, "Expected R369 baseline")
    return dict(base_tree=base, head_tree=head, before=before, after=after,
                exercises=counts, added=len(additions))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default=BASE)
    parser.add_argument("--head", default="HEAD")
    args = parser.parse_args()
    print(json.dumps(check(args.base, args.head), ensure_ascii=False, indent=2))
