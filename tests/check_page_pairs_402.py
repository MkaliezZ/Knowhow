"""Check exact page assignments and ensure old questions and graph stay unchanged."""
import json
import sys
from check_graph_extension import files, load, require, resolve


def verify(head):
    head = resolve(head)
    base = resolve("ab63adf9ae3fc60dc5c185f2860c21655a8bd61b")
    rows = json.loads(load(head, "content/textbooks/page-practice-r402.json"))
    require(files(base) == files(head), "Subject files changed")
    seen = set()
    for name in sorted(files(base)):
        old = load(base, name)
        new = load(head, name)
        selected = [row for row in rows if row["file"] == name]
        if not selected:
            require(old == new, name)
            continue
        data = json.loads(old)
        topics = {t["id"]: t for t in data["topics"]}
        questions = {q["id"]: q for q in data["questions"]}
        for row in selected:
            key = row["id"]
            if "placement" in row:
                require("editions" not in topics[key] and key.startswith("tech."), key)
                topics[key]["editions"] = [row["placement"].copy()]
            entry = topics[key]["editions"][row["index"]]
            book = key, entry["name"], entry["volume"]
            require(book not in seen and not entry.get("diagnostic_questions"), key)
            seen.add(book)
            require(row["reference"] == entry["reference"] and row["why"].strip(), key)
            require(row["chapter"] and entry.get("chapter", row["chapter"]) == row["chapter"], key)
            pair = [questions[q] for q in row["ids"]]
            require([q["transfer"] for q in pair] == [False, True], key)
            require(all(q["topic"] == key and not q.get("preview")
                        and not q.get("textbook_only") for q in pair), key)
            entry.update(chapter=row["chapter"], diagnostic_questions=row["ids"])
        require(data == json.loads(new), name)
    require(len(seen) == len(rows) > 0, "Missing page mappings")
    print(head, len(rows))


if __name__ == "__main__":
    verify(sys.argv[1] if len(sys.argv) > 1 else "HEAD")
