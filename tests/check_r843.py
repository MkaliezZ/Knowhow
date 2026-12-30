"""Cross-check the shipped R843 tables with the frozen reader and original registers."""

import csv
import io
import json
import re
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R843'
BASE = HERE.parent / 'R842/Knowhow-R842.zip'
BUNDLE = HERE / 'Knowhow-R843.zip'
STANDARDS = ROOT / 'content/standards'
SEAT = 'science.locate-and-check-a-seat-by-row-and-number'
CORE = {'math': 358, 'english': 692, 'science': 516, 'physics': 115, 'chemistry': 87, 'biology': 181}
HUMANITIES = {'geography': 98, 'history': 183, 'civics': 280}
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


def read(name):
    return json.loads((STANDARDS / (name + '.json')).read_bytes())


def reader(z, name):
    script = z.read(f'study/{name}.js')
    return json.loads(script[script.index(b'{') : script.rindex(b'}') + 1])


def rows(blob):
    table = list(csv.DictReader(io.StringIO(blob.decode('utf-8-sig'), newline=''), strict=True))
    assert table and all(None not in row and None not in row.values() for row in table)
    return table


def prior(z, name):
    return rows(z.read(f'核验/{name}.csv'))


def unique(records, *fields):
    result = {r[fields[0]] if len(fields) == 1 else tuple(r[k] for k in fields): r for r in records}
    assert len(result) == len(records), fields
    return result


def fields(row, keys, *values):
    for key, value in zip(keys.split(), values, strict=True):
        assert row[key] == str(value), (key, row[key], value)


def science(z, tables):
    data = read('r843')
    decisions, clauses = data['review'], data['clauses']
    sources = unique(prior(z, 'R842课标原件'), '原件编号')
    assert data['sources'] == read('r842')['sources']
    d = reader(z, 'science')
    old = unique(prior(z, 'R842科学未直引原题'), '原题编号')
    seat = {q['id'] for q in d['tasks'][SEAT]['pair']}
    review = unique(tables['review'], '原题编号')
    assert len(seat) == 2 and len(old) == 67 and len(review) == 65
    assert review.keys() == decisions.keys() == old.keys() - seat
    added = {k: v['ref'] for k, v in decisions.items() if v['ref']}
    assert len(added) == 7 and Counter(old[k]['题型'] for k in added) == {'基础题': 4, '迁移题': 3}
    assert clauses.keys() == {code for code in added.values() if code.startswith('r843/')}
    checks = unique(tables['checks'], '原题编号', '版本', '印刷页')
    pending = unique(tables['pending'], '原题编号')
    assert pending.keys() == old.keys() - added.keys() and len(pending) == 60
    assert all(pending[k] == old[k] for k in seat)

    def page(row, key, number, url_field):
        src = sources[key]
        leaf = number + int(src['页码偏移'])
        assert number > 0 and leaf <= {2017: 101, 2022: 193, 2025: 189}[int(src['版本'])]
        fields(
            row,
            '版本 印刷页 PDF页 原件SHA-256 ' + url_field,
            src['版本'],
            number,
            leaf,
            src['SHA-256'],
            src['原件链接'] + '#page=' + str(leaf),
        )

    for qid, item in decisions.items():
        row, prev = review[qid], old[qid]
        task = d['tasks'][item['topic']]
        q = task['pair'][0 if prev['题型'] == '基础题' else 1]
        assert q['id'] == qid and item['reason'].strip() and item['checks']
        assert prev['原任务编号'] == item['topic']
        key, number, code = item['source'], item['page'], item['ref']
        assert key == 'stm-science' or sources[key]['版本'] in task['book'][0]
        page(row, key, number, '核对原页')
        fields(
            row,
            '范围 主年级 原任务编号 题型 题干 正确选项 资料范围 教材或资料 位置 资料链接',
            prev['范围'],
            task['grade'],
            item['topic'],
            prev['题型'],
            q['prompt'],
            q['answer'],
            task['scope'],
            *task['book'],
        )
        fields(row, '直引条款编号 复核结果 核验说明', code, '新增直引' if code else '依据不足', item['reason'])
        if code:
            stage = min(4, (task['grade'] + 1) // 2)
            if code in clauses:
                clause = clauses[code]
                assert clause['source'] == key and clause['stage'] == stage and clause['printed'] == number
                assert code.startswith(f'r843/{key}/') and clause['outcome'].strip()
                section = clause['section']
            else:
                section, url, *_ = d['standards'][code]
                assert url == row['核对原页']
            assert row['条款'] == section and section.startswith('第' + '一二三四'[stage - 1] + '学段')
        else:
            assert not row['条款'] and pending[qid]['说明'] == item['reason']
        for source, number2, reason in item['checks']:
            assert reason.strip() and (key, number) != (source, number2)
            check = checks.pop((qid, sources[source]['版本'], str(number2)))
            page(check, source, number2, '补充对照页')
            assert check['对照说明'] == reason
    assert not checks

    questions = unique(tables['questions'], '原题号')
    tasks = unique(tables['tasks'], '原任务编号')
    assert len(questions) == 1422 and len(tasks) == 711 and tasks.keys() == d['tasks'].keys()
    assert {k for k, v in questions.items() if not v['直引条款编号']} == pending.keys()
    for prev in prior(z, 'R842科学原题'):
        qid = prev['原题号']
        assert bool(prev['直引条款编号']) == (qid not in old)
        if qid in added:
            prev.update(课标直接登记='是', 直引条款编号=added[qid], 本轮处理='新增直引')
        elif qid not in old:
            prev['本轮处理'] = '沿用原登记'
        assert questions[qid] == prev, qid

    counts = Counter()
    for prev in prior(z, 'R842科学任务'):
        tid = prev['原任务编号']
        task = d['tasks'][tid]
        refs = set(prev['任务已有条款'].split())
        for role, q in zip(('基础题', '迁移题'), task['pair'], strict=True):
            qid = q['id']
            assert prev[role + '编号'] == qid
            r = questions[qid]
            fields(r, '原任务编号 主年级 类型 题干', tid, task['grade'], role, q['prompt'])
            prev[role + '登记'] = r['直引条款编号']
            refs.update(r['直引条款编号'].split())
        a, b = (set(prev[k].split()) for k in ('基础题登记', '迁移题登记'))
        kind = (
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
        prev.update(任务已有条款=' '.join(sorted(refs)), 任务结论=kind)
        assert tasks[tid] == prev, tid
        counts[task['grade'], kind] += 1
    for qid, row in pending.items():
        assert row == old[qid] | {'说明': row['说明'], '任务已有条款': tasks[row['原任务编号']]['任务已有条款']}
    grades = unique(tables['grades'], '主年级')
    assert len(grades) == 9
    for r in prior(z, 'R842科学分年级'):
        g = r['主年级']
        new = sum(old[k]['主年级'] == g for k in added)
        left = sum(row['主年级'] == g for row in pending.values())
        fields(
            grades[g],
            '原任务 已登记任务 原题 原有直引 新增直引 累计直引 未直引',
            r['原任务'],
            r['已登记任务'],
            r['原题'],
            r['累计直引'],
            new,
            int(r['原题']) - left,
            left,
        )
    return counts


def grade_range(name, section):
    if name in ('science', 'math', 'civics'):
        return [(1, 2), (3, 4), (5, 6), (7, 9)]['一二三四'.index(section[1])]
    if name == 'english':
        level = re.search(r'([一二三])级', section)
        if level:
            return [(3, 4), (5, 6), (7, 9)]['一二三'.index(level[1])]
        years = re.search(r'([357])\s*[–—至-]\s*([469])\s*年级', section)
        return tuple(map(int, years.groups())) if years else (3, 9)
    return 7, 9


def proof(row, d, code, tid, raw, card=None):
    task = d['tasks'].get(tid) or d['more'][tid]
    origin = task.get('origin', tid)
    assert origin in raw['topics'] and origin in d['standards'][code][3], (code, tid)
    assert [code, '两题'] in task['refs'] and task['goal'].strip(), (code, tid)
    a, b = task['pair']
    ids = [a['id'], b['id']]
    assert len(set(ids)) == 2 and set(ids) <= set(raw['questions']), (code, tid)
    assert all(q['prompt'] and q['answer'] and q['feedback'] for q in (a, b))
    low, high = grade_range(d['name'], raw['section'])
    assert low <= task['grade'] <= high, (code, tid)
    card = card or task['card']
    assert card and card.startswith(d['subject'] + '/')
    fields(row, '学科 知识卡 基础题 迁移题', d['subject'], card, *ids)
    if '示例' in row:
        fields(row, '示例 资料范围 教材或资料 位置 资料链接', task['title'], task['scope'], *task['book'])
    if '学段核验范围' in row:
        fields(row, '核验示例主年级 学段核验范围', task['grade'], f'{low}–{high}')
    else:
        fields(row, '主年级', task['grade'])


def practice(d, items, examples):
    name = d['name']
    earlier = read('r841-practice')['subjects'].get(name, [])
    earlier += read('r835-' + name)
    if name == 'science':
        earlier += read('r835-science-legacy')
    bank = list(d['tasks'].values()) + list(d['more'].values()) + earlier
    prompts = {q['prompt'].strip() for t in bank for q in t['pair']}
    titles = {t['title'] for t in earlier + d['details'] + d['cards']}
    for i, t in enumerate(items, 1):
        key = f'{name}.r843.{i:03d}'
        origin, code = t['origin'], t['ref']
        task = d['tasks'][origin]
        section, url, _, ids, _ = d['standards'][code]
        low, high = grade_range(name, section)
        assert origin in ids and task['card'] and low <= t['grade'] == task['grade'] <= high, key
        assert t['title'] not in titles and all(t[k].strip() for k in ('title', 'rule', 'why'))
        titles.add(t['title'])
        assert len(t['pair']) == 2
        for q in t['pair']:
            assert all(q[k].strip() for k in ('prompt', 'hint', 'feedback'))
            assert q['prompt'].strip() not in prompts, key
            prompts.add(q['prompt'].strip())
            assert len(q['options']) == len({a.strip() for a in q['options'] if a.strip()}) == 3
            assert type(q['answer']) is int and q['answer'] in range(3)
        fields(
            examples.pop(key),
            '学科 主年级 知识卡 要点 讲解 基础题 迁移题 同卡原例 课标编号 课标原页 核对说明',
            d['subject'],
            t['grade'],
            task['card'],
            t['title'],
            t['rule'],
            key + '.basic',
            key + '.transfer',
            origin,
            code,
            url,
            t['why'],
        )


def core(z, tables, science_counts):
    source = unique(prior(z, 'R841核对原件'), '学科')
    entries = unique(tables['core'], '登记编号')
    examples = unique(tables['practice'], '题组编号')
    exercises = read('r843-practice')
    assert {k: len(v) for k, v in exercises.items()} == {
        'physics': 4,
        'chemistry': 2,
        'biology': 2,
        'science': 7,
    }
    assert len(entries) == 1949 and len(examples) == 15
    # Alternate examples belong to the audit table only. Keep the reader's defaults.
    alternatives = {k for k, r in entries.items() if r['核验示例编号'] != r['默认示例编号']}
    assert alternatives == {k for k, r in entries.items() if r['核验选例'].startswith('另列')}
    assert Counter(entries[k]['学科'] for k in alternatives) == {'数学': 7, '英语': 6}
    art = 'english/en-comp-2025/117'
    pair = [f'english.art-label-identify-creator-work-and-form.q{i}' for i in (1, 3)]
    assert set(pair) <= set(read('english')['en-comp-2025'][117]['questions'])
    primary = ROOT / 'content/subjects/english-primary.json'
    roles = {q['id']: q['transfer'] for q in json.loads(primary.read_bytes())['questions'] if q['id'] in pair}
    assert roles == {pair[0]: False, pair[1]: True}
    assert entries[art]['同版核验原页'].endswith('#page=27')
    assert all(qid in entries[art]['核验选例'] for qid in pair)
    assert set(pair).isdisjoint((entries[art]['基础题'], entries[art]['迁移题']))
    coverage = unique(tables['coverage'], '学科', '主年级')
    last = unique(prior(z, 'R841六科分年级'), '学科', '主年级')
    assert coverage.keys() == last.keys() and sum(int(r['原题']) for r in coverage.values()) == 27070
    for name, total in CORE.items():
        d = reader(z, name)
        subject = d['subject']
        src = source[subject]
        edition = src['来源编号']
        standards = read(name)[edition]
        assert len(standards) == total
        if name in ('math', 'english'):
            file = 'study/' + name + '.js'
            assert z.read(file) == (HERE.parent / 'R833' / file).read_bytes()
        else:
            practice(d, exercises[name], examples)
        for i, clause in enumerate(standards):
            code = f'{name}/{edition}/{i}'
            r = entries.pop(code)
            section, url, goal, _, default = d['standards'][code]
            assert section == clause['section'] and goal == clause['outcome']
            t = d['tasks'].get(default) or d['more'][default]
            fields(
                r,
                '课标章节 学习目标 默认示例编号 默认主年级 库内链接 核验原件SHA-256',
                section,
                goal,
                default,
                t['grade'],
                url,
                src['SHA-256'],
            )
            leaf = int(url.rsplit('#page=', 1)[1])
            assert 3 < leaf <= int(src['文件页数'])
            assert r['同版核验原页'] == src['原件链接'] + '#page=' + str(leaf)
            assert r['核验选例'].strip()
            proof(r, d, code, r['核验示例编号'], clause)

        totals = Counter(t['grade'] for t in d['tasks'].values() if t['grade'] <= 9)
        supplements = Counter(t['grade'] for t in exercises.get(name, []))
        for g, size in totals.items():
            key = subject, str(g)
            r, prev = coverage[key], last[key]
            fields(r, '原任务 原题 R843新编题组', size, 2 * size, supplements[g])
            if name == 'science':
                same, split, basic, transfer, target, pending = (
                    science_counts[g, k]
                    for k in ('同条直引两题', '分条直引', '仅基础题', '仅迁移题', '仅任务目标', '暂缓')
                )
                direct = 2 * (same + split) + basic + transfer
                prev.update(
                    同条直引两题=str(same),
                    分条直引两题=str(split),
                    单题直引=str(basic + transfer),
                    仅任务登记=str(target),
                    未登记=str(pending),
                    直引原题=str(direct),
                    未直引原题=str(2 * size - direct),
                )
            assert r == prev | {'R843新编题组': str(supplements[g])}, key
    assert not entries and not examples


def humanities(z, tables):
    incoming = read('r843-humanities')
    assert incoming.keys() == HUMANITIES.keys()
    register = unique(prior(z, 'R841文科课标'), '条款')
    linked = unique(tables['humanities'], '登记编号')
    lessons = unique(tables['lessons'], '示例编号')
    assert linked.keys() == register.keys() and len(register) == sum(HUMANITIES.values())
    assert sum(r['版本'] == 'R841' for r in lessons.values()) == 148
    for name, count in HUMANITIES.items():
        d = reader(z, name)
        assert len(d['standards']) == count
        ts = d['tasks'] | d['more']
        raw = read(name)
        cards = {t['card'] for t in ts.values() if t['card']}
        for c in incoming[name]['cards']:
            card = d['subject'] + '/' + c['title']
            assert c['rule'].strip() and c['title'].strip() and card not in cards
            cards.add(card)
        selected, titles = {}, set()
        for rev, items in [('R841', d['details']), ('R843', incoming[name]['lessons'])]:
            for t in items:
                tid, code = t['topic'], t['ref']
                task = ts[tid]
                card = t.get('card') or task['card']
                assert card in cards and t['title'].strip() and t['rule'].strip() and t['title'] not in titles
                titles.add(t['title'])
                r = lessons.pop(tid)
                _, edition, idx = code.split('/')
                clause = raw[edition][int(idx)]
                assert t['page'] in clause['printed_pages']
                url = register[code]['课标原页'].split('#')[0] + '#page=' + str(t['page'] + 3)
                fields(
                    r, '版本 要点 讲解 对应条款 印刷页 原页', rev, t['title'], t['rule'], code, t['page'], url
                )
                proof(r, d, code, tid, clause, card)
                for ref, role in task['refs']:
                    if role == '两题':
                        selected.setdefault(ref, r)
        assert selected.keys() == d['standards'].keys(), name
        for code, lesson in selected.items():
            r, old = linked[code], register[code]
            _, edition, idx = code.split('/')
            clause = raw[edition][int(idx)]
            fields(
                r,
                '章节 目标 印刷页 原页 原件SHA-256',
                old['章节'],
                old['目标'],
                old['印刷页'],
                old['课标原页'],
                old['原件SHA-256'],
            )
            assert (r['章节'], r['目标']) == (clause['section'], clause['outcome'])
            for key in ('要点', '主年级', '知识卡', '示例编号', '基础题', '迁移题'):
                assert r[key] == lesson[key], (code, key)
            proof(r, d, code, r['示例编号'], clause, r['知识卡'])
    assert not lessons


def audit_archive(base, z):
    reports = {name: '核验/R843' + label + '.csv' for name, label in TABLES.items()}
    assert len(z.namelist()) == len(set(z.namelist()))
    assert set(z.namelist()) == set(base.namelist()) | set(reports.values())
    # Keep the old study scripts (including English and math), audio and prior registers intact.
    for name in base.namelist():
        if name != 'index.html':
            assert z.read(name) == base.read(name), name
    page = z.read('index.html')
    api = (ROOT / 'src/api.rs').read_text()
    assert b', false, registerR843(registerR842(' in page
    assert ', true, registerR843(registerR842(' in api
    for path in [
        HERE / 'register.js',
        STANDARDS / 'r843.json',
        STANDARDS / 'r843-practice.json',
        STANDARDS / 'r843-humanities.json',
    ]:
        assert page.count(path.read_bytes()) == 1, path
        assert str(path.relative_to(ROOT)) in api, path
    assert page.count((ROOT / 'ui/study.js').read_bytes()) == 1
    assert {f.stem for f in HERE.glob('*.csv')} == reports.keys()
    tables = {}
    for name, member in reports.items():
        blob = z.read(member)
        assert blob == (HERE / (name + '.csv')).read_bytes() and blob.startswith(b'\xef\xbb\xbf'), name
        tables[name] = rows(blob)
    return tables


def check_links(tables):
    download = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R843/' + BUNDLE.name
    for f in (ROOT / 'README.md', ROOT / 'README.en.md', HERE / 'README.md'):
        text = f.read_text()
        assert '](' + download + ')' in text[:2200], f
        if f.parent == ROOT:
            summary = text.split('## ', 1)[1].split('**R842', 1)[0]
            for n in (
                len(tables['lessons']),
                sum(r['版本'] == 'R843' for r in tables['lessons']),
                len(tables['humanities']),
                len(tables['core']),
                len(tables['questions']) - len(tables['pending']),
            ):
                assert f'{n:,}' in summary, (f, n)
            for url in (
                'https://github.com/MkaliezZ/Knowhow/releases/latest',
                'handoff/R843/README.md',
                'handoff/R843/SHA256SUMS.txt',
            ):
                assert '](' + url + ')' in text[:2200], (f, url)
        for link in re.findall(r'\]\(([^)]+)\)', text):
            path = link.split('#', 1)[0]
            if path and '://' not in path and (f.parent == HERE or 'R843' in path):
                assert (f.parent / path).is_file(), (f, link)


def check():
    assert (
        sha256(BASE.read_bytes()).hexdigest()
        == '14e444e3dbb80a678abba430552de42b528a70be9c6c1c9959a37fd87eda1aa4'
    )
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    assert (HERE / 'SHA256SUMS.txt').read_text() == f'{digest}  {BUNDLE.name}\n'
    with ZipFile(BASE) as base, ZipFile(BUNDLE) as z:
        tables = audit_archive(base, z)
        counts = science(z, tables)
        core(z, tables, counts)
        humanities(z, tables)
    check_links(tables)
    print(
        'R843 verified. 65 reviewed, 7 added, 58 deferred and 2 frozen. '
        f'1,949 core entries, 15 new pairs, {len(tables["lessons"])} humanities lessons '
        f'for {len(tables["humanities"])} entries. ZIP and links verified.'
    )


if __name__ == '__main__':
    check()
