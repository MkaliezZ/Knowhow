"""Resume the three pre-R792 science questions beside independent current sessions."""
import argparse
from contextlib import closing, nullcontext
import json
from pathlib import Path
import sqlite3
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r731_sessions import saved
from check_r739_sessions import reject_answer
from r761_placements import before_r792_bank


# V170's revised question is the transfer, so the service must grade its basic first.
STEPS = {'V163': 0, 'V167': 0, 'V170': 1}


def records():
    pack = read(ROOT / 'content/subjects/science.json')
    topics = {t['id']: t for t in pack['topics']}
    current = {q['id']: q for q in pack['questions'] if not q.get('preview')}
    previous = before_r792_bank(current)
    history = read(ROOT / 'content/question-history.json')
    pages = {}
    for row in read(ROOT / 'handoff/R792/pages.json'):
        code = row['id']
        if code not in STEPS:
            continue
        topic = topics[row['topic']]
        book = topic['editions'][row['index']]
        key = row['questions'][STEPS[code]]
        if (book['diagnostic_questions'] != row['questions'] or code in pages
                or history.get(key) != [previous[key]]
                or current[key]['prompt'] == previous[key]['prompt']
                or (answer(previous[key]) != answer(current[key])) != (code == 'V170')):
            raise ValueError(f'{code}: unexpected science revision or practice pair')
        pages[code] = selection(topic['id'], book['grade'], book)
    if pages.keys() != STEPS.keys():
        raise ValueError('Missing R792 science clarification')
    return pages, previous, current


def mark_previous(directory, sessions, owner):
    """Change only the displayed revision in the temporary database, with the service stopped."""
    db = Path(directory) / 'qa.sqlite'
    with closing(sqlite3.connect(db.as_uri() + '?mode=rw', uri=True)) as conn, conn:
        for sid, (code, learner, page, _, _) in sessions.items():
            raw, = conn.execute('SELECT body FROM diagnosis WHERE id=? AND learner_id=?',
                                (sid, learner)).fetchone()
            body = json.loads(raw)
            if (body['presented_question'] != page['diagnostic_questions'][STEPS[code]]
                    or body['presented_revision'] != 1):
                raise ValueError(f'{code}: expected the current revision before simulating an upgrade')
            if learner == owner:
                body['presented_revision'] = 0
                changed = conn.execute('UPDATE diagnosis SET body=? WHERE id=? AND learner_id=?',
                                       (json.dumps(body, ensure_ascii=False), sid, learner))
                if changed.rowcount != 1:
                    raise ValueError(f'{code}: failed to prepare pending question')


def run(executable):
    pages, previous, current = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            old, new = [api('learners', nickname='R792 科学 ' + name)['id'] for name in ('旧题', '新题')]
            if old == new:
                raise ValueError('Previous and current learners must be distinct')
            for owner in (old, new):
                base = f'learners/{owner}/diagnoses'
                for code, page in pages.items():
                    paused = api(base, page=page, budget=2)
                    sid = paused['id']
                    if STEPS[code]:
                        paused = submit(api, code, f'{base}/{sid}', paused, page, current, 0)
                    key = page['diagnostic_questions'][STEPS[code]]
                    if (sid in sessions or paused['next']['id'] != key
                            or paused['next']['prompt'] != current[key]['prompt']):
                        raise ValueError(f'{code}: incorrect initial question')
                    sessions[sid] = code, owner, page, paused, set(page['diagnostic_questions'][:STEPS[code]])
        saved(directory, sessions)
        mark_previous(directory, sessions, old)
        with serve(executable) as api:
            for sid, (code, owner, page, paused, answered) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                bank, other = (previous, current) if owner == old else (current, previous)
                state = api(url)
                key = page['diagnostic_questions'][STEPS[code]]
                if state['next']['id'] != key or dict(state, next=paused['next']) != paused:
                    raise ValueError(f'{code}: restart changed the pending question or progress')
                if code == 'V170':
                    # A choice is submitted as its full text, not as an option index.
                    reject_answer(api, url, state, other[key])
                for step in range(STEPS[code], 2):
                    state = submit(api, code, url, state, page, bank, step)
                    answered.add(page['diagnostic_questions'][step])
                if (state['next'] is not None or state['report']['answered'] != 2
                        or state['report']['topics'][page['topic']] != 'demonstrated' or api(url) != state):
                    raise ValueError(f'{code}: incomplete or incorrectly graded session')
        saved(directory, sessions)
    print('R792 history OK · 3 previous and 3 current sessions, 12 graded answers, 2 stale options rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
