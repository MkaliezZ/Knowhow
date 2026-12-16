"""Audit directed shortcuts from the R404 textbook snapshot."""
import json
import sys
import re
from audit_extended import extended
from check_graph_extension import files, load, require, resolve
from export_graph import practice


def verify(head):
    base = resolve("cf92c2551e7bfa77f47c8dc73e35f53f32d41007")
    head = resolve(head)
    before, old_rows = extended(base)
    after, new_rows = extended(head)
    old = {r["topic"]: r for r in old_rows}
    new = {r["topic"]: r for r in new_rows}
    require(files(base) == files(head) and old.keys() == new.keys(), "Changed catalog")
    targets = {k for k, r in old.items() if r["subject"] == "数学" and r["steps"] >= 5}
    require(len(targets) == 250, "Unexpected R404 population")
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
    guide = load(head, "content/textbooks/cross-subject-practice-r405.md").decode()
    require(len(added) == len(guide.split("\n## ")) - 1 > 0, "Guide count")
    prompts = set()
    require(covered == targets, "Unreviewed math topics")
    for number, block in enumerate(guide.split("\n## ")[1:], 1):
        question, separator, details = block.partition("<details>")
        prompt = question.partition("\n\n")[2].strip()
        require(separator and prompt and prompt not in prompts, number)
        prompts.add(prompt)
        refs = re.findall(r"`([^`\n]+)` → `([^`\n]+)`", details)
        require(len(refs) == 1 and refs[0] in added, number)
        pair = refs[0]
        require(cards[pair]["number"] == number and cards[pair]["file"].endswith("r405.md"), pair)
        answer, sep, _ = details.partition("</summary>")[2].partition(added[pair])
        require(answer.strip() and sep and details.strip().endswith("</details>"), number)
    require(all(new[k]["steps"] <= r["steps"] for k, r in old.items()), "Longer path")
    print(json.dumps(dict(head=head, added=len(added), before=before["graph"], after=after["graph"],
                          shorter=sum(new[k]["steps"] < r["steps"] for k, r in old.items()))))


if __name__ == "__main__":
    verify(sys.argv[1] if len(sys.argv) > 1 else "HEAD")
