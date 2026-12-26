"""Check R756 chapter selection, grading and resumption for all 17 alternate readings."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read


SUBJECTS = {'地理': 'geography', '思想政治': 'politics', '科学': 'science'}
# Printed page, file page (or newspaper image), textbook grade, topic grade.
ANCHORS = {
    'V036': (22, 28, 12, 12), 'V039': (10, 10, 12, 12), 'V055': (4, 4, 12, 12),
    'V061': (2, 2, 12, 12), 'V065': (11, 1, 10, 10), 'V074': (4, 1, 10, 10),
    'V078': (20, 20, 12, 12), 'V079': (38, 1, 10, 10), 'V081': (4, 4, 12, 12),
    'V150': (18, 25, 2, 2), 'V152': (8, 13, 2, 2), 'V153': (28, 33, 1, 1),
    'V154': (56, 63, 2, 2), 'V155': (12, 17, 2, 2), 'V156': (23, 28, 2, 2),
    'V157': (50, 53, 5, 6), 'V158': (76, 81, 5, 5),
}
# Only the science pairs are ordinary questions. V079 reuses an R740 textbook pair.
ORDINARY = {
    'V150': ('z-first-stage-01', 'z-first-stage-02'),
    'V152': ('dx-plan-and-check', 'z-stage-goal-02'),
    'V153': ('z-pep-1a-01', 'z-pep-1a-05'),
    'V154': ('z-2025-01', 'z-2025-02'),
    'V155': ('z-2025-01', 'z-2025-02'),
    'V156': ('z-first-stage-01', 'z-first-stage-02'),
    'V157': ('q1', 'q2'), 'V158': ('q1', 'q2'),
}


def check_source(row, page, leaf):
    code = row['id']
    source, *extra = row['sources']
    if (source['url'], source['printed']) != (row['reference'], page):
        raise ValueError(f'{code}: missing primary page')
    if code == 'V039':
        paper = 'https://epaper.gmw.cn/gmrb/'
        image = paper + 'images/2020-03/27/10/gmrb2020032710_b.jpg'
        article = paper + 'html/2020-03/27/nw.D110000gmrb_20200327_2-10.htm'
        if (row['format'] != '版面图' or source['url'] != image or source['image'] != leaf
                or source['pdf'] is not None or row['reader'] != article
                or sum(s['url'] == article and s['printed'] == page and s['pdf'] is None
                       for s in extra) != 1):
            raise ValueError('V039: expected the page 10 image and its companion article')
    elif (row['format'] != 'PDF' or source['pdf'] != leaf
          or not source['url'].endswith(f'#page={leaf}')):
        raise ValueError(f'{code}: wrong primary PDF leaf')
    if code == 'V153':
        support = source['url'].split('#')[0] + '#page=35'
        if not any((s['printed'], s['pdf'], s['url'], s['sha256']) == (30, 35, support, source['sha256'])
                   for s in extra):
            raise ValueError('V153: the second question needs page 30 of the same book')


def records():
    pending = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
    pages = read(ROOT / 'handoff/R756/alternates.json')
    if len(pending) != 194 or {r['id'] for r in pages} != ANCHORS.keys():
        raise ValueError('Expected 17 R756 alternatives for unresolved R754 placements')
    editions = {}
    for row in pages:
        code = row['id']
        old = pending[code]
        page, leaf, grade, main = ANCHORS[code]
        new = code not in ORDINARY and code != 'V079'
        stem = f'r756-p{page}' if new else 'r740-imf-p38'
        suffixes = ORDINARY.get(code, (stem + '-basic', stem + '-transfer'))
        ids = [f"{old['topic']}.{suffix}" for suffix in suffixes]
        if (row['new'] is not new or row['questions'] != ids
                or (old['edition'], old['volume']) == (row['name'], row['volume'])
                or old['reference'] == row['reference'] or row['end_grade'] != grade
                or (row['printed'], row['leaf'], row['grade'], row['topic_grade']) != (page, leaf, grade, main)):
            raise ValueError(f'{code}: wrong R756 grade, book, page or question origin')
        check_source(row, page, leaf)
        editions[code] = dict(old, edition=row['name'], volume=row['volume'])
    cases, bank = page_records(pages, editions, {k: v[0] for k, v in ANCHORS.items()},
                               SUBJECTS, set(ORDINARY), len(ANCHORS))
    return pages, cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    books, cases, bank = records()
    exercise(parser.parse_args().executable.resolve(), 'R756', cases, bank, extra_books=books)
