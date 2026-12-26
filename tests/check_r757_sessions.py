"""Select all 31 R757 books, grade both questions and resume each after a real restart."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r718_sessions import exclude
from check_r728_sessions import submit
from check_r731_sessions import saved
from check_r740_sessions import start
from check_r745_sessions import ROOT, check_coverage, page_records, read
import check_r747_sessions as science


SUBJECTS = {'生物': 'biology', '地理': 'geography', '历史': 'history', '信息科技': 'information-technology-senior'}
# Print, PDF leaf or platform image, textbook grade, topic grade.
ANCHORS = {
    'V012': (9, 10, 12, 12), 'V013': (17, 18, 12, 12), 'V014': (119, 126, 11, 12),
    'V015': (69, 76, 11, 12), 'V016': (8, 8, 12, 12), 'V023': (13, 13, 12, 12),
    'V024': (20, 20, 12, 12), 'V025': (6, 6, 12, 12), 'V034': (5, 5, 12, 12),
    'V035': (1611, 1623, 12, 12), 'V040': (35, 35, 12, 12), 'V045': (113, 118, 10, 12),
    'V053': (119, 124, 10, 12), 'V124': (6, 6, 11, 11), 'V125': (7, 7, 11, 11),
    'V130': (7, 7, 12, 12), 'V131': (4, 4, 11, 11), 'V135': (91, 96, 8, 8),
    'V159': (57, 62, 4, 4), 'V160': (35, 40, 4, 4), 'V162': (33, 36, 4, 4),
    'V163': (68, 73, 3, 4), 'V164': (84, 89, 3, 4), 'V165': (82, 87, 4, 4),
    'V167': (51, 56, 3, 4), 'V168': (53, 58, 3, 4), 'V169': (31, 36, 3, 3),
    'V171': (36, 39, 5, 5), 'V172': (28, 33, 5, 5), 'V173': (51, 54, 6, 6),
    'V174': (46, 49, 6, 6),
}
IMAGES = {'V014', 'V015', 'V135', 'V159', 'V169', 'V173'}
NEW = {'V023', 'V024', 'V025', 'V040', 'V124', 'V125', 'V130', 'V131'}
ORDINARY = {'V034', 'V035', 'V045', 'V053', 'V135'}


def records():
    pending = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
    rows = read(ROOT / 'handoff/R757/alternates.json')
    if len(rows) != len(ANCHORS) or {r['id'] for r in rows} != ANCHORS.keys():
        raise ValueError('Expected the 31 R757 alternate placements')
    # Reuse the corrected science chapters. V171 spans pages 36–38 and V172's
    # locator starts with an approval year, so neither uses the single-page parser.
    prior, questions = science.records()
    earlier = {case[0]: case for case in prior}
    clauses = {c['id']: c for c in read(ROOT / 'handoff/R747/clauses.json')}
    reused, others, books, printed = {}, [], {}, {}
    for row in rows:
        code = row['id']
        gap = pending[code]
        page, leaf, grade, main = ANCHORS[code]
        source = row['sources'][0]
        image = code in IMAGES
        suffix = f'/transcode/image/{leaf}.jpg' if image else f'#page={leaf}'
        if ((row['subject'], row['topic']) != (gap['subject'], gap['topic'])
                or (row['name'], row['volume']) == (gap['edition'], gap['volume'])
                or row['reference'] == gap['reference'] or row['new'] is not (code in NEW)
                or (row['printed'], row['leaf'], row['grade'], row['topic_grade']) != ANCHORS[code]
                or row['end_grade'] != grade or source['printed'] != page
                or source['url'] != row['reference'] or not source['url'].endswith(suffix)
                or source['image' if image else 'pdf'] != leaf):
            raise ValueError(f'{code}: wrong alternate, grade, source or question origin')
        if code in earlier:
            _, topic, book, scope, _ = earlier[code]
            clause = clauses[code]
            if (topic['id'] != row['topic'] or topic['title'] != row['title'] or topic['grade'] != main
                    or topic['editions'][row['index']] != book or scope['grade'] != grade
                    or any(book[k] != row[k] for k in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader'))
                    or row['questions'] != book['diagnostic_questions']
                    or any(row[k] != clause[k] for k in ('standard', 'section'))):
                raise ValueError(f'{code}: did not select the corrected R747 pool')
            reused[code] = earlier[code]
        else:
            others.append(row)
            books[code] = dict(gap, edition=row['name'], volume=row['volume'])
            printed[code] = page
    cases, bank = page_records(others, books, printed, SUBJECTS, ORDINARY, len(others))
    bank.update({qid: questions[qid] for row in rows if row['id'] in reused for qid in row['questions']})
    if (len(reused) != 13 or len(cases) != 18 or len(bank) != 62
            or bank.keys() != {qid for r in rows for qid in r['questions']}):
        raise ValueError('Expected 13 science and 18 other pairs with distinct questions')
    return rows, cases, reused, bank


def run(executable):
    rows, cases, reused, bank = records()
    gaps = check_coverage(executable, rows)
    sessions = {}

    def remember(result):
        sid = result[3]['id']
        if sid in sessions:
            raise ValueError(f'Duplicate session {sid}')
        sessions[sid] = result

    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owners = {s: api('learners', nickname='R757 ' + s)['id'] for s in [*SUBJECTS, '科学']}
            for row, grade, wrong in cases:
                scope = dict(subject=row['subject'], grade=grade, edition=row['name'],
                             volume=row['volume'], unit=row['chapter'])
                exclude(api, scope, grade=wrong)
                remember(start(api, owners[row['subject']], row, grade, wrong, bank))
            for case in reused.values():
                # Also rejects wrong grades and stale chapters. For V171 this
                # verifies the three-topic pool before narrowing by exact title.
                remember(science.start(api, owners['科学'], bank, *case))
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect final report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if len(sessions) != len(rows) or set().union(*(s[-1] for s in sessions.values())) != bank.keys():
        raise ValueError('Incomplete R757 session or answer coverage')
    print(f'R757 OK · {gaps} volume gaps, {len(sessions)} resumed sessions, {len(bank)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
