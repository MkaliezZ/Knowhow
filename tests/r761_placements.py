"""Validate additions to previously unpaired books before replaying old tests."""
from functools import cache
import json
from pathlib import Path


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
# Only these same-book additions overlap the R748, R749 and R758 checks.
# Values are the first free edition index before R761 and the new printed folio.
PLACEMENTS = {'V189': (4, 25), 'V194': (8, 45), 'V195': (3, 3),
              'V201': (3, 34), 'V133': (4, 82)}


@cache
def additions():
    old = {r['id']: r for r in json.loads((HANDOFF / 'R754/remaining.json').read_bytes())}
    pages = json.loads((HANDOFF / 'R761/pages.json').read_bytes())
    out = {}
    for row in pages:
        code = row['id']
        if code not in PLACEMENTS:
            continue
        index, printed = PLACEMENTS[code]
        gap = old[code]
        pair = [f"{gap['topic']}.r761-p{printed}-{mode}" for mode in ('basic', 'transfer')]
        if (code in out or row['index'] != index or row['printed'] != printed
                or (row['topic'], row['name'], row['volume'], row['subject']) !=
                   (gap['topic'], gap['edition'], gap['volume'], gap['subject'])
                or row['questions'] != pair or not row['new']):
            raise ValueError(f'{code}: unexpected R761 book, page or question pair')
        out[code] = row
    if out.keys() != PLACEMENTS.keys():
        raise ValueError('Missing R761 additions to previously unpaired books')
    return out


def before_r761(code, topic):
    """Return a view with only the exact, indexed later placement removed."""
    books = topic['editions']
    if code not in PLACEMENTS:
        return books
    row = additions()[code]
    index = row['index']
    expected = {k: row[k] for k in ('name', 'volume', 'grade', 'unit', 'chapter',
                                    'location', 'reference', 'reader')}
    expected.update(band='小学' if row['grade'] <= 6 else '高中', diagnostic_questions=row['questions'])
    if topic['id'] != row['topic'] or books[index] != expected or books.count(expected) != 1:
        raise ValueError(f'{code}: R761 edition changed or duplicated')
    return books[:index] + books[index + 1:]
