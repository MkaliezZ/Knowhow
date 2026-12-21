"""Check the new textbook pairs and their ten companion selections in the local app."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R694'


def selections():
    yield from read(BATCH / 'pages.json')
    for task in read(BATCH / 'lessons.json'):
        edition = task['textbook']
        yield dict(edition, topic=task['topic'], subject='数学', topic_grade=9,
                   questions=edition['diagnostic_questions'])


def main(executable):
    pages = list(selections())
    bank = question_bank(pages)
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R694 选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 56, '体育与健康': 46, '信息科技': 3} or len(bank) != 180:
        raise ValueError(f'Incomplete selections: {dict(counts)}')
    total = sum(counts.values())
    print(f'R694 OK: {len(bank) // 2} pairs, {total} selections {dict(counts)}, '
          f'{total * 2} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
