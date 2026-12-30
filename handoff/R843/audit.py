"""Trace the compulsory registers to actual learner-facing examples and both question IDs."""

import importlib.util
import json
import re
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE.parent / 'R841'))
from humanities import EDITIONS, check, read

# Recheck all original tasks against the question bank, including books and roles.
spec = importlib.util.spec_from_file_location('coverage841', HERE.parent / 'R841/coverage.py')
coverage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(coverage)


def stage(name, section):
    if name in ('science', 'math', 'civics'):
        return ((1, 2), (3, 4), (5, 6), (7, 9))['一二三四'.index(section[1])]
    if name == 'english':
        if m := re.search(r'([一二三])级', section):
            return ((3, 4), (5, 6), (7, 9))['一二三'.index(m[1])]
        if m := re.search(r'([357])\s*[–—至-]\s*([469])\s*年级', section):
            return int(m[1]), int(m[2])
        return 3, 9
    return 7, 9


def reader(base, name):
    blob = base.read(f'study/{name}.js')
    return json.loads(blob[blob.index(b'{') : blob.rindex(b'}') + 1])


def proof(key, clause, ts, tid):
    t = ts[tid]
    ids = [q['id'] for q in t['pair']]
    check(
        t['card']
        and t['goal']
        and [key, '两题'] in t['refs']
        and t.get('origin', tid) in clause['topics']
        and len(set(ids)) == 2
        and set(ids) <= set(clause['questions'])
        and all(q['answer'] and q['feedback'] for q in t['pair']),
        tid,
    )
    return [t['grade'], t['card'], tid, t['title'], *ids, t['scope'], *t['book']]


# Audit-only examples. Leave the English and math reader selections untouched.
EXAMPLES = {
    'math/moe-math-2025/65': 'math.ordered-pair-grid-column-row-natural-position',
    'math/moe-math-2025/124': 'math.compare-parabola-opening-direction-and-width-using-a',
    'math/moe-math-2025/357': 'math.revise-a-mathematical-model-after-its-assumptions-fail',
    'english/en-comp-2025/146': 'english.club-application-support-a-claim-with-specific-experience',
    'english/en-comp-2025/175': 'english.holiday-diary-show-change-of-feeling-with-event',
    'english/en-comp-2025/178': 'english.connect-two-english-clauses-by-addition-contrast-choice-or-result',
    'english/en-comp-2025/195': 'english.fltrp-wusi-seven-lower-distinct-recipe-verb',
}


def core(base, originals):
    tables = coverage.tables(originals)
    src = {r[0]: r for r in tables['sources'][1:]}
    rows = [
        [
            '学科',
            '登记编号',
            '课标章节',
            '学习目标',
            '学段核验范围',
            '核验示例主年级',
            '知识卡',
            '核验示例编号',
            '示例',
            '基础题',
            '迁移题',
            '资料范围',
            '教材或资料',
            '位置',
            '资料链接',
            '默认示例编号',
            '默认主年级',
            '核验选例',
            '库内链接',
            '同版核验原页',
            '核验原件SHA-256',
        ]
    ]
    for name, (subject, edition, digest) in coverage.SOURCES.items():
        d = reader(base, name)
        ts = d['tasks'] | d['more']
        for i, clause in enumerate(read('standards/' + name)[edition]):
            key = f'{name}/{edition}/{i}'
            section, url, goal, available, default = d['standards'][key]
            check(
                section == clause['section']
                and goal == clause['outcome']
                and ts[default].get('origin', default) in available,
                key,
            )
            low, high = stage(name, section)
            candidates = [
                k
                for k in [default, *available]
                if low <= ts[k]['grade'] <= high and ts[k]['card'] and [key, '两题'] in ts[k]['refs']
            ]
            check(candidates, (key, section, ts[default]['grade']))
            tid = default if default in candidates else candidates[0]
            note = '沿用' if default == tid else '另列同学段例题'
            if key in EXAMPLES:
                tid = EXAMPLES[key]
                check(tid in candidates, key)
                note = '另列更贴近目标的例题'
            if key == 'english/en-comp-2025/117':
                topic = 'english.art-label-identify-creator-work-and-form'
                originals_by_id = {
                    q['id']: q for q in read('subjects/english-primary')['questions'] if q['topic'] == topic
                }
                pair = [f'{topic}.q1', f'{topic}.q3']
                check(
                    set(pair) <= set(clause['questions'])
                    and [originals_by_id[x]['transfer'] for x in pair] == [False, True],
                    key,
                )
                note = (
                    '默认示例为礼物礼仪，与艺术展签不符。另见原题库 '
                    + ' 和 '.join(pair)
                    + '，阅读器未选用该题对'
                )
            pdfpage = int(url.split('#page=')[1])
            check(3 < pdfpage <= src[subject][3], (key, url))
            same = src[subject][5] + '#page=' + str(pdfpage)
            check(
                url == same
                or (name == 'english' and i >= 667 and pdfpage == clause['printed_pages'][0] + 3),
                key,
            )
            rows.append(
                [
                    subject,
                    key,
                    section,
                    goal,
                    f'{low}–{high}',
                    *proof(key, clause, ts, tid),
                    default,
                    ts[default]['grade'],
                    note,
                    url,
                    same,
                    digest,
                ]
            )
    check(len(rows) == 1950 and sum(r[3] for r in tables['grades'][1:]) == 13535, 'Six subjects')
    return rows, tables['grades']


def grades(previous, science, practice):
    rows = [previous[0] + ['R843新编题组']]
    for record in previous[1:]:
        r = record.copy()
        subject, g = r[:2]
        if subject == '科学':
            counts = Counter(t[-1] for t in science[1:] if t[0] == g)
            both, split, single = (
                counts['同条直引两题'],
                counts['分条直引'],
                counts['仅基础题'] + counts['仅迁移题'],
            )
            n = 2 * (both + split) + single
            r[11:19] = [both, split, single, counts['仅任务目标'], 0, counts['暂缓'], n, r[5] - n]
            check(sum(r[11:17]) == r[3], g)
        name = next(k for k, v in coverage.SOURCES.items() if v[0] == subject)
        rows.append([*r, sum(x['grade'] == g for x in practice.get(name, []))])
    return rows


def humanities(base, content, originals, expansion=None, *, revisions=()):
    from humanities import collect

    files, _ = collect(base, originals)
    lessons = [
        [
            '学科',
            '主年级',
            '知识卡',
            '要点',
            '讲解',
            '示例编号',
            '基础题',
            '迁移题',
            '对应条款',
            '印刷页',
            '原页',
            '版本',
        ]
    ]
    linked = [
        [
            '学科',
            '登记编号',
            '章节',
            '目标',
            '印刷页',
            '原页',
            '原件SHA-256',
            '要点',
            '主年级',
            '知识卡',
            '示例编号',
            '示例',
            '基础题',
            '迁移题',
            '资料范围',
            '教材或资料',
            '位置',
            '资料链接',
        ]
    ]
    check(content.keys() == EDITIONS.keys(), 'Humanities subjects')
    for name, (subject, edition, count, digest) in EDITIONS.items():
        file = f'study/{name}.js'
        check(files[file] == base.read(file), file)
        d = reader(base, name)
        ts = d['tasks'] | d['more']
        lookup = read('standards/' + name)[edition]
        cards = {t['card'] for t in ts.values() if t['card']}
        layers = [('R841', d['details']), ('R843', content[name]['lessons'])]
        added_cards = list(content[name]['cards'])
        if expansion is not None:
            layers.append(('R844', expansion[name]['lessons']))
            added_cards.extend(expansion[name]['cards'])
        # R844 introduced authored pairs. They already count as focuses in
        # the reader's course.details when the next revision is applied.
        authored_refs = {'R844': {r['ref'] for r in expansion[name]['practice']}} if expansion else {}
        for version, data in revisions:
            # Match the reader: a supplementary lesson counts as a focus, but
            # never replaces the original example in the standards register.
            authored_refs[version] = {r['ref'] for r in data[name]['practice']}
            layers.append((version, data[name]['lessons']))
            added_cards.extend(data[name]['cards'])
        for card in added_cards:
            key = subject + '/' + card['title']
            check(card['rule'].strip() and key not in cards, key)
            cards.add(key)
        selected = {}
        seen = set()
        titles = set()
        primary = set()
        exercised = set()
        for rev, items in layers:
            for item in items:
                tid, ref, title = item['topic'], item['ref'], item['title']
                t = ts[tid]
                if rev != 'R841' and item.get('card'):
                    check(t['card'] != item['card'] and item['card'] in cards, tid)
                    t['card'] = item['card']
                check(
                    tid not in seen and title.strip() and title not in titles and item['rule'].strip(),
                    (tid, title),
                )
                seen.add(tid)
                titles.add(title)
                section, url, _, _, _ = d['standards'][ref]
                row = lookup[int(ref.split('/')[-1])]
                check(item['page'] in row['printed_pages'], tid)
                proof(ref, row, ts, tid)
                lessons.append(
                    [
                        subject,
                        t['grade'],
                        t['card'],
                        title,
                        item['rule'],
                        tid,
                        *(q['id'] for q in t['pair']),
                        ref,
                        item['page'],
                        url.split('#')[0] + '#page=' + str(item['page'] + 3),
                        rev,
                    ]
                )
                ids = {q['id'] for q in t['pair']}
                if rev not in ('R841', 'R843'):
                    low, high = stage(name, section)
                    check(not exercised.intersection(ids) and low <= t['grade'] <= high, tid)
                    if ref not in primary:
                        selected[ref] = (tid, title)
                exercised.update(ids)
                primary.add(ref)
                for code, role in t['refs']:
                    if role == '两题':
                        selected.setdefault(code, (tid, title))
            primary.update(authored_refs.get(rev, ()))
        check(len(selected) == count and selected.keys() == d['standards'].keys(), name)
        for ref, (section, url, goal, ids, _) in d['standards'].items():
            tid, title = selected[ref]
            row = lookup[int(ref.split('/')[-1])]
            low, high = stage(name, section)
            check(ts[tid].get('origin', tid) in ids and low <= ts[tid]['grade'] <= high, (ref, tid))
            linked.append(
                [
                    subject,
                    ref,
                    section,
                    goal,
                    row['printed_pages'][0],
                    url,
                    digest,
                    title,
                    *proof(ref, row, ts, tid),
                ]
            )
    return lessons, linked


def exercises(base, practice):
    rows = [
        [
            '学科',
            '主年级',
            '知识卡',
            '要点',
            '讲解',
            '题组编号',
            '基础题',
            '迁移题',
            '同卡原例',
            '课标编号',
            '课标原页',
            '核对说明',
        ]
    ]
    check(practice.keys() <= {'biology', 'physics', 'chemistry', 'science'}, 'Exercise subjects')
    for name, items in practice.items():
        d = reader(base, name)
        ts = d['tasks']
        prompts = {q['prompt'] for t in (ts | d['more']).values() for q in t['pair']}
        for i, lesson in enumerate(items, 1):
            ref, origin, g = lesson['ref'], lesson['origin'], lesson['grade']
            tid = f'{name}.r843.{i:03d}'
            t = ts[origin]
            section, url, *_ = d['standards'][ref]
            low, high = stage(name, section)
            check(
                t['card']
                and low <= t['grade'] == g <= high
                and len(lesson['pair']) == 2
                and all(lesson[k].strip() for k in ('title', 'rule', 'why')),
                tid,
            )
            for q in lesson['pair']:
                check(
                    q['prompt'].strip()
                    and q['prompt'] not in prompts
                    and q['hint'].strip()
                    and q['feedback'].strip()
                    and 0 <= q['answer'] <= 2
                    and len(set(q['options'])) == len(q['options']) == 3,
                    tid,
                )
                prompts.add(q['prompt'])
            rows.append(
                [
                    d['subject'],
                    g,
                    t['card'],
                    lesson['title'],
                    lesson['rule'],
                    tid,
                    tid + '.basic',
                    tid + '.transfer',
                    origin,
                    ref,
                    url,
                    lesson['why'],
                ]
            )
    return rows
