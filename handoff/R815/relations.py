"""Offline checks for R815 source pairs, curriculum references and reviewed examples."""
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
CLAUSES = {
    'V016': '2.3', 'V020': '1.6', 'V021': '1.5', 'V022': '1.5', 'V023': '1.3',
    'V024': '1.5', 'V025': '1.5', 'V026': '1.4', 'V027': '2.8', 'V028': '2.1',
    'V029': '2.6', 'V052': '8.8', 'V053': '8.8', 'V054': '8.7', 'V056': '4.1',
    'V059': '9.5', 'V060': '9.4',
}


def read(path):
    return json.loads(path.read_bytes())


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def verify():
    pairs = {}
    for tid, entries in read(CONTENT / 'textbooks/source-pairs.json').items():
        for item in entries:
            if item['id'] in CLAUSES:
                check(tid not in pairs, tid)
                pairs[tid] = item
    check(len(pairs) == 17 and {v['id'] for v in pairs.values()} == set(CLAUSES), '登记范围')

    topics, bank, edges, modes = {}, {}, {}, defaultdict(set)
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        for t in data['topics']:
            tid = t['id']
            check(tid not in topics, tid)
            topics[tid] = t if tid in pairs else {k: t[k] for k in ('subject', 'grade')}
        for q in data['questions']:
            if not q.get('preview'):
                check(q['id'] not in bank, q['id'])
                bank[q['id']] = (q['topic'], bool(q.get('transfer')))
                modes[q['topic']].add(bool(q.get('transfer')))
        for edge in data['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            if a in pairs or b in pairs:
                check(a != b and (a,b) not in edges and (b,a) not in edges and edge['reason'].strip(), edge)
                edges[a,b] = edge['strength']

    standards = {}
    for name in ('information-technology-senior', 'geography'):
        standards.update(read(CONTENT / 'standards' / (name + '.json')))
    original, all_ids, sections = {}, set(), {}
    for tid, item in pairs.items():
        code, t = item['id'], topics[tid]
        subject = 'information-technology' if tid.startswith('it.') else 'geography'
        check(t['grade'] == 12 and t['source'] == f'moe-senior-{subject}-2025', code)
        refs = [c for c in standards[t['source']] if tid in c.get('topics', [])]
        ids = set()
        for role in ('registered', 'parallel'):
            ref = item[role]
            i = ref['index']
            check(type(i) is int and 0 <= i < len(t['editions']) and t['editions'][i] == ref['previous'], (code, role))
            questions = ref['previous']['diagnostic_questions']
            check([bank[k] for k in questions] == [(tid, False), (tid, True)], (code, role, questions))
            if role == 'registered':
                check(ref['previous']['grade'] == 12, code)
                original[tid] = questions
            ids.update(questions)
        # Both question pairs and the topic must occur in one clause, not split across clauses.
        matching = [c for c in refs if ids <= set(c['questions']) and CLAUSES[code] in c['section'].split()]
        check(len(matching) == 1, (code, '未在同一课标条目直引两组题', sorted(ids)))
        check(len(ids) == (2 if code == 'V053' else 4), code)
        if code == 'V016':
            check(any('学业要求' in c['section'] and set(original[tid]) <= set(c['questions'])
                      for c in refs), 'V016 选修模块 2 学业要求')
        sections[code] = matching[0]
        all_ids.update(ids)
    check(len(all_ids) == 66 and len({q for qs in original.values() for q in qs}) == 34, '题号去重')

    def cross(a, b):
        return topics[a]['subject'] != topics[b]['subject']

    for a, b in edges:
        check(topics[a]['grade'] <= topics[b]['grade'] and modes[a] == modes[b] == {False, True}, (a,b))
    check(Counter(edges.values()) == {'required': 7, 'helpful': 61} and
          sum(cross(a,b) for a,b in edges) == 29, '原有关联')
    required = {key for key, strength in edges.items() if strength == 'required'}
    seen, used, incoming, ratings = set(), set(), set(), Counter()
    with (HERE / 'relations.csv').open(encoding='utf-8-sig', newline='') as f:
        rows = csv.reader(f)
        check(next(rows) == '登记号,起点,终点,目标题号,本题用途,复核依据'.split(','), '复核表头')
        for code, a, b, qid, use, why in rows:
            check((a,b) in edges and (a,b) not in seen and qid not in used and bank[qid][0] == b, qid)
            check(pairs[b if b in pairs else a]['id'] == code and why.strip().endswith('。'), (code, qid))
            if b in pairs:
                check(qid in original[b] and b not in incoming, qid)
                incoming.add(b)
            else:
                check(code == 'V054' and qid == 'geography.remote-sensing-spatial-spectral-temporal-resolution-tradeoffs.q4'
                      and b in sections[code]['topics'] and qid in sections[code]['questions'], qid)
            ratings[edges[a,b], use] += 1
            seen.add((a,b))
            used.add(qid)
    check(incoming == set(pairs) and required <= seen and len(seen) == 18 and
          sum(cross(a,b) for a,b in seen) == 3, '复核覆盖')
    check(ratings == {('required','required'): 3, ('required','helpful'): 4,
                      ('helpful','helpful'): 11}, ratings)
    print('17 组原题 34 道与对读题 34 道逐组同条直引，V053 共用两题，去重 66 道。')
    print('68 条原有关联（同科 39、跨科 29），原有 7 条必要先修已全核。')
    print('18 条关联各配一例（同科 15、跨科 3），本题必要 3、辅助 15。')


if __name__ == '__main__':
    verify()
