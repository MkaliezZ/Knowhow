"""Check the 17 new and 12 revisited Grade 8 pairs against the running application."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank
from check_r696_sessions import check_boundaries

BATCH = ROOT / 'handoff/R697'


def main(executable):
    fresh = read(BATCH / 'new.json')
    review = read(BATCH / 'english.json')
    if Counter(p['subject'] for p in fresh) != {'数学': 9, '英语': 8} or len(review) != 12:
        raise ValueError('Incomplete R697 selection')
    pages = fresh + [dict(p, topic_grade=8) for p in review]
    if any(p['grade'] != 8 or p['topic_grade'] != 8 or p.get('grade_range') for p in pages):
        raise ValueError('Expected Grade 8 only')
    bank = question_bank(pages)
    if len(bank) != 58 or len({p['topic'] for p in pages}) != 29:
        raise ValueError('Expected 29 distinct pairs')
    if any(bank[q].get('textbook_only') for p in fresh for q in p['questions']):
        raise ValueError('New questions must be available without an edition filter')
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R697 八年级教材选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 9, '英语': 20}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R697 OK: 29 selections, 58 answers and resumptions, 58 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
