"""Exercise all eligible high-school grades for R769, then resume and score after restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page
from r761_placements import R769_BOOKS, before_r769


HERE = ROOT / 'handoff/R769'
SUBJECTS = {'艺术': 'arts', '地理': 'geography'}
# Topic grade, printed curriculum page, then each (printed page, PDF page) in reading order.
DETAILS = {
    'V040': (12, 19, [(1, 1)]),
    'V056': (12, 21, [(175, 189), (176, 190)]),
    'V208': (9, 69, [(89, 96)]),
    'V209': (8, 68, [(19, 26), (20, 27)]),
    'V210': (6, 60, [(9, 16), (10, 17)]),
    'V211': (9, 71, [(86, 93), (87, 94)]),
    'V212': (4, 56, [(71, 78), (70, 77)]),
    'V213': (4, 55, [(32, 39), (31, 38)]),
    'V214': (4, 57, [(82, 89), (80, 87)]),
    'V222': (8, 26, [(44, 53)]),
    'V223': (8, 26, [(45, 54)]),
}


def records():
    prior, pages, other, remaining = partition_books('R769', read(HERE.parent / 'R768/remaining.json'))
    if (len(remaining) != 154 or len({r['topic'] for r in remaining}) != 145
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 85):
        raise ValueError('Unexpected R769 outstanding placements')
    newspaper, = [r for r in read(HERE / 'reports.json') if r['id'] == 'V040']
    evidence = {'V040': newspaper, 'V056': read(HERE / 'water.json')}
    books = prior.copy()
    for subject, stem in SUBJECTS.items():
        topics = {t['id']: t for t in read(ROOT / f'content/subjects/{stem}.json')['topics']}
        standard = 'moe-arts-2025' if subject == '艺术' else 'moe-senior-geography-2025'
        clauses = read(ROOT / f'content/standards/{stem}.json')[standard]
        for row in pages + other:
            if row['subject'] != subject:
                continue
            code = row['id']
            age, printed, folios = DETAILS[code]
            old = prior[code]
            previous = before_r769(code, topics[row['topic']])
            entry, = [b for b in previous if b['reference'] == old['reference']]
            proof, = row['standard_sources']
            clause, = [c for c in clauses if c['section'] == row['section']]
            if ((row['format'], row['standard'], row['topic_grade']) != ('PDF', standard, age)
                    or (row['printed'], row['leaf']) != folios[0]
                    or (proof['printed'], proof['pdf']) != (printed, printed + 3)
                    or clause['printed_pages'] != [printed] or clause['reference'] != proof['url']
                    or (entry['name'], entry['volume']) != (old['edition'], old['volume'])):
                raise ValueError(f'{code}: wrong source, topic grade or curriculum page')
            if code in R769_BOOKS:
                record = evidence[code]
                if (has_page(entry) or entry['grade'] != 12 or record['counts_as_original_page']
                        or entry['diagnostic_questions'] != record['questions']
                        or record['reference'] != old['reference'] or record['section'] != row['section']
                        or set(row['questions']) & set(record['questions'])):
                    raise ValueError(f'{code}: original geography article must retain its separate pair')
                name, volume = R769_BOOKS[code]
                books[code] = dict(old, edition=name, volume=volume)
                sources = record['sources']
            else:
                if (entry.get('diagnostic_questions') or entry['grade_range'] != [10, 12]
                        or not has_page(entry) or row['grade'] <= age):
                    raise ValueError(f'{code}: expected an earlier unpaired high-school placement')
                sources = old['sources']
            for source, (number, leaf) in zip(row['sources'], folios, strict=True):
                if ((source['printed'], source['pdf']) != (number, leaf)
                        or source['url'] != row['reference'].partition('#')[0] + f'#page={leaf}'
                        or not any(s['sha256'] == source['sha256']
                                   and (s['url'] == source['url'] if code in evidence
                                        else s['url'].partition('#')[0] == source['url'].partition('#')[0])
                                   for s in sources)):
                    raise ValueError(f'{code}: source mismatch on printed page {number}')
    # Nine art pairs across 21 grade selections, plus the two grade-12 geography readings.
    cases, bank = page_records(pages + other, books, {k: v[2][0][0] for k, v in DETAILS.items()},
                               SUBJECTS, set(), 23)
    # The older, unpaired art record can start one year before the new chapter.
    return [(row, grade, row['grade'] - 1) for row, grade, _ in cases], bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R769', *records())
