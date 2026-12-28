"""Check R739 graph neighborhoods and resume all eleven new pairs after a restart."""
import argparse
from collections import Counter
from contextlib import nullcontext
from functools import lru_cache
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import reject
from check_r731_sessions import saved
from page_reference import has_page
from r761_placements import before_r792
from verified_spans import ELECTIVES, SPANS


BATCH = ROOT / 'handoff/R739'
SCIENCE_PAGES = read(ROOT / 'content/textbooks/science-pages.json')
SHARED_PAGES = read(ROOT / 'content/textbooks/core-pages.json')['science']
GEOGRAPHY_PAGES = read(ROOT / 'content/textbooks/geography-pages.json')
BIOLOGY_PAGES = read(ROOT / 'content/textbooks/biology-pages.json')
CORE_SCIENCE = {
    (t['id'], i, e['reference']) for t in read(ROOT / 'content/curriculum.json')['topics']
    if t['subject'] == '科学' for i, e in enumerate(t['editions'])
    if e.get('reference') in SHARED_PAGES
}


@lru_cache(maxsize=4)
def senior_book_pages(subject):
    stem = {'物理': 'physics', '化学': 'chemistry', '地理': 'geography', '生物': 'biology'}[subject]
    return read(ROOT / 'content/textbooks' / f'{stem}-senior-pages.json')


def senior_book_readings(topic):
    """Append only verified senior books when replaying junior entry checks."""
    if topic['subject'] not in ('物理', '化学', '地理', '生物'):
        return {}
    return {str(i): page for i, e in enumerate(topic['editions'])
            if 10 <= e.get('grade', topic['grade']) <= 12
            and (page := senior_book_pages(topic['subject']).get(e.get('reference'))) is not None}


def senior_physics_pages():
    return senior_book_pages('物理')


def senior_physics_readings(topic):
    return senior_book_readings(topic) if topic['subject'] == '物理' else {}


def exact_science_page(topic, index):
    """Check fixed pages alongside the original by-chapter classroom routes."""
    if topic['subject'] not in ('科学', '信息科技', '物理', '化学', '地理', '生物'):
        return False
    entry = topic['editions'][index]
    for records in (SPANS, ELECTIVES):
        placement = records.get(topic['id'], {}).get(str(index))
        if (placement and placement['subject'] == topic['subject']
                and placement['previous'] == entry):
            return bool(entry.get('unit') and entry.get('chapter') and has_page(entry)
                        and entry.get('diagnostic_questions'))
    grade = entry.get('grade', topic['grade'])
    if topic['subject'] in ('物理', '化学', '地理', '生物') and grade >= 10:
        return bool(str(index) in senior_book_readings(topic) and entry.get('unit')
                    and entry.get('chapter') and has_page(entry) and entry.get('diagnostic_questions'))
    if topic['subject'] in ('物理', '化学') and grade not in (8, 9):
        return False
    pages = {'地理': GEOGRAPHY_PAGES, '生物': BIOLOGY_PAGES}.get(topic['subject'])
    if pages is not None and (entry.get('grade', topic['grade']) not in (6, 7, 8)
                              or entry.get('reference') not in pages):
        return False
    if (topic['id'], index, entry.get('reference')) in CORE_SCIENCE:
        return bool(entry.get('unit') and entry.get('chapter') and entry.get('diagnostic_questions'))
    if topic['subject'] in ('信息科技', '物理', '化学', '地理', '生物'):
        return bool(entry.get('unit') and entry.get('chapter') and has_page(entry)
                    and entry.get('diagnostic_questions'))
    return bool(entry.get('diagnostic_questions') and has_page(entry)
                and (entry['reference'] in SCIENCE_PAGES or before_r792(topic)[index] != entry))


def records():
    edges = read(BATCH / 'links.json')
    keys = {frozenset((e['prerequisite'], e['unlocks'])) for e in edges}
    if len(edges) != 70 or len(keys) != 70 or any(len(k) != 2 for k in keys):
        raise ValueError('Expected 70 distinct R739 edges')
    rows = read(BATCH / 'pairs.json')
    for filename in ('arts.json', 'politics.json'):
        for record in read(BATCH / filename):
            if 'classroom_observation' in record:
                rows.append(dict(topic=record['topic'], grade=record['grade'], pair=record['questions'],
                                 chapter=record['edition']['chapter'], reference=record['reference'], printed=True))
    wanted = {r['topic'] for r in rows}
    topics, bank = {}, {}
    for name in ('curriculum', 'subjects/history', 'subjects/chemistry', 'subjects/politics', 'subjects/arts-senior'):
        pack = read(ROOT / 'content' / (name + '.json'))
        topics.update((t['id'], t) for t in pack['topics'] if t['id'] in wanted)
        bank.update((q['id'], q) for q in pack['questions']
                    if q['topic'] in wanted and not q.get('preview'))
    if (len(rows) != 11 or len(wanted) != 11 or topics.keys() != wanted
            or Counter(t['subject'] for t in topics.values()) != {'历史': 1, '化学': 4, '艺术': 4, '思想政治': 2}):
        raise ValueError('Incomplete subject coverage for the new R739 pairs')
    chapters = []
    for row in rows:
        key, pair = row['topic'], row['pair']
        topic = topics[key]
        matches = [(i, b) for i, b in enumerate(topic['editions'])
                   if b.get('reference') == row['reference'] and b.get('chapter') == row['chapter']
                   and b.get('diagnostic_questions') == pair]
        if (len(matches) != 1 or topic['grade'] != row['grade'] or topic['band'] != '高中'
                or not row['reference'] or not row['chapter']
                or has_page(matches[0][1]) != row.get('printed', False)
                or any(bank[q]['topic'] != key for q in pair)
                or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
            raise ValueError(f'{key}: invalid chapter or pair')
        index, book = matches[0]
        choice = selection(key, topic['grade'], book)
        # For a book selection Filter.unit can match a chapter. The senior
        # catalog uses this scope instead of the grade 1–9 exact selectors.
        scope = dict(subject=topic['subject'], grade=topic['grade'], edition=book['name'],
                     volume=book['volume'], unit=book['chapter'])
        other = next(q['id'] for q in bank.values() if q['topic'] == key
                     and q['id'] not in pair and q.get('type') == 'choice' and not q.get('transfer'))
        chapters.append((scope, choice, index, book, other))
    return edges, chapters, bank


def verify_graph(api, edges):
    counts = Counter()
    for edge in edges:
        a, b = edge['prerequisite'], edge['unlocks']
        if edge['strength'] != 'helpful' or not edge['reason'].strip():
            raise ValueError(f'{a} → {b}: missing link strength or explanation')
        for center, before, after in ((a, 0, 1), (b, 1, 0)):
            view = api(f'topics/{center}/graph?before={before}&after={after}')
            nodes = {n['id']: n for n in view['nodes']}
            if (a not in nodes or b not in nodes or view['links'].count(edge) != 1
                    or nodes[a]['grade'] > nodes[b]['grade']):
                raise ValueError(f'{a} → {b}: wrong neighborhood at {center}')
            counts[nodes[a]['subject'] == nodes[b]['subject']] += 1
    if counts != {True: 28, False: 112}:
        raise ValueError(f'Expected 14 same-subject and 56 cross-subject links, got {counts}')


def reject_answer(api, url, session, q):
    try:
        api(url + '/answer', question=q['id'], answer=answer(q))
    except HTTPError as exc:
        if exc.code != 400:
            raise
        exc.close()
    else:
        raise ValueError(f'Accepted out-of-turn answer to {q["id"]}')
    if api(url) != session:
        raise ValueError(f'Rejected answer changed session {session["id"]}')


def start(api, owner, scope, choice, index, book, other, bank):
    key = choice['topic']
    detail = api('topics/' + key)
    found = api('topics?' + urlencode(scope))
    if (detail['topic']['id'] != key or detail['topic']['editions'][index] != book
            or (not has_page(book) and (key, index, book.get('reference')) not in CORE_SCIENCE
                and index in detail['practice_pages']) or found['total'] != 1
            or [item['id'] for item in found['items']] != [key]):
        raise ValueError(f'{key}: incorrect public chapter or search result')
    base = f'learners/{owner}/diagnoses'
    # The original chapter route remains valid alongside exact page selectors.
    exact = exact_science_page(detail['topic'], index)
    if exact != (index in detail['practice_pages']):
        raise ValueError(f'{key}: incorrect exact-page eligibility')
    if not exact:
        reject(api, base, key, page=choice)
    reject(api, base, key, section=choice)
    reject(api, base, key, scope=scope, topic=key)
    for field in ('unit', 'volume', 'edition'):
        reject(api, base, key, scope=dict(scope, **{field: scope[field] + ' · stale'}))
    reject(api, base, key, scope=dict(scope, grade=9))
    first = api(base, scope=scope, budget=2)
    url = base + '/' + first['id']
    basic, transfer = choice['diagnostic_questions']
    if first['report']['budget'] != 2 or first['next']['id'] != basic:
        raise ValueError(f'{key}: wrong first question')
    reject_answer(api, url, first, bank[other])
    reject_answer(api, url, first, bank[transfer])
    paused = submit(api, key, url, first, choice, bank, 0)
    if paused['id'] != first['id'] or paused['next']['id'] != transfer:
        raise ValueError(f'{key}: wrong transfer question')
    return paused


def run(executable):
    edges, chapters, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            verify_graph(api, edges)
            owners = {s: api('learners', nickname='R739 ' + s)['id'] for s in ('历史', '化学', '艺术', '思想政治')}
            for scope, choice, index, book, other in chapters:
                owner = owners[scope['subject']]
                paused = start(api, owner, scope, choice, index, book, other, bank)
                key, sid = choice['topic'], paused['id']
                if sid in sessions:
                    raise ValueError(f'{key}: duplicate session ID')
                sessions[sid] = key, owner, choice, paused, {choice['diagnostic_questions'][0]}
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (key, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                # Session::answer returns the saved correction on a retry, even
                # if a newly supplied answer would have scored differently.
                basic = bank[choice['diagnostic_questions'][0]]
                wrong = next(s for s in basic['options'] if s != answer(basic))
                retry = api(url + '/answer', question=basic['id'], answer=wrong)
                if (retry['session'] != paused or not retry['correction']['correct']
                        or retry['correction']['question'] != basic['id']
                        or retry['correction']['feedback'] != basic['feedback']):
                    raise ValueError(f'{key}: resubmission changed a saved correction')
                final = submit(api, key, url, paused, choice, bank, 1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{key}: wrong report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    print('R739 OK · 140 graph views, 5 web and 6 printed pairs resumed, 22 graded answers, '
          '77 invalid selections and 22 out-of-turn answers rejected, 11 idempotent retries')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
