"""Verify the 98 science decisions against R841 and build the R842 reader."""

import argparse
import csv
import io
import json
import re
from collections import Counter, defaultdict
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent / 'R841/Knowhow-R841.zip'
BUNDLE = HERE / 'Knowhow-R842.zip'
SHA = '8667a6cc4e5a109ce8ce4ce47d44367efbeec8fb13b5a1baf136c4cf1fc2ba34'
SEAT = 'science.locate-and-check-a-seat-by-row-and-number'
ROLES = ['基础题', '迁移题']
GROUPS = {'本轮复核': 'R841 依据不足', '原清单外': 'R841 原清单外'}
TABLES = {
    'review': '科学复核',
    'questions': '科学原题',
    'tasks': '科学任务',
    'pending': '科学未直引原题',
    'sources': '课标原件',
    'grades': '科学分年级',
}


def check(ok, label):
    if not ok:
        raise ValueError(label)


def raw(name):
    return (ROOT / f'content/standards/{name}.json').read_bytes()


def read(base, table):
    text = base.read('核验/R841' + table + '.csv').decode('utf-8-sig')
    return list(csv.DictReader(io.StringIO(text)))


def baseline(base):
    script = base.read('study/science.js')
    bank = json.loads(script[script.index(b'{') : script.rindex(b'}') + 1])['tasks']
    links = defaultdict(set)
    goals = defaultdict(set)
    for key, t in bank.items():
        for code, role in t['refs']:
            goals[key].add(code)
            for label, q in zip(ROLES, t['pair'], strict=True):
                if role in (label, '两题'):
                    links[q['id']].add(code)
    # The R841 table covers only the 168 tasks that were not indexed in R833.
    old = read(base, '任务登记')
    check(
        len(old) == 168 and {r['原任务编号'] for r in old} == {k for k, t in bank.items() if not t['refs']},
        'Later registrations',
    )
    for row in old:
        key = row['原任务编号']
        if row['原任务登记']:
            goals[key].add(row['原任务登记'])
        for label, q in zip(ROLES, bank[key]['pair'], strict=True):
            check(q['id'] == row[label + '编号'], key)
            if code := row[label + '登记']:
                goals[key].add(code)
                links[q['id']].add(code)
    outstanding = {r['原题编号']: r for r in read(base, '科学全库未直引原题')}
    all_ids = {q['id'] for t in bank.values() for q in t['pair']}
    check(
        len(bank) == 711
        and len(all_ids) == 1422
        and len(links) == 1322
        and all_ids - links.keys() == outstanding.keys(),
        'R841 science questions',
    )
    check(bank.keys() - goals.keys() == {SEAT}, 'Unexpected task without an objective')
    return bank, links, goals, outstanding


def check_ref(data, books, key, grade, item):
    code, source, page = item['ref'], item['source'], item['page']
    stage = min(4, (grade + 1) // 2)
    if code in data['clauses']:
        row = data['clauses'][code]
        check(
            code.startswith('r842/' + source + '/')
            and row['stage'] == stage
            and row['source'] == source
            and row['printed'] == page
            and row['outcome'].strip(),
            key,
        )
    elif code.startswith('science/moe-science-2025/'):
        row = books['science']['moe-science-2025'][int(code.split('/')[-1])]
        check(
            source == 'stm-science'
            and page in row['printed_pages']
            and row['section'].startswith('第' + '一二三四'[stage - 1] + '学段'),
            key,
        )
    else:
        layer, edition, number = code.split('/')
        check(source == edition and layer in ('r824', 'r836'), code)
        if layer == 'r836':
            row = books[layer]['entries'][code]
            check(row['source'] == source and row['stage'] == stage, key)
        else:
            row = books[layer][edition][int(number)]
            match = re.search(
                r'([1-6])[至—]([1-6])年级', row['section'].translate(str.maketrans('一二三四五六', '123456'))
            )
            check(match and int(match[1]) <= grade <= int(match[2]), key)
        bounds = list(map(int, row['printed_pages'].split('–')))
        check(bounds[0] <= page <= bounds[-1], key)
    return row['section']


def tables(base, data, originals):
    bank, links, goals, outstanding = baseline(base)
    review = data['review']
    seat = {q['id'] for q in bank[SEAT]['pair']}
    check(len(review) == 98 and review.keys() == outstanding.keys() - seat, 'Question set changed')
    books = {k: json.loads(raw(k)) for k in ('science', 'r824', 'r836')}
    sources = [['原件编号', '版本', '来源', '页码偏移', '原件链接', 'SHA-256']]
    for key, year, offset in [
        ('stm-science', 2025, 3),
        ('science-2022', 2022, 7),
        ('science-2017', 2017, 3),
    ]:
        s = data['sources'][key]
        check(s == dict(books['r824']['_sources'][key], year=year, offset=offset), key)
        if originals:
            check(sha256((originals / (key + '.pdf')).read_bytes()).hexdigest() == s['sha256'], key)
        sources.append([key, year, s['label'], offset, s['url'], s['sha256']])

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
            '核对原页（含未采纳）',
            '补充对照页',
            '资料范围',
            '教材或资料',
            '位置',
            '资料链接',
        ]
    ]
    extra = Counter()
    per_grade = Counter()
    for qid, item in review.items():
        r = outstanding[qid]
        key, code, source, page = (item[k] for k in ('topic', 'ref', 'source', 'page'))
        t = bank[key]
        grade, role = t['grade'], r['题型']
        q = t['pair'][ROLES.index(role)]
        check(
            key == r['原任务编号']
            and qid == q['id']
            and q['prompt'] == r['题干']
            and int(r['主年级']) == grade
            and item['reason'].strip(),
            qid,
        )
        src = data['sources'][source]
        check(0 < page <= 185 and (source == 'stm-science' or str(src['year']) in t['book'][0]), qid)
        section = ''
        if code:
            section = check_ref(data, books, qid, grade, item)
            links[qid].add(code)
            goals[key].add(code)
            extra[r['范围']] += 1
            per_grade[grade] += 1

        def url(n, src=src):
            return src['url'] + '#page=' + str(n + src['offset'])

        supporting = data['clauses'].get(code, {}).get('supporting', [])
        report.append(
            [
                GROUPS[r['范围']],
                grade,
                key,
                role,
                qid,
                q['prompt'],
                q['answer'],
                '新增直引' if code else '依据不足',
                code,
                section,
                item['reason'],
                src['year'],
                page,
                page + src['offset'],
                url(page),
                ' '.join(map(url, supporting)),
                t['scope'],
                *t['book'],
            ]
        )
    check(
        extra == {'本轮复核': 5, '原清单外': 28}
        and len(links) == 1355
        and data['clauses'].keys() <= {x['ref'] for x in review.values()},
        'Review counts',
    )
    questions = [
        ['主年级', '原任务编号', '类型', '原题号', '题干', '课标直接登记', '直引条款编号', '本轮处理']
    ]
    tasks = [
        [
            '主年级',
            '原任务编号',
            '原任务',
            '知识卡',
            '任务已有条款',
            '基础题编号',
            '基础题登记',
            '迁移题编号',
            '迁移题登记',
            '任务结论',
        ]
    ]
    grades = [['主年级', '原任务', '已登记任务', '原题', '原有直引', '新增直引', '累计直引', '未直引']]
    pending = [list(next(iter(outstanding.values())).keys())]
    counts = defaultdict(Counter)
    for key, t in sorted(bank.items(), key=lambda entry: (entry[1]['grade'], entry[0])):
        grade = t['grade']
        counts[grade]['tasks'] += 1
        counts[grade]['registered'] += bool(goals[key])
        a, b = (q['id'] for q in t['pair'])
        first, last = links[a], links[b]
        kind = (
            '同条直引两题'
            if first & last
            else '分条直引'
            if first and last
            else '仅基础题'
            if first
            else '仅迁移题'
            if last
            else '仅任务目标'
            if goals[key]
            else '暂缓'
        )
        codes = ' '.join(sorted(goals[key]))
        tasks.append(
            [
                grade,
                key,
                t['title'],
                t['card'],
                codes,
                a,
                ' '.join(sorted(first)),
                b,
                ' '.join(sorted(last)),
                kind,
            ]
        )
        for role, q in zip(ROLES, t['pair'], strict=True):
            qid = q['id']
            cited = bool(links[qid])
            counts[grade]['direct'] += cited
            action = (
                '按要求搁置'
                if key == SEAT
                else '沿用原登记'
                if qid not in review
                else '新增直引'
                if cited
                else '依据不足'
            )
            questions.append(
                [
                    grade,
                    key,
                    role,
                    qid,
                    q['prompt'],
                    '是' if cited else '否',
                    ' '.join(sorted(links[qid])),
                    action,
                ]
            )
            if not cited:
                row = outstanding[qid].copy()
                if key != SEAT:
                    row.update(范围=GROUPS[row['范围']], 任务已有条款=codes, 说明=review[qid]['reason'])
                pending.append([row[col] for col in pending[0]])
    for grade, c in sorted(counts.items()):
        n = c['tasks'] * 2
        grades.append(
            [
                grade,
                c['tasks'],
                c['registered'],
                n,
                c['direct'] - per_grade[grade],
                per_grade[grade],
                c['direct'],
                n - c['direct'],
            ]
        )
    check(len(pending) == 68 and len(questions) == 1423 and len(tasks) == 712, 'Cumulative tables')
    return {
        'review': report,
        'questions': questions,
        'tasks': tasks,
        'pending': pending,
        'sources': sources,
        'grades': grades,
    }


def build(write, originals):
    def save(name, body):
        path = HERE / name
        if write:
            path.write_bytes(body)
        check(path.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R841 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        start, call = b'\nstartStudy(', b', false, registerR841('
        end = raw('r841-practice') + b')'
        script, content = (HERE / 'register.js').read_bytes(), raw('r842')
        check(
            all(page.count(piece) == 1 for piece in (start, call, end))
            and b'</script' not in (script + content).lower(),
            'Script boundary',
        )
        page = page.replace(start, b'\n' + script + start).replace(
            call, b', false, registerR842(registerR841('
        )
        page = page.replace(end, end + b', ' + content + b')')
        reports = {}
        result = tables(base, json.loads(content), originals)
        for key, rows in result.items():
            out = io.StringIO(newline='')
            csv.writer(out, lineterminator='\n').writerows(rows)
            body = out.getvalue().encode('utf-8-sig')
            save(key + '.csv', body)
            reports['核验/R842' + TABLES[key] + '.csv'] = body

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
