"""Bind grade-level tasks to the exact questions, editions and scopes used by the reader."""
import json
import re
import sys
from collections import defaultdict
from functools import cache
from itertools import product
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE.parent / 'R831'))
from library import check, exercise, read

SUBJECTS = {'english': '英语', 'math': '数学', 'physics': '物理',
            'chemistry': '化学', 'biology': '生物', 'science': '科学'}
REF = '登记文件/来源/从零起条号'
NUMBER = re.compile(r'第\s*(\d+)[^页]*页')


@cache
def english_url():
    return read('standards/english-inventory')['en-comp-2025']['reference']


def source(code, c, books, sources):
    # Published page tables take priority over resource-preview links.
    if code in books:
        item = books[code]
        page = item['sections'][c['section']][0]
        return item['url'] + '#page=' + str(page + 3)
    if c.get('reference'):
        return c['reference']
    roots = {
        'en-comp-2025': english_url(),
        'moe-math-2025': sources['moe-math-2025']['url'],
        'moe-senior-math-2025': 'https://qn1-next.xuetangonline.com/17853001792031.pdf',
    }
    page = int(NUMBER.search(c['section'])[1])
    return roots[code] + '#page=' + str(page + 3)


def catalogue():
    data = read('curriculum')
    topics, bank, refs = {}, {}, {}
    books = read('textbooks/standard-pages')
    sources = data['sources']
    directory = ROOT / 'content/subjects'
    for path in [None, *sorted(directory.glob('*.json'))]:
        if path:
            if path.stem.split('-')[0] not in SUBJECTS:
                continue
            data = json.loads(path.read_bytes())
        for t in data['topics']:
            if t['subject'] in SUBJECTS.values():
                topics[t['id']] = t
        for q in data['questions']:
            if q['topic'] in topics:
                bank[q['id']] = q
    for name in SUBJECTS:
        for code, items in read('standards/'+name).items():
            if code == 'moe-math-2022':
                continue  # This version has separate 2025 registrations for these tasks.
            for i, c in enumerate(items):
                refs[f'{name}/{code}/{i}'] = dict(c, url=source(code, c, books, sources))
    legacy = {}
    for name in ('r824', 'r829'):
        audit = read('standards/'+name)
        legacy.update(audit['_sources'])
        for code in ('science-2017', 'science-2022', 'stm-science'):
            for i, c in enumerate(audit.get(code, [])):
                url = legacy[code]['url'] + '#page=' + str(c['pdf_pages']).split('–')[0]
                refs[f'{name}/{code}/{i}'] = dict(c, url=url)
    matches = defaultdict(list)
    for key, c in refs.items():
        c['questions'] = set(c.get('questions', []))
        # Six English teaching cases are indexed by original question IDs only.
        if 'topics' not in c:
            c['topics'] = sorted({bank[q]['topic'] for q in c['questions']})
        for tid in c['topics']:
            matches[tid].append(key)
    return topics, bank, refs, matches


def question(q):
    result = exercise(q)
    result['hint'] = q['hint']
    if q.get('audio'):
        result['audio'] = q['audio']
    if q['type'] == 'number':
        unit = q.get('unit', '')
        value = str(q['value']).removesuffix('.0')
        if unit == '百分数':
            unit = '%'
        if unit[:1].isdigit():
            unit = ' × ' + unit
        result.update(answer=value + unit, value=q['value'], tolerance=q.get('tolerance', 0), unit=unit)
    return result


def choose_book(t, ids):
    choices = []
    for e in t['editions']:
        if not e.get('reference'):
            continue
        grade = e.get('grade', t['grade'])
        same = grade == t['grade'] and e.get('band', t['band']) == t['band']
        pair = set(ids) <= set(e.get('diagnostic_questions', []))
        score = (same and pair, same, pair, '课标' not in e['name'][:6], bool(e.get('location')))
        choices.append((score, e))
    check(choices, t['id'])
    (both, same, pair, *_), e = max(choices, key=lambda v: v[0])
    scope = ('同年级资料列两题' if both else '同年级资料作对照' if same
             else '跨年级或学段资料列两题' if pair else '跨年级或学段资料作对照')
    grade = e.get('grade', t['grade'])
    label = f"{e['name']} · {e['volume']}（资料 {grade} 年级）"
    return [label, e.get('location', ''), e['reference']], scope


def matching(tid, ids, original, refs, matches):
    if original['课标匹配'] == '课堂观察':
        return '课堂观察', []
    old = original[REF].split()
    choices = list(dict.fromkeys(old + matches[tid]))
    check(all(tid in refs[k]['topics'] for k in choices), (tid, old))
    evidence = [[k for k in choices if q in refs[k]['questions']] for q in ids]
    shared = [k for k in evidence[0] if k in evidence[1]]
    if any(evidence):
        # Another clause can cite just one member of a fully registered pair.
        level = '同条直引两题' if shared else '分条直引' if all(evidence) else '单题直引'
        labels = [[k, '两题'] for k in shared]
        labels.extend([k, label] for keys, label in zip(evidence, ('基础题', '迁移题')) for k in keys if k not in shared)
        return level, labels
    if choices:
        return '仅条目', [[k, '仅任务'] for k in choices]
    return '未见直接登记', []


def lessons(rows, notes, corrections, focus):
    topics, bank, refs, matches = catalogue()
    check(rows.keys() == topics.keys(), 'Six-subject task coverage')
    result = {s: {'name': name, 'subject': s, 'tasks': {}, 'standards': {}, 'more': {}}
              for name, s in SUBJECTS.items()}
    covered = defaultdict(list)

    def make(tid, ids, primary=False):
        row = rows[tid]
        t = topics[tid]
        check((t['subject'], t['grade'], t['band']) ==
              (row['学科'], int(row['主年级']), row['学段']), tid)
        for i, qid in enumerate(ids):
            q = bank[qid]
            check(q['topic'] == tid and bool(q.get('transfer')) == bool(i) and not q.get('preview'), qid)
        level, links = matching(tid, ids, row, refs, matches)
        if primary and tid in corrections:
            check(level == '同条直引两题', tid)
            row.update({'基础题': ids[0], '迁移题': ids[1], '课标匹配': level,
                        REF: ' '.join(k for k, role in links if role == '两题')})
        book, scope = choose_book(t, ids)
        task = {'title': t['title'], 'grade': t['grade'], 'band': t['band'], 'goal': t['goal'],
                'pair': [question(bank[qid]) for qid in ids], 'book': book, 'scope': scope,
                'status': level, 'refs': links, 'card': row['知识点']}
        if primary and notes.get(tid):
            task['note'] = notes[tid]
        return task

    def index(uid, task):
        for k, scope in task['refs']:
            if scope == '两题':
                covered[k].append((uid, task))

    used = set()
    for tid, row in rows.items():
        sub = result[row['学科']]
        ids = corrections[tid][:2] if tid in corrections else [row['基础题'], row['迁移题']]
        task = make(tid, ids, True)
        sub['tasks'][tid] = task
        index(tid, task)
        used.add(tuple(ids))

    def extra(uid, tid, ids, ref, card, label):
        sub = result[topics[tid]['subject']]
        check(tuple(ids) not in used and uid not in sub['more'] and uid not in rows, uid)
        task = make(tid, ids)
        check([ref, '两题'] in task['refs'], (uid, task['refs']))
        task.update(origin=tid, ref=ref, focus=label, card=card)
        sub['more'][uid] = task
        index(uid, task)
        used.add(tuple(ids))

    for uid, f in focus.items():
        extra(uid, f['topic'], f['pair'], f['ref'], '英语/'+f['title'], refs[f['ref']]['section'])

    for key, c in refs.items():
        subject = SUBJECTS.get(key.split('/')[0], '科学')
        if not covered[key]:
            # Only pair questions from one registered task, never across tasks or clauses.
            pools = defaultdict(lambda: ([], []))
            for qid in sorted(c['questions']):
                q = bank[qid]
                tid = q['topic']
                if tid in c['topics'] and not q.get('preview') and rows[tid]['课标匹配'] != '课堂观察':
                    pools[tid][int(bool(q.get('transfer')))].append(qid)
            candidates = []
            for tid, pool in pools.items():
                for ids in product(*pool):
                    scope = choose_book(topics[tid], ids)[1]
                    rank = (bool(rows[tid]['知识点']), scope == '同年级资料列两题', scope.startswith('同年级'))
                    candidates.append((rank, tid, ids))
            if candidates:
                _, tid, ids = max(candidates)
                extra(tid+'@'+key, tid, ids, key, rows[tid]['知识点'], c['section'])
        def priority(pair, key=key):
            uid, task = pair
            return (uid in focus and focus[uid]['ref'] == key, bool(task['card']),
                    task['scope'] == '同年级资料列两题', task['scope'].startswith('同年级'))
        selected = max(covered[key], key=priority)[0] if covered[key] else None
        result[subject]['standards'][key] = [c['section'], c['url'], c['outcome'], c['topics'], selected]
    return result
