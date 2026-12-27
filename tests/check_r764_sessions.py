"""Verify two original books and three science supplements, then submit and resume each pair."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from r761_placements import R764_BOOKS


# Printed page, PDF leaf or platform image, textbook grade, topic grade, original curriculum page.
PAGES = {
    'V180': (7, 9, 1, 2, '9–10'), 'V204': (98, 103, 4, 2, '102'),
    'V157': (13, 20, 9, 6, '43'), 'V158': (158, 165, 7, 5, '36'),
    'V167': (48, 48, 4, 4, '85'),
}


def records():
    pending = read(ROOT / 'handoff/R763/remaining.json')
    prior, pages, other, remaining = partition_books('R764', pending)
    if (len(prior) != 172 or len(remaining) != 170 or {r['id'] for r in pages} != {'V180', 'V204'}
            or {r['id'] for r in other} != R764_BOOKS.keys()):
        raise ValueError('Only the two primary-school placements can leave the R763 queue')

    # The R760 activity was about a different topic on the next page of the same book.
    axle, = [r for r in read(ROOT / 'handoff/R760/pages.json') if r['id'] == 'V157']
    diagram, = [p for p in axle['proofs'] if p['file'] == 'axle20.jpg']
    books = prior.copy()
    for row in pages + other:
        code = row['id']
        printed, leaf, grade, main, clause = PAGES[code]
        src, = [s for s in row['sources'] if s['url'] == row['reference']]
        image = code == 'V157'
        if code in R764_BOOKS:
            name, volume = R764_BOOKS[code]
            books[code] = dict(prior[code], edition=name, volume=volume)
        if image:
            link = diagram['url']
            digest = diagram['sha256']
            if row['topic'] == axle['topic'] or row['reader'] != axle['reader']:
                raise ValueError('V157: expected the original topic and the reviewed grade-nine book')
        elif code == 'V158':
            link = 'https://jks-ai.bdfz.net/pdf/80cb1569-1416-41d9-99b7-4be3adc6a1b9#page=165'
            digest = 'f2bc5dda85f8800157cad2bc7e74cfddf104f6a6c09328caf0bc5d70d082c183'
        elif code == 'V167':
            link = 'https://nre.tas.gov.au/Documents/WASTE%20A%20Teaching%20Manual%20-%20Grade%204%20Plastic.pdf#page=48'
            digest = '6bd0cf4cc5c66cbc90d4242efe900654820ab105c69c7267b8be7b878284063f'
        else:
            book = prior[code]['sources'][0]
            link = book['url'].split('#')[0] + f'#page={leaf}'
            digest = book['sha256']
        if ((row['printed'], row['leaf'], row['grade'], row['topic_grade']) != PAGES[code][:4]
                or row['end_grade'] != grade or row['format'] != ('JPEG' if image else 'PDF')
                or src['url'] != link or src['sha256'] != digest or src['printed'] != printed
                or src.get('image') != (leaf if image else None) or src['pdf'] != (None if image else leaf)
                or row['standard'] != 'moe-science-2025' or f'印刷第{clause}页' not in row['section']):
            raise ValueError(f'{code}: wrong source, textbook grade, topic grade or curriculum reference')
    return page_records(pages + other, books, {k: v[0] for k, v in PAGES.items()},
                        {'科学': 'science'}, set(), len(PAGES))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R764', *records())
