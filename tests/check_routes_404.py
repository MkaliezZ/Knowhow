"""Audit directed shortcuts from the R403 textbook snapshot."""
import json
import sys
from audit_extended import extended
from check_graph_extension import files, load, require, resolve
from export_graph import practice


def verify(head):
    base = resolve("0ccf8e15156f581dd1f152551d5b63b95278178c")
    head = resolve(head)
    before, old_rows = extended(base)
    after, new_rows = extended(head)
    old = {r["topic"]: r for r in old_rows}
    new = {r["topic"]: r for r in new_rows}
    require(files(base) == files(head) and old.keys() == new.keys(), "Changed catalog")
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
            require(max(old[x]["steps"], old[y]["steps"]) >= 5, e)
            require(new[x]["steps"] == new[y]["steps"] == 1, e)
            added[x, y] = e["reason"]
    cards = practice(head, edges)
    guide = load(head, "content/textbooks/cross-subject-practice-r404.md").decode()
    require(len(added) == len(guide.split("\n## ")) - 1 > 0, "Guide count")
    for (x, y), reason in added.items():
        require((x, y) in cards and f"`{x}` → `{y}`" in guide and reason in guide, x)
    require(all(new[k]["steps"] <= r["steps"] for k, r in old.items()), "Longer path")
    print(json.dumps(dict(head=head, added=len(added), before=before["graph"], after=after["graph"],
                          shorter=sum(new[k]["steps"] < r["steps"] for k, r in old.items()))))


if __name__ == "__main__":
    verify(sys.argv[1] if len(sys.argv) > 1 else "HEAD")
