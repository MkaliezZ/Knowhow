"""Match R762 placements to the earlier gaps, then submit and resume each pair."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read

# Printed page, PDF page, first and last eligible grades, topic grade.
PAGES = {
    'V181': (23, 26, 3, 3, 3), 'V186': (45, 48, 2, 2, 5),
    'V188': (13, 15, 2, 2, 5), 'V191': (19, 22, 5, 5, 5),
    'V199': (66, 71, 3, 3, 6), 'V200': (84, 89, 3, 3, 5),
    'V218': (56, 61, 11, 12, 11), 'V219': (96, 101, 11, 12, 11),
    'V221': (76, 81, 11, 12, 11),
}
SUBJECTS = {'科学': 'science', '艺术': 'arts-senior'}


def records():
    before = read(ROOT / 'handoff/R761/remaining.json')
    old, rows, other, remaining = partition_books('R762', before)
    if other or len(remaining) != 177 or len(old) != 186 or len(rows) != 9:
        raise ValueError('R762 must close nine original-book gaps')
    for row in rows:
        code = row['id']
        page, leaf, grade, end, main = PAGES[code]
        src, = row['sources']
        book = old[code]['sources'][0]
        link = book['url'].split('#')[0] + f'#page={leaf}'
        if (not row['new'] or (row['printed'], row['leaf'], row['grade'], row['end_grade'], row['topic_grade']) != PAGES[code]
                or src['printed'] != page or src['pdf'] != leaf
                or row['reference'] != link or src['url'] != link or src['sha256'] != book['sha256']):
            raise ValueError(f'{code}: wrong original book, source or grade')
    cases, bank = page_records(rows, old, {k: a[0] for k, a in PAGES.items()}, SUBJECTS, set(), 12)
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R762', *records())
