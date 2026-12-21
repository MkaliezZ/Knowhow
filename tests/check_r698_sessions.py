"""Exercise Grade 7 English and math pairs and Grade 3 science textbook selections."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R698'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    other = read(BATCH / 'others.json')
    for group, count in [(new, 14), (review, 12)]:
        if Counter(p['subject'] for p in group) != {'数学': count, '英语': count}:
            raise ValueError('Incomplete R698 English and math selections')
        if any(p['grade'] != 7 or p['topic_grade'] != 7 for p in group):
            raise ValueError('Expected Grade 7 only')
    if len(other) != 9 or any(p['subject'] != '科学' or p['grade'] != 3 for p in other):
        raise ValueError('Expected nine Grade 3 science textbook selections')
    pages = new + review + other
    if len({p['topic'] for p in pages}) != 61 or any(p.get('grade_range') for p in pages):
        raise ValueError('Expected distinct, single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 122:
        raise ValueError('Expected 61 distinct pairs')
    for p in new + other:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '科学'):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R698 数英科学选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 26, '英语': 26, '科学': 9}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R698 OK: 61 selections, 122 answers and resumptions, 122 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
