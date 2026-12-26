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
from check_r728_sessions import submit
from check_r731_sessions import saved
from check_r740_sessions import start
from page_reference import has_page, page_numbers


SUBJECTS = {
    '信息科技': 'information-technology', '思想政治': 'politics', '生物': 'biology',
    '科学': 'science', '艺术': 'arts-senior',
}
# The two arts books cover grades 10–12. Three other books start after the topic grade.
PRINTED = {'V017': 145, 'V082': 41, 'V099': 40, 'V107': 13, 'V144': 1,
           'V202': 69, 'V203': 11, 'V215': 33, 'V216': 46}
ORDINARY = {'V082', 'V107'}


def check_coverage(executable):
    volumes = json.loads(subprocess.check_output([executable, 'coverage', '--by-volume'], cwd=ROOT))
    by_book = {}
    gaps = []
    for row in volumes:
        book = row['subject'], row['edition'], row['volume']
        if book in by_book:
            raise ValueError(f'Duplicate volume in CLI coverage: {book}')
        by_book[book] = row
        gaps.extend((*book, key) for key in row['missing_practice_topic_ids'])
    remaining = read(ROOT / 'handoff/R745/remaining.json')
    expected = {(r['subject'], r['edition'], r['volume'], r['topic']) for r in remaining}
    actual = set(gaps)
    if not len(remaining) == len(expected) == len(gaps) == len(actual) == 218 or actual != expected:
        raise ValueError(f'Expected 218 distinct gaps, got {len(gaps)} CLI rows. '
                         f'Missing: {sorted(expected - actual)[:3]}, extra: {sorted(actual - expected)[:3]}')

    # The science placement uses an unnumbered illustration. Geography has a
    # separate entry for this same volume and must not supply its page count.
    tide, = [r for r in remaining if r['id'] == 'V205']
    book = by_book['科学', tide['edition'], tide['volume']]
    if (book['registered_topics'] != 1 or book['with_page_reference'] != 0
            or book['with_page_anchored_practice'] != 0 or book['missing_practice_topic_ids'] != [tide['topic']]):
        raise ValueError('V205: expected one science topic with no verified printed page or pair')
    pages = read(ROOT / 'handoff/R745/pages.json')
    if len(pages) != 9 or {row['id'] for row in pages} != PRINTED.keys():
        raise ValueError('Expected the nine resolved R745 placements')
    for row in pages:
        book = by_book[row['subject'], row['name'], row['volume']]
        paired = book['with_page_anchored_practice']
        if (row['topic'] in book['missing_practice_topic_ids']
                or not 0 < paired <= book['with_page_reference'] <= book['registered_topics']):
            raise ValueError(f'{row["id"]}: no chapter coverage in the specified volume')
    return len(actual)


def records():
    pages = read(ROOT / 'handoff/R745/pages.json')
    prior = {r['id']: r for r in read(ROOT / 'handoff/R740/remaining.json')}
    wanted = {qid for row in pages for qid in row['questions']}
    if (len(pages) != 9 or {r['id'] for r in pages} != PRINTED.keys()
            or {r['subject'] for r in pages} != SUBJECTS.keys()
            or len({r['topic'] for r in pages}) != 9 or len(wanted) != 18):
        raise ValueError('Expected nine R745 placements, five subjects and eighteen questions')

    bank, cases = {}, []
    for subject, stem in SUBJECTS.items():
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
                    or topic['grade'] != row['topic_grade']):
                raise ValueError(f'{code}: wrong subject, book, topic or topic grade')
            books = [b for b in topic['editions']
                     if all(b.get(f) == row[f] for f in ('name', 'volume', 'chapter', 'location', 'reference'))]
            if (len(books) != 1 or not has_page(books[0])
                    or page_numbers(books[0])[0] != str(PRINTED[code])
                    or books[0]['diagnostic_questions'] != pair):
                raise ValueError(f'{code}: wrong printed page or chapter pool')
            book = books[0]
            lo, hi = book.get('grade_range', [book.get('grade')] * 2)
            if not (1 <= topic['grade'] <= lo == row['grade'] <= hi <= 12):
                raise ValueError(f'{code}: invalid textbook grades')
            if (len(pair) != 2 or not set(pair) <= bank.keys()
                    or any(bank[q]['topic'] != key or bool(bank[q].get('textbook_only')) != (code not in ORDINARY)
                           for q in pair)
                    or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
                raise ValueError(f'{code}: invalid basic and transfer questions')
            sections = [s for s in standards[row['standard']] if s['section'] == row['section']
                        and key in s['topics'] and set(pair) <= set(s['questions'])]
            if len(sections) != 1:
                raise ValueError(f'{code}: pair not in the recorded curriculum section')
            for grade in range(lo, hi + 1):
                cases.append((dict(row, edition=book, title=topic['title']), grade, lo - 1))
    if len(cases) != 13 or bank.keys() != wanted:
        raise ValueError('Incomplete R745 grade or question coverage')
    return cases, bank


def run(executable):
    cases, bank = records()
    gaps = check_coverage(executable)
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owners = {s: api('learners', nickname='R745 ' + s)['id'] for s in SUBJECTS}
            for row, grade, wrong_grade in cases:
                # start checks chapter search, rejects stale scopes and out-of-turn
                # answers, then submits the basic question and pauses at transfer.
                result = start(api, owners[row['subject']], row, grade, wrong_grade, bank)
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
        raise ValueError('Some R745 chapter questions were never answered')
    print(f'R745 OK · {gaps} volume gaps, {len(PRINTED)} placements, {len(sessions)} resumptions, '
          f'{2 * len(sessions)} graded answers, {len(bank)} distinct questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
