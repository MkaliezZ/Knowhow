"""Exercise the seven electives and the IMF article in the live grade-specific selector."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from check_r777_sessions import records as geography_records
from r761_placements import before_r779


def records():
    old = read(ROOT / 'handoff/R778/remaining.json')
    prior, pages, _, _ = partition_books('R779', old)
    cases, bank = page_records(pages, prior, {'V079': 39}, {'思想政治': 'politics'}, set(), 1)
    (row, grade, wrong), = cases
    topic, = [t for t in read(ROOT / 'content/subjects/politics.json')['topics'] if t['id'] == row['topic']]
    old_entries = before_r779(topic)
    if (grade != 10 or wrong != 9 or len(old_entries) != 6
            or not any(e['reference'] == prior['V079']['reference'] and not e.get('diagnostic_questions')
                       for e in old_entries)
            or [bank[q]['correct'] for q in row['questions']] != [1, 2]):
        raise ValueError('Incorrect IMF edition or exercise')
    geo, questions = geography_records()
    if not {None, 19, 41} <= {r['archived_printed'] for r, _, _ in geo}:
        raise ValueError('Expected unnumbered scans and independently checked printed pages')
    return geo + cases, questions | bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R779', *records())
