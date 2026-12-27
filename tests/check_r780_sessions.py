"""Exercise eight geography scans and the USGS 2005 reading across a restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from check_r777_sessions import BOOKS, live_scan
from r761_placements import PLACEMENTS, additions, before_r780


ANSWERS = {
    'G4-55-1': (1, 2), 'G4-57-1': (0, 1), 'G4-61-1': (2, 0),
    'G5-19-1': (1, 2), 'G5-35-1': (0, 2), 'G6-20-1': (1, 0),
    'G6-56-1': (2, 1), 'G7-31-1': (0, 1), 'V056': (1, 2),
}
USGS = ('美国地质调查局（水资源年报）', 'Water Resources Data—New Jersey, Water Year 2005, Volume 3')


def records():
    pages = list(additions('R780').values())
    topics = {t['id']: t for t in read(ROOT / 'content/subjects/geography.json')['topics']}
    books = {}
    for row in pages:
        code, key = row['id'], row['topic']
        name, volume = USGS if code == 'V056' else BOOKS[int(code[1])]
        books[code] = dict(topic=key, subject='地理', edition=name, volume=volume)
        old = before_r780(topics[key])
        if len(old) != (2 if code == 'G4-57-1' else row['index']):
            raise ValueError(f'{code}: unexpected prior edition count')
    pages = [live_scan(topics[r['topic']], r) if r['book'] else r for r in pages]
    printed = {code: page for code, (_, page) in PLACEMENTS['R780'].items()}
    cases, bank = page_records(pages, books, printed, {'地理': 'geography'}, set(), 9,
                               shared_topic=('G4-55-1', 'G4-57-1'))
    for row, grade, wrong in cases:
        pair = [bank[qid] for qid in row['questions']]
        if ((grade, wrong) != (12, 11) or any(q['type'] != 'choice' for q in pair)
                or tuple(q['correct'] for q in pair) != ANSWERS[row['id']]):
            raise ValueError(f"{row['id']}: wrong grade or answer key")
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    cases, bank = records()
    rows = [row for row, _, _ in cases]
    exercise(parser.parse_args().executable.resolve(), 'R780', cases, bank, extra_books=rows)
