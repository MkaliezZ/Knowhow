"""Match R761 placements to the earlier gaps, then submit and resume each pair."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read

# Printed page, PDF page, textbook grade, topic grade
PAGES = {
    'V189': (25, 28, 5, 6), 'V194': (45, 48, 6, 6),
    'V195': (3, 6, 6, 5), 'V201': (34, 39, 6, 6),
    'V133': (82, 90, 11, 11),
    'V091': (57, 62, 10, 12), 'V092': (8, 13, 10, 12), 'V094': (46, 51, 10, 12),
}
SUBJECTS = {'科学': 'science', '生物': 'biology', '思想政治': 'politics'}


def records():
    before = read(ROOT / 'handoff/R754/remaining.json')
    old, rows, other, remaining = partition_books('R761', before)
    if other or len(remaining) != 186 or len(old) != 194 or len(rows) != 8:
        raise ValueError('R761 must close eight original-book gaps')
    for row in rows:
        code = row['id']
        page, leaf, grade, main = PAGES[code]
        src, = row['sources']
        book = old[code]['sources'][0]
        link = book['url'].split('#')[0] + f'#page={leaf}'
        if (not row['new'] or (row['printed'], row['leaf'], row['grade'], row['topic_grade']) != PAGES[code]
                or row['end_grade'] != grade or src['printed'] != page or src['pdf'] != leaf
                or row['reference'] != link or src['url'] != link or src['sha256'] != book['sha256']):
            raise ValueError(f'{code}: wrong original book, source or grade')
    cases, bank = page_records(rows, old, {k: a[0] for k, a in PAGES.items()}, SUBJECTS, set(), len(PAGES))
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R761', *records())
