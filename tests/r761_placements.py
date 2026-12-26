"""Validate additions to previously unpaired books before replaying old tests."""
from functools import cache
import json
from pathlib import Path


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
# Only these same-book additions overlap archived checks. Each tuple fixes
# the first free edition index in the prior catalog and the new printed folio.
PLACEMENTS = {
    'R761': {'V189': (4, 25), 'V194': (8, 45), 'V195': (3, 3),
             'V201': (3, 34), 'V133': (4, 82)},
    'R762': {'V181': (5, 23), 'V186': (4, 45), 'V188': (7, 13),
             'V191': (4, 19), 'V199': (4, 66), 'V200': (4, 84),
             'V218': (6, 56), 'V219': (6, 96), 'V221': (5, 76)},
}


@cache
def additions(release='R761'):
    prior = {'R761': 'R754', 'R762': 'R761'}[release]
    old = {r['id']: r for r in json.loads((HANDOFF / prior / 'remaining.json').read_bytes())}
    pages = json.loads((HANDOFF / release / 'pages.json').read_bytes())
    out = {}
    for row in pages:
        code = row['id']
        if code not in PLACEMENTS[release]:
            continue
        index, printed = PLACEMENTS[release][code]
        gap = old[code]
        pair = [f"{gap['topic']}.{release.lower()}-p{printed}-{mode}" for mode in ('basic', 'transfer')]
        if (code in out or row['index'] != index or row['printed'] != printed
                or (row['topic'], row['name'], row['volume'], row['subject']) !=
                   (gap['topic'], gap['edition'], gap['volume'], gap['subject'])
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
    expected.update(band='小学' if row['grade'] <= 6 else '高中', diagnostic_questions=row['questions'])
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


def before_r762(code, topic):
    return _without('R762', code, topic, topic['editions'])


def before_r761(code, topic):
    return _without('R761', code, topic, before_r762(code, topic))
