"""Check catalog prerequisites and the retained map-reading example against target questions."""
from collections import Counter, defaultdict
from field import CONTENT, HERE, read, rows, require, validate


def reviewed(index):
    selected = {(key, int(i)) for key, values in index.items() for i in values}
    selected.update((r['知识点编号'], int(r['登记索引'])) for r in rows('physics.csv'))
    scope = {tid for tid, _ in selected}
    priority = {r['组号']:r['知识点编号'] for r in rows('../R754/priority.csv')}
    scope21 = set(priority.values())
    require(len(scope21) == 21 and scope.isdisjoint(scope21), '原 21 项')
    all_topics = scope | scope21
    assignments = {r['topic']:r['questions'] for r in read(HERE.parent / 'R749/priority.json')['items']}
    for row in rows('english.csv'):
        if row['对读基础题']:
            assignments[row['知识点编号']] = [row['对读基础题'], row['对读迁移题']]
    require(set(assignments) == scope21, '活动题号')
    review = rows('relations.csv')
    examples = rows('examples.csv')
    ids = {r['目标题号'] for r in review+examples}
    topics, questions, edges = {}, {}, {}
    placements = defaultdict(set)
    modes = defaultdict(set)
    for f in [CONTENT/'curriculum.json', *sorted((CONTENT/'subjects').glob('*.json'))]:
        data = read(f)
        for t in data['topics']:
            key = t['id']
            require(key not in topics, key)
            topics[key] = {k:t[k] for k in ('title','grade','subject','goal') if k in t}
            if key in scope:
                for i,e in enumerate(t['editions']):
                    if (key, i) in selected:
                        placements[key].update(e.get('diagnostic_questions',[]))
        for q in data['questions']:
            if not q.get('preview'):
                modes[q['topic']].add(bool(q.get('transfer')))
                if q['id'] in ids:
                    require(q['id'] not in questions, q['id'])
                    questions[q['id']] = q
        for edge in data['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            if a in all_topics or b in all_topics:
                require(a != b and (a,b) not in edges and (b,a) not in edges, edge)
                edges[a,b] = edge
    require(len(selected) == 170 and len(scope) == 86 and set(placements) == scope, '原件登记范围')
    counts, checks = Counter(), defaultdict(list)
    detail = Counter()
    needed = set()
    for (a,b), edge in edges.items():
        require(topics[a]['grade'] <= topics[b]['grade'] and edge['reason'].strip(), (a,b))
        require(modes[a] == modes[b] == {False, True}, (a,b))
        subject = '同科' if topics[a]['subject'] == topics[b]['subject'] else '跨科'
        counts[subject] += 1
        if a in scope21 or b in scope21:
            require(edge['strength'] == 'helpful', (a,b))
            detail[subject] += 1
        if edge['strength'] == 'required':
            needed.add((a,b))
        else:
            require(edge['strength'] == 'helpful', (a,b))
    # R817 reclassified the map-reading link. Keep the original d23 return-bearing exercise.
    bearing = ('geography.map-orientation-arrow',
               'geography.field-azimuth-true-magnetic-grid-north-and-back-bearing')
    require(edges[bearing]['strength'] == 'helpful', bearing)
    # R820 retains the accessibility exercise, which already treated Brazilian geography as context.
    brasilia = ('geography.brazil-amazon-basin-and-coastal-urban-population',
                'geography.brasilia-capital-transfer-inland-site-and-regional-goals')
    require(edges[brasilia]['strength'] == 'helpful', brasilia)
    pending = needed | {bearing, brasilia}
    catalog = Counter()
    for r in review:
        a,b,key = r['起点'],r['终点'],r['目标题号']
        require((a,b) in pending and questions[key]['topic'] == b, key)
        pending.remove((a,b))
        catalog[edges[a,b]['strength']] += 1
        if (a,b) == brasilia:
            require(key == b + '.brasilia-p2-basic' and r['本题用途'] == 'helpful', key)
        if (a,b) == bearing:
            require(key == b + '.q4' and r['本题用途'] == 'helpful', key)
        require(not placements.get(b) or key in placements[b], key)
        category = r['本题用途']
        require(category in ('required','helpful') and r['复核依据'].endswith('。'), r)
        counts[category] += 1
        counts['本批题' if key in placements.get(b,()) else '延伸题'] += 1
        link = {'from':topics[a]['title'], 'to':topics[b]['title'],
                'strength':category, 'reason':r['复核依据'], 'prompt':questions[key]['prompt']}
        for tid in (a,b):
            if tid in scope:
                checks[tid].append(link)
    require(not pending and catalog == {'required':72, 'helpful':2}, (pending, catalog))
    require(counts == {'同科':425, '跨科':262, 'required':42, 'helpful':32,
                       '本批题':49, '延伸题':25}, counts)
    require(detail == {'同科':147, '跨科':81}, detail)
    seen, pairs = set(), set()
    across = 0
    for row in examples:
        topic = priority[row['组号']]
        a, b, key = row['起点'], row['终点'], row['目标题号']
        require(topic == b and topic not in seen and (a,b) not in pairs, row)
        require(edges[a,b]['strength'] == 'helpful' and questions[key]['topic'] == b, key)
        require(key in assignments[b], key)
        across += topics[a]['subject'] != topics[b]['subject']
        require(row['复核依据'].endswith('。'), row)
        seen.add(topic)
        pairs.add((a,b))
        checks[topic].append({'from':topics[a]['title'], 'to':topics[b]['title'],
                              'strength':'helpful', 'reason':row['复核依据'],
                              'prompt':questions[key]['prompt']})
    require(seen == scope21 and across == 12, '原 21 项例题覆盖')
    print('理科主库关联', dict(catalog), '逐题复核', dict(counts),
          len(edges), 'links, including', dict(detail), 'for the original 21')
    for code, topic in priority.items():
        checks[code] = checks.pop(topic)
    return {key:topics[key] for key in scope}, checks


if __name__ == '__main__':
    reviewed(validate())
