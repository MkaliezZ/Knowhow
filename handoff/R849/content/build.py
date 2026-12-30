"""Map the compulsory-grade subject banks to reader cards and exact evidence."""
from base64 import b64encode
from collections import defaultdict
import csv
import io
import json
from pathlib import Path
from runpy import run_path
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
BASE = ROOT / 'handoff/R848/Knowhow-R848.zip'
BANKS = {
    'it': 'information-technology',
    'arts': 'arts',
    'pe': 'physical-education',
    'labor': 'labor',
    'practice': 'integrated-practice',
}


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def require(ok, description):
    if not ok:
        raise ValueError(description)


def registries(name, topics, legacy, pages):
    """Keep registry keys stable. The 2017 outline has activities and annexes."""
    result = {}
    data = read('standards/' + name)
    if name == 'integrated-practice':
        for i, item in enumerate(data['activities']):
            if item['topic'] in topics:
                result[f'{name}/activities/{i}'] = {
                    **item, 'topics': [item['topic']], 'section': item['locator'],
                }
        return result
    for source, entries in data.items():
        for i, clause in enumerate(entries):
            if not topics.keys() & set(clause['topics']):
                continue
            section = clause['section']
            if source in pages:
                volume = pages[source]
                first = volume['sections'][section][0]
                url = volume['url'] + '#page=' + str(first + 3)
            else:
                url = clause['reference']
                page = clause['printed_pages']
                if '印刷' not in section:
                    section += ' · 印刷第' + '、'.join(map(str, page)) + '页'
            result[f'{name}/{source}/{i}'] = {**clause, 'section': section, 'reference': url}
        for i, clause in enumerate(legacy.get(source, [])):
            if topics.keys() & set(clause['topics']):
                url = legacy['_sources'][source]['url'] + '#page=' + clause['pdf_pages'].split('–')[0]
                result[f'r824/{source}/{i}'] = {
                    **clause, 'reference': url,
                    'section': clause['section'] + ' · 印刷第' + clause['printed_pages'] + '页',
                }
    return result


def exercise(q, figure_svg):
    result = {k: q[k] for k in ('id', 'prompt', 'hint', 'feedback', 'transfer')}
    result['label'] = '迁移题' if q['transfer'] else '基础题'
    if q['type'] == 'choice':
        i = q['correct']
        result['options'] = q['options']
        result['answer'] = 'ABCDEFGH'[i] + ' · ' + q['options'][i]
    else:
        require(q['type'] == 'number', q['id'])
        unit = q.get('unit', '')
        result.update(value=q['value'], tolerance=q.get('tolerance', 0), unit=unit,
                      answer=str(q['value']).removesuffix('.0') + unit)
    if q.get('figure'):
        result['image'] = 'data:image/svg+xml;base64,' + b64encode(figure_svg(q['figure'])).decode()
        result['caption'] = q['figure']['caption']
    if q.get('audio'):
        require((ROOT / 'content/audio' / q['audio']).is_file(), q['id'])
        result['audio'] = q['audio']
    return result


def book_evidence(t, ids):
    """An edition may cover a different year, a range, or just one question."""
    def score(e):
        listed = sum(i in e.get('diagnostic_questions', []) for i in ids)
        same = e.get('grade') == t['grade'] and e.get('band', t['band']) == t['band']
        lo, hi = e.get('grade_range', (0, 0))
        return listed, same, lo <= t['grade'] <= hi, hi <= 9, bool(e.get('location'))

    editions = [e for e in t['editions'] if e.get('reference')]
    best = max(editions, key=score)
    count, same, in_range, _, _ = score(best)
    if 'grade' in best:
        grade = str(best['grade']) + ' 年级'
        kind = '同年级资料' if same else '跨年级或学段资料'
    elif 'grade_range' in best:
        grade = '–'.join(map(str, best['grade_range'])) + ' 年级'
        kind = '适用年级段资料' if in_range else '跨年级或学段资料'
    else:
        grade = '未指定年级'
        kind = '通用资料'
    if count:
        listed = [label for q, label in ids.items() if q in best.get('diagnostic_questions', [])]
        kind += '列' + ('两题' if count == 2 else listed[0])
    else:
        kind += '作对照'
    label = f"{best['name']} · {best['volume']}（资料 {grade}）"
    return [label, best['location'], best['reference']], kind


def sets_for_topic(row, pool, t, refs):
    """Preserve the original pair. Pair extras only with matching direct evidence."""
    primary = (row['基础题'], row['迁移题'])
    yield primary
    # Prefer a pair on the same printed page over a pair linked only by a clause.
    unused = dict.fromkeys(qid for qid in pool if qid not in primary)
    for anchor in [*t['editions'], *refs]:
        ids = anchor.get('diagnostic_questions', anchor.get('questions', []))
        basic, transfer = [], []
        for i in ids:
            if i in unused:
                (transfer if pool[i]['transfer'] else basic).append(i)
        for pair in zip(basic, transfer):
            for qid in pair:
                del unused[qid]
            yield pair
    for qid in unused:
        yield (qid,)


def make_course(prefix, name, groups, previous, legacy, pages, figure_svg):
    data = read('subjects/' + name)
    topics = {t['id']: t for t in data['topics'] if 1 <= t['grade'] <= 9}
    subject = next(iter(topics.values()))['subject']
    rows = {tid: r for tid, r in previous.items() if r['学科'] == subject and 1 <= int(r['主年级']) <= 9}
    require(rows.keys() == topics.keys(), name)
    course = dict(name=prefix, subject=subject, tasks={}, more={}, standards={}, cards=[], details=[], links=[])
    owners = {tid: r['知识点'] for tid, r in rows.items() if r['知识点']}
    for title, group in groups.items():
        if group.get('rule'):
            course['cards'].append(dict(title=title, rule=group['rule']))
        for tid in group['ids']:
            require(tid in topics and tid not in owners, tid)
            owners[tid] = subject + '/' + title
    require(owners.keys() == topics.keys(), (name, topics.keys() - owners.keys()))

    bank = defaultdict(dict)
    for q in data['questions']:
        if q['topic'] in topics:
            require(not q.get('preview'), q['id'])
            bank[q['topic']][q['id']] = q

    clauses = registries(name, topics, legacy, pages)
    matches = defaultdict(dict)
    for code, clause in clauses.items():
        for tid in clause['topics']:
            if tid in topics:
                matches[tid][code] = clause
    attached = defaultdict(list)
    for tid, t in topics.items():
        row = rows[tid]
        require(tid.startswith(prefix + '.') and t['subject'] == subject and t['title'] == row['原任务']
                and t['grade'] == int(row['主年级']), tid)
        require(t['explanation'].strip() and t['goal'].strip(), tid)
        course['details'].append(dict(topic=tid, title=t['title'], rule=t['explanation']))
        pool = bank[tid]
        used = set()
        groups_for_topic = sets_for_topic(row, pool, t, matches[tid].values())
        for index, qids in enumerate(groups_for_topic):
            require(not used.intersection(qids), qids)
            used.update(qids)
            pair = [exercise(pool[qid], figure_svg) for qid in qids]
            if not index or len(pair) == 2:
                require([q['transfer'] for q in pair] == [False, True], qids)
            ids = {q['id']: q['label'] for q in pair}
            book, scope = book_evidence(t, ids)
            refs, notes, cited = [], [], set()
            uid = tid if not index else tid + '@' + qids[0]
            for code, clause in matches[tid].items():
                hit = [i for i in qids if i in clause['questions']]
                if not hit and index:
                    continue
                if hit:
                    cited.update(hit)
                    reason = clause.get('reasons', {}).get(tid)
                    if reason:
                        notes.append(reason)
                kind = '两题' if len(hit) == 2 else ids[hit[0]] if hit else '仅任务'
                refs.append([code, kind])
                attached[code].append((kind, uid))
            refs.sort(key=lambda r: {'两题': 0, '基础题': 1, '迁移题': 2, '仅任务': 3}[r[1]])
            if len(cited) == 2:
                status = '同条直引两题' if refs[0][1] == '两题' else '分条直引'
            elif cited:
                status = '单题直引'
            else:
                status = '仅条目' if refs else '未见直接登记'
            if scope.startswith('跨年级或学段'):
                notes.append('资料适用年级与本任务的建议年级不同，仅供对照。')
            item = dict(title=t['title'], grade=t['grade'], band=t['band'], goal=t['goal'],
                        card=owners[tid], book=book, scope=scope, status=status, refs=refs, pair=pair)
            if notes:
                item['note'] = ' '.join(dict.fromkeys(notes))
            if not index:
                course['tasks'][tid] = item
            else:
                item.update(origin=tid, title=t['title'] + ' · 加练 ' + str(index),
                            explanation={'topic': tid, 'title': t['title']}, subrule=t['explanation'])
                course['more'][uid] = item
        require(used == pool.keys(), tid)
    for code, clause in clauses.items():
        tagged = attached[code]
        selected = next((uid for kind, uid in tagged if kind == '两题'), None)
        candidates = [uid for _, uid in tagged]
        require(candidates, code)
        course['standards'][code] = [clause['section'], clause['reference'], clause['outcome'], candidates, selected]
    return course


def practice_themes(course, figure_svg):
    """Attach each eligible annex once. The new questions are our applications."""
    data = read('standards/integrated-practice')
    additions = json.loads((HERE / 'activities.json').read_bytes())
    new = {x['theme']: x for x in additions}
    require(len(new) == len(additions), 'Repeated activity')
    seen_prompts = {q['prompt'] for q in read('subjects/integrated-practice')['questions']}
    available_cards = {t['card'] for t in course['tasks'].values()}
    for n, theme in enumerate(data['themes']):
        low, high = theme['grade_range']
        if high > 9:
            continue
        tid = theme['topic']
        code = f'integrated-practice/themes/{n}'
        member = theme['id']
        activity = new.pop(member, None)
        owner = course['tasks'][tid]
        title = theme['volume'] + ' · ' + theme['title']
        if activity:
            uid, grade = activity['id'], activity['grade']
            card = course['subject'] + '/' + activity['card']
            require(uid not in course['more'] and uid not in course['tasks'] and card in available_cards, uid)
            require(low <= grade <= high and theme['band'] == ('小学' if grade <= 6 else '初中'), uid)
            pair = []
            for i, q in enumerate(activity['pair']):
                require(q['id'] == uid + ('.transfer' if i else '.basic') and q['transfer'] == bool(i), uid)
                require(q['prompt'] not in seen_prompts and len(set(q['options'])) == 3
                        and 0 <= q['correct'] < 3 and q['hint'] and q['feedback'], uid)
                seen_prompts.add(q['prompt'])
                pair.append(exercise(q, figure_svg))
            require(len(pair) == 2, uid)
            owner = dict(
                origin=tid, title=activity['title'], grade=grade, band=theme['band'], card=card,
                goal=theme['task'], scope='按主题设计', status='推荐主题 · 练习另编', pair=pair,
                book=[data['edition'] + ' · ' + title, theme['locator'], theme['reference']],
                refs=[[code, '仅主题']], note='主年级是教学建议。附件提供活动主题，讲解和两道题为本库新编。',
            )
            course['more'][uid] = owner
            course['details'].append(dict(topic=uid, title=activity['title'], rule=activity['rule'], ref=code))
            course['standards'][code] = [theme['locator'], theme['reference'], theme['title'], [uid], None]
        owner.setdefault('activities', {})[member] = [
            title, theme['reference'], theme['task'], theme['artifact'], theme['observation'],
        ]
    require(not new, new.keys())


def courses():
    groups = json.loads((HERE / 'groups.json').read_bytes())
    legacy = read('standards/r824')
    pages = read('textbooks/standard-pages')
    with ZipFile(BASE) as archive:
        with archive.open('核验/条目.csv') as f:
            previous = {r['原编号']: r for r in csv.DictReader(io.TextIOWrapper(f, encoding='utf-8-sig'))}
    sys.path.insert(0, str(ROOT / 'tests'))
    try:
        figure_svg = run_path(str(ROOT / 'tests/export_core_practice.py'))['figure_svg']
    finally:
        sys.path.pop(0)
    result = [make_course(k, name, groups.get(k, {}), previous, legacy, pages, figure_svg)
              for k, name in BANKS.items()]
    practice_themes(next(d for d in result if d['name'] == 'practice'), figure_svg)
    return result


if __name__ == '__main__':
    for course in courses():
        exercises = [q for g in ('tasks', 'more') for t in course[g].values() for q in t['pair']]
        print(course['subject'], len(course['tasks']), len(course['more']), len(exercises),
              len(course['standards']), len(course['cards']))
