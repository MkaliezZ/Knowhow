"""Verify R753 grade and edition boundaries across a server restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read


# Printed page, PDF leaf, classroom grade. The 2001 graph is separate from
# the unpaginated V206 observations and from the earlier V205 diagram.
ANCHORS = {
    'V037': (18, 18, 12), 'V050': (48, 56, 12), 'V058': (33, 33, 12),
    'V059': (30, 30, 12), 'V060': (9, 15, 12), 'V205': (255, 12, 6),
}


def records():
    pending = {r['id']: r for r in read(ROOT / 'handoff/R751/remaining.json')}
    pages = read(ROOT / 'handoff/R753/alternates.json')
    editions = {}
    for row in pages:
        code = row['id']
        old = pending[code]
        page, leaf, grade = ANCHORS[code]
        main = row['sources'][0]
        if ((row['printed'], row['leaf'], row['grade']) != (page, leaf, grade)
                or row['topic_grade'] != grade or row['end_grade'] != grade
                or old['reference'] == row['reference']
                or old['edition'] == row['name'] or not row['new']
                or row['reference'] != main['url'] or not row['reference'].endswith(f'#page={leaf}')
                or (main['printed'], main['pdf']) != (page, leaf)):
            raise ValueError('Source or grade mismatch for ' + code)
        editions[code] = dict(old, edition=row['name'], volume=row['volume'])
    cases, bank = page_records(pages, editions, {k: v[0] for k, v in ANCHORS.items()},
                               {'科学': 'science', '地理': 'geography'}, set(), 6)
    return pages, cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    books, cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R753', cases, bank, extra_books=books)
