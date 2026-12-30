"""Replay R844 against the unchanged R843 register and the original question banks."""

import re
from collections import Counter
from hashlib import sha256
from zipfile import ZipFile

from check_r843 import (
    HUMANITIES,
    ROOT,
    SEAT,
    STANDARDS,
    fields,
    grade_range,
    prior,
    proof,
    read,
    reader,
    rows,
    unique,
)

HERE = ROOT / 'handoff/R844'
BASE = HERE.parent / 'R843/Knowhow-R843.zip'
BUNDLE = HERE / 'Knowhow-R844.zip'
ADDED = {
    'science.test-measure-and-improve-powered-car.z-pep-3b-test-01': 'science/moe-science-2025/111',
    'science.photosynthesis-requirements-and-products.z-pep-6a-photo-01': 'r844/stm-science/61',
}


def verify_page(sources, row, key, number, link):
    source = sources[key]
    leaf = number + int(source['页码偏移'])
    assert 0 < number < leaf <= {'2017': 101, '2022': 193, '2025': 189}[source['版本']]
    fields(
        row,
        '版本 印刷页 PDF页 原件SHA-256 ' + link,
        source['版本'],
        number,
        leaf,
        source['SHA-256'],
        source['原件链接'] + '#page=' + str(leaf),
    )


def science(z, tables):
    data = read('r844')
    bank = reader(z, 'science')
    sources = unique(prior(z, 'R842课标原件'), '原件编号')
    assert data['sources'] == read('r843')['sources']
    previous = unique(prior(z, 'R843科学未直引原题'), '原题编号')
    seat = {q['id'] for q in bank['tasks'][SEAT]['pair']}
    pending = unique(tables['pending'], '原题编号')
    review = unique(tables['review'], '原题编号')
    checks = unique(tables['checks'], '原题编号', '版本', '印刷页')
    assert len(previous) == 60 and len(seat) == 2
    assert review.keys() == data['review'].keys() == previous.keys() - seat
    assert {k: v['ref'] for k, v in data['review'].items() if v['ref']} == ADDED
    assert data['clauses'].keys() == {'r844/stm-science/61'}
    assert pending.keys() == previous.keys() - ADDED.keys()
    assert all(pending[k] == previous[k] for k in seat)

    for qid, item in data['review'].items():
        old, r = previous[qid], review[qid]
        tid, code = item['topic'], item['ref']
        t = bank['tasks'][tid]
        q = t['pair'][['基础题', '迁移题'].index(old['题型'])]
        assert tid == old['原任务编号'] and qid == q['id'] and q['prompt'] == old['题干']
        assert item['reason'].strip() and item['checks']
        fields(
            r,
            '范围 主年级 原任务编号 题型 题干 正确选项 资料范围 教材或资料 位置 资料链接',
            old['范围'],
            t['grade'],
            tid,
            old['题型'],
            q['prompt'],
            q['answer'],
            t['scope'],
            *t['book'],
        )
        fields(r, '复核结果 直引条款编号 核验说明', '新增直引' if code else '依据不足', code, item['reason'])
        key, page = item['source'], item['page']
        verify_page(sources, r, key, page, '核对原页')
        assert key == 'stm-science' or sources[key]['版本'] in t['book'][0]
        if code:
            assert old['题型'] == '基础题'
            low, high = grade_range('science', r['条款'])
            assert low <= t['grade'] <= high
            if code in data['clauses']:
                c = data['clauses'][code]
                assert (c['source'], c['printed'], c['stage']) == (key, page, 3)
                assert r['条款'] == c['section'] and c['outcome'].strip() and page == 59
            else:
                assert bank['standards'][code][:2] == [r['条款'], r['核对原页']] and page == 35
        else:
            assert not r['条款'] and pending[qid]['说明'] == item['reason']
        for source, n, reason in item['checks']:
            assert (source, n) != (key, page) and reason.strip()
            check = checks.pop((qid, sources[source]['版本'], str(n)))
            verify_page(sources, check, source, n, '补充对照页')
            assert check['对照说明'] == reason
    assert not checks
    cumulative(z, tables, bank, pending)


def cumulative(z, tables, bank, pending, *, previous='R843', added=ADDED):
    questions = unique(tables['questions'], '原题号')
    tasks = unique(tables['tasks'], '原任务编号')
    assert len(questions) == 1422 and len(tasks) == 711 and tasks.keys() == bank['tasks'].keys()
    assert {k for k, q in questions.items() if not q['直引条款编号']} == pending.keys()
    for old in prior(z, previous + '科学原题'):
        qid = old['原题号']
        if qid in added:
            assert not old['直引条款编号']
            old.update(课标直接登记='是', 直引条款编号=added[qid], 本轮处理='新增直引')
        elif old['直引条款编号']:
            old['本轮处理'] = '沿用原登记'
        assert questions[qid] == old, qid

    tally = Counter()
    for old in prior(z, previous + '科学任务'):
        tid = old['原任务编号']
        task = bank['tasks'][tid]
        refs = set(old['任务已有条款'].split())
        for kind, q in zip(('基础题', '迁移题'), task['pair'], strict=True):
            qid = q['id']
            assert old[kind + '编号'] == qid
            r = questions[qid]
            fields(r, '原任务编号 主年级 类型 题干', tid, task['grade'], kind, q['prompt'])
            old[kind + '登记'] = r['直引条款编号']
            refs.update(r['直引条款编号'].split())
            tally[task['grade'], bool(r['直引条款编号'])] += 1
        a, b = (set(old[k].split()) for k in ('基础题登记', '迁移题登记'))
        old['任务结论'] = (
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
        old['任务已有条款'] = ' '.join(sorted(refs))
        assert tasks[tid] == old, tid
    for old in prior(z, previous + '科学未直引原题'):
        if old['原题编号'] in pending:
            r = pending[old['原题编号']]
            assert r == old | {'说明': r['说明'], '任务已有条款': tasks[old['原任务编号']]['任务已有条款']}
    grades = unique(tables['grades'], '主年级')
    assert len(grades) == 9
    for old in prior(z, previous + '科学分年级'):
        g = int(old['主年级'])
        new = sum(questions[k]['主年级'] == str(g) for k in added)
        direct, left = tally[g, True], tally[g, False]
        assert int(old['累计直引']) + new == direct
        fields(
            grades[str(g)],
            '原任务 已登记任务 原题 原有直引 新增直引 累计直引 未直引',
            old['原任务'],
            old['已登记任务'],
            direct + left,
            old['累计直引'],
            new,
            direct,
            left,
        )


def books(tables):
    review = unique(tables['review'], '原题编号')
    records = unique(tables['books'], '原题编号', '印刷页')
    sources = read('r844-books')
    assert sources.keys() == review.keys() and len(records) == 67
    digests = {}
    for qid, pages in sources.items():
        assert pages
        old = review[qid]
        link = old['资料链接']
        first = int(re.search(r'(\d+)(?:\.jpg)?$', link)[1])
        printed = int(re.search(r'印刷第\s*(\d+)', old['位置'])[1])
        for page in pages:
            n, leaf, url = page['printed'], page['leaf'], page['url']
            digest, why = page['sha256'], page['reason']
            assert n > 0 and leaf == first + n - printed and why.strip()
            assert re.fullmatch('[0-9a-f]{64}', digest)
            volume = link.split('#')[0]
            assert digest == digests.setdefault(url.split('#')[0], digest)
            if url.endswith('.jpg'):
                assert url.endswith(f'/{leaf}.jpg')
                assert url == link or '/assets/' + volume.split('/')[-1] + '.t/' in url
            else:
                assert url == volume + '#page=' + str(leaf)
            r = records.pop((qid, str(n)))
            fields(
                r,
                '主年级 原任务编号 题干 资料范围 教材 原登记位置',
                old['主年级'],
                old['原任务编号'],
                old['题干'],
                old['资料范围'],
                old['教材或资料'],
                old['位置'],
            )
            fields(r, '文件页或平台图号 教材原页 文件或单图SHA-256 教材核对说明', leaf, url, digest, why)
    assert not records


def authored(questions, lesson, item, prompts):
    tid = lesson['示例编号']
    assert item['why'].strip() and len(item['pair']) == 2
    for role, suffix, q in zip(('基础题', '迁移题'), ('.basic', '.transfer'), item['pair'], strict=True):
        qid = tid + suffix
        assert lesson[role] == qid
        r = questions.pop(qid)
        for key in ('学科', '主年级', '知识卡', '要点', '对应条款', '印刷页', '原页'):
            assert r[key] == lesson[key], (qid, key)
        options, answer = q['options'], q['answer']
        assert len(options) == len({o.strip() for o in options if o.strip()}) == 3
        assert type(answer) is int and answer in range(3)
        assert all(q[k].strip() for k in ('prompt', 'hint', 'feedback'))
        assert q['prompt'].strip() not in prompts
        prompts.add(q['prompt'].strip())
        fields(
            r,
            '题组编号 题型 题干 A B C 正确选项 提示 解析 核对说明',
            tid,
            role,
            q['prompt'],
            *options,
            'ABC'[answer],
            q['hint'],
            q['feedback'],
            item['why'],
        )


def humanities(z, tables, *, version='R844', previous_version='R843', counts=None):
    counts = counts or {'geography': 100, 'history': 111, 'civics': 103}
    old = unique(prior(z, previous_version + '文科要点'), '示例编号')
    lessons = unique(tables['lessons'], '示例编号')
    previous = unique(prior(z, previous_version + '文科课标与例题'), '登记编号')
    linked = unique(tables['humanities'], '登记编号')
    practice = unique(tables['practice'], '题号')
    data = read(version.lower() + '-humanities')
    earlier = [read(f'r{index}-humanities') for index in range(843, int(version[1:]))]
    new_pairs = sum(len(x['practice']) for x in data.values())
    assert len(lessons) == len(old) + sum(counts.values()) + new_pairs
    if version == 'R844':
        assert len(old) == 386
        assert {name: len(items['practice']) for name, items in data.items()} == {
            'geography': 7,
            'history': 22,
            'civics': 5,
        }
    assert len(practice) == 2 * new_pairs
    assert linked.keys() == previous.keys() and len(linked) == sum(HUMANITIES.values())
    assert data.keys() == HUMANITIES.keys()
    assert all(lessons[k] == r for k, r in old.items())
    claimed = {r['对应条款'] for r in old.values()}
    used = {r[role] for r in old.values() for role in ('基础题', '迁移题')}
    defaults = {ref: row['示例编号'] for ref, row in previous.items()}
    for name, count in HUMANITIES.items():
        d = reader(z, name)
        content, raw = data[name], read(name)
        tasks = d['tasks'] | d['more']
        assert len(d['standards']) == count
        cards = {t['card'] for t in tasks.values() if t['card']}
        for layer in [*earlier, data]:
            for c in layer[name]['cards']:
                card = d['subject'] + '/' + c['title']
                assert c['title'].strip() and c['rule'].strip() and card not in cards
                cards.add(card)
        prompts = {q['prompt'].strip() for t in tasks.values() for q in t['pair']}
        prompts.update(
            q['prompt'].strip()
            for layer in earlier
            for item in layer[name].get('practice', [])
            for q in item['pair']
        )
        titles = {r['要点'] for r in old.values() if r['学科'] == d['subject']}
        originals = unique(content['lessons'], 'topic')
        new = {f'{name}.{version.lower()}.{i:03d}': x for i, x in enumerate(content['practice'], 1)}
        assert len(originals) == counts[name]
        assert not originals.keys() & old.keys() and not new.keys() & tasks.keys()
        for tid, item in (originals | new).items():
            code, title, number = item['ref'], item['title'], item['page']
            row = lessons[tid]
            _, edition, idx = code.split('/')
            clause = raw[edition][int(idx)]
            assert number in clause['printed_pages'] and title.strip() and item['rule'].strip()
            assert title not in titles
            titles.add(title)
            url = previous[code]['原页'].split('#')[0] + '#page=' + str(number + 3)
            fields(
                row,
                '学科 要点 讲解 对应条款 印刷页 原页',
                d['subject'],
                title,
                item['rule'],
                code,
                number,
                url,
            )
            assert row['知识卡'] in cards
            for role in ('基础题', '迁移题'):
                assert row[role] not in used, tid
                used.add(row[role])
            if tid in originals:
                assert row['版本'] == version
                proof(row, d, code, tid, clause, item.get('card'))
                if code not in claimed:
                    defaults[code] = tid
                    claimed.add(code)
            else:
                low, high = grade_range(name, clause['section'])
                assert low <= item['grade'] <= high
                fields(row, '版本 主年级 知识卡', version + '新编', item['grade'], item['card'])
                authored(practice, row, item, prompts)

        for code in d['standards']:
            r, previous_row = linked[code], previous[code]
            for key in ('学科', '章节', '目标', '印刷页', '原页', '原件SHA-256'):
                assert r[key] == previous_row[key], (code, key)
            _, edition, idx = code.split('/')
            clause = raw[edition][int(idx)]
            assert (r['章节'], r['目标']) == (clause['section'], clause['outcome'])
            tid = defaults[code]
            assert tid in tasks and r['示例编号'] == tid
            for key in ('要点', '主年级', '知识卡', '基础题', '迁移题'):
                assert r[key] == lessons[tid][key], (code, key)
            proof(r, d, code, tid, clause, r['知识卡'])
    assert not practice
    if version == 'R844':
        assert len(used) == 1465 and len({r['对应条款'] for r in lessons.values()}) == 424
        assert sum(row['示例编号'] != previous[k]['示例编号'] for k, row in linked.items()) == 48


def archive(base, z, *, here=HERE, previous='R843', extra=None, ui=None):
    version = here.name
    reports = {
        'review': '科学复核',
        'checks': '科学补充对照',
        'pending': '科学未直引原题',
        'questions': '科学原题',
        'tasks': '科学任务',
        'grades': '科学分年级',
        'books': '科学教材原页',
        'lessons': '文科要点',
        'humanities': '文科课标与例题',
        'practice': '文科新编练习',
    }
    reports.update(extra or {})
    assert len(z.namelist()) == len(set(z.namelist()))
    assert set(z.namelist()) == set(base.namelist()) | {
        f'核验/{version}{label}.csv' for label in reports.values()
    }
    # Check the inherited readers, all prior tables, original math and English exercises and audio byte for byte.
    for name in base.namelist():
        if name != 'index.html':
            assert base.read(name) == z.read(name), name
    page = z.read('index.html')
    api = (ROOT / 'src/api.rs').read_text()
    js, science_data, humanities_data = (
        here / 'register.js',
        STANDARDS / (version.lower() + '.json'),
        STANDARDS / (version.lower() + '-humanities.json'),
    )
    for path in (js, science_data, humanities_data):
        assert page.count(path.read_bytes()) == 1 and str(path.relative_to(ROOT)) in api, path
    nested = f'register{version}(register{previous}('
    assert re.search(r', true, (?:registerR[0-9]+\()*' + re.escape(nested), api)
    call = (', false, ' + nested).encode()
    assert page.count(call) == 1
    # Removing only this layer must recover the previous reader byte for byte.
    page = page.replace(b'\n' + js.read_bytes(), b'')
    page = page.replace(call, f', false, register{previous}('.encode())
    page = page.replace(b', ' + science_data.read_bytes() + b', ' + humanities_data.read_bytes() + b')', b'')
    for original, replacement in ui or ():
        assert page.count(replacement) == 1 and base.read('index.html').count(original) == 1
        page = page.replace(replacement, original)
    assert page == base.read('index.html')
    assert {p.stem for p in here.glob('*.csv')} == reports.keys()
    tables = {}
    for key, name in reports.items():
        body = z.read(f'核验/{version}{name}.csv')
        assert body.startswith(b'\xef\xbb\xbf') and body == (here / (key + '.csv')).read_bytes(), key
        tables[key] = rows(body)
    return tables


def documentation(tables, *, here=HERE, previous='R843'):
    version = here.name
    download = (
        f'https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/{version}/Knowhow-{version}.zip'
    )
    for path in (ROOT / 'README.md', ROOT / 'README.en.md', here / 'README.md'):
        doc = path.read_text()
        latest = re.search(r'/handoff/R([0-9]+)/Knowhow-R\1\.zip', doc[:2200])
        current = path.parent == here or not latest or int(latest[1]) <= int(version[1:])
        if current:
            assert '](' + download + ')' in doc[:2200], path
        if path.parent == ROOT:
            changelog = path.with_name(path.name.replace('README', 'CHANGELOG'))
            history = changelog.read_text()
            summary = history.split('**' + version + ' ', 1)[1].split('**' + previous + ' ', 1)[0]
            additions = [r for r in tables['lessons'] if r['版本'].startswith(version)]
            for count in (
                len(tables['review']),
                len(tables['pending']) - 2,
                len(tables['questions']) - len(tables['pending']),
                len(tables['questions']),
                len(tables['lessons']),
                len(additions),
                len(tables['humanities']),
                len(tables['practice']),
                len(tables['practice']) // 2,
                sum(r['版本'] == version for r in additions),
                *Counter(r['学科'] for r in additions).values(),
            ):
                assert re.search(rf'(?<![0-9]){count:,}(?![0-9])', summary), (path, count)
            for url in (
                'https://github.com/MkaliezZ/Knowhow/releases/latest',
                f'handoff/{version}/README.md',
                f'handoff/{version}/SHA256SUMS.txt',
            ):
                if current or 'releases/latest' in url:
                    assert '](' + url + ')' in doc[:2200], (path, url)
            doc += '\n' + history
        for href in re.findall(r'\]\(([^)]+)\)', doc):
            relative = href.split('#', 1)[0]
            if relative and '://' not in relative and (version in relative or path.parent == here):
                assert (path.parent / relative).is_file(), (path, href)


def check():
    assert (
        sha256(BASE.read_bytes()).hexdigest()
        == '1c8e402bba67ed87aee3a18841910d87085aa3ba88ce6e01b9abd4c193cd640e'
    )
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    assert (HERE / 'SHA256SUMS.txt').read_text() == f'{digest}  {BUNDLE.name}\n'
    with ZipFile(BASE) as base, ZipFile(BUNDLE) as z:
        tables = archive(base, z)
        science(z, tables)
        books(tables)
        humanities(z, tables)
    documentation(tables)
    print(
        f'R844 verified. 58 reviewed, 2 added, 1364/1422 direct, 56 deferred and 2 frozen. '
        f'{len(tables["books"])} textbook checks, {len(tables["lessons"])} humanities lessons, '
        f'{len(tables["practice"])} authored questions, 561 clauses. ZIP and links verified.'
    )


if __name__ == '__main__':
    check()
