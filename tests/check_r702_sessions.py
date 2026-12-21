"""Exercise Grade 7 English and math pairs and information technology textbook selections."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R702'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    other = read(BATCH / 'others.json')
    for group, math, english in [(new, 21, 20), (review, 12, 12)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R702 English and math selections')
        if any(p['grade'] != 7 or p['topic_grade'] != 7 for p in group):
            raise ValueError('Expected Grade 7 only')
    expected = {('信息科技', 3): 2, ('信息科技', 4): 3, ('信息科技', 5): 4,
                ('信息科技', 6): 1, ('信息科技', 8): 2}
    if Counter((p['subject'], p['grade']) for p in other) != expected:
        raise ValueError('Expected five information technology guides')
    pages = new + review + other
    if len({(p['topic'], p['reference']) for p in pages}) != 77 or any(p.get('grade_range') for p in pages):
        raise ValueError('Expected distinct, single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 154:
        raise ValueError('Expected 77 distinct pairs')
    for p in new + other:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '信息科技'):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R702 数英信息科技选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 33, '英语': 32, '信息科技': 12}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R702 OK: 77 selections, 154 answers and resumptions, 154 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
