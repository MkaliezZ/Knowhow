"""Match R763 placements to the earlier gaps, then submit and resume each pair."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read

# Printed page, PDF leaf or platform image, textbook grade and topic grade.
PAGES = {
    'V182': (11, 14, 3, 6), 'V183': (24, 27, 3, 2), 'V187': (45, 48, 2, 1),
    'V009': (56, 63, 10, 10), 'V095': (28, 33, 10, 12),
}
SUBJECTS = {'科学': 'science', '体育与健康': 'physical-education-senior', '思想政治': 'politics'}


def records():
    before = read(ROOT / 'handoff/R762/remaining.json')
    old, rows, other, remaining = partition_books('R763', before)
    if other or len(remaining) != 172 or len(old) != 177 or len(rows) != len(PAGES):
        raise ValueError('R763 must close five original-book gaps')
    for row in rows:
        code = row['id']
        page, leaf, grade, main = PAGES[code]
        src, = row['sources']
        book = old[code]['sources'][0]
        image = code == 'V009'
        link = book['url'] if image else book['url'].split('#')[0] + f'#page={leaf}'
        if (not row['new'] or (row['printed'], row['leaf'], row['grade'], row['topic_grade']) != PAGES[code]
                or row['end_grade'] != grade or src['printed'] != page
                or row['format'] != ('JPEG' if image else 'PDF')
                or src.get('image') != (leaf if image else None) or src['pdf'] != (None if image else leaf)
                or row['reference'] != link or src['url'] != link or src['sha256'] != book['sha256']):
            raise ValueError(f'{code}: wrong original book, source or grade')
    return page_records(rows, old, {k: a[0] for k, a in PAGES.items()}, SUBJECTS, set(), len(PAGES))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R763', *records())
