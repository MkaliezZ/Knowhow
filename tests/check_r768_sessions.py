"""Check R768 chapter selection and resume the four grade-specific pairs after restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from r761_placements import R768_BOOKS, before_r768


SUBJECTS = {'体育与健康': 'physical-education', '科学': 'science'}
# Printed page, platform image, topic grade, assigned grade, original location, practice clause page.
DETAILS = {
    'V007': (34, 39, 2, 2, 10, 20),
    'V157': (115, 120, 6, 8, 44, 43),
    'V158': (90, 97, 5, 8, 38, 36),
    'V167': (105, 110, 4, 4, 85, 85),
}


def records():
    prior, pages, other, remaining = partition_books('R768', read(ROOT / 'handoff/R767/remaining.json'))
    if (len(remaining) != 163 or len({r['topic'] for r in remaining}) != 154
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 88):
        raise ValueError('Unexpected R768 outstanding placements')
    earlier = {r['id']: r for r in read(ROOT / 'handoff/R764/alternates.json')}
    books = prior.copy()
    for subject, stem in SUBJECTS.items():
        topics = {t['id']: t for t in read(ROOT / 'content/subjects' / (stem + '.json'))['topics']}
        for row in pages + other:
            if row['subject'] != subject:
                continue
            code = row['id']
            printed, image, topic_grade, grade, old_page, assigned_page = DETAILS[code]
            original = prior[code]
            previous = before_r768(code, topics[row['topic']])
            registered, = [e for e in previous if e.get('reference') == original['reference']]
            if (registered['grade'] != grade or registered.get('diagnostic_questions')
                    or (registered['name'], registered['volume']) != (original['edition'], original['volume'])
                    or f'第{old_page}页' not in registered['location']):
                raise ValueError(f'{code}: original unpaired registration changed')
            source, = row['sources']
            clause, = row['standard_sources']
            if ((row['format'], row['printed'], row['leaf'], row['topic_grade']) != ('JPEG', printed, image, topic_grade)
                    or (source['printed'], source['image'], source['pdf']) != (printed, image, None)
                    or source['url'] != row['reference'] or not source['url'].endswith(f'/transcode/image/{image}.jpg')
                    or clause['printed'] != assigned_page):
                raise ValueError(f'{code}: wrong book, platform image, topic grade or clause')
            if code == 'V007':
                if (row['reference'] != original['reference'].removesuffix('15.jpg') + '39.jpg'
                        or row['reader'] != registered['reader'] or row['standard'] != 'moe-pe-health-2025'
                        or row['section'] != '水平一 · 健康教育 · 内容要求（5）'):
                    raise ValueError('V007: expected the new chapter in the same grade-two book')
                continue
            # Reading another subject's textbook cannot close a science-standard registration.
            name, volume = R768_BOOKS[code]
            books[code] = dict(original, edition=name, volume=volume)
            old = earlier[code]
            entry = row['registration_source']
            if ((entry['url'], entry['printed']) != (original['reference'], old_page)
                    or (entry['url'] == clause['url']) != (code == 'V167')
                    or any(row[k] != old[k] for k in ('topic', 'standard', 'section'))
                    or clause['sha256'] != old['standard_sources'][0]['sha256']
                    or previous[old['index']]['diagnostic_questions'] != old['questions']
                    or set(old['questions']) & set(row['questions'])):
                raise ValueError(f'{code}: wrong science clause or R764 alternate pair')
    return page_records(pages + other, books, {k: v[0] for k, v in DETAILS.items()}, SUBJECTS, set(), 4)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R768', *records())
