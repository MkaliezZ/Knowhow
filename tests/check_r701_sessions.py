"""Exercise Grade 6 English and math pairs and Grade 4 and 6 science textbook selections."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R701'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    other = read(BATCH / 'others.json')
    for group, count in [(new, 20), (review, 12)]:
        if Counter(p['subject'] for p in group) != {'数学': count, '英语': count}:
            raise ValueError('Incomplete R701 English and math selections')
        if any(p['grade'] != 6 or p['topic_grade'] != 6 for p in group):
            raise ValueError('Expected Grade 6 only')
    if Counter((p['subject'], p['grade']) for p in other) != {('科学', 4): 7, ('科学', 6): 6}:
        raise ValueError('Expected Grade 4 and 6 science selections')
    pages = new + review + other
    if len({(p['topic'], p['reference']) for p in pages}) != 77 or any(p.get('grade_range') for p in pages):
        raise ValueError('Expected distinct, single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 154:
        raise ValueError('Expected 77 distinct pairs')
    for p in new + other:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '科学'):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R701 数英科学选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 32, '英语': 32, '科学': 13}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R701 OK: 77 selections, 154 answers and resumptions, 154 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
