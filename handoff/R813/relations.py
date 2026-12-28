"""Check every incoming or outgoing link of the selected topics against a target question."""
from collections import Counter
from readings import CONTENT, read, records, require


def reviewed(items):
    selected = {i['topic'] for i in items}
    paired = {q: f"{i['id']} {slot}" for i in items
              for q, slot in zip(i['questions'], ('基础题', '迁移题'))}
    review = records('relations.csv')
    targets = {r['目标题号'] for r in review}
    profiles, prompts, modes, edges = {}, {}, {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        bank = read(path)
        for t in bank['topics']:
            profiles[t['id']] = t['title'], t['subject'], t['grade']
        for q in bank['questions']:
            if q.get('preview'):
                continue
            modes.setdefault(q['topic'], set()).add(bool(q.get('transfer')))
            if q['id'] in targets:
                require(q['id'] not in prompts and q['prompt'].strip(), q['id'])
                prompts[q['id']] = q['topic'], q['prompt']
        for edge in bank['links']:
            a, b = key = edge['prerequisite'], edge['unlocks']
            if selected.intersection(key):
                require(key not in edges and a != b and (b, a) not in edges, key)
                edges[key] = edge['strength']
    notes, seen, why, counts = [], set(), set(), Counter()
    for row in review:
        a, b = key = row['起点'], row['终点']
        ta, sa, ga = profiles[a]
        tb, sb, gb = profiles[b]
        require(key not in seen and edges[key] == row['题库强度'] and ga <= gb, key)
        require(modes[a] == modes[b] == {False, True}, key)
        qid, label, reason = row['目标题号'], row['例题'], row['复核依据']
        topic, prompt = prompts[qid]
        require(topic == b and (b in selected) == (qid in paired), qid)
        require(label == paired.get(qid, '库内延伸'), qid)
        require(reason.strip().endswith('。') and reason not in why, key)
        strength = row['本题用途']
        require(strength in ('required', 'helpful'), key)
        seen.add(key)
        why.add(reason)
        counts['同科' if sa == sb else '跨科'] += 1
        counts[strength] += 1
        if qid not in paired:
            counts['库内延伸'] += 1
        notes.append({'from': a, 'to': b, 'titleFrom': ta, 'titleTo': tb,
                      'strength': strength, 'reason': reason, 'qid': qid, 'example': label,
                      'prompt': prompt, 'kind': '同科' if sa == sb else '跨科'})
    require(seen == edges.keys(), seen ^ edges.keys())
    require(counts == {'同科':63, '跨科':30, 'required':10, 'helpful':83, '库内延伸':16}, counts)
    print('93 links, 63 within subjects, 30 across, 77 references in this pack + 16 to the bank')
    return notes
