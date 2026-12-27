"""R773: select two printed readings and a companion dataset, then resume across restart."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page
from r761_placements import R773_BOOKS, R773_DATA, before_r773


HERE = ROOT / "handoff/R773"
# The append position also equals the number of pre-existing editions in R772.
# Pin their order and all fields, including earlier reading pairs and the unpaged originals.
DETAILS = {
    "V069": (4, 10, "必修3 政治与法治 · 内容要求 1.2", 18,
             "2dd466873a5ce2821d8cdb403466ea3184c7adb1d7734d8a4c62723fa33bb70e"),
    "V078": (5, 12, "选修1 财经与生活 · 内容要求 3.3", 34,
             "133da22682baf6a1dfa3205dad4a89b6e3e9ff73d62ff68336b8b9e59808e715"),
    "V055": (12, 12, "高中选修4 · 环境保护 · 4.6", 21,
             "6b6d568e5522ec13c316808eea5e78e62ef4cc50c5d21b7e5e54e840d1057a1f"),
}


def records():
    prior, pages, other, remaining = partition_books("R773", read(HERE.parent / "R771/remaining.json"))
    if (len(remaining) != 151 or len({r["topic"] for r in remaining}) != 143
            or len({(r["subject"], r["edition"], r["volume"]) for r in remaining}) != 82):
        raise ValueError("Unexpected R773 outstanding placements")
    data, = read(HERE / "data.json")
    name, volume = R773_BOOKS["V078"]
    books = dict(prior, V078=dict(prior["V078"], edition=name, volume=volume))
    printed = {"V069": 16, "V078": 45}
    cases, bank = page_records(pages + other, books, printed, {"思想政治": "politics"}, set(), 2)
    documents = {"V069": read(HERE / "charter.json")["document"], "V078": read(HERE / "ias.json")["eu"]}
    for stem, rows in (("politics", pages + other), ("geography", [data])):
        standard = f"moe-senior-{stem}-2025"
        rules = read(ROOT / f"content/standards/{stem}.json")[standard]
        pack = read(ROOT / f"content/subjects/{stem}.json")
        topics = {t["id"]: t for t in pack["topics"]}
        added = [q for q in pack["questions"] if ".r773-" in q["id"]]
        links = Counter(q for t in topics.values() for b in t["editions"]
                        for q in b.get("diagnostic_questions", []) if ".r773-" in q)
        mapped = Counter(q for rule in rules for q in rule["questions"] if ".r773-" in q)
        ids = {qid for r in rows for qid in r["questions"]}
        if (len(added) != 2 * len(rows) or len(ids) != len(added) or {q["id"] for q in added} != ids
                or not links == mapped == Counter(ids)):
            raise ValueError(f"{stem}: unexpected R773 questions")
        for row in rows:
            code = row["id"]
            index, grade, section, page, expected = DETAILS[code]
            gap = prior[code]
            topic = topics[gap["topic"]]
            earlier = before_r773(code, topic)
            encoded = json.dumps(earlier, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()
            if (len(earlier) != index or earlier != topic["editions"][:index]
                    or sha256(encoded).hexdigest() != expected):
                raise ValueError(f"{code}: original registrations or question links changed")
            if code == "V078" and before_r773("V096", topic) != earlier:
                raise ValueError("V078: preserve the earlier grade-10 lesson for this topic")
            pair = [f"{topic['id']}.r773-{code.lower()}-{mode}" for mode in ("basic", "transfer")]
            article, = [b for b in earlier if b["reference"] == gap["reference"]]
            if (has_page(article) or (article["name"], article["volume"]) != (gap["edition"], gap["volume"])
                    or topic["subject"] != row["subject"] or topic["title"] != row["title"]
                    or (row["grade"], row["end_grade"], row["topic_grade"], topic["grade"]) != (grade,) * 4
                    or row["index"] != index or row["questions"] != pair or row["new"] is not True):
                raise ValueError(f"{code}: wrong original, title, grade, index or question pair")
            rule, = [s for s in rules if s["section"] == section]
            if (topic["source"] != standard or (row["standard"], row["section"]) != (standard, section)
                    or rule["printed_pages"] != [page] or not rule["reference"].endswith(f"#page={page + 3}")
                    or topic["id"] not in rule["topics"] or any(rule["questions"].count(k) != 1 for k in pair)
                    or not any((s["url"], s["printed"], s["pdf"]) == (rule["reference"], page, page + 3)
                               for s in row["standard_sources"])):
                raise ValueError(f"{code}: mismatched curriculum mapping")
            for i, qid in enumerate(pair):
                q, = [q for q in added if q["id"] == qid]
                if (q["topic"] != topic["id"] or q["type"] != "choice" or q["transfer"] is not bool(i)
                        or q.get("textbook_only") is not True or q.get("preview")
                        or type(q["correct"]) is not int or not 0 <= q["correct"] < len(q["options"])
                        or len(set(q["options"])) != len(q["options"])
                        or not all(q[f].strip() for f in ("prompt", "hint", "feedback"))):
                    raise ValueError(f"{qid}: invalid chapter-only choice question")
                bank[qid] = q
            if code == "V055":
                book = topic["editions"][index]
                survey = read(HERE / "survey.json")
                if (gap not in remaining or has_page(book) or row["printed"] is not None or row["leaf"] is not None
                        or row["reference"] != R773_DATA or row["reader"] != gap["reference"]
                        or (survey["topic"], survey["questions"]) != (topic["id"], pair)
                        or survey["counts_as_original_page"] is not False
                        or survey["layers"][0]["reader"] != R773_DATA or survey["article"]["url"] != row["reader"]
                        or not article.get("diagnostic_questions")
                        or set(article["diagnostic_questions"]) & set(pair)):
                    raise ValueError("V055: preserve the article pair and keep the dataset unpaginated")
                cases.append((dict(row, edition=book), grade, grade - 1))
            else:
                source, folio = documents[code], printed[code]
                url = source["url"] + f"#page={folio}"
                if (row["format"] != "PDF" or row["reference"] != url or row["leaf"] != folio
                        or not any((s["url"], s["printed"], s["pdf"], s["sha256"])
                                   == (url, folio, folio, source["sha256"]) for s in row["sources"])):
                    raise ValueError(f"{code}: mismatched PDF or printed page")
    if len(cases) != 3 or len(bank) != 6:
        raise ValueError("Expected three grade-specific sessions and six chapter questions")
    return cases, bank


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("executable", type=Path)
    exercise(parser.parse_args().executable.resolve(), "R773", *records())
