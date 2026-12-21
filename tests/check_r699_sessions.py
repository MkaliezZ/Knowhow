"""Exercise Grade 9 English and math pairs and Grade 1 science textbook selections."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R699'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    other = read(BATCH / 'others.json')
    for group, counts in [(new, {'数学': 12, '英语': 16}), (review, {'数学': 15, '英语': 15})]:
        if Counter(p['subject'] for p in group) != counts:
            raise ValueError('Incomplete R699 English and math selections')
        if any(p['grade'] != 9 or p['topic_grade'] != 9 for p in group):
            raise ValueError('Expected Grade 9 only')
    if len(other) != 9 or any(p['subject'] != '科学' or p['grade'] != 1 for p in other):
        raise ValueError('Expected nine Grade 1 science textbook selections')
    pages = new + review + other
    if len({p['topic'] for p in pages}) != 67 or any(p.get('grade_range') for p in pages):
        raise ValueError('Expected distinct, single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 134:
        raise ValueError('Expected 67 distinct pairs')
    for p in new + other:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '科学'):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R699 数英科学选练核验')['id']
        check_boundaries(api, [p for p in pages if p['grade'] == 9])
        # Grade 1 has no lower adjacent grade. Check the upper boundary,
        # including topics whose main grade is later than the book grade.
        for p in pages:
            if p['grade'] != 1:
                continue
            query = urlencode(dict(subject=p['subject'], grade=2, edition=p['name'],
                                   volume=p['volume'], unit=p['chapter']))
            result = api('topics?' + query)
            if result['total'] or result['items']:
                raise ValueError(f'Unexpected Grade 2 selection for {p["topic"]}')
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 27, '英语': 31, '科学': 9}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R699 OK: 67 selections, 134 answers and resumptions, 125 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
