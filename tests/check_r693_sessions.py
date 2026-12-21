"""Check every R693 textbook selection through diagnosis, grading and resumption."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from export_english_unit import placements
from check_r692_sessions import ROOT, chapters, exercise, read

BATCH = ROOT / 'handoff/R693'


def selections():
    for page in placements(read(BATCH / 'english.json')):
        yield dict(page, subject='英语')
    for route in read(BATCH / 'routes.json'):
        page = route['textbook']
        if route['subject'] != '数学' or page['topic'] != route['topic']:
            raise ValueError(route['topic'])
        yield dict(page, subject='数学', grade=route['grade'], topic_grade=route['grade'])


def question_bank(pages):
    wanted = {qid for p in pages for qid in p['questions']}
    questions = {}
    content = ROOT / 'content'
    for path in [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]:
        for q in read(path)['questions']:
            if q['id'] in wanted:
                if q['id'] in questions or q.get('preview'):
                    raise ValueError(q['id'])
                questions[q['id']] = q
    if wanted != questions.keys():
        raise ValueError(f'Missing questions: {sorted(wanted - questions.keys())}')
    return questions


def main(executable):
    pages = list(selections())
    bank = question_bank(pages)
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R693 选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 433, '英语': 114} or len(bank) != 1040:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    total = sum(counts.values())
    print(f'R693 OK: {len(bank) // 2} pairs, {total} selections {dict(counts)}, '
          f'{total * 2} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
