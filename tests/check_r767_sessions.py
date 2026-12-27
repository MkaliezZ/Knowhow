"""Submit, restart and grade four R767 PDF pairs and six unpaginated pairs."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page
from r761_placements import R767_BOOKS, before_r767, before_r788


HERE = ROOT / 'handoff/R767'
SUBJECTS = {'思想政治': 'politics', '艺术': 'arts-senior', '科学': 'science'}
# Main and supporting PDF folios, topic grade, standard source and printed page.
DETAILS = {
    'V098': (11, 16, 90, 95, 12, 'moe-senior-politics-2025', 34),
    'V217': (93, 98, 89, 94, 10, 'moe-senior-arts-2020', 27),
    'V220': (62, 67, 71, 76, 11, 'moe-senior-arts-2020', 22),
    'V206': (16, 16, 126, 126, 6, 'moe-science-2025', 12),
}


def records():
    pending = read(HERE.parent / 'R766/remaining.json')
    prior, pages, other, remaining = partition_books('R767', pending)
    if (len(remaining) != 164 or len({r['topic'] for r in remaining}) != 155
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 89):
        raise ValueError('Unexpected original-source partition')
    annual, = other
    tide = read(HERE / 'tide.json')
    annual_src, = [s for s in tide['sources'] if s['printed'] == 16]
    books = prior.copy()
    name, volume = R767_BOOKS['V206']
    books['V206'] = dict(prior['V206'], edition=name, volume=volume)
    for row in pages + other:
        code = row['id']
        page, leaf, extra, extra_leaf, grade, standard, clause = DETAILS[code]
        original = annual_src if code == 'V206' else prior[code]['sources'][0]
        base = original['url'].split('#')[0]
        proof, = row['standard_sources']
        if ((row['printed'], row['leaf'], row['topic_grade'], row['standard'], proof['printed'])
                != (page, leaf, grade, standard, clause)
                or row['format'] != 'PDF' or row['reference'] != f'{base}#page={leaf}'):
            raise ValueError(f'{code}: wrong book, grade or standard')
        for src, (printed, pdf) in zip(row['sources'], [(page, leaf), (extra, extra_leaf)], strict=True):
            if ((src['printed'], src['pdf']) != (printed, pdf)
                    or src['url'] != f'{base}#page={pdf}' or src['sha256'] != original['sha256']):
                raise ValueError(f'{code}: wrong main or supporting folio')

    # One session at every eligible textbook grade, including all five arts placements.
    cases, bank = page_records(pages + other, books, {k: v[0] for k, v in DETAILS.items()},
                               SUBJECTS, set(), 7)
    web = read(HERE / 'mobile.json')['checks']
    if ([r['id'] for r in web] != ['V012', 'V013', 'V014', 'V015', 'V016']
            or len({r['original']['url'] for r in web}) != 4):
        raise ValueError('Expected five Mobile CSP pairs on four web lessons')
    # Exercise both the hourly data and the annual report without conflating them.
    data = dict(id='V206', topic=tide['topic'], grade=6, standard=annual['standard'],
                section=annual['section'], questions=[tide['topic'] + '.quarry-bay-hourly-' + i for i in ('01', '02')])
    for subject, stem in {**SUBJECTS, '信息科技': 'information-technology-senior'}.items():
        pack = read(ROOT / 'content/subjects' / (stem + '.json'))
        topics = {t['id']: t for t in pack['topics']}
        for row in pages + other:
            if row['subject'] == subject:
                before_r767(row['id'], topics[row['topic']])
        if subject not in ('信息科技', '科学'):
            continue
        questions = {q['id']: q for q in pack['questions']}
        rules = read(ROOT / 'content/standards' / (stem + '.json'))
        for row in web if subject == '信息科技' else [data]:
            code, key, pair = row['id'], row['topic'], row['questions']
            gap, topic = prior[code], topics[key]
            grade = 6 if code == 'V206' else 12
            book, = [e for e in topic['editions'] if e.get('reference') == gap['reference']]
            clause, = [s for s in rules[row['standard']] if s['section'] == row['section']]
            if (has_page(book) or key != gap['topic'] or topic['subject'] != subject
                    or (book['name'], book['volume']) != (gap['edition'], gap['volume'])
                    or row['grade'] != grade or topic['grade'] != grade or book['grade'] != grade
                    or book['diagnostic_questions'] != pair or key not in clause['topics']
                    or not set(pair) <= set(clause['questions']) or len(pair) != 2):
                raise ValueError(f'{code}: unpaginated source, grade, pool or clause changed')
            old = before_r788(topic)[topic['editions'].index(book)]
            if code != 'V206' and (row['original']['reader'] != old['reader']
                                   or pair != [key + '.q1', key + '.q2']):
                raise ValueError(f'{code}: wrong student activity or pair')
            if code in ('V014', 'V015', 'V206') and 'diagnostic_questions' in before_r767(code, topic)[2]:
                raise ValueError(f'{code}: unexpected pair in the previous edition')
            for i, qid in enumerate(pair):
                q = questions[qid]
                if qid in bank or q['topic'] != key or q.get('preview') or bool(q.get('transfer')) != bool(i):
                    raise ValueError(f'{code}: unexpected original question {qid}')
                bank[qid] = q
            case = dict(id=code if code != 'V206' else 'V206-data', topic=key, subject=subject,
                        grade=grade, title=topic['title'], name=book['name'], volume=book['volume'],
                        chapter=book['chapter'], edition=book)
            cases.append((case, grade, grade - 1))
    if len(cases) != 13 or len(bank) != 20:
        raise ValueError('Expected thirteen grade-specific sessions and twenty distinct questions')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R767', *records())
