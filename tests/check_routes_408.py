"""Audit directed shortcuts from the R407 core graph."""
import json
import sys
import re
from audit_extended import extended
from check_graph_extension import files, load, require, resolve
from export_graph import practice, routes
from check_graph_extension import CORE
from audit_core import collect


def verify(head):
    base = resolve("7784a76726844f5bb29d41eeba973a662c96e773")
    head = resolve(head)
    before, old_rows = extended(base)
    after, new_rows = extended(head)
    old = {r["topic"]: r for r in old_rows}
    new = {r["topic"]: r for r in new_rows}
    require(files(base) == files(head) and old.keys() == new.keys(), "Changed catalog")
    def core_paths(tree):
        topics, _, edges, _ = collect(tree)
        result = routes(topics, edges, subjects=CORE)
        require(len(result) == 25822, "Missing core routes")
        return result

    initial, current = core_paths(base), core_paths(head)
    require(initial.keys() == current.keys(), "Changed core population")
    targets = {k for k, path in initial.items() if len(path) > 5}
    require(len(targets) == 532, "Unexpected R407 population")
    require(all(len(current[k]) <= len(p) for k, p in initial.items()), "Longer core route")
    require(sum(len(p) > 5 for p in current.values()) == 414, "Remaining long routes")
    require(sum(len(current[k]) < len(p) for k, p in initial.items()) == 136, "Shorter routes")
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
    guide = load(head, "content/textbooks/cross-subject-practice-r408.md").decode()
    require(len(added) == len(guide.split("\n## ")) - 1 > 0, "Guide count")
    prompts = set()
    require(len(covered) == 118 and {old[k]["subject"] for k in covered} == {"语文", "数学"}, "Coverage")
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
        require(cards[pair]["number"] == number and cards[pair]["file"].endswith("r408.md"), pair)
        answer, sep, _ = details.partition("</summary>")[2].partition(added[pair])
        require(answer.strip() and sep and details.strip().endswith("</details>"), number)
    require(all(new[k]["steps"] <= r["steps"] for k, r in old.items()), "Longer path")
    print(json.dumps(dict(head=head, added=len(added), before=before["graph"], after=after["graph"],
                          shorter=sum(len(current[k]) < len(p) for k, p in initial.items()))))


if __name__ == "__main__":
    verify(sys.argv[1] if len(sys.argv) > 1 else "HEAD")
