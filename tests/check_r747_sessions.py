"""Grade all 31 R747 science textbook pairs across a restart of the real service."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r718_sessions import exclude
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer
from page_reference import has_page


BATCH = ROOT / 'handoff/R747'
EDITED = {'V147', 'V153', 'V160', 'V161', 'V169'}


def records():
    rows = read(ROOT / 'handoff/R745/science/alternates.json')
    changes = read(BATCH / 'placements.json')
    edits = {r['id']: r for r in changes}
    clauses = read(BATCH / 'clauses.json')
    codes = [f'V{i}' for i in range(147, 178)]
    if (any([r['id'] for r in group] != codes for group in (rows, clauses))
            or len(changes) != len(EDITED) or edits.keys() != EDITED):
        raise ValueError('Expected V147–V177 and the five corrected textbook placements')

    science = read(ROOT / 'content/subjects/science.json')
    topics = {t['id']: t for t in science['topics']}
    standards = read(ROOT / 'content/standards/science.json')['moe-science-2025']
    wanted = {q for r in rows for q in r['edition']['diagnostic_questions']}
    bank = {q['id']: q for q in science['questions'] if q['id'] in wanted and not q.get('preview')}
    if len(wanted) != 62 or bank.keys() != wanted or len({r['topic'] for r in rows}) != 31:
        raise ValueError('Incomplete or repeated science topics or questions')
    cases = []
    for row, clause in zip(rows, clauses, strict=True):
        code, key, book = row['id'], row['topic'], row['edition']
        topic, pair = topics[key], book['diagnostic_questions']
        if code in edits:
            change = edits[code]
            if (change['topic'] != key or change['questions'] != pair or change['edition'] != book['name']
                    or any(change[f] != book[f] for f in ('volume', 'chapter'))
                    or any(book[f] != value for f, value in change['before'].items())):
                raise ValueError(f'{code}: correction does not apply to the R745 book')
            book = book | change['after']
        grade = book['grade']
        if (topic['subject'] != '科学' or topic['editions'].count(book) != 1 or not has_page(book)
                or clause['topic'] != key or clause['questions'] != pair or clause['grade'] != grade
                or clause['topic_grade'] != topic['grade'] or clause['standard'] != 'moe-science-2025'
                or [bank[q]['topic'] for q in pair] != [key, key]
                or [bool(bank[q].get('transfer')) for q in pair] != [False, True]
                or sum(s['section'] == clause['section'] and s['reference'] == clause['url']
                       and key in s['topics'] and set(pair) <= set(s['questions']) for s in standards) != 1):
            raise ValueError(f'{code}: wrong textbook, topic, grade, pair or common curriculum entry')
        scope = dict(subject='科学', grade=grade, edition=book['name'], volume=book['volume'], unit=book['chapter'])
        cases.append((code, topic, book, scope, edits.get(code)))
    return cases, bank


def start(api, owner, bank, code, topic, book, scope, edit):
    key, grade = topic['id'], scope['grade']
    live = api('topics/' + key)['topic']
    if (any(live[f] != topic[f] for f in ('id', 'title', 'subject', 'grade'))
            or live['editions'].count(book) != 1):
        raise ValueError(f'{code}: service has stale textbook metadata')
    base = f'learners/{owner}/diagnoses'
    wrong = topic['grade'] if topic['grade'] != grade else grade % 6 + 1
    exclude(api, scope, grade=wrong)
    reject(api, base, code, scope=dict(scope, grade=wrong))
    if edit and edit['chapter'] != book['chapter']:
        exclude(api, scope, unit=edit['chapter'])
        reject(api, base, code, scope=dict(scope, unit=edit['chapter']))
    if code == 'V171':
        # Grade 5 chapter 10 has three distinct pools. Narrow it by the displayed topic title.
        group = api('topics?' + urlencode(scope))
        if group['total'] != 3 or {t['id'] for t in group['items']} != {
                key, 'science.daily-habits-traceable-record', 'science.growth-bmi-and-healthy-habits'}:
            raise ValueError('V171: unexpected shared chapter')
        scope = dict(scope, q=topic['title'])
    result = api('topics?' + urlencode(scope))
    if result['total'] != 1 or [t['id'] for t in result['items']] != [key]:
        raise ValueError(f'{code}: wrong chapter search')
    choice = selection(key, grade, book)
    basic, transfer = choice['diagnostic_questions']
    first = api(base, scope=scope, budget=2)
    url = base + '/' + first['id']
    if first['next']['id'] != basic or first['next'].get('figure') != bank[basic].get('figure'):
        raise ValueError(f'{code}: incorrect basic question or diagram')
    reject_answer(api, url, first, bank[transfer])
    paused = submit(api, code, url, first, choice, bank, 0)
    if paused['id'] != first['id'] or paused['next']['id'] != transfer:
        raise ValueError(f'{code}: wrong transfer question')
    return code, owner, choice, paused, {basic}


def run(executable):
    cases, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R747 科学')['id']
            for case in cases:
                result = start(api, owner, bank, *case)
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
                    raise ValueError(f'{code}: wrong report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if set().union(*(s[-1] for s in sessions.values())) != bank.keys():
        raise ValueError('Incomplete R747 answer coverage')
    print(f'R747 OK · {len(sessions)} science pairs resumed, {len(bank)} graded answers, {len(EDITED)} corrected placements')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
