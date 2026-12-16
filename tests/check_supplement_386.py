"""Verify R386 against its parent, without counting original work as printed-page practice."""
import argparse
from collections import Counter
import json
import re

from check_graph_extension import files, git, load, require, resolve


BASE = "ca3799d7d5dc4dcbb2124ad1b4cded39a0aece11"
GUIDE = "content/textbooks/supplement-386.md"


def check(head):
    base, head = resolve(BASE), resolve(head)
    names = files(base)
    require(names == files(head), "Subject manifest changed")
    guide = load(head, GUIDE).decode()
    sections = re.split(r"(?m)^## (\d{2}) ", guide)[1:]
    cards = dict(zip(sections[::2], sections[1::2]))
    require(len(sections) == 72 and len(cards) == 36, "Expected 36 numbered exercises")
    ids, topics, scopes, prompts = set(), set(), set(), set()
    counts = Counter()
    changed = git("diff", "--name-only", base, head, "--", "content").decode().splitlines()
    require(set(changed) <= names | {GUIDE}, "Unrelated changes in content")
    for name in sorted(names.intersection(changed)):
        old = json.loads(load(base, name))
        new = json.loads(load(head, name))
        offset = len(old["questions"])
        added = new["questions"][offset:]
        del new["questions"][offset:]
        questions = {q["id"]: q for q in added}
        require(len(questions) == len(added), f"Repeated question ID in {name}")
        for prev, topic in zip(old["topics"], new["topics"], strict=True):
            key = topic["id"]
            n = len(prev["editions"])
            for scope in topic["editions"][n:]:
                placement = (key, scope["name"], scope["volume"])
                matches = [e for e in prev["editions"]
                           if (e["name"], e["volume"]) == placement[1:]]
                require(matches and not any(e.get("diagnostic_questions") for e in matches),
                        f"Already covered or unknown placement {placement}")
                require(placement not in scopes, f"Repeated scope {placement}")
                scopes.add(placement)
                require(not scope.get("reference") and not scope.get("reader")
                        and "原创拓展" in scope["chapter"], f"Source attribution {key}")
                require(any(e.get("grade", prev["grade"]) == scope["grade"]
                            and scope["unit"] == e["unit"] + " · 原创拓展" for e in matches),
                        f"Wrong grade or unit {key}")
                basic, transfer = scope["diagnostic_questions"]
                number = re.fullmatch(re.escape(key) + r"\.supplement-386-(\d\d)-basic", basic)
                require(number and transfer == basic.removesuffix("basic") + "transfer", key)
                card = cards.pop(number[1])
                require(scope["chapter"] in card and "同科关联" in card and "跨科路径" in card, key)
                for qid, mode in [(basic, False), (transfer, True)]:
                    q = questions.pop(qid)
                    require(qid not in ids and q["prompt"] not in prompts, f"Duplicate {qid}")
                    require(q["topic"] == key and q["transfer"] is mode and q["type"] == "choice", qid)
                    require(len(set(q["options"])) == len(q["options"]) == 3, qid)
                    answer = "答案 " + "ABC"[q["correct"]] + "。" + q["feedback"]
                    options = [f"- {label}. {text}" for label, text in zip("ABC", q["options"])]
                    require(all(text and text in card for text in [q["prompt"], q["hint"], answer, *options]),
                            f"Guide mismatch {qid}")
                    ids.add(qid)
                    prompts.add(q["prompt"])
                topics.add(key)
                counts[topic["subject"]] += 1
            del topic["editions"][n:]
        require(not questions and old == new, f"Unpaired questions or baseline changes in {name}")
    require(not cards and len(ids) == 72 and len(topics) == 33, "Incomplete pairs")
    require(counts == {"英语": 13, "数学": 1, "生物": 22}, "Unexpected subject counts")
    return dict(tree=head, scopes=len(scopes), topics=len(topics), questions=len(ids), subjects=counts)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--head", default="HEAD")
    print(json.dumps(check(parser.parse_args().head), ensure_ascii=False, indent=2))
