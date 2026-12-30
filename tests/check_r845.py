"""Verify R845 as an additive layer on the immutable R844 reader and question bank."""

from collections import Counter
from hashlib import sha256
from zipfile import ZipFile

from check_r843 import ROOT, SEAT, fields, grade_range, prior, read, reader, unique
from check_r844 import archive, cumulative, documentation, humanities, verify_page

HERE = ROOT / 'handoff/R845'
BASE = HERE.parent / 'R844/Knowhow-R844.zip'
BUNDLE = HERE / 'Knowhow-R845.zip'
COUNTS = {'geography': 100, 'history': 104, 'civics': 95}

# Each item tests a narrower distinction than the whole explanation in its key.
# Pin the actual discriminating text in each option and the limits of each claim.
FOOD = 'science.food-nutrients-and-balanced-meals.z-pep-3a-food-01'
LIFT = 'science.aircraft-types-and-lift-principles.z-pep-6b-flight-03'
COAL = 'science.natural-resources-renewable-and-coal.z-pep-6a-res-03'
ADDED = {
    FOOD: 'r824/science-2022/0',
    LIFT: 'science/moe-science-2025/183',
    COAL: 'science/moe-science-2025/158',
}
LIMITS = {
    FOOD: (
        3,
        '基础题',
        'science-2022',
        183,
        '识别脂肪属于营养成分',
        ('只有淀粉', '只有水和盐', '脂肪'),
        ('脂肪', '六类', '鉴别实验'),
    ),
    LIFT: (
        6,
        '迁移题',
        'stm-science',
        36,
        '辨认热气球受到空气浮力',
        ('机翼升力', '磁力', '热气球靠空气浮力'),
        ('浮力', '机翼升力', '磁力', '火箭反冲'),
    ),
    COAL: (
        6,
        '迁移题',
        'stm-science',
        85,
        '识别煤形成的时间远超人的使用周期',
        ('短时间', '一年内', '亿万年'),
        ('不可再生', '短期', '年限'),
    ),
}


def limited(qid, item, row, bank):
    grade, kind, source, page, focus, clues, terms = LIMITS[qid]
    ref = ADDED[qid]
    fields(
        row,
        '主年级 题型 直引条款编号 核验分类 直引限于 印刷页',
        grade,
        kind,
        ref,
        '限定直引',
        focus,
        page,
    )
    assert item['source'] == source and item['focus'] == focus
    assert all(word in item['reason'] for word in terms), qid
    assert row['正确选项'] == 'C · ' + row['选项C'] and not row['选项D']
    for letter, text in zip('ABC', clues, strict=True):
        assert text in row['选项' + letter], qid
    section, link, outcome = bank['standards'][ref][:3]
    assert (section, link) == (row['条款'], row['核对原页'])
    if qid == FOOD:
        # 2022 Appendix 4 explicitly places this activity in grades 3–4.
        # It moved to grades 5–6 in 2025. The revision is only a comparison.
        clause = read('r824')['science-2022'][0]
        assert '三至四年级第19项' in section and '脂肪' in outcome
        assert (clause['printed_pages'], clause['pdf_pages']) == ('183', '190')
        assert ('stm-science', 184) in {(s, n) for s, n, _ in item['checks']}
        assert '2022' in row['教材或资料']
    else:
        clause = read('science')['moe-science-2025'][int(ref.split('/')[-1])]
        assert grade_range('science', section) == (5, 6) and page in clause['printed_pages']
        assert ('浮力' if qid == LIFT else '再生') in outcome
    assert (clause['section'], clause['outcome']) == (section, outcome)


def science(z, tables, *, version='R845', base='R844', added=ADDED, verify=limited, expected=56, books=64):
    data, old = read(version.lower()), read(base.lower())
    bank = reader(z, 'science')
    sources = unique(prior(z, 'R842课标原件'), '原件编号')
    previous = unique(prior(z, base + '科学未直引原题'), '原题编号')
    review = unique(tables['review'], '原题编号')
    pending = unique(tables['pending'], '原题编号')
    comparisons = unique(tables['checks'], '原题编号', '版本', '印刷页')
    seat = {q['id'] for q in bank['tasks'][SEAT]['pair']}
    assert len(previous) == expected + 2 and len(seat) == 2 and len(review) == expected
    assert review.keys() == data['review'].keys() == previous.keys() - seat
    assert data['sources'] == old['sources'] and not data['clauses']
    assert {qid: r['ref'] for qid, r in data['review'].items() if r['ref']} == added
    assert pending.keys() == previous.keys() - added.keys()
    assert all(pending[qid] == previous[qid] for qid in seat)
    old_reasons = {r['reason'].strip() for r in old['review'].values()}
    reasons = set()
    for qid, row in review.items():
        entry, earlier = data['review'][qid], old['review'][qid]
        prev = previous[qid]
        tid, kind = prev['原任务编号'], prev['题型']
        task = bank['tasks'][tid]
        q = task['pair'][['基础题', '迁移题'].index(kind)]
        assert tid == entry['topic'] == earlier['topic'] and qid == q['id']
        assert q['prompt'] == prev['题干'] and int(prev['主年级']) == task['grade']
        fields(
            row,
            '范围 主年级 原任务编号 题型 题干 正确选项 资料范围 教材或资料 位置 资料链接',
            prev['范围'],
            task['grade'],
            tid,
            kind,
            q['prompt'],
            q['answer'],
            task['scope'],
            *task['book'],
        )
        opts = q['options']
        assert len(opts) in (3, 4) and len(set(opts)) == len(opts) and all(o.strip() for o in opts)
        letter, answer = q['answer'].split(' · ', 1)
        assert len(letter) == 1 and opts['ABCD'.index(letter)] == answer
        fields(row, '选项A 选项B 选项C 选项D', *opts, *([''] * (4 - len(opts))))
        reason = entry['reason'].strip()
        assert reason and reason not in old_reasons | reasons and reason != prev['说明'], qid
        reasons.add(reason)
        assert entry['boundary'].strip() and entry['checks']
        fields(
            row,
            '复核结果 核验说明 核验分类 直引限于',
            '新增直引' if qid in added else '依据不足',
            reason,
            entry['boundary'],
            entry.get('focus', ''),
        )
        key, page = entry['source'], entry['page']
        verify_page(sources, row, key, page, '核对原页')
        assert key == 'stm-science' or sources[key]['版本'] in task['book'][0]
        if qid in added:
            verify(qid, entry, row, bank)
        else:
            assert entry['boundary'] != '限定直引' and not row['直引限于']
            assert not row['条款'] and not row['直引条款编号'] and pending[qid]['说明'] == reason
        # A page used for comparison may now be the primary source.
        old_pages = {(src, n) for src, n, _ in earlier['checks']} | {(earlier['source'], earlier['page'])}
        assert old_pages <= {(src, n) for src, n, _ in entry['checks']} | {(key, page)}, qid
        for src, n, text in entry['checks']:
            assert (src, n) != (key, page) and text.strip()
            check = comparisons.pop((qid, sources[src]['版本'], str(n)))
            verify_page(sources, check, src, n, '补充对照页')
            assert check['对照说明'] == text
    assert not comparisons
    cumulative(z, tables, bank, pending, previous=base, added=added)
    expected_books = [r for r in prior(z, base + '科学教材原页') if r['原题编号'] in review]
    assert tables['books'] == expected_books and len(expected_books) == books
    assert {r['原题编号'] for r in expected_books} == review.keys()


def lessons(z, tables):
    humanities(z, tables, version='R845', previous_version='R844', counts=COUNTS)
    data = read('r845-humanities')
    authored = sum(len(v['practice']) for v in data.values())
    assert len(tables['lessons']) == 734 + sum(COUNTS.values()) + authored
    assert len(tables['practice']) == 2 * authored
    assert len(tables['humanities']) == 561
    previous = unique(prior(z, 'R844文科课标与例题'), '登记编号')
    assert sum(r['示例编号'] != previous[r['登记编号']]['示例编号'] for r in tables['humanities']) == 71
    primary = {r['对应条款'] for r in tables['lessons']}
    assert primary == {r['登记编号'] for r in tables['humanities']}
    assert Counter(ref.split('/')[0] for ref in primary) == {'geography': 98, 'history': 183, 'civics': 280}
    assert {n: len(v['practice']) for n, v in data.items()} == {'geography': 18, 'history': 25, 'civics': 65}
    assert len({r[k] for r in tables['lessons'] for k in ('基础题', '迁移题')}) == 2279
    assert Counter(r['题型'] for r in tables['practice']) == {'基础题': authored, '迁移题': authored}
    assert not any(
        r['示例编号'].startswith(('geography.r845.', 'history.r845.', 'civics.r845.'))
        for r in tables['humanities']
    )


def check():
    assert (
        sha256(BASE.read_bytes()).hexdigest()
        == 'ecb6abf9f13c6f04e36c826453f9ad17598547e0b8601694aa94903802429ba1'
    )
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    assert (HERE / 'SHA256SUMS.txt').read_text() == f'{digest}  {BUNDLE.name}\n'
    with ZipFile(BASE) as base, ZipFile(BUNDLE) as z:
        tables = archive(base, z, here=HERE, previous='R844')
        science(z, tables)
        lessons(z, tables)
    documentation(tables, here=HERE, previous='R844')
    print(
        'R845 verified. 56 reviewed, 3 limited citations, 1367/1422 direct, 53 deferred and 2 frozen. '
        f'{len(tables["books"])} textbook checks, {len(tables["lessons"])} humanities lessons, '
        f'{len(tables["practice"])} authored questions, 561 clauses. ZIP and links verified.'
    )


if __name__ == '__main__':
    check()
