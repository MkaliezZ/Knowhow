"""Check the two scoped science claims, comparison questions and R846 lessons."""

from collections import Counter
from hashlib import sha256
from zipfile import ZipFile

from check_r843 import ROOT, fields, grade_range, prior, read, unique
from check_r844 import archive, documentation, humanities
from check_r845 import science

HERE = ROOT / 'handoff/R846'
BASE = HERE.parent / 'R845/Knowhow-R845.zip'
BUNDLE = HERE / 'Knowhow-R846.zip'
COUNTS = {'geography': 96, 'history': 87, 'civics': 86}
SALT = 'science.crystallization-and-salt-sources.z-pep-3b-crystal-01'
ROCK = 'science.earth-material-weathering.q1'
ADDED = {SALT: 'science/moe-science-2025/101', ROCK: 'science/moe-science-2025/136'}


def limited(qid, item, row, bank):
    if qid == SALT:
        grade, page, key = 3, 29, 'B'
        focus = '用回收现象辨认盐原先溶在水中'
        peer = 'science.dissolve-vs-disappear.q2'
        clues = ('食盐变成了水', '溶解的食盐', '水变成了食盐')
        limits = ('回收', '原来的盐', '结晶原理')
        assert '水慢慢变少' in row['题干'] and '小晶体' in row['题干']
    else:
        assert qid == ROCK
        grade, page, key = 5, 10, 'C'
        focus = '根据裂缝和位置记录区分原地破裂与搬运'
        peer = 'science.rock-freeze-thaw-crack-model.q2'
        clues = ('河流搬走', '公转', '原处风化')
        limits = ('位置', '裂缝', '冷热破裂机理')
        assert '裂缝' in row['题干'] and '仍在原地' in row['题干']
        assert ('stm-science', 115) in {(k, p) for k, p, _ in item['checks']}
    ref = ADDED[qid]
    fields(
        row,
        '主年级 题型 核验分类 直引限于 印刷页 同学段对照题号 对照题已登记条款',
        grade,
        '基础题',
        '限定直引',
        focus,
        page,
        peer,
        ref,
    )
    assert item['source'] == 'stm-science' and item['peer'] == peer and item['focus'] == focus
    assert all(x in item['reason'] for x in limits)
    assert row['正确选项'] == key + ' · ' + row['选项' + key] and not row['选项D']
    for letter, text in zip('ABC', clues, strict=True):
        assert text in row['选项' + letter], qid
    section, link, goal = bank['standards'][ref][:3]
    assert (section, link) == (row['条款'], row['核对原页'])
    assert grade_range('science', section) == (grade, grade + 1)
    clause = read('science')['moe-science-2025'][int(ref.split('/')[-1])]
    assert (clause['section'], clause['outcome'], clause['printed_pages']) == (section, goal, [page])


def comparisons(z, tables):
    old = unique(prior(z, 'R845科学原题'), '原题号')
    review = read('r846')['review']
    peers = 0
    for row in tables['review']:
        qid = row['原题编号']
        peer = review[qid].get('peer', '')
        assert peer == row['同学段对照题号']
        if not peer:
            assert not row['对照题干'] and not row['对照题已登记条款']
            continue
        peers += 1
        other = old[peer]
        assert peer not in review and other['直引条款编号']
        assert (int(other['主年级']) - 1) // 2 == (int(row['主年级']) - 1) // 2
        fields(row, '对照题干 对照题已登记条款', other['题干'], other['直引条款编号'])
        if qid not in ADDED:
            assert not row['直引条款编号']
    assert peers == 29 and len(tables['checks']) == 166


def check():
    assert (
        sha256(BASE.read_bytes()).hexdigest()
        == 'd91fdf4bf4e8e8a81d5418e2e2024ee517d8263a8b2f94ab76c74aa29a6dce7a'
    )
    assert (
        HERE / 'SHA256SUMS.txt'
    ).read_text() == f'{sha256(BUNDLE.read_bytes()).hexdigest()}  {BUNDLE.name}\n'
    with ZipFile(BASE) as base, ZipFile(BUNDLE) as z:
        tables = archive(base, z, here=HERE, previous='R845')
        science(z, tables, version='R846', base='R845', added=ADDED, verify=limited, expected=53, books=60)
        comparisons(z, tables)
        humanities(z, tables, version='R846', previous_version='R845', counts=COUNTS)
        assert tables['humanities'] == prior(z, 'R845文科课标与例题')
        assert {n: len(v['practice']) for n, v in read('r846-humanities').items()} == {
            'geography': 32,
            'history': 37,
            'civics': 26,
        }
        lessons = tables['lessons']
        assert Counter(r['学科'] for r in lessons) == {'地理': 445, '历史': 530, '道德与法治': 530}
        assert {r['对应条款'] for r in lessons} == {r['登记编号'] for r in tables['humanities']}
        assert len({r[k] for r in lessons for k in ('基础题', '迁移题')}) == 3007
        assert Counter(r['题型'] for r in tables['practice']) == {'基础题': 95, '迁移题': 95}
    documentation(tables, here=HERE, previous='R845')
    print(
        'R846 verified. 53 science questions reviewed, 29 comparisons, 2 limited citations, '
        '1369/1422 direct, 51 open, 2 frozen. 1505 lessons, 190 new questions, 561 original examples.'
    )


if __name__ == '__main__':
    check()
