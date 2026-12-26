"""Check R750's 14 alternate-book pairs, including grade filters and restart recovery."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, partition_r748, read
from page_reference import page_numbers


# Printed page, PDF leaf or platform image, textbook grade, topic grade.
PDF = {
    'V041': (2, 7, 12, 12), 'V042': (13, 5, 12, 12), 'V044': (1, 6, 12, 12),
    'V048': (35, 39, 12, 12), 'V049': (20, 24, 12, 12), 'V178': (14, 17, 2, 2),
}
IMAGES = {
    'V147': (13, 21, 1, 2), 'V148': (31, 39, 2, 2), 'V151': (61, 69, 2, 2),
    'V166': (46, 51, 3, 4), 'V170': (36, 41, 3, 4), 'V175': (35, 42, 6, 6),
    'V176': (32, 39, 6, 5), 'V177': (56, 61, 6, 6),
}
ALTERNATE = PDF | IMAGES


def records():
    _, _, _, previous = partition_r748()
    _, _, _, remaining = partition_books('R749', previous)
    gaps = {r['id']: r for r in remaining}
    rows = read(ROOT / 'handoff/R750/alternates.json')
    if (len(remaining) != 201 or len(gaps) != 201 or len(rows) != 14
            or {r['id'] for r in rows} != ALTERNATE.keys() or not ALTERNATE.keys() <= gaps.keys()):
        raise ValueError('Expected exactly 14 alternate readings against the 201 R749 gaps')

    # The original placements stay open. Only the lookup used for chapter
    # selection points at the alternate volumes. V201 is teacher material.
    books = {}
    for row in rows:
        code = row['id']
        gap = gaps[code]
        if ((row['name'], row['volume']) == (gap['edition'], gap['volume'])
                or row['reference'] == gap['reference']
                or (row['subject'], row['topic']) != (gap['subject'], gap['topic'])):
            raise ValueError(f'{code}: expected a different book for the same topic')
        books[code] = dict(gap, edition=row['name'], volume=row['volume'])

    subjects = {'地理': 'geography', '科学': 'science'}
    printed = {code: data[0] for code, data in ALTERNATE.items()}
    cases, bank = page_records(rows, books, printed, subjects, set(), 14)
    for row, grade, wrong in cases:
        code, book, source = row['id'], row['edition'], row['sources'][0]
        page, leaf, expected_grade, topic_grade = ALTERNATE[code]
        reference = source['url']
        if code == 'V044':
            original = read(ROOT / 'handoff/R748/geography.json')[0]['teacher_comparison'][0]
            if (source['url'] != original['url'] or source['sha256'] != original['sha256']
                    or source['url'] not in (ROOT / 'handoff/R750/V044.md').read_text(encoding='utf-8')):
                raise ValueError('Wrong Ministry of Water Resources report')
            reference = 'https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R750/V044.md#page=6'
        if (row['new'] is not True or grade != expected_grade or row['end_grade'] != grade
                or row['topic_grade'] != topic_grade or not 1 <= wrong <= 12 or wrong == grade
                or (grade != topic_grade and wrong != topic_grade)
                or row['leaf'] != leaf or source['printed'] != page
                or reference != book['reference'] or book.get('reader') != row['reader']):
            raise ValueError(f'{code}: incorrect grade or source')
        if code in IMAGES:
            if (row['format'] != '平台原图' or source['pdf'] is not None or source['image'] != leaf
                    or page_numbers(book)[1] != str(leaf)
                    or not book['reference'].endswith(f'/transcode/image/{leaf}.jpg')
                    or f'平台图{leaf}）' not in book['location']):
                raise ValueError(f'{code}: wrong platform image')
        elif (row['format'] != 'PDF' or source['pdf'] != leaf
              or not source['url'].endswith(f'#page={leaf}')
              or f'PDF文件第{leaf}页' not in book['location']):
            raise ValueError(f'{code}: wrong PDF leaf')
        for qid, mode in zip(row['questions'], ('basic', 'transfer'), strict=True):
            q = bank[qid]
            if (qid != f"{row['topic']}.r750-p{page}-{mode}" or q['type'] != 'choice'
                    or q.get('textbook_only') is not True or type(q['correct']) is not int
                    or not 0 <= q['correct'] < len(q['options'])
                    or len({s.strip() for s in q['options']}) != len(q['options'])
                    or not all(s.strip() for s in (*q['options'], q['prompt'], q['hint'], q['feedback']))):
                raise ValueError(f'{code}: invalid {mode} question')
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R750', cases, bank, extra_books=(row for row, _, _ in cases))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
