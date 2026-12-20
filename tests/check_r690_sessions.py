"""Run every R690 textbook grade and online section against a temporary database."""
import argparse
import csv
import io
import json
from pathlib import Path
from zipfile import ZipFile

from check_r689_sessions import exercise, serve

BATCH = Path(__file__).resolve().parents[1] / 'handoff/R690'


def main(executable):
    web = json.loads((BATCH / 'web.json').read_bytes())
    pages = json.loads((BATCH / 'pages.json').read_bytes())
    answers = {}
    with ZipFile(BATCH / 'Knowhow-R690-handoff.zip') as z:
        sheets = {p['subject'] for p in pages} | {'信息科技-网页拓展'}
        for subject in sheets:
            with io.TextIOWrapper(z.open(f'teacher/{subject}.csv'), encoding='utf-8-sig', newline='') as f:
                answers.update({r['题号']: r['参考答案'] for r in csv.DictReader(f)})
    count = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R690 选练核验')['id']
        for p in web + pages:
            topic = api('topics/' + p['topic'])['topic']
            if not any(e.get('reference') == p['reference'] and e.get('chapter') == p['chapter']
                       and e.get('diagnostic_questions') == p['questions'] for e in topic['editions']):
                raise ValueError(p['topic'])
            lo, hi = p.get('grade_range', [p['grade'], p['grade']])
            for grade in range(lo, hi + 1):
                exercise(api, learner, p, grade, answers)
                count += 1
    print(f'R690 OK: {count} selections, {count * 2} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
