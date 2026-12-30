"""Verify the R848 supplement against R847, the question bank and the source registers."""

from collections import Counter
from hashlib import sha256
from zipfile import ZipFile

from check_r843 import ROOT, fields, grade_range, prior, read, reader, unique
from check_r844 import archive, documentation, humanities
from check_r845 import science

HERE = ROOT / 'handoff/R848'
OLDER = HERE.parent / 'R847'
BUNDLE = HERE / 'Knowhow-R848.zip'
BASE = OLDER / 'Knowhow-R847.zip'
TABLES = {
    'activities': '科学实验目录对照',
    'tools': '互动教具索引',
    'routes': '文科原任务与要点',
    'corrections': '文科原题逐题更正',
    'sources': '文科讲解资料',
}


def decisions(z, tables):
    layer = read('r848-humanities')
    older = read('r847-humanities')
    routes = unique(tables['routes'], '原任务编号')
    old_routes = unique(prior(z, 'R847文科原任务与要点'), '原任务编号')
    decisions = unique(tables['corrections'], '原题编号')
    assert len(decisions) == 132 and len(routes) == 3699 and routes.keys() == old_routes.keys()
    assert tables['humanities'] == prior(z, 'R847文科课标与例题')
    defaults = {x['示例编号'] for x in tables['humanities']}
    totals = Counter()
    for name, content in layer.items():
        raw = read(name)
        tasks = reader(z, name)['tasks']
        assert content['review'].keys() == older[name]['flags'].keys()
        for tid, t in tasks.items():
            path, old = routes[tid], old_routes[tid]
            for field in old:
                key = {'原题登记范围': '历史登记范围', '登记复核说明': '历史疑点'}.get(field, field)
                assert path[key] == old[field]
            if tid not in content['review']:
                fields(path, '当前登记范围 逐题复核说明', old['原题登记范围'], '')
                continue
            x = content['review'][tid]
            assert tid not in defaults and tid in older[name]['extensions'] and path['历史疑点']
            a, b = x['basic'], x['transfer']
            totals[name, int(bool(a)) + int(bool(b))] += 1
            parts = []
            for i, code in enumerate((a, b)):
                q = t['pair'][i]
                row = decisions.pop(q['id'])
                kind = ('基础题', '迁移题')[i]
                expected = code or x.get('comparison') or a or b
                subject, edition, idx = expected.split('/')
                assert subject == name
                clause = raw[edition][int(idx)]
                start, end = grade_range(name, clause['section'])
                page = x['page'] if i == 0 else x.get('transferPage', x['page'])
                assert start <= t['grade'] <= end and page in clause['printed_pages']
                if code:
                    parts.append(code + '（' + kind + '）')
                fields(
                    row,
                    '原任务编号 主年级 题型 题干 正确选项 历史登记范围 当前直引 复核结论 核对条款 核对目标 核对印刷页 逐题复核说明',
                    tid,
                    t['grade'],
                    kind,
                    q['prompt'],
                    q['answer'],
                    old['原题登记范围'],
                    code,
                    '直引' if code else '仅作对照',
                    expected,
                    clause['outcome'],
                    page,
                    x['reason'],
                )
                assert row['核对原页'].endswith('#page=' + str(page + 3))
            current = a + '（两题）' if a and a == b else '、'.join(parts) or '仅作拓展'
            fields(path, '当前登记范围 逐题复核说明', current, x['reason'])
    assert not decisions
    for name, counts in [('geography', [13, 7, 6]), ('history', [0, 1, 11]), ('civics', [16, 2, 10])]:
        assert [totals[name, i] for i in range(3)] == counts


def activities(tables):
    layer = read('r848')
    directory = layer['directory']
    assert directory['sha256'] == '3d26548f262d5427b81a93c0f6a95121b2a47af6d1e06c0d8936a4edbb32dd7d'
    rows = unique(tables['activities'], '原题编号')
    assert rows.keys() == layer['review'].keys()
    counts = Counter()
    for qid, item in layer['review'].items():
        r = rows[qid]
        n = item['activity']
        counts[bool(n)] += 1
        assert not item['ref'] and not r['课标直引']
        fields(
            r,
            '原任务编号 目录SHA-256 核验说明 小学科学目录序号',
            item['topic'],
            directory['sha256'],
            item['reason'],
            n or '',
        )
        if n:
            page, band, action = directory['items'][str(n)]
            assert 1 <= n <= 117 and 6 <= page <= 20
            fields(
                r,
                '对照年级 活动简述 印刷页 对照原页',
                band,
                action,
                page,
                directory['url'] + '#page=' + str(page + 3),
            )
        else:
            assert not r['印刷页'] and not r['对照年级']
    assert counts == {True: 33, False: 18}


def sources_and_tools(z, tables):
    layers = read('r848-humanities')
    cards = unique(tables['lessons'], '示例编号')
    new = {tid for tid, r in cards.items() if r['版本'] == 'R848新编'}
    assert len(new) == 179 and len(cards) == 2348
    sources = unique(tables['sources'], '示例编号', '资料原页')
    assert len(sources) == 211 and {k for k, _ in sources} == new
    for name, n in [('geography', 58), ('history', 70), ('civics', 51)]:
        assert len(layers[name]['practice']) == n
        for i, x in enumerate(layers[name]['practice'], 1):
            key = f'{name}.r848.{i:03}'
            for label, url, *rest in x['sources']:
                r = sources.pop((key, url))
                assert url.startswith('https://')
                fields(
                    r,
                    '要点 年级 课标条款 课标印刷页 资料 教材原页SHA-256 核对内容',
                    x['title'],
                    x['grade'],
                    x['ref'],
                    x['page'],
                    label,
                    *(rest or ['', '']),
                )
                if name == 'history':
                    assert len(rest[0]) == 64 and int(rest[0], 16) > 0 and rest[1]
    assert not sources
    original = reader(z, 'science')['tasks']
    tools = unique(tables['tools'], '示例编号')
    assert len(tools) == 45 and len({x['教具编号'] for x in tools.values()}) == 24
    for tid, row in tools.items():
        if tid in original:
            fields(row, '学科 年级 要点', '科学', original[tid]['grade'], original[tid]['title'])
        else:
            x = cards[tid]
            fields(row, '学科 年级 要点', x['学科'], x['主年级'], x['要点'])


def check():
    assert (
        sha256(BASE.read_bytes()).hexdigest()
        == '169fc77a56ef2d5279cde4e6e5a1fe9b199ea998e59394dcc13c66dbad5c90d3'
    )
    assert (
        HERE / 'SHA256SUMS.txt'
    ).read_text() == f'{sha256(BUNDLE.read_bytes()).hexdigest()}  {BUNDLE.name}\n'
    css = (OLDER / 'practice.css').read_bytes()
    old_js = (OLDER / 'register.js').read_bytes()
    vendor = HERE / 'vendor/suncalc'
    js = (vendor / 'suncalc.js').read_bytes()
    assert (vendor / 'LICENSE').read_bytes() in js
    assert (
        sha256(js.split(b'*/\n', 1)[1]).hexdigest()
        == '5bfe4127cb91b7436295135d491e2d8abeccacbc8c4d450fb30771183b1e24d2'
    )
    with ZipFile(BASE) as base, ZipFile(BUNDLE) as z:
        tables = archive(
            base,
            z,
            here=HERE,
            previous='R847',
            extra=TABLES,
            ui=[
                ((OLDER / 'study.js').read_bytes(), (ROOT / 'ui/study.js').read_bytes()),
                (css, css + b'\n' + (HERE / 'labs.css').read_bytes()),
                (old_js, b'\n'.join([old_js, js, (HERE / 'labs.js').read_bytes()])),
            ],
        )
        science(z, tables, version='R848', base='R847', added={}, verify=None, expected=51, books=58)
        activities(tables)
        humanities(
            z,
            tables,
            version='R848',
            previous_version='R847',
            counts={'geography': 0, 'history': 0, 'civics': 0},
        )
        decisions(z, tables)
        sources_and_tools(z, tables)
    documentation(tables, here=HERE, previous='R847')
    print(
        'R848 verified. 51 science decisions, 66 humanities pairs, 64 corrected citations, 179 lessons, 358 questions, 24 tools.'
    )


if __name__ == '__main__':
    check()
