"""Check both R752 reports against actual chapter selection and resumed sessions."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read


def records():
    gaps = {r['id']: r for r in read(ROOT / 'handoff/R751/remaining.json')}
    reports = read(ROOT / 'handoff/R752/alternates.json')
    anchors = {'V051': (6, 7), 'V056': (18, 30)}
    books = {}
    for r in reports:
        key = r['id']
        old = gaps[key]
        if (r['reference'] == old['reference'] or old['kind'] != 'web'
                or (r['printed'], r['leaf']) != anchors[key]
                or not r['reference'].endswith(f"#page={r['leaf']}")
                or r['topic_grade'] != 12 or r['grade'] != 12):
            raise ValueError('Confused original web source, printed page or grade: ' + key)
        books[key] = dict(old, edition=r['name'], volume=r['volume'])
    cases, bank = page_records(reports, books, {k: page for k, (page, _) in anchors.items()},
                               {'地理': 'geography'}, set(), 2)
    return reports, cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    books, cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R752', cases, bank, extra_books=books)
