"""Build and replay the R843 evidence tables and offline study space."""

import argparse
import csv
import io
import json
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

import audit
from audit import check, reader

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent / 'R842/Knowhow-R842.zip'
BUNDLE = HERE / 'Knowhow-R843.zip'
SHA = '14e444e3dbb80a678abba430552de42b528a70be9c6c1c9959a37fd87eda1aa4'
SEAT = 'science.locate-and-check-a-seat-by-row-and-number'
TABLES = {
    'review': '科学复核',
    'checks': '科学补充对照',
    'questions': '科学原题',
    'tasks': '科学任务',
    'pending': '科学未直引原题',
    'grades': '科学分年级',
    'core': '六科课标与例题',
    'coverage': '六科分年级',
    'practice': '理科补充讲解',
    'lessons': '文科要点',
    'humanities': '文科课标与例题',
}


def raw(name):
    return (ROOT / f'content/standards/{name}.json').read_bytes()


def old(base, name, prior='R842'):
    table = base.read('核验/' + prior + TABLES[name] + '.csv').decode('utf-8-sig')
    return list(csv.DictReader(io.StringIO(table), strict=True))


def science(base, data, originals, *, prior='R842', current='r843', expected=65):
    """Replay a round against a complete previous register, preserving both seat questions."""
    tasks = old(base, 'tasks', prior)
    questions = old(base, 'questions', prior)
    outstanding = {x['原题编号']: x for x in old(base, 'pending', prior)}
    bank = reader(base, 'science')
    sources, clauses, review = data['sources'], data['clauses'], data['review']
    check(sources == json.loads(raw('r842'))['sources'], 'Editions')
    check(
        len(review) == expected
        and review.keys() == {k for k, v in outstanding.items() if v['原任务编号'] != SEAT},
        'Open science questions',
    )
    check(
        clauses.keys() == {r['ref'] for r in review.values() if r['ref'].startswith(current + '/')},
        'New codes',
    )
    for key, s in sources.items():
        if originals:
            check(sha256((originals / (key + '.pdf')).read_bytes()).hexdigest() == s['sha256'], key)

    def location(key, page):
        s = sources[key]
        leaf = page + s['offset']
        check(
            page > 0 and leaf <= {'stm-science': 189, 'science-2022': 193, 'science-2017': 101}[key],
            (key, page),
        )
        return [s['year'], page, leaf, s['url'] + '#page=' + str(leaf), s['sha256']]

    report = [
        [
            '范围',
            '主年级',
            '原任务编号',
            '题型',
            '原题编号',
            '题干',
            '正确选项',
            '复核结果',
            '直引条款编号',
            '条款',
            '核验说明',
            '版本',
            '印刷页',
            'PDF页',
            '核对原页',
            '原件SHA-256',
            '资料范围',
            '教材或资料',
            '位置',
            '资料链接',
        ]
    ]
    checks = [['原题编号', '版本', '印刷页', 'PDF页', '补充对照页', '原件SHA-256', '对照说明']]
    pending = [list(next(iter(outstanding.values())))]
    ids = {q['原题号']: q for q in questions}
    new = Counter()
    for qid, row in outstanding.items():
        key = row['原任务编号']
        if key == SEAT:
            pending.append(list(row.values()))
            continue
        item = review[qid]
        code, book, page = item['ref'], item['source'], item['page']
        t = bank['tasks'][key]
        q = t['pair'][['基础题', '迁移题'].index(row['题型'])]
        grade = t['grade']
        check(
            item['topic'] == key
            and qid == q['id']
            and q['prompt'] == row['题干']
            and int(row['主年级']) == grade
            and item['reason'].strip()
            and item['checks']
            and not ids[qid]['直引条款编号'],
            qid,
        )
        check(book == 'stm-science' or str(sources[book]['year']) in t['book'][0], qid)
        section = ''
        if code:
            stage = min(4, (grade + 1) // 2)
            if code in clauses:
                clause = clauses[code]
                check(
                    code.startswith(current + '/' + book + '/')
                    and clause['source'] == book
                    and clause['printed'] == page
                    and clause['stage'] == stage
                    and clause['outcome'].strip(),
                    code,
                )
                section = clause['section']
            else:
                section, url, *_ = bank['standards'][code]
                check(url == location(book, page)[3], qid)
                if code.startswith('r824/' + book + '/'):
                    entry = json.loads(raw('r824'))[book][int(code.split('/')[-1])]
                    check(entry['section'] == section and str(page) == entry['printed_pages'], qid)
                else:
                    check(code.startswith('science/moe-science-2025/') and book == 'stm-science', qid)
            if code.startswith('r824/'):
                check(['一至二', '三至四', '五至六', '七至九'][stage - 1] + '年级' in section, qid)
            else:
                check(section.startswith('第' + '一二三四'[stage - 1] + '学段'), qid)
            new[grade] += 1
            ids[qid].update(课标直接登记='是', 直引条款编号=code, 本轮处理='新增直引')
        for source, n, text in item['checks']:
            check(text.strip() and (source, n) != (book, page), qid)
            checks.append([qid, *location(source, n), text])
        report.append(
            [
                row['范围'],
                grade,
                key,
                row['题型'],
                qid,
                q['prompt'],
                q['answer'],
                '新增直引' if code else '依据不足',
                code,
                section,
                item['reason'],
                *location(book, page),
                t['scope'],
                *t['book'],
            ]
        )

    stats = Counter()
    for q in questions:
        qid = q['原题号']
        if qid not in outstanding:
            q['本轮处理'] = '沿用原登记'
        stats[int(q['主年级'])] += bool(q['直引条款编号'])
    for t in tasks:
        key = t['原任务编号']
        groups = []
        refs = set(t['任务已有条款'].split())
        for role, q in zip(('基础题', '迁移题'), bank['tasks'][key]['pair'], strict=True):
            qid = t[role + '编号']
            check(qid == q['id'] and ids[qid]['原任务编号'] == key and ids[qid]['题干'] == q['prompt'], qid)
            t[role + '登记'] = ids[qid]['直引条款编号']
            group = set(t[role + '登记'].split())
            groups.append(group)
            refs.update(group)
        a, b = groups
        t['任务已有条款'] = ' '.join(sorted(refs))
        t['任务结论'] = (
            '同条直引两题'
            if a & b
            else '分条直引'
            if a and b
            else '仅基础题'
            if a
            else '仅迁移题'
            if b
            else '仅任务目标'
            if refs
            else '暂缓'
        )
        for q in bank['tasks'][key]['pair']:
            qid = q['id']
            if qid in review and not review[qid]['ref']:
                row = outstanding[qid]
                row.update(说明=review[qid]['reason'], 任务已有条款=t['任务已有条款'])
                pending.append(list(row.values()))
    grades = old(base, 'grades', prior)
    for row in grades:
        g = int(row['主年级'])
        check(stats[g] == int(row['累计直引']) + new[g], g)
        row.update(
            原有直引=row['累计直引'], 新增直引=new[g], 累计直引=stats[g], 未直引=int(row['原题']) - stats[g]
        )
    check(
        len(ids) == 1422 and len(tasks) == 711 and len(pending) == expected + 3 - sum(new.values()),
        'Science inventory',
    )

    def table(rows):
        return [list(rows[0]), *[[int(v) if k == '主年级' else v for k, v in r.items()] for r in rows]]

    return {
        'review': report,
        'checks': checks,
        'pending': pending,
        'questions': table(questions),
        'tasks': table(tasks),
        'grades': table(grades),
    }


def build(write, originals):
    def save(name, body):
        file = HERE / name
        if write:
            file.write_bytes(body)
        check(file.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R842 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        js = (HERE / 'register.js').read_bytes()
        inputs = [raw(k) for k in ('r843', 'r843-practice', 'r843-humanities')]
        review, practice, humanities = map(json.loads, inputs)
        old_ui = (HERE.parent / 'R841/study.js').read_bytes()
        ui = (ROOT / 'ui/study.js').read_bytes()
        start, call, end = b'\nstartStudy(', b', false, registerR842(', raw('r842') + b')'
        check(
            all(page.count(token) == 1 for token in (old_ui, start, call, end))
            and b'</script' not in (ui + js + b''.join(inputs)).lower(),
            'Script boundary',
        )
        page = page.replace(old_ui, ui).replace(start, b'\n' + js + start)
        page = page.replace(call, b', false, registerR843(registerR842(').replace(
            end, end + b', ' + b', '.join(inputs) + b')'
        )
        result = science(base, review, originals)
        result['core'], previous = audit.core(base, originals)
        result['coverage'] = audit.grades(previous, result['tasks'], practice)
        result['practice'] = audit.exercises(base, practice)
        result['lessons'], result['humanities'] = audit.humanities(base, humanities, originals)
        reports = {}
        for key, rows in result.items():
            out = io.StringIO(newline='')
            csv.writer(out, lineterminator='\n').writerows(rows)
            body = out.getvalue().encode('utf-8-sig')
            save(key + '.csv', body)
            reports['核验/R843' + TABLES[key] + '.csv'] = body

        def members():
            for name in base.namelist():
                yield name, page if name == 'index.html' else base.read(name)
            yield from reports.items()

        if write:
            with ZipFile(BUNDLE, 'w') as z:
                for name, body in members():
                    info = ZipInfo(name)
                    info.create_system = 3
                    info.external_attr = 0o100644 << 16
                    z.writestr(info, body, compress_type=ZIP_DEFLATED, compresslevel=7)
        with ZipFile(BUNDLE) as z:
            check(z.namelist() == base.namelist() + list(reports), 'ZIP inventory')
            for name, body in members():
                check(z.read(name) == body, name)
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {BUNDLE.name}\n'.encode())
    print(BUNDLE.name, digest, {k: len(v) - 1 for k, v in result.items()})


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    options = parser.parse_args()
    build(options.write, options.originals)
