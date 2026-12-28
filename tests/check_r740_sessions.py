"""Verify R740 links, grade-specific chapter and page selection, and SQLite recovery."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import SCIENCE_PAGES, reject_answer
from grade_nine_routes import CORE
from page_reference import has_page


BATCH = ROOT / 'handoff/R740'


def records():
    pages, additions = read(BATCH / 'pages.json'), read(BATCH / 'topics.json')
    if Counter(p['subject'] for p in pages) != {'体育与健康': 8, '思想政治': 6, '信息科技': 2, '艺术': 1}:
        raise ValueError('Expected all 17 chapter placements')
    if (Counter(a['topic']['subject'] for a in additions) != {'数学': 5, '英语': 4}
            or len({a['topic']['id'] for a in additions}) != 9):
        raise ValueError('Expected nine distinct math and English topics')
    # Two political readings use one topic. Track their actual pairs, not only the topic ID.
    wanted = {qid for page in pages for qid in page['questions']}
    bank = {}
    for name in ('curriculum', 'subjects/physical-education-senior', 'subjects/politics',
                 'subjects/information-technology', 'subjects/arts-senior'):
        for q in read(ROOT / 'content' / (name + '.json'))['questions']:
            if q['id'] in wanted:
                if q['id'] in bank or not q.get('textbook_only'):
                    raise ValueError(f'Invalid textbook question {q["id"]}')
                bank[q['id']] = q
    if len(wanted) != 34 or wanted != bank.keys():
        raise ValueError(f'Missing or repeated chapter questions: {wanted - bank.keys()}')
    for a in additions:
        topic = a['topic']
        ids = [q['id'] for q in a['questions']]
        for q in a['questions']:
            if q['id'] in bank or q.get('textbook_only'):
                raise ValueError(f'Invalid ordinary question {q["id"]}')
            bank[q['id']] = q
        pages.append(dict(topic=topic['id'], subject=topic['subject'], grade=topic['grade'],
                          edition=topic['editions'][0], questions=ids, title=topic['title']))
    for page in pages:
        key, book, pair = page['topic'], page['edition'], page['questions']
        lo, hi = book.get('grade_range', [book.get('grade', page['grade'])] * 2)
        if (not 1 <= lo <= page['grade'] <= hi <= 12 or not has_page(book)
                or book['diagnostic_questions'] != pair or len(pair) != 2
                or any(bank[q]['topic'] != key or bank[q].get('preview') for q in pair)
                or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
            raise ValueError(f'{key}: wrong grade, page, topic or question order')
    return pages, additions, bank


def verify_links(api, additions):
    distinct = set()
    for row in additions:
        topic = row['topic']
        key, subject = topic['id'], topic['subject']
        kinds = Counter()
        for edge in row['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            endpoints = frozenset((a, b))
            if (len(endpoints) != 2 or key not in endpoints or endpoints in distinct
                    or not edge['reason'].strip()):
                raise ValueError(f'{key}: duplicate, unrelated or unexplained edge')
            distinct.add(endpoints)
            peer, = endpoints - {key}
            for center, before, after in ((a, 0, 1), (b, 1, 0)):
                view = api(f'topics/{center}/graph?before={before}&after={after}')
                nodes = {n['id']: n for n in view['nodes']}
                if (not endpoints <= nodes.keys() or view['links'].count(edge) != 1
                        or any(nodes[key][f] != topic[f] for f in ('grade', 'title', 'subject'))
                        or nodes[a]['grade'] > nodes[b]['grade']
                        or not 1 <= nodes[peer]['grade'] <= topic['grade']):
                    raise ValueError(f'{key}: invalid direct link to {peer} at {center}')
                name = nodes[peer]['subject']
                kinds['same' if name == subject else 'core' if name in CORE else 'other'] += 1
        expected = Counter(same=2, core=2)
        if subject == '数学':
            expected['other'] = 2
        if kinds != expected:
            raise ValueError(f'{key}: unexpected review paths {kinds}')
    return len(distinct)


def start(api, owner, row, grade, wrong_grade, bank):
    key, book = row['topic'], row['edition']
    code = f"{key} / {grade} / {book['chapter']}"
    choice = selection(key, grade, book)
    detail = api('topics/' + key)
    topic = detail['topic']
    if (topic['id'] != key or topic['grade'] != row.get('topic_grade', row['grade'])
            or topic['subject'] != row['subject'] or topic['editions'].count(book) != 1
            or topic['title'] != row.get('title', topic['title'])):
        raise ValueError(f'{code}: wrong topic or textbook placement')
    scope = dict(subject=row['subject'], grade=grade, edition=book['name'],
                 volume=book['volume'], unit=book['chapter'])
    result = api('topics?' + urlencode(scope))
    if result['total'] != 1 or [t['id'] for t in result['items']] != [key]:
        raise ValueError(f'{code}: wrong textbook search')
    base = f'learners/{owner}/diagnoses'
    index = topic['editions'].index(book)
    if row['subject'] in {'数学', '英语'}:
        first = check_entry(api, base, code, 'page', choice, index, book, wrong_grade)
    else:
        exact = row['subject'] == '科学' and book['reference'] in SCIENCE_PAGES
        if exact != (index in detail['practice_pages']) or index in detail['practice_sections']:
            raise ValueError(f'{code}: incorrect exact page or section selector')
        if not exact:
            reject(api, base, code, page=choice)
        reject(api, base, code, section=choice)
        reject(api, base, code, scope=scope, topic=key)
        reject(api, base, code, scope=dict(scope, grade=wrong_grade))
        for field in ('unit', 'edition', 'volume'):
            reject(api, base, code, scope=dict(scope, **{field: scope[field] + ' · stale'}))
        first = api(base, scope=scope, budget=2)
    basic, transfer = choice['diagnostic_questions']
    if first['report']['budget'] != 2 or first['next']['id'] != basic:
        raise ValueError(f'{code}: wrong first question')
    url = base + '/' + first['id']
    reject_answer(api, url, first, bank[transfer])
    paused = submit(api, code, url, first, choice, bank, 0)
    if paused['id'] != first['id'] or paused['next']['id'] != transfer:
        raise ValueError(f'{code}: wrong transfer question')
    return code, owner, choice, paused, {basic}


def run(executable):
    pages, additions, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            edges = verify_links(api, additions)
            owners = {s: api('learners', nickname='R740 ' + s)['id'] for s in sorted({p['subject'] for p in pages})}
            for row in pages:
                grade = row['grade']
                lo, hi = row['edition'].get('grade_range', [grade, grade])
                for level in range(lo, hi + 1):
                    result = start(api, owners[row['subject']], row, level, lo - 1 if lo > 1 else hi + 1, bank)
                    sid = result[3]['id']
                    if sid in sessions:
                        raise ValueError(f'Duplicate session ID {sid}')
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
                    raise ValueError(f'{code}: invalid report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if set().union(*(s[-1] for s in sessions.values())) != bank.keys():
        raise ValueError('Not all R740 questions were answered')
    print(f'R740 OK · {2 * edges} graph views, {len(pages)} placements, {len(sessions)} resumptions, '
          f'{2 * len(sessions)} graded answers, {len(bank)} distinct questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
