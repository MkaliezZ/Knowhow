"""Reconcile question-level scope, teaching materials and the hosted/offline reader."""

import argparse
import json
import runpy
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OLDER = HERE.parent / 'R847'
BASE = OLDER / 'Knowhow-R847.zip'
BUNDLE = HERE / 'Knowhow-R848.zip'
SHA = '169fc77a56ef2d5279cde4e6e5a1fe9b199ea998e59394dcc13c66dbad5c90d3'
previous = runpy.run_path(str(OLDER / 'build.py'))
audit, check, raw, prior = (previous[k] for k in ('audit', 'check', 'raw', 'prior'))
TABLES = {
    'routes': '文科原任务与要点',
    'corrections': '文科原题逐题更正',
    'activities': '科学实验目录对照',
    'tools': '互动教具索引',
    'sources': '文科讲解资料',
}


def corrections(base, old, data, lessons):
    routes = previous['routes'](base, old, lessons)
    routes[0][6] = '历史登记范围'
    routes[0][11] = '历史疑点'
    routes[0].extend(['当前登记范围', '逐题复核说明'])
    index = {r[2]: r for r in routes[1:]}
    rows = [
        [
            '学科',
            '主年级',
            '原任务编号',
            '题型',
            '原题编号',
            '题干',
            '正确选项',
            '历史登记范围',
            '当前直引',
            '复核结论',
            '核对条款',
            '核对目标',
            '核对印刷页',
            '核对原页',
            '逐题复核说明',
        ]
    ]
    for name, layer in data.items():
        d = audit.reader(base, name)
        check(layer['review'].keys() == old[name]['flags'].keys(), 'Review set ' + name)
        standards = json.loads(raw(name))
        for id, x in layer['review'].items():
            t = d['tasks'][id]
            basic, transfer = x['basic'], x['transfer']
            check(id in old[name]['extensions'] and x['reason'].strip(), id)
            check(id not in {row[5] for row in lessons[1:]}, id)
            scope = []
            for i, (kind, code) in enumerate([('基础题', basic), ('迁移题', transfer)]):
                key = code or x.get('comparison') or basic or transfer
                n, edition, j = key.split('/')
                clause = standards[edition][int(j)]
                q = t['pair'][i]
                page = x.get('transferPage', x['page']) if i else x['page']
                low, high = audit.stage(name, clause['section'])
                check(
                    n == name and low <= t['grade'] <= high and page in clause['printed_pages'],
                    (id, key, page),
                )
                url = d['standards'][key][1].split('#')[0] + '#page=' + str(page + 3)
                if code:
                    scope.append(code + '（' + kind + '）')
                rows.append(
                    [
                        d['subject'],
                        t['grade'],
                        id,
                        kind,
                        q['id'],
                        q['prompt'],
                        q['answer'],
                        index[id][6],
                        code,
                        '直引' if code else '仅作对照',
                        key,
                        clause['outcome'],
                        page,
                        url,
                        x['reason'],
                    ]
                )
            current = basic + '（两题）' if basic and basic == transfer else '、'.join(scope)
            index[id].extend([current or '仅作拓展', x['reason']])
    for r in index.values():
        if len(r) == 13:
            r.extend([r[6], ''])
    return routes, rows


def activities(data, originals):
    src = data['directory']
    if originals:
        check(
            sha256((originals / 'experiments.pdf').read_bytes()).hexdigest() == src['sha256'],
            'Directory PDF',
        )
    rows = [
        [
            '原题编号',
            '原任务编号',
            '小学科学目录序号',
            '对照年级',
            '活动简述',
            '印刷页',
            '对照原页',
            '目录SHA-256',
            '课标直引',
            '核验说明',
        ]
    ]
    for qid, x in data['review'].items():
        num = x['activity']
        if num:
            page, band, name = src['items'][str(num)]
            url = src['url'] + '#page=' + str(page + src['offset'])
        else:
            page = band = ''
            name = (
                '无对应活动'
                if not x['topic'].startswith('science.read-compression-')
                else '初中题不适用小学目录'
            )
            url = src['url']
        rows.append(
            [qid, x['topic'], num or '', band, name, page, url, src['sha256'], x['ref'], x['reason']]
        )
    return rows


def materials(data):
    rows = [
        [
            '学科',
            '示例编号',
            '要点',
            '年级',
            '课标条款',
            '课标印刷页',
            '资料',
            '资料原页',
            '教材原页SHA-256',
            '核对内容',
        ]
    ]
    for name, layer in data.items():
        subject = {'geography': '地理', 'history': '历史', 'civics': '道德与法治'}[name]
        for i, x in enumerate(layer['practice'], 1):
            tid = f'{name}.r848.{i:03}'
            check(x['sources'], tid)
            for title, url, *detail in x['sources']:
                check(
                    title
                    and url.startswith('https://')
                    and (len(detail) == 2 if name == 'history' else not detail),
                    tid,
                )
                rows.append(
                    [
                        subject,
                        tid,
                        x['title'],
                        x['grade'],
                        x['ref'],
                        x['page'],
                        title,
                        url,
                        *(detail or ['', '']),
                    ]
                )
    return rows


def tools(base, lessons):
    catalog = json.loads((HERE / 'labs.js').read_text().split('const catalog = ', 1)[1].split(';', 1)[0])
    science = audit.reader(base, 'science')['tasks']
    index = {r[5]: (r[0], r[1], r[3]) for r in lessons[1:]}
    index.update({tid: ('科学', x['grade'], x['title']) for tid, x in science.items()})
    rows = [['教具编号', '教具', '学科', '年级', '示例编号', '要点']]
    seen = set()
    for key, (title, ids) in catalog.items():
        for tid in ids:
            subject, grade, topic = index[tid]
            check(tid not in seen and subject in ('地理', '历史', '道德与法治', '科学'), tid)
            seen.add(tid)
            rows.append([key, title, subject, grade, tid, topic])
    return rows


def build(write, originals):
    def save(name, body):
        file = HERE / name
        if write:
            file.write_bytes(body)
        check(file.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R847 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        js = b'\n'.join(
            (HERE / p).read_bytes() for p in ['vendor/suncalc/suncalc.js', 'labs.js', 'register.js']
        )
        inputs = [raw('r848'), raw('r848-humanities')]
        science = json.loads(inputs[0])
        layers = [
            (v, json.loads(raw(v.lower() + '-humanities'))) for v in ('R844', 'R845', 'R846', 'R847', 'R848')
        ]
        start, call, end = b'\nstartStudy(', b', false, registerR847(', raw('r847-humanities') + b')'
        check(
            all(page.count(t) == 1 for t in (start, call, end))
            and b'</script' not in (js + b''.join(inputs)).lower(),
            'Script boundary',
        )
        page = page.replace(start, b'\n' + js + start).replace(call, b', false, registerR848(registerR847(')
        page = page.replace(end, end + b', ' + b', '.join(inputs) + b')')
        old_ui = (OLDER / 'study.js').read_bytes()
        ui = (ROOT / 'ui/study.js').read_bytes()
        css = (OLDER / 'practice.css').read_bytes()
        extra = (HERE / 'labs.css').read_bytes()
        check(
            page.count(old_ui) == page.count(css) == 1
            and b'</script' not in ui.lower()
            and b'</style' not in extra.lower(),
            'Study UI',
        )
        page = page.replace(old_ui, ui).replace(css, css + b'\n' + extra)
        result = previous['previous']['evidence'](
            base, science, originals, source='R847', current='r848', expected=51
        )
        result['activities'] = activities(science, originals)
        lessons, result['humanities'] = audit.humanities(
            base, json.loads(raw('r843-humanities')), originals, expansion=layers[0][1], revisions=layers[1:]
        )
        earlier = []
        for version, content in layers:
            result['practice'] = prior['authored'](base, content, lessons, version=version, earlier=earlier)
            earlier.append(content)
        result['lessons'] = lessons
        result['routes'], result['corrections'] = corrections(base, earlier[-2], earlier[-1], lessons)
        result['tools'] = tools(base, lessons)
        result['sources'] = materials(earlier[-1])
        prior['package'](base, page, result, write, save, BUNDLE, 'R848', labels=prior['TABLES'] | TABLES)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    options = parser.parse_args()
    build(options.write, options.originals)
