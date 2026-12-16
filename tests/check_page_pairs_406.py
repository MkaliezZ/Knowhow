"""Check exact page assignments and ensure old questions and graph stay unchanged."""
import json
import sys
from check_graph_extension import files, load, require, resolve


def verify(head):
    head = resolve(head)
    base = resolve("fd1dfd0253a277209456e3e97489ff4b21cb9912")
    rows = json.loads(load(head, "content/textbooks/page-practice-r406.json"))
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
            require("placement" in row and row["evidence"].strip(), key)
            require("editions" not in topics[key] and row["index"] == 0, key)
            topics[key]["editions"] = [row["placement"].copy()]
            entry = topics[key]["editions"][row["index"]]
            require(entry.get("reader") and entry.get("location") and entry.get("chapter"), key)
            if topics[key]["subject"] == "艺术":
                require(entry["grade"] >= topics[key]["grade"], key)
            if "grade_range" in entry:
                lo, hi = entry["grade_range"]
                require(lo <= topics[key]["grade"] <= hi, key)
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
