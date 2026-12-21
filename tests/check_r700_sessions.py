"""Exercise Grades 4–5 English and math pairs and Grades 2 and 5 science textbook selections."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R700'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    other = read(BATCH / 'others.json')
    if Counter((p['subject'], p['grade']) for p in new) != {
            ('数学', 4): 16, ('英语', 4): 16, ('数学', 5): 20, ('英语', 5): 20}:
        raise ValueError('Incomplete new pairs')
    if Counter((p['subject'], p['grade']) for p in review) != {('数学', 5): 12, ('英语', 5): 12}:
        raise ValueError('Incomplete joint review')
    if Counter((p['subject'], p['grade']) for p in other) != {
            ('英语', 4): 4, ('科学', 2): 7, ('科学', 5): 8}:
        raise ValueError('Incomplete textbook pairs')
    if any(p['grade'] != p['topic_grade'] for p in new + review):
        raise ValueError('Incorrect main grade')
    pages = new + review + other
    if len({p['topic'] for p in pages}) != 115 or any(p.get('grade_range') for p in pages):
        raise ValueError('Expected distinct, single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 230:
        raise ValueError('Expected 115 distinct pairs')
    for p in new + other:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p in other):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R700 数英科学选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 48, '英语': 52, '科学': 15}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R700 OK: 115 selections, 230 answers and resumptions, 230 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
