"""Build the concise reader from verified practice pairs and directed learning links."""
import argparse
from collections import Counter, defaultdict
import csv
from io import BytesIO
import json
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PRIOR = HERE.parent / 'R811'
run_path(str(PRIOR / 'pages.py'))
from audit import CORE, CONTENT, check, load, read, render
from build import UI, package, SUBJECTS

# Explicit choices after examining both prompts. Each clause index is zero-based.
PAIRS = {
    'math.dot-product-orthogonality': ('q3', 'q2', 54),
    'math.sequence-arithmetic-difference': ('q1', 'supp-04', 104),
    'math.geometric-sequence-ratio': ('q1', 'pep-a-review-4-4b-transfer', 108),
    'english.silent-e-vowel-pattern': ('q3', 'q2', 14),
    'english.group-conversation-keep-proposal-and-agreement-separate': ('q2', 'q3', 101),
    'english.polite-invitation-decline': ('jijiao7-lower-club-refuse-basic', 'jijiao7-lower-club-refuse-transfer', 143),
    'english.relative-clause-comma-scope': ('q1', 'q4', 69),
    'english.author-purpose-evidence': ('q3', 'q4', 159),
}
NOTES = {
    'english.relative-clause-comma-scope': '题目取自必修一登记，课标条目属选择性必修。此处用于拓展。',
    'english.polite-invitation-decline': '选答可检验措辞判断，实际口语表现须另行观察。',
    'biology.heart-chambers-valves-directed-flow': '这两题侧重心腔位置，不能单独检验对瓣膜作用的理解。',
    'biology.selection-frequency-multi-generation-data': '这两题检查比例变化。解释原因还要比较不同性状个体的繁殖贡献。',
    'biology.plant-carbon-and-oxygen-systems': '这两题侧重碳交换与生产者，氧气净变化要另行判断。',
}
DIRECT = '同条列出两题'


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def clauses(active):
    result = defaultdict(list)
    names = [*SUBJECTS.values(), 'information-technology-senior']
    for stem in names:
        for source, rules in read(CONTENT / 'standards' / (stem + '.json')).items():
            for i, rule in enumerate(rules):
                for tid in active.intersection(rule.get('topics', [])):
                    result[tid].append((source, i, rule['section'], set(rule.get('questions', []))))
    return result


def practice(topics, questions):
    previous = rows(PRIOR / 'practice.csv')
    index = clauses({r['题库入口'] for r in previous})
    tasks, concepts = {}, defaultdict(list)
    table = [list(previous[0]) + ['证据范围', '课标来源', '条款下标', '对应条款', '说明']]
    changed = set()
    for row in previous:
        tid, subject = row['题库入口'], row['学科']
        t = topics[tid]
        check((t['title'], t['grade'], t['subject'], t['band']) ==
              (row['学习任务'], int(row['主年级']), subject, row['学段']), tid)
        check(tid not in tasks, tid)
        concepts[subject + '/' + row['概念']].append(tid)
        rules = index[tid]
        basic, transfer = row['基础题'], row['迁移题']
        if tid in PAIRS:
            check(not any({basic, transfer} <= q for _, _, _, q in rules), tid)
            b, x, preferred = PAIRS[tid]
            basic, transfer = tid + '.' + b, tid + '.' + x
            row.update(基础题=basic, 迁移题=transfer)
            changed.add(tid)
        check(questions[basic] == (tid, False) and questions[transfer] == (tid, True), tid)
        pair = {basic, transfer}
        # Prefer a shared direct citation, then a citation of one question, then a topic only.
        # A general topic match must never count as a question match.
        candidates = sorted(rules, key=lambda r: (
            -len(pair & r[3]), tid in PAIRS and r[1] != PAIRS[tid][2],
            '2020' in r[0], len(r[3]), r[0], r[1]))
        source, idx, section, refs = candidates[0] if candidates else ('', '', '', set())
        if pair <= refs:
            status = DIRECT
        elif all(any(q in r[3] for r in rules) for q in pair):
            status = '两题分属不同条款'
            first, second = (next(r for r in candidates if q in r[3]) for q in (basic, transfer))
            source = ' / '.join([first[0], second[0]])
            idx = f'基础 {first[1]} / 迁移 {second[1]}'
            section = f'基础题 · {first[2]}　迁移题 · {second[2]}'
        elif basic in refs or transfer in refs:
            status = '只列基础题' if basic in refs else '只列迁移题'
        else:
            status = '只列学习任务' if rules else '未见同学段直接登记'
        if subject in CORE:
            check(status == DIRECT, (tid, status))
        if tid in PAIRS:
            check(idx == PAIRS[tid][2], (tid, idx))
        note = NOTES.get(tid, '')
        tasks[tid] = dict(subject=subject, title=t['title'], grade=t['grade'], basic=basic,
                          transfer=transfer, status=status, section=section, note=note)
        table.append([*row.values(), status, source, idx, section, note])
    check(changed == PAIRS.keys() and NOTES.keys() <= tasks.keys(), changed)
    check((len(tasks), len(concepts)) == (486, 215), 'practice coverage')
    check(len({r[k] for r in tasks.values() for k in ('basic', 'transfer')}) == 972, 'question count')
    print(Counter(r['status'] for r in tasks.values()))
    return tasks, concepts, render(table)


def connections(tasks, edges):
    selected = {(e['prerequisite'], e['unlocks']): e for e in edges
                if e['prerequisite'] in tasks and e['unlocks'] in tasks}
    result = []
    for cross, path in [(False, HERE / 'same-subject.csv'), (True, PRIOR / 'cross-practice.csv')]:
        for row in rows(path):
            a, b = row['起点'], row['终点']
            edge = selected.pop((a, b))
            check((tasks[a]['subject'] != tasks[b]['subject']) == cross, (a, b))
            check(edge['strength'] == row['题库强度'] and row['复核依据'].endswith('。'), (a, b))
            if cross:
                check(edge['reason'] == row['现题库说明'], (a, b))
            else:
                check(row['原强度'] in ('required', 'helpful'), (a, b))
                check(edge['reason'] == row['复核依据'], (a, b))
            use = row.get('用途', '必要先修' if edge['strength'] == 'required' else '辅助理解')
            check((use == '必要先修') == (edge['strength'] == 'required'), (a, b))
            result.append({'from': a, 'to': b, 'scope': '跨科' if cross else '同科',
                           'use': use, 'reason': row['复核依据']})
    check(not selected, list(selected))
    check(Counter(r['scope'] for r in result) == {'同科': 289, '跨科': 34}, 'link coverage')
    print(Counter((r['scope'], r['use']) for r in result))
    return result


def outputs():
    topics, questions, edges, _ = load()
    tasks, concepts, table = practice(topics, questions)
    links = connections(tasks, edges)
    # Keep the original registration report separate from the reviewed teaching scope.
    run_path(str(HERE.parent / 'R818/review.py'))['apply_review'](tasks)
    data = dict(concepts=concepts, tasks=tasks, links=links)
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    with ZipFile(PRIOR / 'Knowhow-R811.zip') as z:
        html = z.read('index.html')
    marker = b'</script></body>'
    check(html.count(marker) == 1, 'guide template')
    script = (UI / 'essential-review.js').read_bytes()
    html = html.replace(marker, script + b'\nmountPracticeReview(' + payload.encode() + b');\n' + marker)
    return {HERE / 'Knowhow-R812.zip': package(html), HERE / 'practice.csv': table,
            CONTENT / 'textbooks/essential-links.json': (payload + '\n').encode()}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    for path, content in outputs().items():
        if args.write:
            path.write_bytes(content)
        check(path.read_bytes() == content, path.name)
