"""Audit directed shortcuts from the a mathematics cohort in the core graph."""
import json
import re
from audit_extended import extended
from check_graph_extension import files, load, require, resolve
from export_graph import practice, routes
from check_graph_extension import CORE
from audit_core import collect


def verify(head, parent, wave, grades):
    base = resolve(parent)
    head = resolve(head)
    before, old_rows = extended(base)
    after, new_rows = extended(head)
    old = {r["topic"]: r for r in old_rows}
    new = {r["topic"]: r for r in new_rows}
    require(files(base) == files(head) and old.keys() == new.keys(), "Changed catalog")
    def core_paths(tree):
        topics, _, edges, _ = collect(tree)
        result = routes(topics, edges, subjects=CORE)
        require(set(result) == {k for k, (s, _) in topics.items() if s in CORE}, "Missing core routes")
        return result

    initial, current = core_paths(base), core_paths(head)
    require(initial.keys() == current.keys(), "Changed core population")
    targets = {k for k, path in initial.items() if len(path) > 5}
    wanted = {k for k in targets if old[k]["subject"] == "数学" and old[k]["grade"] in grades}
    require(all(len(current[k]) <= len(p) for k, p in initial.items()), "Longer core route")
    covered = set()
    added = {}
    edges = set()
    for name in sorted(files(head)):
        a, b = load(base, name), load(head, name)
        data = json.loads(b)
        edges.update((e["prerequisite"], e["unlocks"]) for e in data["links"])
        if a == b:
            continue
        parent = json.loads(a)
        links = parent.pop("links")
        updated = data.pop("links")
        require(data == parent and updated[:len(links)] == links, name)
        for e in updated[len(links):]:
            x, y = e["prerequisite"], e["unlocks"]
            require(old[x]["subject"] != old[y]["subject"] and old[x]["grade"] < old[y]["grade"], e)
            require(e["strength"] == "helpful" and (x, y) not in added, e)
            focus = targets & {x, y}
            require(len(focus) == 1 and not focus & covered, e)
            covered.update(focus)
            require(new[x]["steps"] == new[y]["steps"] == 1, e)
            added[x, y] = e["reason"]
    cards = practice(head, edges)
    guide = load(head, f"content/textbooks/cross-subject-practice-r{wave}.md").decode()
    require(len(added) == len(guide.split("\n## ")) - 1 > 0, "Guide count")
    prompts, answers = set(), set()
    require(covered == wanted and {old[k]["grade"] for k in covered} == grades, "Coverage")
    require(all(len(current[k]) == 2 for k in covered), "Missing direct route")
    require(all(x in current and y in current for x, y in added), "Non-core endpoint")
    seen = set()
    for number, block in enumerate(guide.split("\n## ")[1:], 1):
        question, separator, details = block.partition("<details>")
        prompt = question.partition("\n\n")[2].strip()
        require(separator and prompt and prompt not in prompts, number)
        prompts.add(prompt)
        refs = re.findall(r"`([^`\n]+)` → `([^`\n]+)`", details)
        require(len(refs) == 1 and refs[0] in added, number)
        pair = refs[0]
        require(pair not in seen, number)
        seen.add(pair)
        require(cards[pair]["number"] == number and cards[pair]["file"].endswith(f"-r{wave}.md"), pair)
        answer, sep, _ = details.partition("</summary>")[2].partition(added[pair])
        require(answer.strip() not in answers, number)
        answers.add(answer.strip())
        require(answer.strip() and sep and details.strip().endswith("</details>"), number)
    require(all(new[k]["steps"] <= r["steps"] for k, r in old.items()), "Longer path")
    print(json.dumps(dict(head=head, added=len(added), before=before["graph"], after=after["graph"],
                          remaining=sum(len(p) > 5 for p in current.values()),
                          shorter=sum(len(current[k]) < len(p) for k, p in initial.items()))))


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("head", nargs="?", default="HEAD")
    parser.add_argument("--base", default="45cd2b1b55e103df87d68fc98363024c6f0cacd2")
    parser.add_argument("--wave", type=int, default=409)
    parser.add_argument("--grades", type=int, nargs="+", default=[7, 8])
    args = parser.parse_args()
    verify(args.head, args.base, args.wave, set(args.grades))
