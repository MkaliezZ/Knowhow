"""Resume the six R746 chapter pairs at their textbook grades and check all remaining gaps."""
import argparse
from pathlib import Path

from check_r745_sessions import R746, SUBJECTS, exercise, page_records, partition


LEAVES = {'V068': 109, 'V097': 109, 'V102': 69, 'V184': 53, 'V185': 47, 'V190': 50}


def records():
    prior, pages, remaining = partition()
    if len(remaining) != 212 or len(pages) != 6:
        raise ValueError('Expected 212 remaining gaps and six new R746 placements')
    printed = {code: placement[0] for code, placement in R746.items()}
    subjects = {name: SUBJECTS[name] for name in ('思想政治', '科学')}
    cases, bank = page_records(pages, prior, printed, subjects, set(), 6)
    for row, grade, wrong_grade in cases:
        code = row['id']
        # Three books are earlier than the topic and one is later. In both
        # directions, reject the topic grade as a substitute for the book grade.
        if grade != row['topic_grade'] and wrong_grade != row['topic_grade']:
            raise ValueError(f'{code}: missing cross-grade check')
        source = row['sources'][0]
        if (source['url'] != row['reference'] or source['printed'] != printed[code]
                or source['pdf'] != row['leaf'] or row['leaf'] != LEAVES[code]
                or not row['reference'].endswith(f"#page={row['leaf']}")):
            raise ValueError(f'{code}: mismatched printed page or PDF reference')
        for qid, mode in zip(row['questions'], ('basic', 'transfer'), strict=True):
            q = bank[qid]
            if (qid != f"{row['topic']}.r746-p{printed[code]}-{mode}" or q['type'] != 'choice'
                    or q.get('textbook_only') is not True or type(q['correct']) is not int
                    or not 0 <= q['correct'] < len(q['options']) or len(set(q['options'])) != len(q['options'])
                    or not all(q[field].strip() for field in ('prompt', 'hint', 'feedback'))):
                raise ValueError(f'{code}: not the new textbook {mode} question')
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R746', cases, bank)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
