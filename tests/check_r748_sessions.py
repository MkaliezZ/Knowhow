"""Grade R748 science and biology chapter pairs across a service restart."""
import argparse
from pathlib import Path

from check_r745_sessions import SUBJECTS, exercise, page_records, partition_r748
from page_reference import page_numbers


# The WHO document has no printed folios. Each question number is distinct,
# even where two entries share a PDF leaf and a volume with earlier web pairs.
WHO = {'V126': (3, 7), 'V127': (2, 4), 'V128': (3, 6)}
WHO_READER = 'https://www.who.int/news-room/questions-and-answers/item/FAQ-genetically-modified-foods'
ORIGINAL = {
    'V126': (None, 3), 'V127': (None, 2), 'V128': (None, 3),
    'V192': (31, 34), 'V193': (27, 30), 'V196': (33, 36), 'V197': (33, 36), 'V198': (63, 68),
}
ALTERNATE = {
    'V179': (20, 27), 'V181': (26, 31), 'V183': (61, 66), 'V186': (38, 43), 'V187': (19, 26),
    'V188': (56, 59), 'V200': (63, 68), 'V204': (16, 21),
}


def records():
    prior, original, alternate, remaining = partition_r748()
    if ({r['id'] for r in original} != ORIGINAL.keys() or {r['id'] for r in alternate} != ALTERNATE.keys()
            or len(remaining) != 212 - len(ORIGINAL)):
        raise ValueError('Expected the R748 original-book and alternate-book groups')

    # partition_r748 has already checked the original subject and topic and
    # proved that each alternate leaves the original volume in remaining.json.
    books = prior.copy()
    for row in alternate:
        key = row['id']
        books[key] = dict(prior[key], edition=row['name'], volume=row['volume'])
    anchors = ORIGINAL | ALTERNATE
    printed = {code: page for code, (page, _) in anchors.items()}
    subjects = {name: SUBJECTS[name] for name in ('科学', '生物')}
    cases, bank = page_records(original + alternate, books, printed, subjects, set(), len(anchors))
    for row, grade, wrong in cases:
        code, book = row['id'], row['edition']
        page, leaf = anchors[code]
        source = row['sources'][0]
        if (row['new'] is not True or row['end_grade'] != grade or not 1 <= wrong <= 12 or wrong == grade
                or (grade != row['topic_grade'] and wrong != row['topic_grade'])
                or row['leaf'] != leaf or source['printed'] != page or source['url'] != book['reference']
                or book.get('reader') != row['reader']):
            raise ValueError(f'{code}: incorrect grade, source or textbook entry')
        if row['format'] == 'PDF':
            if (source['pdf'] != leaf or not book['reference'].endswith(f'#page={leaf}')
                    or f'PDF文件第{leaf}页' not in book['location']):
                raise ValueError(f'{code}: wrong PDF leaf')
        elif (source['pdf'] is not None or source['image'] != leaf or page_numbers(book)[1] != str(leaf)
              or not book['reference'].endswith(f'/transcode/image/{leaf}.jpg')):
            raise ValueError(f'{code}: wrong platform image')
        if code in WHO:
            pdf, number = WHO[code]
            if (row['format'] != 'PDF' or not book['location'].startswith(f'PDF文件第{pdf}页（原件无印刷页号）')
                    or f'第{number}问' not in book['chapter'] or f'第{number}问' not in book['location']
                    or book['reader'] != f'{WHO_READER}#accordion-region-{number}'):
                raise ValueError(f'{code}: wrong unnumbered PDF or WHO question')
        for qid, mode in zip(row['questions'], ('basic', 'transfer'), strict=True):
            q = bank[qid]
            if (not qid.startswith(row['topic'] + '.r748-') or not qid.endswith('-' + mode)
                    or q['type'] != 'choice' or q.get('textbook_only') is not True
                    or type(q['correct']) is not int or not 0 <= q['correct'] < len(q['options'])
                    or len(set(q['options'])) != len(q['options'])
                    or not all(q[k].strip() for k in ('prompt', 'hint', 'feedback'))):
                raise ValueError(f'{code}: invalid new textbook {mode} question')
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R748', cases, bank)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
