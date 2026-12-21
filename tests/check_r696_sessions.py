"""Exercise every R696 textbook pair at each eligible grade against a temporary app database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R696'
PE_GRADES = {4: [3, 4], 6: [5, 6], 9: [7, 9]}


def selections():
    new = read(BATCH / 'new.json')
    pe = read(BATCH / 'others.json')
    if Counter(p['subject'] for p in new) != {'数学': 10, '英语': 13}:
        raise ValueError('Incomplete R696 ordinary pairs')
    if Counter(p['topic_grade'] for p in pe) != {4: 6, 6: 6, 9: 6}:
        raise ValueError('Incomplete R696 PE pairs')
    for p in new:
        if (p['topic_grade'] != 3 or p['grade'] != 3 or 'grade_range' in p
                or p['scope'] != '普通' or p['questions'] != p['route_questions']):
            raise ValueError(f'Wrong grade or ordinary pair for {p["topic"]}')
        yield p
    for p in pe:
        if (p['subject'] != '体育与健康' or p['grade'] != p['topic_grade']
                or p['grade_range'] != PE_GRADES[p['topic_grade']]):
            raise ValueError(f'Wrong PE textbook grades for {p["topic"]}')
        yield p


def check_boundaries(api, pages):
    # Both adjacent grades must exclude the exact chapter, including at the
    # primary/junior and junior/senior boundaries.
    for p in pages:
        lo, hi = p.get('grade_range', [p['grade'], p['grade']])
        for grade in (lo - 1, hi + 1):
            query = urlencode(dict(subject=p['subject'], grade=grade, edition=p['name'],
                                   volume=p['volume'], unit=p['chapter']))
            result = api('topics?' + query)
            if result['total'] or result['items']:
                raise ValueError(f'Unexpected grade {grade} for {p["chapter"]}')


def main(executable):
    pages = list(selections())
    by_topic = {p['topic']: p for p in pages}
    bank = question_bank(pages)
    if len(by_topic) != 41 or len(bank) != 82:
        raise ValueError('Expected 41 distinct topics and question pairs')
    for p in pages:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '体育与健康'):
                raise ValueError(f'Wrong question visibility for {qid}')
    counts = Counter()
    other_grades = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R696 选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            for key in pairs:
                main_grade = by_topic[key]['topic_grade']
                if main_grade != grade:
                    other_grades[main_grade, grade] += 1
    if counts != {'数学': 10, '英语': 13, '体育与健康': 42}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    if other_grades != {(4, 3): 6, (6, 5): 6, (9, 7): 6, (9, 8): 6}:
        raise ValueError(f'Wrong cross-grade selections: {dict(other_grades)}')
    total = sum(counts.values())
    print(f'R696 OK: 23 ordinary and 18 textbook-only pairs, '
          f'{total} selections {dict(counts)} including {sum(other_grades.values())} cross-grade, '
          f'{2 * total} answers and resumptions, {2 * len(pages)} excluded grades')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
