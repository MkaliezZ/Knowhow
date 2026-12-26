"""Exercise all ten R755 alternate books, including grading after a server restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read


# Printed page, PDF leaf or platform image, book grade, main topic grade.
IMAGES = {'V020': (112, 119, 11, 12), 'V022': (131, 138, 11, 12), 'V027': (131, 140, 10, 12)}
ANCHORS = IMAGES | {
    'V030': (2, 2, 12, 12), 'V046': (4475, 5, 12, 12), 'V047': (4480, 10, 12, 12),
    'V142': (3, 3, 10, 10), 'V149': (46, 49, 2, 2), 'V161': (45, 48, 3, 4),
    'V201': (4, 8, 6, 6),
}
SUBJECTS = {'信息科技': 'information-technology-senior', '化学': 'chemistry', '地理': 'geography',
            '生物': 'biology', '科学': 'science'}


def records():
    pending = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
    pages = read(ROOT / 'handoff/R755/alternates.json')
    if len(pending) != 194 or {r['id'] for r in pages} != ANCHORS.keys():
        raise ValueError('R755 must retain the R754 gaps and use the ten selected alternate books')
    editions = {}
    for row in pages:
        code = row['id']
        old = pending[code]
        page, leaf, grade, main = ANCHORS[code]
        source = row['sources'][0]
        image = code in IMAGES
        suffix = f'/transcode/image/{leaf}.jpg' if image else f'#page={leaf}'
        ids = [f"{old['topic']}.r755-p{page}-{role}" for role in ('basic', 'transfer')]
        if (row['new'] is not True or row['questions'] != ids or old['edition'] == row['name']
                or old['reference'] == row['reference'] or row['format'] != ('平台原图' if image else 'PDF')
                or (row['printed'], row['leaf'], row['grade'], row['topic_grade']) != (page, leaf, grade, main)
                or row['end_grade'] != grade or source['url'] != row['reference']
                or not source['url'].endswith(suffix) or source['printed'] != page
                or source['image' if image else 'pdf'] != leaf):
            raise ValueError(f'{code}: wrong R755 grade, page, source or question IDs')
        editions[code] = dict(old, edition=row['name'], volume=row['volume'])
    cases, bank = page_records(pages, editions, {k: v[0] for k, v in ANCHORS.items()},
                               SUBJECTS, set(), len(ANCHORS))
    return pages, cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    books, cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R755', cases, bank, extra_books=books)
