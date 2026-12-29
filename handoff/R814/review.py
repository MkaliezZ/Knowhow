"""Check registration coverage and test each teaching link against a specific question."""
from collections import Counter, defaultdict
from field import CONTENT, HERE, read, rows, require, validate


def applications(audit, priority, topics, questions, edges, checks):
    """Only show a follow-on example when the original skill helps solve the new task."""
    code = {v: k for k, v in priority.items()}
    pending = dict(edges)
    uses, readings, shown = Counter(), Counter(), set()
    for row in audit:
        a, b = row['起点'], row['终点']
        task = code.get(b, code.get(a, 'R821'))
        same = topics[a]['subject'] == topics[b]['subject']
        require(row['组号'] == task and row['范围'] == ('同科' if same else '跨科'), row)
        q = questions[row['目标题号']]
        use = row['本题用途']
        require(q['topic'] == b and row['复核依据'].endswith('。'), row)
        # R822 removed the six disputed links. Retain their evidence for the audit.
        if use == '存疑':
            require(task != 'R821' and (a, b) not in edges and (b, a) not in edges
                    and not row['延伸例题'] and row['原强度'] == row['复核强度'] == 'helpful', row)
            uses[use] += 1
            continue
        edge = pending.pop((a, b))
        require(row['复核强度'] == edge['strength'] and edge['reason'].strip(), row)
        require((use == '必要') == (edge['strength'] == 'required'), row)
        if task == 'R821':
            readings[row['原强度'], edge['strength']] += 1
        else:
            require(row['原强度'] == 'helpful', row)
            uses[use] += 1
        if row['延伸例题']:
            require(row['延伸例题'] == '是' and use == '辅助' and code.get(a) == task
                    and task not in shown and len(checks[a]) == 1, row)
            shown.add(task)
            target = topics[b]
            checks[a].append({'from': topics[a]['title'], 'to': target['title'],
                              'strength': 'helpful', 'reason': row['复核依据'],
                              'prompt': q['prompt'], 'targetGrade': target['grade'],
                              'targetSubject': target['subject']})
    require(not pending and uses == {'辅助': 199, '间接': 23, '存疑': 6}, (pending, uses))
    require(readings == {('required', 'required'): 3, ('required', 'helpful'): 1,
                         ('helpful', 'helpful'): 16}, readings)
    # V227 has only incoming links. Do not reverse one to invent an application.
    require(shown == set(priority) - {'V227'} and all(a != priority['V227'] for a, _ in edges), shown)
    print('R821 · 228 links', dict(uses), '· 20 reading links · 20 follow-on tasks')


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
    audit = rows('../R821/relations.csv')
    audit_scope = scope21 | set(read(CONTENT / 'textbooks/companion-pages.json'))
    audited = {}
    ids = {r['目标题号'] for r in review+examples+audit}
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
            if a in audit_scope or b in audit_scope:
                require(a != b and (a,b) not in audited and (b,a) not in audited, edge)
                audited[a,b] = edge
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
    require(counts == {'同科':424, '跨科':257, 'required':42, 'helpful':32,
                       '本批题':49, '延伸题':25}, counts)
    require(detail == {'同科':146, '跨科':76}, detail)
    seen, pairs = set(), set()
    across = 0
    for row in examples:
        topic = priority[row['组号']]
        a, b, key = row['起点'], row['终点'], row['目标题号']
        require(topic == b and topic not in seen and (a,b) not in pairs, row)
        require(edges[a,b]['strength'] == 'helpful' and questions[key]['topic'] == b
                and any(r['起点'] == a and r['终点'] == b and r['本题用途'] == '辅助'
                        for r in audit), key)
        require(key in assignments[b], key)
        across += topics[a]['subject'] != topics[b]['subject']
        require(row['复核依据'].endswith('。'), row)
        seen.add(topic)
        pairs.add((a,b))
        checks[topic].append({'from':topics[a]['title'], 'to':topics[b]['title'],
                              'strength':'helpful', 'reason':row['复核依据'],
                              'prompt':questions[key]['prompt']})
    require(seen == scope21 and across == 12, '原 21 项例题覆盖')
    applications(audit, priority, topics, questions, audited, checks)
    print('理科主库关联', dict(catalog), '逐题复核', dict(counts),
          len(edges), 'links, including', dict(detail), 'for the original 21')
    for code, topic in priority.items():
        checks[code] = checks.pop(topic)
    return {key:topics[key] for key in scope}, checks


if __name__ == '__main__':
    reviewed(validate())
