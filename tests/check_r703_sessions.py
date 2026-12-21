"""Exercise Grade 8 English and math pairs and physical education textbook selections."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R703'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    other = read(BATCH / 'others.json')
    for group, math, english in [(new, 30, 24), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R703 English and math selections')
        if any(p['grade'] != 8 or p['topic_grade'] != 8 for p in group):
            raise ValueError('Expected Grade 8 only')
    expected = {('体育与健康', 6): 10, ('体育与健康', 7): 7, ('体育与健康', 8): 4}
    if Counter((p['subject'], p['grade']) for p in other) != expected:
        raise ValueError('Expected three physical education textbooks')
    pages = new + review + other
    if len({(p['topic'], p['reference']) for p in pages}) != 107 or any(p.get('grade_range') for p in pages):
        raise ValueError('Expected distinct, single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 214:
        raise ValueError('Expected 107 distinct pairs')
    for p in new + other:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '体育与健康'):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R703 数英体育与健康选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 46, '英语': 40, '体育与健康': 21}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R703 OK: 107 selections, 214 answers and resumptions, 214 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
