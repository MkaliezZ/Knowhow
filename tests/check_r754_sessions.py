"""Verify the grade, edition, page, answers and restart path for the nine R754 pairs."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read


# Printed page, PDF leaf or platform image, edition grade, main topic grade.
SCIENCE = {'V178': (42, 45, 1, 2), 'V179': (23, 26, 1, 1)}
BIOLOGY = {code: (page, page, 11, 11) for code, page in
           [('V136', 7), ('V137', 4), ('V138', 19), ('V139', 9)]}
COMPUTING = {'V021': (89, 96, 11, 12), 'V026': (88, 95, 11, 12), 'V028': (37, 44, 10, 12)}


def records():
    pending = read(ROOT / 'handoff/R751/remaining.json')
    old, pages, alternates, remaining = partition_books('R754', pending)
    if (len(pending) != 200 or len(remaining) != 194
            or {r['id'] for r in pages} != (SCIENCE | BIOLOGY).keys()
            or {r['id'] for r in alternates} != COMPUTING.keys()):
        raise ValueError('Only the six original R754 placements may leave the pending list')
    books = old.copy()
    anchors = SCIENCE | COMPUTING | BIOLOGY
    for row in pages + alternates:
        code = row['id']
        page, leaf, grade, main = anchors[code]
        source = row['sources'][0]
        pdf = code not in COMPUTING
        suffix = f'#page={leaf}' if pdf else f'/transcode/image/{leaf}.jpg'
        if (row['new'] != (code not in BIOLOGY) or (row['printed'], row['leaf'], row['grade'], row['topic_grade']) != anchors[code]
                or row['end_grade'] != grade or source['url'] != row['reference']
                or not source['url'].endswith(suffix) or source['printed'] != page
                or source['pdf' if pdf else 'image'] != leaf or row['reference'] == old[code]['reference']):
            raise ValueError(f'{code}: wrong edition, grade or page')
        if not pdf:
            books[code] = dict(old[code], edition=row['name'], volume=row['volume'])
    subjects = {'生物': 'biology', '科学': 'science', '信息科技': 'information-technology-senior'}
    cases, bank = page_records(pages + alternates, books, {k: v[0] for k, v in anchors.items()},
                               subjects, set(), len(anchors))
    return pages + alternates, cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    pages, cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R754', cases, bank)
