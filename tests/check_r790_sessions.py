"""Check R790 supplement-only chapter searches, grades, answers and SQLite recovery."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, read
from r761_placements import PLACEMENTS, additions, before_r790


SUBJECTS = {'信息科技': 'information-technology-senior', '科学': 'science', '地理': 'geography'}
# All 69 R789 registrations in the three subject packs, including the V038/V043 shared topic.
PRIOR = '77a4909825bb84d816758bc10ed8629f52d90f080bfdfab8f65df55b3a45ea10'


def records():
    gaps = read(ROOT / 'handoff/R789/remaining.json')
    rows = additions('R790')
    if len(gaps) != 142 or len({g['id'] for g in gaps}) != len(gaps):
        raise ValueError('Expected 142 distinct unresolved R789 registrations')
    pending = {r['id']: r for r in gaps}
    previous, books, ids = {}, {}, set()
    for subject, stem in SUBJECTS.items():
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        ids.update(q['id'] for q in pack['questions'] if '.r790-' in q['id'])
        rules = read(ROOT / f'content/standards/{stem}.json')
        for gap in gaps:
            if gap['topic'] in topics:
                previous[gap['id']] = before_r790(topics[gap['topic']])
        for code, row in rows.items():
            if row['subject'] != subject:
                continue
            gap = pending[row['original']]
            old = previous[row['original']]
            if (not any((e['name'], e['volume'], e.get('reference')) ==
                        (gap['edition'], gap['volume'], gap['reference']) for e in old)
                    or row['index'] != len(old) + int(code.endswith('B'))
                    or row['reference'] == gap['reference']):
                raise ValueError(f'{code}: changed a previous entry or claimed the original source')
            rule, = [s for s in rules[row['standard']] if s['section'] == row['section']]
            if (row['standard_reference'], row['standard_pages']) != (rule['reference'], rule['printed_pages']):
                raise ValueError(f'{code}: wrong curriculum source or page')
            books[code] = dict(gap, edition=row['name'], volume=row['volume'])
    snapshot = json.dumps(previous, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if len(previous) != 69 or sha256(snapshot.encode()).hexdigest() != PRIOR:
        raise ValueError('An earlier R789 topic, source or practice pair changed')

    # Keep the five second readings separate so page_records still rejects
    # every duplicate topic, pair or placement within each set.
    cases, bank = [], {}
    for second in (False, True):
        pages = [row for code, row in rows.items() if code.endswith('B') == second]
        printed = {r['id']: PLACEMENTS['R790'][r['id']][1] for r in pages}
        stems = {r['subject']: SUBJECTS[r['subject']] for r in pages}
        selected, questions = page_records(pages, books, printed, stems, set(), 5 if second else 10)
        cases.extend(selected)
        bank.update(questions)
    if len(bank) != 28 or ids != bank.keys() or any(q['type'] != 'choice' for q in bank.values()):
        raise ValueError('Missing or extra R790 choice questions')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    cases, bank = records()
    # Grade 10 and grade 11 must each exercise the complete V020 pair.
    for row, grade, _ in cases:
        row['learner'] = f"{row['id']}-{grade}"
    exercise(parser.parse_args().executable.resolve(), 'R790', cases, bank,
             extra_books=additions('R790').values(), owner_key=lambda row: row['learner'])
