"""Check R847 against the unchanged R846 readers, sources, original IDs and grade assignments."""

from collections import Counter
from hashlib import sha256
from zipfile import ZipFile

from check_r843 import ROOT, fields, prior, read, reader, unique
from check_r844 import archive, documentation, humanities
from check_r845 import science

HERE = ROOT / 'handoff/R847'
BASE = HERE.parent / 'R846/Knowhow-R846.zip'
BUNDLE = HERE / 'Knowhow-R847.zip'
VOLUME = 'science.capacity-scale-calibration-shape.q2'
REF = 'science/moe-science-2025/99'
COUNTS = {'geography': 119, 'history': 106, 'civics': 236}
AUTHORED = {'geography': 48, 'history': 125, 'civics': 30}


def supplements(z, tables):
    old = unique(prior(z, 'R846科学原题'), '原题号')
    tasks = unique(prior(z, 'R846科学任务'), '原任务编号')
    data = read('r847')['review']
    drilled = unique(tables['drills'], '原题编号')
    assert drilled.keys() == data.keys()
    assert len(unique(tables['drills'], '加练编号')) == 51
    prompts = {x['题干'].strip() for x in old.values()}
    peers = 0
    for row in tables['review']:
        qid = row['原题编号']
        x = data[qid]
        peer = x.get('peer', '')
        assert peer == row['同学段对照题号']
        if peer:
            peers += 1
            other = old[peer]
            assert peer not in data and other['直引条款编号']
            assert (int(other['主年级']) - 1) // 2 == (int(row['主年级']) - 1) // 2
            fields(row, '对照题干 对照题已登记条款', other['题干'], other['直引条款编号'])
        else:
            assert not row['对照题干'] and not row['对照题已登记条款']
        if qid == VOLUME:
            assert '20毫升' in row['题干'] and '没有越过宽窄分界' in row['题干']
            fields(
                row,
                '主年级 题型 核验分类 直引限于 印刷页 对照题已登记条款',
                4,
                '迁移题',
                '材料结构',
                '',
                29,
                REF,
            )
            assert {20, 23, 30, 31, 33} <= {p for k, p, _ in x['checks'] if k == 'stm-science'}
            assert '截面条件' in x['reason'] and '体积相同' in x['reason']
        d = x['drill']
        assert d['ref'] in tasks[x['topic']]['任务已有条款'].split()
        assert not row['直引条款编号'] and d['id'] not in old
        assert d['id'].startswith('science.r847.') and d['feedback'].strip()
        assert d['prompt'].strip() not in prompts and d['prompt'].strip()
        prompts.add(d['prompt'].strip())
        opts, key = d['options'], d['answer']
        assert (
            type(key) is int
            and key in range(3)
            and len({s.strip() for s in opts if s.strip()}) == len(opts) == 3
        )
        fields(
            drilled[qid],
            '主年级 加练编号 题干 A B C 正确选项 解析 加练依据',
            row['主年级'],
            d['id'],
            d['prompt'],
            *opts,
            'ABC'[key] + ' · ' + opts[key],
            d['feedback'],
            d['ref'],
        )
    assert peers == 28 and len(tables['checks']) == 194


def routes(z, tables):
    catalog = unique(tables['lessons'], '示例编号')
    paths = unique(tables['routes'], '原任务编号')
    assert len(paths) == 3699
    assert len({r[k] for r in paths.values() for k in ('基础题', '迁移题')}) == 7398
    assert len({r[k] for r in catalog.values() for k in ('基础题', '迁移题')}) == 4335
    assert Counter(r['学科'] for r in catalog.values()) == {'地理': 612, '历史': 761, '道德与法治': 796}
    defaults = {r['示例编号'] for r in tables['humanities']}
    flagged = {k for k, r in paths.items() if r['登记复核说明'].strip()}
    assert len(flagged) == 66 and flagged.isdisjoint(defaults)
    assert Counter(paths[k]['学科'] for k in flagged) == {'地理': 26, '历史': 12, '道德与法治': 28}
    groups = Counter()
    for row in paths.values():
        if row['去向'] != '拓展练习':
            continue
        a, b = int(row['主年级']), int(row['讲解年级'])
        same_band = min(3, (a - 1) // 2) == min(3, (b - 1) // 2)
        assert same_band or row['学科'] == '道德与法治'
        groups['same' if a == b else 'band' if same_band else 'other'] += 1
    assert groups == {'same': 1634, 'band': 340, 'other': 11}
    assert Counter(r['学科'] for r in paths.values()) == {'地理': 1251, '历史': 1043, '道德与法治': 1405}
    assert {row['对应条款'] for row in catalog.values()} == {row['登记编号'] for row in tables['humanities']}
    assert tables['humanities'] == prior(z, 'R846文科课标与例题')
    assert {k: len(r['practice']) for k, r in read('r847-humanities').items()} == AUTHORED
    for name, layer in read('r847-humanities').items():
        bank = reader(z, name)
        tasks = bank['tasks']
        links = layer['extensions']
        assert not layer['excluded']
        assert links.keys() == tasks.keys() - catalog.keys()
        assert layer['flags'].keys() <= links.keys()
        for tid, t in tasks.items():
            dest = links.get(tid, tid)
            original = paths.pop(tid)
            target = catalog[dest]
            assert target['学科'] == bank['subject']
            assert dest not in links
            assert all(q['answer'] and q['feedback'] for q in t['pair'])
            fields(
                original,
                '学科 主年级 原任务 基础题 迁移题 原题登记范围 去向 要点编号 要点 讲解年级 登记复核说明 暂不归并原因',
                bank['subject'],
                t['grade'],
                t['title'],
                *[q['id'] for q in t['pair']],
                '、'.join(k + '（' + r + '）' for k, r in t['refs']),
                '拓展练习' if tid in links else '配套原题',
                dest,
                target['要点'],
                target['主年级'],
                layer['flags'].get(tid, ''),
                '',
            )
    assert not paths


def check():
    assert (
        sha256(BASE.read_bytes()).hexdigest()
        == 'dc796b75b00a3439c41c5f8bd6b0647e4783b6a27b8368810eabb01b7eb6c16a'
    )
    assert (
        HERE / 'SHA256SUMS.txt'
    ).read_text() == f'{sha256(BUNDLE.read_bytes()).hexdigest()}  {BUNDLE.name}\n'
    old_ui = (HERE.parent / 'R843/study.js').read_bytes()
    assert sha256(old_ui).hexdigest() == 'a82fb60fad61be1ba6629bbbbc854520d1aef999062cda144fe5c12ea5761030'
    css = (ROOT / 'ui/study.css').read_bytes()
    with ZipFile(BASE) as base, ZipFile(BUNDLE) as z:
        tables = archive(
            base,
            z,
            here=HERE,
            previous='R846',
            extra={'routes': '文科原任务与要点', 'drills': '科学同学段加练'},
            ui=[
                (old_ui, (HERE / 'study.js').read_bytes()),
                (css, css + b'\n' + (HERE / 'practice.css').read_bytes()),
            ],
        )
        science(
            z,
            tables,
            version='R847',
            base='R846',
            added={},
            verify=None,
            expected=51,
            books=58,
        )
        supplements(z, tables)
        humanities(z, tables, version='R847', previous_version='R846', counts=COUNTS)
        routes(z, tables)
    documentation(tables, here=HERE, previous='R846')
    for path in (ROOT / 'CHANGELOG.md', ROOT / 'CHANGELOG.en.md'):
        summary = path.read_text().split('**R847 ', 1)[1].split('**R846 ', 1)[0]
        for value in ('1,985', '3,699', '66', '/drills.csv', '/routes.csv', '/pending.csv'):
            assert value in summary, (path, value)
    print(
        'R847 verified. 51 original questions, 0 new citations, 51 independent drills, 2 frozen.',
        len(tables['lessons']),
        'humanities lessons,',
        len(tables['practice']),
        'new questions, 3699 tasks, 561 clauses.',
    )


if __name__ == '__main__':
    check()
