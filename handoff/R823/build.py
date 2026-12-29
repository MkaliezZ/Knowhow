"""Build the R823 topic corrections, independent practice and reviewed graph extension."""
import argparse
from collections import Counter, defaultdict
from copy import deepcopy
import csv
from io import TextIOWrapper
from pathlib import Path
from runpy import run_path
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R822'
ROOT = HERE.parents[1]
CONTENT = ROOT / 'content'
DEST = CONTENT / 'practice/concept-supplement.json'
PACKAGE = HERE / 'Knowhow-R823.zip'
sys.path.insert(0, str(BASE))
prior = run_path(str(BASE / 'build.py'))
read, check, sheet = (prior[name] for name in ('read', 'check', 'sheet'))
SUBJECTS = [s for s in prior['ORDER'] if s not in ('数学', '英语')]
SOURCES = ('physical', 'nature', 'languages')


def rows(archive, name):
    with TextIOWrapper(archive.open('核验/' + name + '.csv'), encoding='utf-8-sig', newline='') as src:
        yield from csv.reader(src, strict=True)


def remap(groups, records, changes):
    affected = set()
    for tid, (old, new, why) in changes.items():
        before, after = groups[old], groups[new]
        topic = records[tid]
        check(topic[6] == old and old != new and why.strip(), tid)
        check(before['subject'] == after['subject'] == topic[1] and topic[1] in SUBJECTS, tid)
        entry, = (e for e in before['examples'] if e[0] == tid)
        before['examples'].remove(entry)
        before['count'] -= 1
        after['examples'].append(entry)
        after['count'] += 1
        topic[6] = new
        affected.update((old, new))
    counts = Counter(t[6] for t in records.values())
    for key, card in groups.items():
        check(card['examples'] and card['count'] == counts[key], key)
        check(all(records[e[0]][6] == key for e in card['examples']), key)
    return [groups[k] for k in sorted(affected)]


def check_graph(links, groups, records):
    next_nodes, degree = defaultdict(set), Counter()

    def connected(x, y):
        stack, visited = [x], set()
        while stack:
            v = stack.pop()
            if v == y:
                return True
            if v not in visited:
                visited.add(v)
                stack.extend(next_nodes[v])
        return False

    for x, y, note, a, b, _ in links:
        check(note.strip() and (records[a][6], records[b][6]) == (x, y), (a, b))
        check(int(records[a][3]) <= int(records[b][3]), (a, b))
        u, v = groups[x]['rule'], groups[y]['rule']
        check(max(degree[u], degree[v]) < 4 and not connected(u, v) and not connected(v, u),
              ('Duplicate, cycle, or excessive degree', a, b))
        next_nodes[u].add(v)
        degree.update((u, v))
    return len(degree)


def extend_graph(base, records, edges, groups):
    with (BASE / 'review.csv').open(encoding='utf-8-sig') as stream:
        seen = {(r['起点任务'], r['终点任务']) for r in csv.DictReader(stream)}
    new = []
    for name in SOURCES:
        for a, b, note in read(HERE / (name + '-links.json')):
            row = edges[a, b]
            check((a, b) not in seen and row[6] in ('仅原任务关系', '理由复用'), row)
            check(len(note.strip()) >= 12 and all(records[t][1] in SUBJECTS and records[t][6]
                  and all(records[t][7:9]) for t in (a, b)), row)
            seen.add((a, b))
            new.append([records[a][6], records[b][6], note, a, b, 1])
            row[6] = '例题联系'
    covered = check_graph(base['links'] + new, groups, records)
    print('Graph covers', covered, 'distinct concepts')
    return new


def exercises(names, records, questions, shown):
    practice = {}
    prompts = set()
    for name in names:
        for tid, fields in read(HERE / (name + '.json')).items():
            check(tid in shown and tid not in practice and records[tid][1] in SUBJECTS, tid)
            check(len(fields) == 3 and all(x.strip() for x in fields), tid)
            prompt = fields[0]
            check(prompt not in prompts and all(prompt != questions[q]['prompt'] for q in records[tid][7:9]), tid)
            practice[tid] = fields
            prompts.add(prompt)
    for tid, row in shown.items():
        if records[tid][1] in SUBJECTS:
            check(row[4] or row[5] or tid in practice, ('No independent example', tid))
    return practice


def references(records, shown, topics, labels):
    """Point to one registered clause. Local self-checks never inherit question IDs."""
    sources = {}
    ids, clauses, evidence, notes = {}, [], {}, {}
    # Append each review cohort separately so older numeric references stay valid.
    review = read(HERE.parent / 'R825/review.json')
    def cohort(t):
        record = review.get(t, {})
        return (record.get('last_review', record.get('revision', 0)),
                t in review, records[t][10].startswith('r824/'), t)

    for tid in sorted(shown, key=cohort):
        row = records[tid]
        if row[1] not in SUBJECTS or not row[7]:
            continue
        refs = row[10].split()
        chosen = None
        kind = '条款表未直接登记该任务或题号'
        if refs:
            candidates = []
            for ref in refs:
                file, key, index = ref.split('/')
                if file not in sources:
                    sources[file] = read(CONTENT / 'standards' / (file + '.json'))
                c = sources[file][key][int(index)]
                qids = set(c.get('questions', []))
                rank = (row[7] in qids, row[8] in qids, tid in c.get('topics', []))
                check(any(rank), (tid, ref))
                grade = int(row[3])
                # Art uses grades 1–2, 3–5, 6–7 and 8–9 (arts.md, printed p. 7).
                ends = (2, 5, 7) if file == 'arts' else (2, 4, 6)
                stage = 1 + sum(grade > end for end in ends)
                aligned = c.get('stage', stage) == stage
                score = (aligned, *rank[:2], not c.get('preparation_only'), rank[2])
                candidates.append((score, ref, c))
            rank, ref, c = max(candidates, key=lambda entry: entry[0])
            if not rank[0]:
                kind = '登记学段不同，未用作本年级依据'
            elif rank[1] and rank[2]:
                kind = '同条列出原基础题和迁移题'
            elif rank[1]:
                kind = '两题分条，此处列基础题' if row[9] == '分条直引' else '只列原基础题'
            elif rank[2]:
                kind = '只列原迁移题'
            else:
                kind = '仅列原任务，未直接引用两题'
            if c.get('preparation_only'):
                kind += ' · 仅供备课与课堂观察'
            if ref not in ids:
                ids[ref] = len(clauses)
                clauses.append([ref, c.get('section', ''), c['outcome']])
            chosen = ids[ref]
            if ref.startswith('r824/'):
                notes[tid] = [c['reasons'][tid], c['printed_pages'], c['pdf_pages'], ref.split('/')[1]]
        t = topics[tid]
        evidence[tid] = [kind, chosen, labels[t['source']], t['section']]
    registry = sources['r824']
    check(notes.keys().isdisjoint(registry['_pending']), 'Conflicting decisions')
    return dict(clauses=clauses, evidence=dict(sorted(evidence.items())), notes=notes,
                originals=registry['_sources'], pending=registry['_pending'], review=review)


def build(write):
    base = read(CONTENT / 'concepts.json')
    with ZipFile(prior['PACKAGE']) as archive:
        task_header, *tasks = rows(archive, '条目')
        edge_header, *edges = rows(archive, '关联')
        subjects = archive.read('核验/分科.csv')
        check(prior['encode'](base).encode() in archive.read('index.html'), 'Rebuild R822 first')
    records = {r[0]: r for r in tasks}
    pairs = {(r[0], r[1]): r for r in edges}
    groups = {c['subject'] + '/' + c['title']: deepcopy(c) for c in base['cards']}
    changes = read(HERE / 'corrections.json')
    cards = remap(groups, records, changes)
    for row in edges:
        a, b = row[:2]
        if a in changes or b in changes:
            prev = row[6]
            row[4], row[5] = records[a][6], records[b][6]
            if row[4] and row[5] and prev in ('概念内部', '仅原任务关系'):
                row[6] = '概念内部' if row[4] == row[5] else '仅原任务关系'
    links = extend_graph(base, records, pairs, groups)
    all_links = base['links'] + links
    shown = {r[0]: r for c in groups.values() for r in c['examples']} | base['linked']
    labels = {}
    topics, _, questions, raw_links = prior['load'](labels)
    check(records.keys() == topics.keys() and pairs.keys() == {prior['endpoints'](e) for e in raw_links},
          'Stale topic or link inventory')
    excluded = set(read(BASE / 'no-example.json'))
    extra = {}
    for key in sorted({k for link in links for k in link[3:5]} - shown.keys()):
        t = topics[key]
        qid = records[key][7]
        check(questions[qid]['topic'] == key, (key, qid))
        q = prior['example'](questions[qid]) if qid not in excluded else None
        extra[key] = [key, t['grade'], t['band'], t['title'], q, None, '' if q else t['goal']]
    shown.update(extra)
    practice = exercises(SOURCES, records, questions, shown)
    refs = references(records, shown, topics, labels)
    clauses, evidence = refs['clauses'], refs['evidence']
    supplement = dict(cards=cards, links=links, linked=extra, practice=practice,
                      **refs)
    delta = prior['encode'](supplement)
    args = prior['encode'](base) + ',false,' + delta
    page = prior['render'](args).replace('R822 · 离线版'.encode(), 'R823 · 离线版'.encode())
    links_csv = sheet([['起点', '终点', '说明', '依据起点', '依据终点', '范围', '版本']] +
                      [[x, y, note, a, b, ('方法', '例题', '观察')[scope],
                        'R822' if i < len(base['links']) else 'R823']
                       for i, (x, y, note, a, b, scope) in enumerate(all_links)])
    quiz_csv = sheet([['学科', '学段', '主年级', '知识点', '原任务编号', '自测题', '参考答案', '解法']] +
                     [[*records[k][1:4], records[k][6], k, *v] for k, v in practice.items()])
    revisions = sheet([['任务编号', '原知识点', '现知识点', '理由']] + [[k, *v] for k, v in changes.items()])
    sources = sheet([['原任务编号', '原登记来源', '位置', '原题登记情况', '登记文件/来源/从零起条号',
                      '条目', '学习要求', '另编自测']] +
                    [[k, label, section, kind, *(clauses[i] if i is not None else ('', '', '')),
                      '是' if k in practice else '否'] for k, (kind, i, label, section) in evidence.items()])
    reports = [['学科', '知识点', '例题或观察入口', '原有空缺', '独立自测', '新增同科', '新增跨科出发', '新增跨科到达']]
    for subject in SUBJECTS:
        keys = [t for t in shown if records[t][1] == subject]
        counts = Counter((records[e[3]][1] == subject, records[e[4]][1] == subject) for e in links)
        reports.append([subject, sum(c['subject'] == subject for c in groups.values()), len(keys),
                        sum(k not in extra and not any(shown[k][4:6]) for k in keys),
                        sum(k in practice for k in keys), counts[True, True], counts[True, False], counts[False, True]])
    summary = sheet(reports)
    files = {'index.html': page, '核验/分科.csv': subjects, '核验/推荐关联.csv': links_csv,
             '核验/条目.csv': sheet([task_header, *tasks]), '核验/关联.csv': sheet([edge_header, *edges]),
             '核验/自测.csv': quiz_csv, '核验/归类调整.csv': revisions, '核验/本次更新.csv': summary,
             '核验/原任务依据.csv': sources}
    outputs = {DEST: delta.encode(), HERE / 'subjects.csv': summary, HERE / 'links.csv': links_csv,
               HERE / 'practice.csv': quiz_csv, HERE / 'corrections.csv': revisions}
    if write:
        for p, raw in outputs.items():
            p.write_bytes(raw)
        PACKAGE.write_bytes(prior['package'](files))
    for p, raw in outputs.items():
        check(p.read_bytes() == raw, p)
    with ZipFile(PACKAGE) as archive:
        check(archive.namelist() == list(files), PACKAGE)
        for k, raw in files.items():
            check(archive.read(k) == raw, k)
    for label, values in [('Added links', links), ('All links', all_links)]:
        cross = sum(records[a][1] != records[b][1] for _, _, _, a, b, _ in values)
        print(label, len(values), 'same', len(values) - cross, 'cross', cross)
    print('R823 verified', len(tasks), 'tasks', len(edges), 'edges', len(practice), 'self-checks',
          len(changes), 'corrections', len(evidence), 'registrations checked', len(clauses), 'clauses')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
