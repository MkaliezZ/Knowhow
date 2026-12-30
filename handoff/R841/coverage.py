"""Recompute six-subject coverage from original tasks, reviewed question IDs and separate practice."""
import argparse
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from check_r833 import bank, check_book, check_question, check_refs, clauses, digest, payload, read, require

# Each verified edition has three unnumbered leaves before printed page 1.
SOURCES = {
    'math': ('数学', 'moe-math-2025', '01f4a577f991c4a5c63eaeeed22008c0e99172d0d8771b3636efcacea7e4d601'),
    'english': ('英语', 'en-comp-2025', 'a08998470dd3c81bce1d05d3be34d0a5421cd10822c0f8917839bc92d0b1e4c9'),
    'physics': ('物理', 'moe-physics-2025', '10e11465c4866610922ff2840c763ec89083885154b182bf17fbd3440ac909d6'),
    'chemistry': ('化学', 'moe-chemistry-2025', '993b03a1aef0e09e09db049c7a52ad7366e0c5e44a4637bb709f82a8dcf4bafd'),
    'biology': ('生物', 'moe-biology-2025', '7085de949f5431e307d75ec267948ce8743c6a1a4e020fc05f62bc96bd3dc7ad'),
    'science': ('科学', 'moe-science-2025', '32af97512980543a41e5c06a27892ee928d59c26a39232a233b27e217a7593b3'),
}
FILES = {'science': 'stm-science', 'english': 'english-verified'}
ROLES = ('基础题', '迁移题')
STATES = ('同条直引两题', '分条直引两题', '单题直引', '仅任务登记', '课堂观察', '未登记')


def editions(originals):
    pages = json.loads((HERE.parent / 'R816/standards.json').read_bytes())
    pages.update(read('textbooks/standard-pages'))
    for name, (_, code, expected) in SOURCES.items():
        src = pages[code]
        require(src['sha256'] == expected and src.get('offset', 3) == 3, code)
        if originals:
            path = originals / (FILES.get(name, name) + '.pdf')
            require(digest(path) == expected, path)
    return pages


def original_tasks(name, main, cards):
    """Check the actual bank, both original questions, registered edition and clause roles."""
    data = payload(name)
    topics, questions = bank(name, main)
    wanted = {k for k, v in topics.items() if 1 <= v['grade'] <= 9}
    tasks = {k: t for k, t in data['tasks'].items() if 1 <= t['grade'] <= 9}
    more = {k: t for k, t in data['more'].items() if 1 <= t['grade'] <= 9}
    require(wanted == tasks.keys() and not tasks.keys() & more.keys(), name)
    evidence = clauses(name, questions, main['sources'])
    available = defaultdict(set)
    for code, (source, _) in evidence.items():
        require(data['standards'][code][:4] == source, code)
        for key in source[3]:
            available[key].add(code)
    cards.update(data['subject'] + '/' + c['title'] for c in data['cards'] if c['rule'].strip())
    seen, audio = set(), set()
    for key, task in (tasks | more).items():
        origin = task['origin'] if key in more else key
        source = topics[origin]
        require(origin in tasks and all(task[f] == source[f] for f in ('grade', 'band', 'title', 'goal')), key)
        require(not task['card'] or task['card'] in cards, (key, task['card']))
        ids = [q['id'] for q in task['pair']]
        require(len(set(ids)) == len(ids) == 2, key)
        if key in tasks:
            require(not seen.intersection(ids), key)
            seen.update(ids)
        for index, q in enumerate(task['pair']):
            check_question(questions[q['id']], q, origin, index, audio)
        check_book(source, task, ids)
        check_refs(task, origin, ids, available, evidence, name == 'english' and task['grade'] <= 2)
    return tasks, more, {k: row[1] for k, row in data['standards'].items()}


def registrations(tasks):
    by_task, by_question = defaultdict(set), defaultdict(set)
    for key, task in tasks.items():
        for code, role in task['refs']:
            by_task[key].add(code)
            for q, label in zip(task['pair'], ROLES):
                if role in ('两题', label):
                    by_question[q['id']].add(code)
    return by_task, by_question


def review_science(tasks, urls, by_task, by_question):
    owner = {q['id']: key for key, t in tasks.items() for q in t['pair']}
    base = read('standards/r836')
    pdf = base['_sources']['stm-science']['url']
    for code, entry in base['entries'].items():
        urls[code] = base['_sources'][entry['source']]['url'] + '#page=' + entry['pdf_pages'].split('–')[0]
        for key in entry['topics']:
            require(key in tasks, key)
            by_task[key].add(code)
        for qid in entry['questions']:
            require(owner[qid] in entry['topics'], qid)
            by_question[qid].add(code)
    later = read('standards/r838')
    clause = later['clause']
    urls[clause['ref']] = pdf + '#page=' + str(clause['page'])
    for review in (read('standards/r837'), later['review'], read('standards/r839')['review']):
        for key, row in review.items():
            if code := row['ref']:
                require(key in tasks and code in urls, key)
                by_task[key].add(code)
                ids = [row['question']] if row.get('question') else row.get('questions', [])
                for qid in ids:
                    require(owner[qid] == key, qid)
                    by_question[qid].add(code)
    current = read('standards/r841')
    for code, clause in current['clauses'].items():
        urls[code] = pdf + '#page=' + str(clause['printed'] + 3)
    for qid, row in current['review'].items():
        key = row['topic']
        require(owner[qid] == key and by_task[key] and not by_question[qid], qid)
        if code := row['ref']:
            require(code in urls, code)
            by_task[key].add(code)
            by_question[qid].add(code)


def status(key, task, by_task, by_question):
    first, last = (by_question[q['id']] for q in task['pair'])
    if first and last:
        return STATES[0 if first & last else 1]
    if first or last:
        return STATES[2]
    if by_task[key]:
        return STATES[3]
    return STATES[4] if task['status'] == '课堂观察' else STATES[5]


def science_pending(tasks, by_task, by_question):
    rows = [['范围', '主年级', '原任务编号', '原任务', '题型', '原题编号', '题干', '任务已有条款', '说明']]
    review = read('standards/r841')['review']
    for tid, task in tasks.items():
        for role,q in zip(ROLES, task['pair'], strict=True):
            if by_question[q['id']]:
                continue
            if q['id'] in review:
                label, reason = '本轮复核', review[q['id']]['reason']
            elif not by_task[tid]:
                label, reason = '按要求搁置', '座位编号，维持 R840 原判。'
            else:
                label, reason = '原清单外', '任务在 R833 已有登记，本题不在指定的 75 题中。'
                require(task['refs'], tid)
            rows.append([label,task['grade'],tid,task['title'],role,q['id'],q['prompt'],
                         ' '.join(sorted(by_task[tid])),reason])
    require(Counter(r[0] for r in rows[1:]) == {'本轮复核':40, '按要求搁置':2, '原清单外':58},
            'Outstanding science questions')
    return [rows[0], *sorted(rows[1:])]


def practice_counts(name, tasks, more, urls, current):
    old, new = Counter(), Counter()
    groups = ('science', 'science-legacy') if name == 'science' else (name,)
    work = [] if name in ('math', 'english') else [(old, read('standards/r835-' + g)) for g in groups]
    work.append((new, current['subjects'].get(name, [])))
    for counts, rows in work:
        for item in rows:
            source = tasks.get(item['origin']) or more[item['origin']]
            grade = item['grade']
            require(source['card'] and grade == source['grade'] and len(item['pair']) == 2, item['title'])
            require(item['ref'] in urls or (counts is new and item['ref'] in current['clauses']), item['ref'])
            counts[grade] += 1
    return old, new


def tables(originals=None):
    pages = editions(originals)
    main, current = read('curriculum'), read('standards/r841-practice')
    samples = json.loads((HERE / 'samples.json').read_bytes())
    cards = set()
    for layer in [read('concepts'), read('practice/concept-supplement'), read('practice/grade-concepts'),
                  *(json.loads((HERE.parent / version / 'cards.json').read_bytes()) for version in ('R831', 'R832'))]:
        cards.update(c['subject'] + '/' + c['title'] for c in layer['cards'] if c['rule'].strip())
        cards.difference_update(layer.get('retired', []))
    grades = [['学科', '主年级', '知识卡', '原任务', '未单挂卡原任务', '原题', '同年级资料列两题',
               '跨年级或学段资料列两题', '同年级资料作对照', '跨年级或学段资料作对照',
               '已登记原任务', *STATES, '直引原题', '未直引原题', 'R833补充题组', 'R835新编题组', 'R841新编题组']]
    sample = [['学科', '学段', '主题', '主年级', '知识卡', '原任务编号', '原任务', '原基础题', '原迁移题',
               '资料范围', '原例资料', '资料位置', '资料链接', '课标印刷页', 'PDF页', '课标原页',
               '该页登记范围', '原件SHA-256']]
    sources = [['学科', '来源编号', '课标原件', '文件页数', 'PDF页与印刷页之差', '原件链接', 'SHA-256']]
    for name, (subject, code, sha) in SOURCES.items():
        src = pages[code]
        sources.append([subject, code, src.get('title') or src['label'], src['leaves'], 3, src['url'], sha])
        tasks, more, urls = original_tasks(name, main, cards)
        by_task, by_question = registrations(tasks)
        if name == 'science':
            review_science(tasks, urls, by_task, by_question)
            pending = science_pending(tasks, by_task, by_question)
        old, new = practice_counts(name, tasks, more, urls, current)
        extra = Counter(t['grade'] for t in more.values())
        for grade in sorted({t['grade'] for t in tasks.values()}):
            group = {k: t for k, t in tasks.items() if t['grade'] == grade}
            scopes = Counter(t['scope'] for t in group.values())
            states = Counter(status(k, t, by_task, by_question) for k, t in group.items())
            registered = sum(bool(by_task[k]) for k in group)
            direct = sum(bool(by_question[q['id']]) for t in group.values() for q in t['pair'])
            require(registered == sum(states[s] for s in STATES[:4]), (name, grade))
            grades.append([subject, grade, len({t['card'] for t in group.values()} - {''}), len(group),
                           sum(not t['card'] for t in group.values()), 2 * len(group),
                           *(scopes[s] for s in grades[0][6:10]), registered, *(states[s] for s in STATES),
                           direct, 2 * len(group) - direct, extra[grade], old[grade], new[grade]])
        for row in (r for r in samples if r['subject'] == subject):
            key, printed = row['topic'], row['page']
            t = tasks[key]
            ids = [q['id'] for q in t['pair']]
            page = printed + 3
            url = pages[code]['url'] + '#page=' + str(page)
            require(t['card'] and 1 <= printed and page <= pages[code]['leaves'], (key, page))
            labels = []
            for ref in sorted(by_task[key]):
                if urls[ref] == url:
                    roles = [label for label, qid in zip(ROLES, ids) if ref in by_question[qid]]
                    labels.append(ref + '（' + ('两题' if len(roles) == 2 else ''.join(roles) or '仅任务') + '）')
            if name == 'english' and t['grade'] <= 2:
                require(printed == 35 and not by_task[key], key)
                labels.append('预备级表21对读，课堂观察，未作直引')
            require(labels and row['area'].strip() and row['stage'].strip(), (key, printed))
            sample.append([subject, row['stage'], row['area'], t['grade'], t['card'], key, t['title'], *ids,
                           t['scope'], *t['book'], printed, page, url, '；'.join(labels), sha])
    require(len(sample) == len(samples) + 1 and {r[0] for r in sample[1:]} == {s[0] for s in SOURCES.values()},
            'Six-subject sample inventory')
    return {'grades': grades, 'sample': sample, 'sources': sources, 'pending': pending}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='Directory of the six original standard PDFs')
    for key, rows in tables(parser.parse_args().originals).items():
        print(key, len(rows) - 1)
