"""Run R695 textbook, ordinary and corrected pairs against a temporary app database."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R695'


def selections():
    pe = read(BATCH / 'others.json')
    new = read(BATCH / 'new.json')
    corrections = read(BATCH / 'corrections.json')
    if (len(pe), len(new), len(corrections)) != (74, 4, 4):
        raise ValueError('Incomplete R695 selection lists')
    for change in corrections:
        old, current = change['previous'], change['current']
        pair = current['diagnostic_questions']
        if pair != old['diagnostic_questions'] or old['location'] == current['location']:
            raise ValueError(f'Expected updated evidence and preserved IDs for {change["topic"]}')
        subject, grade = {'math': ('数学', 8), 'english': ('英语', 9)}[change['topic'].split('.')[0]]
        yield dict(current, topic=change['topic'], subject=subject, topic_grade=grade, questions=pair)
    yield from new
    yield from pe


def main(executable):
    pages = list(selections())
    bank = question_bank(pages)
    if len(bank) != 164:
        raise ValueError('Expected 82 distinct question pairs')
    # Ordinary questions must remain selectable through the exact textbook chapter.
    for page in pages:
        for qid in page['questions']:
            if bool(bank[qid].get('textbook_only')) != (page['subject'] == '体育与健康'):
                raise ValueError(f'Wrong question visibility for {qid}')
    counts = Counter()
    by_topic = {p['topic']: p for p in pages}
    other_grades = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R695 选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            # Count only completed sessions. The selection grade belongs to the
            # textbook, even when the topic is introduced earlier or later.
            for key in pairs:
                page = by_topic[key]
                lo, hi = page.get('grade_range', [page['grade'], page['grade']])
                if not lo <= grade <= hi:
                    raise ValueError(f'Wrong selection grade {grade} for {key}')
                if grade != page['topic_grade']:
                    other_grades[page['topic_grade'], grade] += 1
    if counts != {'体育与健康': 111, '数学': 5, '英语': 3}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    if other_grades != {(4, 2): 5, (4, 3): 5, (6, 4): 8, (6, 5): 8,
                        (9, 6): 8, (9, 7): 8, (9, 8): 8, (10, 11): 2, (10, 12): 1}:
        raise ValueError(f'Wrong cross-grade selections: {dict(other_grades)}')
    total = sum(counts.values())
    print(f'R695 OK: 74 textbook-only, 4 new ordinary and 4 corrected pairs, '
          f'{total} selections {dict(counts)} including {sum(other_grades.values())} cross-grade, '
          f'{2 * total} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
