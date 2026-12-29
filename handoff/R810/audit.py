"""Reproduce the catalog checks behind the concise edition. No external services."""
import argparse
from collections import Counter, defaultdict, deque
import csv
from io import StringIO
import json
from pathlib import Path
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CONTENT = ROOT / 'content'
CORE = {'数学': 'math', '英语': 'english'}


def read(file):
    return json.loads(file.read_bytes())


def check(test, detail):
    if not test:
        raise ValueError(detail)


def normalized(s):
    return ''.join(c for c in unicodedata.normalize('NFKC', s).lower() if c.isalnum())


def load():
    topics, questions, links, modes = {}, {}, [], defaultdict(set)
    files = [CONTENT / 'curriculum.json'] + sorted((CONTENT / 'subjects').glob('*.json'))
    for path in files:
        data = read(path)
        for t in data['topics']:
            check(t['id'] not in topics, t['id'])
            topics[t['id']] = t
        links.extend(data['links'])
        for q in data['questions']:
            if q.get('preview'):
                continue
            check(q['id'] not in questions, q['id'])
            questions[q['id']] = (q['topic'], q.get('transfer', False))
            modes[q['topic']].add(q.get('transfer', False))
    check(modes.keys() <= topics.keys(), 'unknown question topic')
    for k, t in topics.items():
        check(modes.get(k) == {True, False} or (t['subject'] == '学前发展与幼小衔接' and t.get('observations')), k)
    return topics, questions, links, modes


def graph(topics, links, modes):
    seen, forward, incoming = set(), defaultdict(list), Counter()
    groups, reasons = defaultdict(Counter), Counter()
    for link in links:
        a, b = link['prerequisite'], link['unlocks']
        check(a in topics and b in topics and a != b and (a, b) not in seen, (a, b))
        seen.add((a, b))
        incoming[b] += 1
        forward[a].append(b)
        p, q, kind = topics[a], topics[b], link['strength']
        reason = normalized(link['reason'])
        check(reason and kind in ('required', 'helpful'), link)
        reasons[reason] += 1
        both = all(modes.get(key) == {True, False} for key in (a, b))
        check(both or kind == 'helpful', link)
        key = (p['subject'], q['subject'], kind)
        row = groups[key]
        row['count'] += 1
        row['backwards'] += p['grade'] > q['grade']
        row['both'] += both
    queue = deque(t for t in topics if not incoming[t])
    number = 0
    while queue:
        k = queue.popleft()
        number += 1
        for b in forward[k]:
            incoming[b] -= 1
            if not incoming[b]:
                queue.append(b)
    check(number == len(topics), 'cycle')
    for link in links:
        p, q = (topics[link[k]] for k in ('prerequisite','unlocks'))
        key = (p['subject'], q['subject'], link['strength'])
        groups[key]['reused'] += reasons[normalized(link['reason'])] > 1
    return groups


def check_review(topics, links):
    by_pair = {(edge['prerequisite'], edge['unlocks']): edge for edge in links}
    required = {(a,b) for (a,b),edge in by_pair.items()
                if topics[a]['subject'] != topics[b]['subject'] and edge['strength'] == 'required'}
    with (HERE / 'cross-review.csv').open(encoding='utf-8-sig', newline='') as f:
        rows = list(csv.DictReader(f))
    seen, kept, changes = set(), set(), Counter()
    for row in rows:
        a,b = key = row['起点'],row['终点']
        old,new = row['原关系'],row['现关系']
        check(key not in seen and topics[a]['subject'] != topics[b]['subject'], key)
        check(by_pair[key]['strength'] == new and row['复核依据'].strip().endswith('。'), key)
        if old != new:
            check(by_pair[key]['reason'] == row['复核依据'], key)
        seen.add(key)
        changes[old,new] += 1
        if new == 'required':
            kept.add(key)
    check(kept == required, kept ^ required)
    check(changes == {('required','required'):168, ('required','helpful'):12,
                      ('helpful','required'):1}, changes)


def subjects(topics, questions):
    by_grade = defaultdict(Counter)
    direct, listed = defaultdict(set), defaultdict(set)
    for subject, stem in CORE.items():
        for source, clauses in read(CONTENT / 'standards' / (stem + '.json')).items():
            for i, clause in enumerate(clauses):
                for tid in clause.get('topics', []):
                    check(topics[tid]['subject'] == subject, (source, i, tid))
                    listed[tid].add((source, i))
                for qid in clause.get('questions', []):
                    tid, transfer = questions[qid]
                    check(topics[tid]['subject'] == subject, (source, i, qid))
                    direct[tid].add((source, i, transfer))
    titles, goals = set(), set()
    for tid, t in topics.items():
        subject = t['subject']
        if subject not in CORE:
            continue
        g = t['grade']
        junior6 = g == 6 and t['band'] == '初中' and any(
            e.get('grade') == 6 and e.get('band') == '初中' and '五四学制' in e['name']
            for e in t['editions'])
        check(1 <= g <= 12 and (junior6 or t['band'] ==
              ('小学' if g <= 6 else '初中' if g <= 9 else '高中')), tid)
        for key, seen in [('goal', goals), ('title', titles)]:
            value = subject, normalized(t[key])
            check(value[1] and value not in seen, tid)
            seen.add(value)
        c = by_grade[subject, g]
        c['topics'] += 1
        c['listed'] += bool(listed[tid])
        c['direct'] += bool(direct[tid])
        c['unmapped'] += not (direct[tid] or listed[tid])
        c['both'] += any((s, i, not m) in direct[tid] for s, i, m in direct[tid])
        for e in t.get('editions', []):
            ids = e.get('diagnostic_questions', [])
            if ids:
                check(len(ids) == len(set(ids)) and {questions[q] for q in ids} ==
                      {(tid, True), (tid, False)}, (tid, ids))
                c['pairs'] += 1
            c['entries'] += 1
    return by_grade


def render(rows):
    buf = StringIO(newline='')
    csv.writer(buf, lineterminator='\n').writerows(rows)
    return buf.getvalue().encode('utf-8-sig')


def audit():
    topics, questions, links, modes = load()
    groups = graph(topics, links, modes)
    check_review(topics, links)
    grades = subjects(topics, questions)
    edges = [['起点学科','终点学科','关系','条数','两端均有基础与迁移题','起点主年级较高','理由文本复用的边数']]
    for (a,b,k), c in sorted(groups.items()):
        edges.append([a,b,k,c['count'],c['both'],c['backwards'],c['reused']])
    rows = [['学科','主年级','条目数','教材与资料登记','配题登记','课标列出条目','课标直引题号的条目',
             '同条课标同时直引基础与迁移题的条目','未见条目或题号直引']]
    for (s,g), c in sorted(grades.items()):
        rows.append([s,g,c['topics'],c['entries'],c['pairs'],c['listed'],c['direct'],c['both'],c['unmapped']])
    print(len(topics), 'topics', len(questions), 'diagnostic questions', len(links), 'links')
    for label, pred in [('all', lambda a,b: True), ('same', lambda a,b:a==b),
                        ('cross', lambda a,b:a!=b), ('math/en', lambda a,b:a in CORE or b in CORE)]:
        for kind in ('required','helpful'):
            print(label,kind,dict(sum((v for (a,b,k),v in groups.items() if k==kind and pred(a,b)),Counter())))
    for subject in CORE:
        print(subject, dict(sum((v for (s,g),v in grades.items() if s==subject),Counter())))
    return {'relations.csv':render(edges), 'grades.csv':render(rows)}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    for name, data in audit().items():
        if args.write:
            (HERE / name).write_bytes(data)
        check((HERE / name).read_bytes() == data, name)
