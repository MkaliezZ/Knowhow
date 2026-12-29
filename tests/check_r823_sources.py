"""Validate displayed R823 evidence against the topic catalog and actual clause lists."""
from collections import Counter, defaultdict
import csv
from io import TextIOWrapper
import json
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content'


def check(ok, detail):
    if not ok:
        raise AssertionError(detail)


def read_sheet(archive, name):
    with TextIOWrapper(archive.open('核验/' + name + '.csv'), encoding='utf-8-sig') as stream:
        yield from csv.DictReader(stream, strict=True)


def check_sources():
    patch = json.loads((CONTENT / 'practice/concept-supplement.json').read_bytes())
    with ZipFile(ROOT / 'handoff/R823/Knowhow-R823.zip') as archive:
        evidence = {r['原任务编号']: r for r in read_sheet(archive, '原任务依据')}
        check(evidence.keys() == patch['evidence'].keys(), 'Source inventory')
        pairs = {r['原编号']: (r['基础题'], r['迁移题']) for r in read_sheet(archive, '条目')
                 if r['原编号'] in evidence}
    labels, topics = {}, {}
    for p in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        book = json.loads(p.read_bytes())
        labels.update({k: d['label'] for k, d in book['sources'].items()})
        for t in book['topics']:
            if t['id'] in evidence:
                topics[t['id']] = t['source'], t['section'], t['grade']
    check(pairs.keys() == topics.keys() == evidence.keys(), 'Topic inventory')
    clauses, registrations = {}, defaultdict(set)
    for p in (CONTENT / 'standards').glob('*.json'):
        data = json.loads(p.read_bytes())
        if not isinstance(data, dict):
            continue
        for key, group in data.items():
            if not isinstance(group, list):
                continue
            for n, c in enumerate(group):
                if not isinstance(c, dict) or not c.get('outcome'):
                    continue
                ref = f'{p.stem}/{key}/{n}'
                clauses[ref] = c
                for field in ('topics', 'questions'):
                    for target in c.get(field, []):
                        if isinstance(target, str):
                            registrations[target].add(ref)
    counts = Counter()
    used = set()
    for tid, (status, i, name, pos) in patch['evidence'].items():
        a, b = pairs[tid]
        source, position, grade = topics[tid]
        check(labels[source] == name and pos == position, (tid, name))
        first, second = registrations[a], registrations[b]
        if first & second:
            kind, allowed = '同条列出原基础题和迁移题', first & second
        elif first and second:
            kind, allowed = '两题分条，此处列基础题', first
        elif first:
            kind, allowed = '只列原基础题', first
        elif second:
            kind, allowed = '只列原迁移题', second
        elif registrations[tid]:
            kind, allowed = '仅列原任务，未直接引用两题', registrations[tid]
        else:
            kind, allowed = '条款表未直接登记该任务或题号', set()
        check(bool(allowed) == (i is not None), (tid, status))
        fields = ['', '', '']
        if allowed:
            fields = patch['clauses'][i]
            ref, heading, outcome = fields
            used.add(i)
            check(ref in allowed, (tid, ref))
            c = clauses[ref]
            check((heading, outcome) == (c.get('section', ''), c['outcome']), ref)
            if c.get('stage'):
                lengths = [2, 5, 7, 9] if ref.startswith('arts/') else [2, 4, 6, 9]
                low = [0, *lengths[:-1]][c['stage'] - 1]
                check(low < grade <= lengths[c['stage'] - 1], (tid, ref, grade))
            if c.get('preparation_only'):
                check(all(clauses[v].get('preparation_only') for v in allowed), tid)
                kind += ' · 仅供备课与课堂观察'
        check(kind == status, (tid, kind, status))
        flag = '是' if tid in patch['practice'] else '否'
        check(list(evidence[tid].values()) == [tid, name, pos, status, *fields, flag], tid)
        counts[status] += 1
    check(used == set(range(len(patch['clauses']))), 'Unused clause')
    print('R823 verified', len(evidence), 'source records and', len(used), 'clauses', dict(counts))


if __name__ == '__main__':
    check_sources()
