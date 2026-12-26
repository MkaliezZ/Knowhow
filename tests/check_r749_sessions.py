"""Exercise R749's original and alternate textbook pairs across a service restart."""
import argparse
from pathlib import Path

from check_r745_sessions import exercise, page_records, partition_books, partition_r748
from page_reference import page_numbers


# Printed page, PDF leaf or platform image, textbook grade, topic grade.
ORIGINAL = {'V064': (27, 28, 12, 12), 'V084': (None, 3, 12, 12), 'V085': (None, 2, 12, 12)}
ALTERNATE = {
    'V052': (17, 21, 12, 12), 'V054': (12, 16, 12, 12), 'V069': (5, 5, 10, 10),
    'V180': (8, 16, 2, 2), 'V189': (30, 35, 6, 6), 'V191': (12, 17, 5, 5),
    'V194': (43, 49, 5, 6), 'V195': (22, 27, 6, 5), 'V199': (46, 53, 4, 6),
}
CLAUSES = {'V084': '第十三、十六条', 'V085': '第九、十条'}


def records():
    _, _, _, previous = partition_r748()
    prior, original, alternate, remaining = partition_books('R749', previous)
    if (len(previous) != 204 or len(remaining) != 201
            or {r['id'] for r in original} != ORIGINAL.keys()
            or {r['id'] for r in alternate} != ALTERNATE.keys()):
        raise ValueError('Only the three R749 original placements may close gaps')

    # Check chapter selection in each actual book, preserving the original gap
    # identities verified by partition_books for all nine alternate placements.
    books = prior.copy()
    for row in alternate:
        code = row['id']
        books[code] = dict(prior[code], edition=row['name'], volume=row['volume'])
    anchors = ORIGINAL | ALTERNATE
    printed = {code: values[0] for code, values in anchors.items()}
    subjects = {'思想政治': 'politics', '地理': 'geography', '科学': 'science'}
    cases, bank = page_records(original + alternate, books, printed, subjects, set(), len(anchors))
    for row, grade, wrong in cases:
        code, book, source = row['id'], row['edition'], row['sources'][0]
        page, leaf, expected_grade, topic_grade = anchors[code]
        if (row['new'] is not True or grade != expected_grade or row['end_grade'] != grade
                or row['topic_grade'] != topic_grade or not 1 <= wrong <= 12 or wrong == grade
                or (grade != topic_grade and wrong != topic_grade)
                or row['leaf'] != leaf or source['printed'] != page
                or source['url'] != book['reference'] or book.get('reader') != row['reader']):
            raise ValueError(f'{code}: wrong book, grade or source')
        if row['subject'] == '科学':
            if (row['format'] != '平台原图' or source['pdf'] is not None or source['image'] != leaf
                    or page_numbers(book)[1] != str(leaf)
                    or not book['reference'].endswith(f'/transcode/image/{leaf}.jpg')
                    or f'平台图{leaf}）' not in book['location']):
                raise ValueError(f'{code}: wrong platform image')
        elif (row['format'] != 'PDF' or source['pdf'] != leaf
              or not book['reference'].endswith(f'#page={leaf}')
              or f'PDF文件第{leaf}页' not in book['location']):
            raise ValueError(f'{code}: wrong PDF leaf')
        if code in CLAUSES and (not book['location'].startswith(f'PDF文件第{leaf}页（原件无印刷页号）')
                                or CLAUSES[code] not in book['chapter']):
            raise ValueError(f'{code}: wrong clause or invented printed page')
        suffix = code.lower() if row['subject'] == '思想政治' else f'p{page}'
        for qid, mode in zip(row['questions'], ('basic', 'transfer'), strict=True):
            q = bank[qid]
            if (qid != f"{row['topic']}.r749-{suffix}-{mode}" or q['type'] != 'choice'
                    or q.get('textbook_only') is not True or type(q['correct']) is not int
                    or not 0 <= q['correct'] < len(q['options']) or len(set(q['options'])) != len(q['options'])
                    or not all(q[f].strip() for f in ('prompt', 'hint', 'feedback'))):
                raise ValueError(f'{code}: invalid R749 {mode} question')
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R749', cases, bank)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
