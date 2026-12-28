"""Check the R745 volume gaps and exercise every eligible textbook pair across a restart."""
import argparse
from contextlib import nullcontext
import json
from pathlib import Path
import subprocess
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r718_sessions import exclude
from check_r728_sessions import submit
from check_r731_sessions import saved
from check_r740_sessions import start
from page_reference import has_page, page_numbers
from r761_placements import additions as archived_additions, journal_r785


SUBJECTS = {
    '信息科技': 'information-technology', '思想政治': 'politics', '生物': 'biology',
    '科学': 'science', '艺术': 'arts-senior',
}
# The two arts books cover grades 10–12. Three other books start after the topic grade.
PRINTED = {'V017': 145, 'V082': 41, 'V099': 40, 'V107': 13, 'V144': 1,
           'V202': 69, 'V203': 11, 'V215': 33, 'V216': 46}
ORDINARY = {'V082', 'V107'}
# Exact additions since the 218-gap snapshot. Printed page, book grade, topic grade.
R746 = {'V068': (106, 10, 10), 'V097': (104, 10, 12), 'V102': (3, 11, 11),
        'V184': (51, 3, 5), 'V185': (44, 2, 4), 'V190': (47, 5, 4)}
# R761 revisits eight partial placements in the original volumes.
R761 = {'V091': ('思想政治', 57), 'V092': ('思想政治', 8), 'V094': ('思想政治', 46),
        'V133': ('生物', 82), 'V189': ('科学', 25), 'V194': ('科学', 45),
        'V195': ('科学', 3), 'V201': ('科学', 34)}
R762 = {'V181': ('科学', 23), 'V186': ('科学', 45), 'V188': ('科学', 13),
        'V191': ('科学', 19), 'V199': ('科学', 66), 'V200': ('科学', 84),
        'V218': ('艺术', 56), 'V219': ('艺术', 96), 'V221': ('艺术', 76)}
R763 = {'V009': ('体育与健康', 56, 10), 'V095': ('思想政治', 28, 10),
        'V182': ('科学', 11, 3), 'V183': ('科学', 24, 3), 'V187': ('科学', 45, 2)}
R764 = {'V180': ('科学', 7, 1), 'V204': ('科学', 98, 4)}
R764_ALTERNATES = {'V157': ('科学', 13, 9), 'V158': ('科学', 158, 7), 'V167': ('科学', 48, 4)}
R766 = {'V008': ('体育与健康', 30, 6), 'V093': ('思想政治', 46, 10),
        'V096': ('思想政治', 8, 10)}
R766_ALTERNATES = {'V134': ('生物', 4, 11)}
R767 = {'V098': ('思想政治', 11, 11, 11), 'V217': ('艺术', 93, 10, 12),
        'V220': ('艺术', 62, 11, 12)}
R767_ALTERNATES = {'V206': ('科学', 16, 6, 6)}
R768 = {'V007': ('体育与健康', 34, 2)}
R768_ALTERNATES = {'V157': ('科学', 115, 8), 'V158': ('科学', 90, 8), 'V167': ('科学', 105, 4)}
CURRENT_GAPS = 111


def partition():
    """Reconstruct the R746 gap set without rewriting any R745 record."""
    old = read(ROOT / 'handoff/R745/remaining.json')
    prior = {r['id']: r for r in old}
    pages = read(ROOT / 'handoff/R746/pages.json')
    current = read(ROOT / 'handoff/R746/remaining.json')
    if (len(old) != 218 or len(prior) != 218
            or len({(r['subject'], r['edition'], r['volume'], r['topic']) for r in old}) != 218
            or len(pages) != len(R746) or {r['id'] for r in pages} != R746.keys()
            or current != [r for r in old if r['id'] not in R746]):
        raise ValueError('R746 must remove exactly the resolved placements from the 218 R745 gaps')
    for row in pages:
        code = row['id']
        before = prior[code]
        if (row['name'] != before['edition'] or any(row[f] != before[f] for f in ('subject', 'volume', 'topic'))
                or (row['printed'], row['grade'], row['topic_grade']) != R746[code]
                or row['end_grade'] != row['grade'] or row['new'] is not True):
            raise ValueError(f'{code}: incorrect R746 placement or question origin')
    return prior, pages, current


def partition_r748():
    """Only practice in the original book can close an R746 gap."""
    _, _, old = partition()
    return partition_books('R748', old)


def partition_books(release, old):
    """Validate a volume update against its preceding ordered snapshot."""
    prior = {r['id']: r for r in old}
    batch = ROOT / 'handoff' / release
    pages = read(batch / 'pages.json')
    alt_file = batch / 'alternates.json'
    if release in ('R761', 'R762', 'R763', 'R771', 'R778', 'R779'):
        if alt_file.exists():
            raise ValueError(f'{release} has no alternate volumes')
        alternates = []
    else:
        alternates = read(alt_file)
        if not alternates:
            raise ValueError(f'{release} is missing alternate volumes')
    remaining = read(batch / 'remaining.json')
    resolved = {r['id'] for r in pages}
    other = {r['id'] for r in alternates}
    if (len(resolved) != len(pages) or len(other) != len(alternates) or resolved & other
            or not resolved or not (resolved | other) <= prior.keys()
            or remaining != [r for r in old if r['id'] not in resolved]):
        raise ValueError(f'{release} must remove exactly the original-book placements')
    if release == 'R761' and (
            len(old) != 194 or len(prior) != 194 or len(remaining) != 186
            or {r['id']: (r['subject'], r['printed']) for r in pages} != R761
            or any(prior[code]['kind'] != 'partial' for code in resolved)):
        raise ValueError('R761 must close only eight partial placements from the R754 snapshot')
    if release == 'R762' and (
            len(old) != 186 or len(prior) != 186 or len(remaining) != 177
            or {r['id']: (r['subject'], r['printed']) for r in pages} != R762
            or any(prior[code]['kind'] != 'partial' for code in resolved)
            or any(row['new'] is not True or row['questions'] != [
                f"{row['topic']}.r762-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')
            ] for row in pages)):
        raise ValueError('R762 must close nine partial placements with new original-book pairs')
    if release == 'R763' and (
            len(old) != 177 or len(prior) != 177 or len(remaining) != 172
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in pages} != R763
            or any(prior[code]['kind'] != 'partial' for code in resolved)
            or any(row['grade'] != row['end_grade'] or row['new'] is not True or row['questions'] != [
                f"{row['topic']}.r763-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')
            ] for row in pages)):
        raise ValueError('R763 must close five single-grade placements with new original-book pairs')
    if release == 'R764' and (
            len(old) != 172 or len(prior) != 172 or len(remaining) != 170
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in pages} != R764
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in alternates} != R764_ALTERNATES
            or any(prior[code]['kind'] != 'partial' for code in resolved)
            or any(prior[code]['kind'] != 'standard' for code in other)
            or any(row['grade'] != row['end_grade'] or row['new'] is not True or row['questions'] != [
                f"{row['topic']}.r764-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')
            ] for row in pages + alternates)):
        raise ValueError('R764 must close two original placements and retain three science-standard entries')
    if release == 'R766' and (
            len(old) != 170 or len(prior) != 170 or len(remaining) != 167
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in pages} != R766
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in alternates} != R766_ALTERNATES
            or any(prior[code]['kind'] != 'partial' for code in resolved)
            or any(prior[code]['kind'] != 'web' for code in ('V134', 'V143'))
            or prior['V134']['topic'] != prior['V143']['topic']
            or any(row['grade'] != row['end_grade'] or row['new'] is not True or row['questions'] != [
                f"{row['topic']}.r766-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')
            ] for row in pages + alternates)):
        raise ValueError('R766 must close only three original placements and retain both biology web entries')
    if release == 'R767' and (
            len(old) != 167 or len(prior) != 167 or len(remaining) != 164
            or {r['id']: (r['subject'], r['printed'], r['grade'], r['end_grade']) for r in pages} != R767
            or {r['id']: (r['subject'], r['printed'], r['grade'], r['end_grade'])
                for r in alternates} != R767_ALTERNATES
            or any(prior[code]['kind'] != 'partial' for code in resolved)
            or prior['V206']['kind'] != 'data'
            or any(prior[code]['kind'] != 'web' for code in ('V014', 'V015'))
            or any(row['new'] is not True or row['questions'] != [
                f"{row['topic']}.r767-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')
            ] for row in pages + alternates)):
        raise ValueError('R767 must close only the politics and arts pages, not a web lesson or data table')
    if release == 'R768' and (
            len(old) != 164 or len(prior) != 164 or len(remaining) != 163
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in pages} != R768
            or {r['id']: (r['subject'], r['printed'], r['grade']) for r in alternates} != R768_ALTERNATES
            or prior['V007']['kind'] != 'partial'
            or any(prior[code]['kind'] != 'standard' for code in other)
            or any(row['grade'] != row['end_grade'] or row['new'] is not True or row['questions'] != [
                f"{row['topic']}.r768-p{row['printed']}-{mode}" for mode in ('basic', 'transfer')
            ] for row in pages + alternates)):
        raise ValueError('R768 must close only the grade-two PE placement and retain all science standards')
    if release == 'R769' and (
            len(old) != 163 or len(prior) != 163 or len(remaining) != 154
            or len(pages) != 9 or other != {'V040', 'V056'}
            or any((prior[c]['subject'], prior[c]['kind']) != ('艺术', 'stage') for c in resolved)
            or any((prior[c]['subject'], prior[c]['kind']) != ('地理', 'web') for c in other)
            or {r['id']: r for r in pages + alternates} != archived_additions('R769')):
        raise ValueError('R769 must close only nine art placements and retain the geography web entries')
    if release == 'R771' and (
            len(old) != 154 or len(prior) != 154 or len(remaining) != 152
            or any((prior[c]['subject'], prior[c]['kind']) != ('思想政治', 'web') for c in resolved)
            or prior['V104']['topic'] != prior['V108']['topic']
            or {r['id']: r for r in pages} != archived_additions('R771')):
        raise ValueError('R771 must add original text pages only to the specified philosophy readings')
    if release == 'R773':
        data, = read(batch / 'data.json')
        if (len(old) != 152 or len(prior) != 152 or len(remaining) != 151
                or resolved != {'V069'} or other != {'V078'} or data['id'] != 'V055'
                or (prior['V069']['kind'], prior['V078']['kind'], prior['V055']['kind'])
                != ('web', 'web', 'index')
                or {r['id']: r for r in pages + alternates + [data]} != archived_additions('R773')):
            raise ValueError('R773 must close only V069 and keep the IFRS source and journal article open')
    if release == 'R774':
        data, = read(batch / 'data.json')
        if (len(old) != 151 or len(prior) != 151 or len(remaining) != 150
                or resolved != {'V077'} or other != {'V033', 'V039', 'V045'} or data['id'] != 'V076'
                or any(prior[c]['kind'] != 'web' for c in resolved | other | {data['id']})
                or {r['id']: r for r in pages + alternates + [data]} != archived_additions('R774')):
            raise ValueError('R774 must close only the original V077 PDF and retain the spreadsheet and web readings')
    if release == 'R775' and (
            len(old) != 150 or len(prior) != 150 or len(remaining) != 146
            or resolved != {'V012', 'V013', 'V014', 'V015'} or other != {'V036'}
            or prior['V015']['topic'] != prior['V029']['topic']
            or any((prior[c]['subject'], prior[c]['kind']) != ('信息科技', 'web') for c in resolved | {'V016'})
            or any(row['reader'] != prior[row['id']]['reference'] for row in pages + alternates)
            or {r['id']: r for r in pages + alternates} != archived_additions('R775')):
        raise ValueError('R775 must close four Mobile CSP lessons and retain V016, V029 and the WMO web reading')
    if release == 'R778':
        web, = read(batch / 'web.json')
        if (len(old) != 146 or len(prior) != 146 or len(remaining) != 145
                or resolved != {'V078'} or web['id'] != 'V048'
                or {r['id']: r for r in pages + [web]} != archived_additions('R778')):
            raise ValueError('R778 must close only the IFRS volume and keep the water bulletin open')
    if release == 'R779' and (
            len(old) != 145 or len(remaining) != 144 or resolved != {'V079'}
            or prior['V079']['kind'] != 'separate' or pages != [archived_additions('R779')['V079']]):
        raise ValueError('Only the IMF article gained a page pair in R779')
    for row in pages + alternates:
        code = row['id']
        before = prior[code]
        same_book = (row['name'], row['volume']) == (before['edition'], before['volume'])
        if (same_book != (code in resolved) or row['subject'] != before['subject']
                or row['topic'] != before['topic']):
            raise ValueError(f'{code}: wrong {release} book or gap identity')
    return prior, pages, alternates, remaining


def remaining_r777(prior):
    """Update two links without changing the 146 outstanding placements."""
    old, = [row for row in prior if row['id'] == 'V162']
    correct, = [row for row in read(ROOT / 'handoff/R747/corrections.json') if row['id'] == 'V162']
    classic, = [row for row in prior if row['id'] == 'V086']
    proof, = [row for row in read(ROOT / 'handoff/R777/classics.json') if row['id'] == 'V086']
    current = read(ROOT / 'handoff/R777/remaining.json')
    link = correct['after']['reference']
    updates = {
        'V162': dict(reference=link),
        'V086': dict(reference=proof['url'],
                     reason='旧登记网址返回 404。现用维基文库点校本《大学章句》传第五章后的补传，未绑定特定印本。'),
    }
    if (len(prior) != 146 or old['kind'] != 'standard' or old['topic'] != correct['topic']
            or not old['reference'].endswith('#page=59') or old['sources'][0]['printed'] != 52
            or link != 'https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743119388357.webp'
            or (classic['kind'], classic['topic'], classic['reference']) != ('web', proof['topic'], proof['previous'])
            or proof['previous_status'] != 404 or proof['field'] != 'reference'
            or proof['url'] != classic['sources'][1]['url'].replace('/zh-hant/', '/wiki/')
            or current != [dict(r, **updates.get(r['id'], {})) for r in prior]):
        raise ValueError('R777 must update only V086 and V162 and preserve all 146 gaps')
    return current


def remaining_r785(r779):
    """R780–782 refined the evidence. Only V055 gained original practice in R785."""
    prior = read(ROOT / 'handoff/R782/remaining.json')
    remaining = read(ROOT / 'handoff/R785/remaining.json')
    row = journal_r785()
    if (len(prior) != 144 or len(r779) != len(prior)
            or any(dict(old, reason=new['reason'], sources=new['sources']) != new
                   for old, new in zip(r779, prior))
            or len(remaining) != 143 or remaining != [r for r in prior if r['id'] != row['id']]):
        raise ValueError('R785 must resolve exactly the V055 journal entry in the R782 gap list')
    return [dict(row['current'], id=row['id'], topic=row['topic'], subject=row['subject'])], remaining


def check_coverage(executable, extra_books=()):
    volumes = json.loads(subprocess.check_output([executable, 'coverage', '--by-volume'], cwd=ROOT))
    by_book = {}
    gaps = []
    for row in volumes:
        book = row['subject'], row['edition'], row['volume']
        if book in by_book:
            raise ValueError(f'Duplicate volume in CLI coverage: {book}')
        by_book[book] = row
        gaps.extend((*book, key) for key in row['missing_practice_topic_ids'])
    _, additions, _ = partition()
    _, original, alternate, previous = partition_r748()
    _, new_pages, new_alternates, r749 = partition_books('R749', previous)
    # R750 added only alternate books. Its 201 original placements stayed open.
    _, resolved, alternates, r751 = partition_books('R751', r749)
    if len(r749) != 201 or {r['id'] for r in resolved} != {'V132'}:
        raise ValueError('R751 must close only the original V132 placement')
    # R754 resolves two science placements and four glossary entries.
    # The computing pairs use other volumes and stay in the queue.
    _, later, other, r754 = partition_books('R754', r751)
    if (len(r751) != 200 or len(r754) != 194
            or {r['id'] for r in later} != {'V136', 'V137', 'V138', 'V139', 'V178', 'V179'}
            or {r['id'] for r in other} != {'V021', 'V026', 'V028'}):
        raise ValueError('Unexpected R754 original or alternate book')
    _, closed, _, r761 = partition_books('R761', r754)
    _, diagrams, _, r762 = partition_books('R762', r761)
    _, r763_pages, _, r763 = partition_books('R763', r762)
    _, r764_pages, supplements, r764 = partition_books('R764', r763)
    # R765 selected a different volume and did not close any original placement.
    _, r766_pages, readings, r766 = partition_books('R766', r764)
    _, r767_pages, annual, r767 = partition_books('R767', r766)
    _, r768_pages, science_books, r768 = partition_books('R768', r767)
    _, arts, geography, r769 = partition_books('R769', r768)
    # R770 added question pairs to unpaginated web sources, preserving all 154 gaps.
    _, philosophy, _, r771 = partition_books('R771', r769)
    _, charter, accounting, r773 = partition_books('R773', r771)
    _, household, reports, r774 = partition_books('R774', r773)
    _, tutorials, cloud, r775 = partition_books('R775', r774)
    # R776 adds only supplements. No original website acquires a page number.
    companion = list(archived_additions('R776').values())
    _, ifrs, _, r778 = partition_books('R778', remaining_r777(r775))
    _, imf, _, r779 = partition_books('R779', r778)
    journal, r785 = remaining_r785(r779)
    remaining = read(ROOT / 'handoff/R789/remaining.json')
    tide, = [r for r in r785 if r['id'] == 'V205']
    current = archived_additions('R789')['V205']
    if (remaining != [r for r in r785 if r['id'] != 'V205']
            or (tide['kind'], tide['subject'], tide['topic']) !=
               ('pending', '科学', 'science.ephemeral-tide-repeat-record')
            or not tide['reference'].endswith('/rjxx1/59.jpg')
            or (current['grade'], current['topic_grade'], current['pdf']) != (12, 6, 59)):
        raise ValueError('R789 must resolve only V205, keeping the other 142 gaps in order')
    # These are the original, paginated curriculum images. A student book on
    # the same topic cannot satisfy a missing pair in this separate register.
    curriculum = read(ROOT / 'handoff/R792/pages.json')
    open_rows = read(ROOT / 'handoff/R792/remaining.json')
    if ([r['id'] for r in curriculum] != [f'V{n}' for n in range(147, 178)]
            or [(r['id'], r['topic'], r['name'], r['volume'], r['reference']) for r in curriculum]
            != [(r['id'], r['topic'], r['edition'], r['volume'], r['reference'])
                for r in remaining if r['kind'] == 'standard']
            or open_rows != [r for r in remaining if r['kind'] != 'standard']):
        raise ValueError('R792 must resolve exactly the 31 original science curriculum entries')
    expected = {(r['subject'], r['edition'], r['volume'], r['topic']) for r in open_rows}
    actual = set(gaps)
    count = 218 - sum(map(len, (R746, original, new_pages, resolved, later, closed, diagrams,
                                r763_pages, r764_pages, r766_pages, r767_pages, r768_pages, arts, philosophy,
                                charter, household, tutorials, ifrs, imf, journal, [current], curriculum)))
    if not len(open_rows) == len(expected) == len(gaps) == len(actual) == count == CURRENT_GAPS or actual != expected:
        raise ValueError(f'Expected {count} distinct gaps, got {len(gaps)} CLI rows. '
                         f'Missing: {sorted(expected - actual)[:3]}, extra: {sorted(actual - expected)[:3]}')

    # Count the science pair independently from geography in the same book.
    book = by_book['科学', tide['edition'], tide['volume']]
    if (book['registered_topics'] != 1 or book['with_page_reference'] != 1
            or book['with_page_anchored_practice'] != 1 or book['missing_practice_topic_ids'] != []):
        raise ValueError('V205: expected exactly one science topic with its own printed page and pair')
    pages = read(ROOT / 'handoff/R745/pages.json')
    if len(pages) != 9 or {row['id'] for row in pages} != PRINTED.keys():
        raise ValueError('Expected the nine resolved R745 placements')
    for row in (pages + additions + original + alternate + new_pages + new_alternates
                + resolved + alternates + later + other + closed + diagrams + r763_pages
                + r764_pages + supplements + r766_pages + readings + r767_pages + annual
                + r768_pages + science_books + arts + geography + philosophy + charter + accounting
                + household + reports + tutorials + cloud + companion + ifrs + imf + journal + curriculum
                + list(extra_books)):
        book = by_book[row['subject'], row['name'], row['volume']]
        paired = book['with_page_anchored_practice']
        if (row['topic'] in book['missing_practice_topic_ids']
                or not 0 < paired <= book['with_page_reference'] <= book['registered_topics']):
            raise ValueError(f'{row["id"]}: no chapter coverage in the specified volume')
    return len(actual)


def records():
    pages = read(ROOT / 'handoff/R745/pages.json')
    prior = {r['id']: r for r in read(ROOT / 'handoff/R740/remaining.json')}
    if any(row['topic_grade'] > row['grade'] for row in pages):
        raise ValueError('Unexpected lower-grade R745 placement')
    return page_records(pages, prior, PRINTED, SUBJECTS, ORDINARY, 13)


def page_records(pages, prior, printed, subjects, ordinary, case_count, *, shared_topic=()):
    wanted = {qid for row in pages for qid in row['questions']}
    topics_by_code = {r['id']: r['topic'] for r in pages}
    shared = set(shared_topic)
    if shared and (len(shared) < 2 or not shared <= topics_by_code.keys()
                   or len({topics_by_code[c] for c in shared}) != 1):
        raise ValueError('Expected distinct placements for a single topic')
    expected_topics = len(printed) - max(0, len(shared) - 1)
    if (len(pages) != len(printed) or {r['id'] for r in pages} != printed.keys()
            or {r['subject'] for r in pages} != subjects.keys()
            or len(set(topics_by_code.values())) != expected_topics or len(wanted) != 2 * len(printed)):
        raise ValueError('Missing or repeated placements, topics, subjects or question pairs')

    bank, cases = {}, []
    for subject, stem in subjects.items():
        group = [row for row in pages if row['subject'] == subject]
        keys = {row['topic'] for row in group}
        pack = read(ROOT / 'content/subjects' / (stem + '.json'))
        topics = {t['id']: t for t in pack['topics'] if t['id'] in keys}
        for q in pack['questions']:
            if q['id'] in wanted:
                if q['id'] in bank or q['topic'] not in keys or q.get('preview'):
                    raise ValueError(f'Invalid chapter question {q["id"]}')
                bank[q['id']] = q
        del pack
        standards = read(ROOT / 'content/standards' / (stem + '.json'))
        for row in group:
            code, key, pair = row['id'], row['topic'], row['questions']
            old, topic = prior[code], topics[key]
            if (old['topic'] != key or old['edition'] != row['name'] or old['volume'] != row['volume']
                    or old['subject'] != subject or topic['subject'] != subject
                    or topic['grade'] != row['topic_grade'] or topic['title'] != row['title']):
                raise ValueError(f'{code}: wrong subject, book, topic or topic grade')
            books = [b for b in topic['editions']
                     if all(b.get(f) == row[f] for f in ('name', 'volume', 'chapter', 'location', 'reference'))]
            if (len(books) != 1 or not has_page(books[0])
                    or topic['editions'].index(books[0]) != row['index'] or books[0]['unit'] != row['unit']
                    or page_numbers(books[0])[0] != ('' if printed[code] is None else str(printed[code]))
                    or row['printed'] != printed[code]
                    or books[0]['diagnostic_questions'] != pair):
                raise ValueError(f'{code}: wrong printed page or chapter pool')
            book = books[0]
            lo, hi = book.get('grade_range', [book.get('grade')] * 2)
            if not (1 <= topic['grade'] <= 12 and 1 <= lo == row['grade'] <= hi == row['end_grade'] <= 12):
                raise ValueError(f'{code}: invalid textbook grades')
            if (len(pair) != 2 or not set(pair) <= bank.keys()
                    or any(bank[q]['topic'] != key or bool(bank[q].get('textbook_only')) != (code not in ordinary)
                           for q in pair)
                    or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
                raise ValueError(f'{code}: invalid basic and transfer questions')
            sections = [s for s in standards[row['standard']] if s['section'] == row['section']
                        and key in s['topics'] and set(pair) <= set(s['questions'])]
            if len(sections) != 1:
                raise ValueError(f'{code}: pair not in the recorded curriculum section')
            wrong = topic['grade'] if not lo <= topic['grade'] <= hi else (lo - 1 if lo > 1 else hi + 1)
            for grade in range(lo, hi + 1):
                cases.append((dict(row, edition=book), grade, wrong))
    if len(cases) != case_count or bank.keys() != wanted:
        raise ValueError('Incomplete grade or question coverage')
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R745', cases, bank)


def exercise(executable, release, cases, bank, *, extra_books=(), owner_key=lambda row: row['subject']):
    gaps = check_coverage(executable, extra_books)
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            keys = sorted({owner_key(row) for row, _, _ in cases})
            owners = {s: api('learners', nickname=release + ' ' + s)['id'] for s in keys}
            for row, grade, wrong_grade in cases:
                scope = dict(subject=row['subject'], grade=grade, edition=row['name'],
                             volume=row['volume'], unit=row['chapter'])
                exclude(api, scope, grade=wrong_grade)
                # start checks chapter search, rejects stale scopes and out-of-turn
                # answers, then submits the basic question and pauses at transfer.
                result = start(api, owners[owner_key(row)], row, grade, wrong_grade, bank)
                sid = result[3]['id']
                if sid in sessions:
                    raise ValueError(f'Duplicate session {sid}')
                sessions[sid] = result
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if set().union(*(s[-1] for s in sessions.values())) != bank.keys():
        raise ValueError(f'Some {release} chapter questions were never answered')
    placements = len({row['id'] for row, _, _ in cases})
    print(f'{release} OK · {gaps} volume gaps, {placements} placements, {len(sessions)} resumptions, '
          f'{2 * len(sessions)} graded answers, {len(bank)} distinct questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
