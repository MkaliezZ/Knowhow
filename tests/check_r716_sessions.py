"""Exercise R716 textbook pairs and earlier-grade book/unit filters through the local API."""
import argparse
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, question_bank, read


def main(executable):
    pages = [dict(p, subject='数学', questions=p['diagnostic_questions'])
             for p in read(ROOT / 'handoff/R716/math.json')]
    questions = question_bank(pages)
    tested = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R716 分册核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, questions).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, questions)
            tested += 1
        # The same earlier-grade pair must survive a wider unit or volume selection.
        for page in pages:
            if page['grade'] >= page['topic_grade']:
                continue
            scope = dict(subject='数学', grade=page['grade'], edition=page['name'],
                         volume=page['volume'], q=page['title'])
            for selection in (scope, dict(scope, unit=page['unit'])):
                exercise(api, learner, selection, {page['topic']: page['questions']}, questions)
                tested += 1
    if tested != 22 or len(questions) != 16:
        raise ValueError((tested, len(questions)))
    print(f'R716 OK · {tested} scopes, {tested * 2} answers and resumptions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
