"""Check all reviewed links and confirm lesson pages cannot change exercise eligibility."""
import csv
import json
import re
import sys
from collections import Counter
from pathlib import Path

from check_r689_sessions import ROOT, serve

HERE = ROOT / 'handoff/R819'


def read(path):
    return json.loads(path.read_bytes())


def rows(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def review():
    geo = read(HERE / 'geography.json')
    geology = {r['topic']: r for r in geo['readings']}
    guided = {r['topic']: r for r in read(HERE / 'it.json') if 'assess' in r}
    focus = set(geology) | set(guided)
    coverage = Counter(a for r in guided.values() for a in r['assess'])
    check(coverage == {'直接': 6, '部分': 4, '同主题': 2}, coverage)
    topics, questions, edges = {}, {}, {}
    for subject in ('geography', 'information-technology', 'information-technology-senior',
                    'chinese', 'civics', 'physical-education', 'english-links'):
        data = read(ROOT / 'content/subjects' / (subject + '.json'))
        topics.update((t['id'], t) for t in data.get('topics', []) if t['id'] in focus)
        questions.update((q['id'], q) for q in data.get('questions', [])
                         if q['topic'] in focus and not q.get('preview'))
        for link in data.get('links', []):
            key = (link['prerequisite'], link['unlocks'])
            if focus.intersection(key):
                check(key not in edges, key)
                edges[key] = link
    records = rows('relations.csv')
    check(len(focus) == 8 and len(edges) == len(records) == 42, (len(focus), len(edges)))
    check(set(edges) == {(r['起点'], r['终点']) for r in records}, 'missing or duplicated links')
    changes = []
    for r in records:
        key = r['起点'], r['终点']
        check(edges[key]['strength'] == r['复核强度'] and r['复核依据'].strip(), key)
        if r['原强度'] != r['复核强度']:
            changes.append((r['原强度'], r['复核强度']))
    check(changes == [('required', 'helpful')] * 2, changes)
    for tid, r in guided.items():
        ids = topics[tid]['editions'][r['index']]['diagnostic_questions']
        for n, qid in enumerate(ids):
            q = questions[qid]
            check(q['topic'] == tid and bool(q.get('transfer')) == bool(n), qid)
    items = rows('geography.csv')
    expected = {qid for qid, q in questions.items() if q['topic'] in geology}
    check(len(items) == len(expected) == 19 and {r['题号'] for r in items} == expected, expected)
    for row in items:
        q = questions[row['题号']]
        tid = q['topic']
        check(row['题型'] == ('迁移' if q.get('transfer') else '基础'), q['id'])
        editions = [e for e in topics[tid]['editions'] if q['id'] in e.get('diagnostic_questions', [])]
        label = row['原配题册及印刷页']
        if label == '无单独配页':
            check(not editions, q['id'])
        else:
            leaf = re.search(r'PDF (\d+)', label)[1]
            source = geo['ung' if '北佐治亚' in label else 'workbook']['url']
            check(any(e['reference'] == source + '#page=' + leaf for e in editions), label)
        pages = row['讲解分册方法页']
        printed = {geo['pages'][str(n)][0] for n in geology[tid]['pages']}
        check(pages == '无直接对应' or all(p.removeprefix('实印 ') in printed for p in pages.split('、')), pages)
    print('R819 review OK · 31 questions · 42 directed links · 2 downgraded')
    return focus, edges


def live(executable, focus, edges):
    data = read(ROOT / 'content/textbooks/lesson-notes.json')
    count = paired = 0
    with serve(executable) as api:
        for tid, group in data.items():
            key = 'topics/' + tid
            result = api(key)
            check(result.get('lesson_readings') == {
                i: {k: v for k, v in r.items() if k != 'previous'} for i, r in group.items()
            }, tid)
            for i, r in group.items():
                ed = result['topic']['editions'][int(i)]
                active = bool(ed.get('diagnostic_questions'))
                check(ed == r['previous'] and (int(i) in result.get('practice_pages', [])) == active, (tid, i))
                check(int(i) not in result.get('practice_sections', []), (tid, i))
                count += 1
                paired += active
            if tid in focus:
                graph = api(key + '/graph?before=1&after=1')
                around = {(e['prerequisite'], e['unlocks']): e for e in graph['links']
                          if tid in (e['prerequisite'], e['unlocks'])}
                check(around == {k: e for k, e in edges.items() if tid in k}, tid)
    check((count, paired) == (301, 6), (count, paired))
    print('R819 live OK · 301 registrations · 295 read-only · 6 existing pairs · 42 links')


if __name__ == '__main__':
    reviewed = review()
    if len(sys.argv) > 1:
        live(Path(sys.argv[1]).resolve(), *reviewed)
