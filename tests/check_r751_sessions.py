"""Exercise the R751 original article and four alternate readings across a restart."""
import argparse
from pathlib import Path

from check_r745_sessions import exercise, page_records, partition_books, partition_r748


# Printed page, PDF leaf, grade of both the topic and the classroom placement.
ORIGINAL = {'V132': (2293, 1, 11)}
ALTERNATE = {
    'V031': (134, 4, 12), 'V032': (135, 5, 12),
    'V033': (2, 2, 12), 'V057': (10, 16, 12),
}


def records():
    _, _, _, previous = partition_r748()
    _, _, _, r749 = partition_books('R749', previous)
    gaps, original, alternate, remaining = partition_books('R751', r749)
    if (len(gaps) != 201 or len(remaining) != 200
            or {r['id'] for r in original} != ORIGINAL.keys()
            or {r['id'] for r in alternate} != ALTERNATE.keys()):
        raise ValueError('Only V132 may close a gap in R751')

    # Keep the original gap identities when validating the ordered remainder.
    # Look up the four other chapters in their own books for actual practice.
    books = gaps.copy()
    for row in alternate:
        code = row['id']
        if row['reference'] == gaps[code]['reference']:
            raise ValueError(f'{code}: alternate reading still references the original web page')
        books[code] = dict(gaps[code], edition=row['name'], volume=row['volume'])
    anchors = ORIGINAL | ALTERNATE
    printed = {code: values[0] for code, values in anchors.items()}
    subjects = {'生物': 'biology', '化学': 'chemistry', '地理': 'geography'}
    cases, bank = page_records(original + alternate, books, printed, subjects, set(), len(anchors))
    for row, grade, wrong in cases:
        code, book = row['id'], row['edition']
        page, leaf, expected = anchors[code]
        if (grade != expected or row['end_grade'] != grade or row['topic_grade'] != grade
                or not 1 <= wrong <= 12 or wrong == grade or row['new'] is not (code in ALTERNATE)
                or book.get('reader') != row['reader']):
            raise ValueError(f'{code}: wrong grade, reader or question origin')
        reference = book['reference']
        if (row['format'] != 'PDF' or row['leaf'] != leaf or not reference.endswith(f'#page={leaf}')
                or f'PDF文件第{leaf}页' not in book['location']
                or not any(s['url'] == reference and s['printed'] == page and s['pdf'] == leaf
                           for s in row['sources'])):
            raise ValueError(f'{code}: wrong printed page or PDF leaf')

        suffix = 'r234-functional-compensation' if code == 'V132' else f'r751-p{page}'
        for qid, mode in zip(row['questions'], ('basic', 'transfer'), strict=True):
            q = bank[qid]
            if (qid != f"{row['topic']}.{suffix}-{mode}" or q['type'] != 'choice'
                    or type(q['correct']) is not int or not 0 <= q['correct'] < len(q['options'])
                    or len({s.strip() for s in q['options']}) != len(q['options'])
                    or not all(s.strip() for s in (*q['options'], q['prompt'], q['hint'], q['feedback']))):
                raise ValueError(f'{code}: invalid {mode} question')
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R751', cases, bank)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
