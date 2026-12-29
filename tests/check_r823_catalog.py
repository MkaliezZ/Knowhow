"""Audit the R823 delta and offline tables against R822 and the source catalog."""
from collections import Counter
from graphlib import TopologicalSorter
from itertools import zip_longest
import json
from zipfile import ZipFile

from check_r822_catalog import CONTENT, OUT as BASE, check, check_published_strength, rows, sources

OUT = BASE.parent / 'R823'
PARTS = ('physical', 'nature', 'languages')
FROZEN = {'数学', '英语'}


def read(name):
    return json.loads((OUT / name).read_bytes())


def table(archive, name):
    return rows(archive.open('核验/' + name + '.csv'))


def paired(old, new, name):
    for before, after in zip_longest(table(old, name), table(new, name)):
        check(before and after, ('Missing or extra rows', name))
        yield before, after


def check_tasks(old, new, topics, questions, moves):
    groups, anchors = {}, {}
    for before, after in paired(old, new, '条目'):
        tid = before['原编号']
        check(tid in topics and tid not in groups, tid)
        subject, grade, band, title, _, observation, _ = topics[tid]
        check((after['学科'], after['学段'], after['主年级'], after['原任务']) ==
              (subject, band, str(grade), title), tid)
        if tid in moves:
            start, end, note = moves[tid]
            check(start == before['知识点'] and start != end and note.strip(), tid)
            check(subject in {'生物', '地理'} and end.startswith(subject + '/'), tid)
            before['知识点'] = end
        check(after == before, ('Unexplained change to task', tid))
        group = groups[tid] = after['知识点']
        check(bool(group) == (after['处理'] in {'知识点下的任务', '已核代表题'}), tid)
        pair = anchors[tid] = after['基础题'], after['迁移题']
        if any(pair):
            for transfer, qid in enumerate(pair):
                check(questions.get(qid) == (tid, bool(transfer)), (tid, qid))
        else:
            check(observation, tid)
    check(groups.keys() == topics.keys() and len(groups) == 43507, 'Task inventory')
    check(moves.keys() <= groups.keys() and len(moves) == 15, 'Correction inventory')
    return groups, anchors


def check_cards(base, delta, moves, topics, groups, anchors):
    def cards(data):
        index = {c['subject'] + '/' + c['title']: c for c in data['cards']}
        check(len(index) == len(data['cards']), 'Duplicate concept')
        return index

    original, changed = cards(base), cards(delta)
    check(changed.keys() == {k for x, y, _ in moves.values() for k in (x, y)}, 'Changed cards')
    counts = Counter(filter(None, groups.values()))
    check(counts.keys() == original.keys(), 'Concept inventory')
    old_entries, entries, rules = {}, {}, {}
    for name, old in original.items():
        current = changed.get(name, old)
        check(current['rule'] == old['rule'] and current['count'] == counts[name], name)
        rules[name] = current['rule']
        for e in old['examples']:
            tid = e[0]
            check(tid not in old_entries and (tid not in moves or moves[tid][0] == name), tid)
            old_entries[tid] = e
        check(current['examples'], name)
        for e in current['examples']:
            tid = e[0]
            check(tid not in entries and groups[tid] == name, (name, tid))
            entries[tid] = e
    check(moves.keys() <= entries.keys() and old_entries == entries, 'Missing or altered examples')
    new_ids = {t for link in delta['links'] for t in link[3:5]} - entries.keys() - base['linked'].keys()
    check(delta['linked'].keys() == new_ids, 'Missing or extra R823 link targets')
    combined = entries | base['linked'] | delta['linked']
    endpoints = {t for link in base['links'] + delta['links'] for t in link[3:5]}
    check(combined.keys() == entries.keys() | endpoints, 'Orphaned link targets')
    excluded = set(json.loads((BASE / 'no-example.json').read_bytes()))
    for tid, (key, grade, band, title, item, observation, goal) in combined.items():
        check(key == tid and topics[tid][1:4] == (grade, band, title), tid)
        if item:
            check(item[0] == anchors[tid][0] and item[0] not in excluded and not goal, tid)
        if tid in new_ids:
            check(not observation and (item or goal == topics[tid][4]), tid)
    return rules, combined


def check_links(old, new, base, delta, topics, sources_by_pair, groups, anchors, rules, moves):
    originals = {(r['起点任务'], r['终点任务']) for r in rows((BASE / 'review.csv').open('rb'))}
    excluded = {(r['起点'], r['终点']) for r in rows((BASE.parent / 'R821/relations.csv').open('rb'))
                if r['本题用途'] == '存疑'}
    decisions = {}
    additions = [row for p in PARTS for row in read(p + '-links.json')]
    expected = [[groups[a], groups[b], note, a, b, 1] for a, b, note in additions]
    check(len(expected) == 191 and delta['links'] == expected, 'Added links')
    added = {(a, b) for a, b, _ in additions}
    check(added.isdisjoint(originals) and len(added) == 191, 'Already reviewed or duplicated')
    for before, after in paired(old, new, '关联'):
        a, b = pair = before['起点'], before['终点']
        check(pair in sources_by_pair and pair not in decisions, pair)
        x, y = groups[a], groups[b]
        if a in moves or b in moves:
            before['起点知识'], before['终点知识'] = x, y
            if x and y and before['处理'] in ('仅原任务关系', '概念内部'):
                before['处理'] = '概念内部' if x == y else '仅原任务关系'
        if pair in added:
            check(before['处理'] in {'仅原任务关系', '理由复用'}, pair)
            before['处理'] = '例题联系'
        check(after == before and after['处理'].strip(), pair)
        scope = '同科' if topics[a][0] == topics[b][0] else '跨科'
        check_published_strength(pair, after['原强度'], sources_by_pair[pair])
        check((after['范围'], after['起点知识'], after['终点知识']) == (scope, x, y), pair)
        check((after['目标基础题'], after['目标迁移题']) == anchors[b], pair)
        decisions[pair] = after['处理']
    check(decisions.keys() == sources_by_pair.keys() and len(decisions) == 83515, 'Edge inventory')

    graph = {r: set() for r in rules.values()}
    degree, published, selected = Counter(), [], set()
    for version, data in (('R822', base), ('R823', delta)):
        for x, y, note, a, b, kind in data['links']:
            pair = a, b
            check(pair not in selected and pair not in excluded, pair)
            check((groups[a], groups[b]) == (x, y) and topics[a][1] <= topics[b][1], pair)
            check(kind in (0, 1, 2) and decisions[pair] == ('概念联系', '例题联系', '观察联系')[kind], pair)
            check(note.strip() and (kind == 2 or all(anchors[a] + anchors[b])), pair)
            if version == 'R823':
                check(len(note.strip()) >= 12 and all(topics[k][0] not in FROZEN for k in pair), pair)
            u, v = rules[x], rules[y]
            check(u != v and u not in graph[v], pair)
            graph[v].add(u)
            degree.update((u, v))
            selected.add(pair)
            published.append((x, y, note, a, b, ('方法', '例题', '观察')[kind], version))
    check(selected == {p for p, d in decisions.items() if d in {'概念联系', '例题联系', '观察联系'}},
          'Missing or extra recommendations')
    check(max(degree.values()) <= 4, degree.most_common(4))
    check(len(tuple(TopologicalSorter(graph).static_order())) == len(graph), 'Incomplete graph')
    check(published == [tuple(r.values()) for r in table(new, '推荐关联')], 'Recommendations table')


def check_practice(new, delta, shown, topics, groups, rules):
    practice, quiz, prompts = {}, [], set()
    for part in PARTS:
        for tid, triple in read(part + '.json').items():
            subject, grade, band = topics[tid][:3]
            check(subject not in FROZEN and tid in shown and tid not in practice, tid)
            check(len(triple) == 3 and all(isinstance(s, str) and s.strip() for s in triple), tid)
            prompt = triple[0]
            check(prompt not in prompts and (not shown[tid][4] or prompt != shown[tid][4][1]), tid)
            prompts.add(prompt)
            practice[tid] = triple
            quiz.append((subject, band, str(grade), groups[tid], tid, *triple))
    check(practice == delta['practice'], 'Missing or altered self-checks')
    check(quiz == [tuple(r.values()) for r in table(new, '自测')], 'Practice table')
    subjects = {v[0] for v in topics.values()} - FROZEN
    for row in table(new, '本次更新'):
        subject = row['学科']
        subjects.remove(subject)
        ids = {k for k in shown if topics[k][0] == subject}
        gaps = {k for k in ids if not any(shown[k][4:6])}
        check(gaps <= practice.keys(), ('Unfilled goals', gaps - practice.keys()))
        links = Counter((topics[a][0] == subject, topics[b][0] == subject)
                        for _, _, _, a, b, _ in delta['links'])
        counts = (sum(k.startswith(subject + '/') for k in rules), len(ids),
                  len(gaps - delta['linked'].keys()), len(ids & practice.keys()),
                  links[True, True], links[True, False], links[False, True])
        check(tuple(map(int, list(row.values())[1:])) == counts, (subject, counts))
    check(not subjects, subjects)


def main():
    raw = (CONTENT / 'concepts.json').read_bytes()
    extra = (CONTENT / 'practice/concept-supplement.json').read_bytes()
    base, delta = json.loads(raw), json.loads(extra)
    entries = [e for c in base['cards'] for e in c['examples']]
    entries.extend(base['linked'].values())
    entries.extend(delta['linked'].values())
    displayed = [e[4] for e in entries if e[4]]
    by_id = {q[0]: q for q in displayed}
    check(len(by_id) == len(displayed), 'Duplicate source question')
    topics, questions, edges = sources(by_id)
    moves = read('corrections.json')
    with ZipFile(BASE / 'Knowhow-R822.zip') as old, ZipFile(OUT / 'Knowhow-R823.zip') as new:
        check(b'mountConcepts(' + raw.rstrip() + b',false,' + extra.rstrip() + b');' in new.read('index.html'),
              'Offline data do not match the app')
        check(len(set(new.namelist())) == len(new.namelist()), 'Duplicate ZIP member')
        check(new.read('核验/分科.csv') == old.read('核验/分科.csv'), 'Original subject totals')
        for name, file in [('本次更新', 'subjects'), ('归类调整', 'corrections'),
                           ('推荐关联', 'links'), ('自测', 'practice')]:
            check(new.read(f'核验/{name}.csv') == (OUT / (file + '.csv')).read_bytes(), name)
        check([(k, *v) for k, v in moves.items()] ==
              [tuple(r.values()) for r in table(new, '归类调整')], 'Corrections table')
        groups, anchors = check_tasks(old, new, topics, questions, moves)
        rules, shown = check_cards(base, delta, moves, topics, groups, anchors)
        check_links(old, new, base, delta, topics, edges, groups, anchors, rules, moves)
        check_practice(new, delta, shown, topics, groups, rules)
        expected = {k for k in shown if topics[k][0] not in FROZEN and anchors[k][0]}
        citations = set()
        for row in table(new, '原任务依据'):
            tid = row['原任务编号']
            check(tid in expected and tid not in citations, tid)
            check(row['另编自测'] == ('是' if tid in delta['practice'] else '否'), tid)
            citations.add(tid)
        check(citations == delta['evidence'].keys() == expected, 'Original task references')
    print(f'R823 checked {len(topics)} tasks, {len(edges)} edges, {len(moves)} corrections, '
          f'{len(delta["links"])} new links, {len(delta["practice"])} self-checks')


if __name__ == '__main__':
    main()
