"""Rebuild or check the self-contained R745 science teacher table."""
import argparse
import json
from html import escape
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUTPUT = HERE / "index.html"


def load(path):
    return json.loads(path.read_bytes())


def link(url, label):
    assert url.startswith("https://"), url
    return f'<a href="{escape(url)}" target="_blank" rel="noopener noreferrer">{escape(label)}</a>'


def figure(data):
    """Render only the four mark types used by the three bank figures."""
    parts = [f'<svg viewBox="0 0 {data["width"]} {data["height"]}" role="img" '
             f'aria-label="{escape(data["caption"])}" xmlns="http://www.w3.org/2000/svg">']
    for mark in data["marks"]:
        kind = mark["type"]
        if kind in ("line", "rectangle"):
            x, y = mark["from"]
            x2, y2 = mark["to"]
            if kind == "line":
                parts.append(f'<path d="M{x} {y}L{x2} {y2}"/>')
            else:
                parts.append(f'<rect x="{x}" y="{y}" width="{x2-x}" height="{y2-y}"/>')
        elif kind in ("dot", "label"):
            x, y = mark["at"]
            if kind == "dot":
                parts.append(f'<circle cx="{x}" cy="{y}" r="3"/>')
            else:
                parts.append(f'<text x="{x}" y="{y}">{escape(mark["text"])}</text>')
        else:
            raise ValueError(f"Unknown figure mark: {kind}")
    return "".join(parts) + "</svg>"


def question(q):
    label = "迁移题" if q["transfer"] else "基础题"
    assert q["type"] == "choice" and 0 <= q["correct"] < len(q["options"])
    options = "".join(f"<li>{escape(s)}</li>" for s in q["options"])
    image = figure(q["figure"]) if "figure" in q else ""
    answer = chr(65 + q["correct"])
    return f'''<section><h3>{label}</h3><code>{escape(q["id"])}</code>
<p>{escape(q["prompt"])}</p>{image}<ol type="A">{options}</ol>
<p class="answer"><b>答案 {answer}</b>　{escape(q["feedback"])}</p></section>'''


def restore_r745(topics, standards, selections):
    """Undo the verified changes to the original 31 pairs in reverse release order."""
    changes = HERE.parents[1] / "R747"
    old = {r["id"]: r for r in selections}
    # R760 also registered the existing V159 pair on the learning-plan goal.
    # Remove just those two references before reversing its R747 registration.
    plan, = [r for r in load(HERE.parents[1] / "R760/reuse.json") if r["id"] == "V159"]
    entry = old["V159"]
    if (plan["topic"] != entry["topic"] or plan["questions"] != entry["edition"]["diagnostic_questions"]
            or plan["section"] != "第二学段 · 印刷第12页 · 学段目标：探究实践（5）"):
        raise ValueError("V159: unexpected R760 learning-plan mapping")
    goal, = [c for c in standards["moe-science-2025"] if c["section"] == plan["section"]]
    if plan["topic"] not in goal["topics"] or any(goal["questions"].count(q) != 1 for q in plan["questions"]):
        raise ValueError("V159: missing or repeated R760 question references")
    for q in plan["questions"]:
        goal["questions"].remove(q)
    for edit in load(changes / "placements.json"):
        row = old[edit["id"]]
        original = row["edition"]
        assert edit["topic"] == row["topic"] and edit["questions"] == original["diagnostic_questions"]
        assert all(original[k] == v for k, v in edit["before"].items())
        current = {**original, **edit["after"]}
        books = topics[row["topic"]]["editions"]
        assert books.count(current) == 1, edit["id"]
        books[books.index(current)] = original
    for edit in load(changes / "mappings.json"):
        row = old[edit["id"]]
        assert row["section"] is None and row["topic"] == edit["topic"]
        assert row["edition"]["diagnostic_questions"] == edit["questions"]
        clause, = [c for c in standards[edit["standard"]] if c["section"] == edit["section"]]
        assert edit["topic"] in clause["topics"] and edit["add"]
        for q in edit["add"]:
            assert clause["questions"].count(q) == 1 and q in edit["questions"]
            clause["questions"].remove(q)
        assert edit["already"] == [q for q in edit["questions"] if q in clause["questions"]]


def render():
    data = load(ROOT / "content/subjects/science.json")
    topics = {t["id"]: t for t in data["topics"]}
    restore = run_path(str(ROOT / "tests/r761_placements.py"))["before_r792_bank"]
    questions = restore({q["id"]: q for q in data["questions"]})
    standards = load(ROOT / "content/standards/science.json")
    original = {r["id"]: r for r in load(HERE.parent.parent / "R740/remaining.json")}
    selections = load(HERE / "alternates.json")
    assert [r["id"] for r in selections] == [f"V{i}" for i in range(147, 178)]
    restore_r745(topics, standards, selections)
    rows, figures, missing, used = [], [], [], set()
    same_grade = 0
    for row in selections:
        code, topic, book = row["id"], row["topic"], row["edition"]
        old, t = original[code], topics[topic]
        assert old["topic"] == topic and old["status"] == "仅课标对照", code
        entry, = [b for b in t["editions"]
                  if b["name"] == old["edition"] and b["volume"] == old["volume"]]
        assert book in t["editions"] and book["name"] != entry["name"], code
        ids = book["diagnostic_questions"]
        pair = [questions[i] for i in ids]
        assert [q["transfer"] for q in pair] == [False, True], code
        assert all(q["topic"] == topic for q in pair) and not used.intersection(ids), code
        used.update(ids)
        figures.extend(code for q in pair if "figure" in q)
        same_grade += book["grade"] == t["grade"]

        shared = {(key, c["section"]): c for key, clauses in standards.items() for c in clauses
                  if topic in c["topics"] and set(ids).issubset(c["questions"])}
        key, section = row["standard"], row["section"]
        if shared:
            clause = shared[key, section]
            state = "yes"
            status = (f'<b>共同登记</b> {link(clause["reference"], section)}'
                      f'<small>{escape(key)}</small>')
            detail = f'<p><strong>共同条款对应目标</strong>　{escape(clause["outcome"])}</p>'
        else:
            assert key is None and section is None, code
            missing.append(code)
            state = "no"
            status = '<b class="no">未共同登记</b><small>未查到同时列出这对题号的同点条款。</small>'
            detail = ""
        source = link(old["reference"], "原课标对照")
        title = escape(t["title"])
        rows.append(f'''<tbody id="{code}" data-year="{book["grade"]}" data-shared="{state}">
<tr><th scope="row"><a href="#{code}">{code}</a>　{title}
<small>主年级 {t["grade"]}　·　教材年级 {book["grade"]}</small>
<small>{source} · 登记年级 {entry["grade"]}</small></th>
<td><strong>{escape(book["volume"])}</strong>　{escape(book["name"])}
<small>{escape(book["chapter"])}</small>{link(book["reference"], "教材原页")}　{link(book["reader"], "整册入口")}
<small>{escape(book["location"])}</small></td>
<td>{status}</td></tr>
<tr><td colspan="3"><details><summary>题号、题目与答案　<span>{escape(row["grade_note"])}</span></summary>
{detail}<div class="pair">{question(pair[0])}{question(pair[1])}</div></details></td></tr></tbody>''')
    assert same_grade == 23 and len(used) == 62
    assert missing == ["V153", "V159", "V162", "V164", "V166", "V172"], missing
    assert figures == ["V151", "V158", "V170"], figures
    template = (HERE / "table.html.in").read_text(encoding="utf-8")
    assert template.count("<!--ROWS-->") == 1
    return template.replace("<!--ROWS-->", "\n".join(rows))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="write index.html after validation")
    args = parser.parse_args()
    page = render()
    if args.write:
        OUTPUT.write_bytes(page.encode("utf-8"))
    elif OUTPUT.read_bytes() != page.encode("utf-8"):
        raise SystemExit("index.html differs from the validated bank. Review the inputs and run --write.")
    print("R745 science: 31 pairs, 62 questions, 25 shared clauses, 3 figures verified.")
