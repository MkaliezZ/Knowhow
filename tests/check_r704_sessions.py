"""Exercise the R704 Grade 9 math and English pairs and five PE volumes."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R704'
CONDITIONAL = 'english.second-conditional-hypothesis'
SPECTATOR = 'pe.observe-a-competition-using-one-rule-and-a-complete-event'


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    pe = read(BATCH / 'others.json')
    for group, math, english in [(new, 32, 26), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R704 English and math selections')
        for p in group:
            if p['grade'] != 9 or p['topic_grade'] != 9 or p['questions'] != p['route_questions']:
                raise ValueError(f'Wrong grade or question pair for {p["topic"]}')

    expected = {1: 7, 2: 1, 3: 3, 4: 6, 5: 7}
    if (Counter(p['grade'] for p in pe) != expected
            or any(p['subject'] != '体育与健康' for p in pe)):
        raise ValueError('Expected all five PE volumes')
    # The two spectator lessons use the same Grade 5 topic, but separate questions.
    spectator = {(p['grade'], p['topic_grade'], p['printed']) for p in pe if p['topic'] == SPECTATOR}
    if spectator != {(3, 5, 38), (5, 5, 29)}:
        raise ValueError('Missing Grade 3 or Grade 5 spectator lesson')

    correction = read(BATCH / 'conditional.json')
    entry = correction['entry']
    pair = entry['diagnostic_questions']
    if (correction['topic'] != CONDITIONAL or entry['grade'] != 9
            or not entry['location'].startswith('印刷第 51 页')
            or not entry['reference'].endswith('/61.jpg')
            or pair != [CONDITIONAL + '.q1', CONDITIONAL + '.q4']):
        raise ValueError('Expected the second conditional reading, not the invite glossary')
    corrected = dict(entry, subject='英语', topic=CONDITIONAL, topic_grade=9, questions=pair)
    pages = new + review + pe + [corrected]
    if (len({p['topic'] for p in pages}) != 114
            or len({(p['topic'], p['reference']) for p in pages}) != 115
            or any(p.get('grade_range') or len(p['questions']) != 2 for p in pages)):
        raise ValueError('Expected 115 distinct single-grade selections')
    bank = question_bank(pages)
    if len(bank) != 230:
        raise ValueError('Expected 115 distinct pairs')
    for p in pages:
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if q['topic'] != p['topic'] or q.get('transfer', False) != bool(i):
                raise ValueError(f'Wrong topic or pair order for {qid}')
    for p in new + pe + [corrected]:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '体育与健康'):
                raise ValueError(f'Wrong question visibility for {qid}')
    return pages, bank


def check_boundaries(api, pages):
    for p in pages:
        grade = p['grade']
        # Grade 1 has no lower neighbour. Test the next two actual school grades.
        for other in ((2, 3) if grade == 1 else (grade - 1, grade + 1)):
            query = urlencode(dict(subject=p['subject'], grade=other, edition=p['name'],
                                   volume=p['volume'], unit=p['chapter']))
            result = api('topics?' + query)
            if result['total'] or result['items']:
                raise ValueError(f'Unexpected grade {other} for {p["chapter"]}')


def main(executable):
    pages, bank = selections()
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R704 数英体育与健康选练核验')['id']
        check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 48, '英语': 43, '体育与健康': 24}:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    print('R704 OK: 115 selections, 230 answers and resumptions, 230 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
