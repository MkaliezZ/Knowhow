"""Validate additions to previously unpaired books before replaying old tests."""
from functools import cache
import json
from pathlib import Path


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
# Only these additions overlap archived checks. Each tuple fixes
# the first free edition index in the prior catalog and the new printed folio.
PLACEMENTS = {
    'R761': {'V189': (4, 25), 'V194': (8, 45), 'V195': (3, 3),
             'V201': (3, 34), 'V133': (4, 82)},
    'R762': {'V181': (5, 23), 'V186': (4, 45), 'V188': (7, 13),
             'V191': (4, 19), 'V199': (4, 66), 'V200': (4, 84),
             'V218': (6, 56), 'V219': (6, 96), 'V221': (5, 76)},
    'R763': {'V009': (3, 56), 'V095': (4, 28), 'V182': (5, 11),
             'V183': (6, 24), 'V187': (5, 45)},
    'R764': {'V180': (5, 7), 'V204': (5, 98), 'V157': (3, 13), 'V158': (5, 158),
             'V167': (4, 48)},
}
GRADES = {
    'R763': {'V009': 10, 'V095': 10, 'V182': 3, 'V183': 3, 'V187': 2},
    'R764': {'V180': 1, 'V204': 4, 'V157': 9, 'V158': 7, 'V167': 4},
}
R764_BOOKS = {
    'V157': ('华东师范大学出版社《科学》（2022年版课程标准修订教材）', '科学九年级上册'),
    'V158': ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学七年级上册'),
    'V167': ('澳大利亚塔斯马尼亚州自然资源与环境厅（科学补充阅读）', 'WASTE A Teaching Manual · Grade 4 – Plastic'),
}


@cache
def additions(release='R761'):
    prior = {'R761': 'R754', 'R762': 'R761', 'R763': 'R762', 'R764': 'R763'}[release]
    old = {r['id']: r for r in json.loads((HANDOFF / prior / 'remaining.json').read_bytes())}
    pages = json.loads((HANDOFF / release / 'pages.json').read_bytes())
    if release == 'R764':
        other = json.loads((HANDOFF / release / 'alternates.json').read_bytes())
        if ({p['id'] for p in pages} != {'V180', 'V204'}
                or {p['id'] for p in other} != R764_BOOKS.keys()):
            raise ValueError('Unexpected R764 original or supplementary practice')
        pages.extend(other)
    out = {}
    for row in pages:
        code = row['id']
        if code not in PLACEMENTS[release]:
            continue
        index, printed = PLACEMENTS[release][code]
        gap = old[code]
        if release in GRADES and (row['grade'], row['end_grade']) != (GRADES[release][code],) * 2:
            raise ValueError(f'{code}: unexpected {release} textbook grade')
        book = gap['edition'], gap['volume']
        if release == 'R764' and code in R764_BOOKS:
            if gap['kind'] != 'standard' or book == R764_BOOKS[code]:
                raise ValueError(f'{code}: supplementary book must preserve the standard-only gap')
            book = R764_BOOKS[code]
        pair = [f"{gap['topic']}.{release.lower()}-p{printed}-{mode}" for mode in ('basic', 'transfer')]
        if (code in out or row['index'] != index or row['printed'] != printed
                or (row['name'], row['volume']) != book
                or (row['topic'], row['subject']) != (gap['topic'], gap['subject'])
                or row['questions'] != pair or row['new'] is not True):
            raise ValueError(f'{code}: unexpected {release} book, page or question pair')
        out[code] = row
    if out.keys() != PLACEMENTS[release].keys():
        raise ValueError(f'Missing {release} additions to previously unpaired books')
    return out


def _without(release, code, topic, books):
    """Return a view with only the exact, indexed later placement removed."""
    if code not in PLACEMENTS[release]:
        return books
    row = additions(release)[code]
    index = row['index']
    expected = {k: row[k] for k in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')}
    band = '小学' if row['grade'] <= 6 else '初中' if row['grade'] <= 9 else '高中'
    expected.update(band=band, diagnostic_questions=row['questions'])
    if row['subject'] == '艺术':
        if (row['grade'], row['end_grade']) != (11, 12):
            raise ValueError(f'{code}: unexpected art grade range')
        expected['grade_range'] = [11, 12]
    else:
        if row['end_grade'] != row['grade']:
            raise ValueError(f'{code}: unexpected single-grade placement')
        expected['grade'] = row['grade']
    if (topic['id'] != row['topic'] or index >= len(books)
            or books[index] != expected or books.count(expected) != 1):
        raise ValueError(f'{code}: {release} edition changed or duplicated')
    return books[:index] + books[index + 1:]


def before_r764(code, topic):
    return _without('R764', code, topic, topic['editions'])


def before_r763(code, topic):
    # V182 and V199 are the 2017 and 2022 books for one topic. Undo
    # their separate, indexed pairs in reverse order for either lookup.
    return _without('R763', 'V182' if code == 'V199' else code, topic, before_r764(code, topic))


def before_r762(code, topic):
    return _without('R762', 'V199' if code == 'V182' else code, topic, before_r763(code, topic))


def before_r761(code, topic):
    return _without('R761', code, topic, before_r762(code, topic))
