"""Check corrected English pages and resume their exact question pools after restart."""
import argparse
from contextlib import closing, nullcontext
import json
from pathlib import Path
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, read
from check_r718_sessions import exclude
from check_r727_sessions import selection


def records():
    changes = read(ROOT / 'handoff/R728/changes.json')
    if len(changes) != 14 or len({(r['topic'], r['index']) for r in changes.values()}) != 14:
        raise ValueError('Expected 14 distinct R728 corrections')
    topics, bank = {}, {}
    for grade in (8, 9):
        data = read(ROOT / f'content/subjects/english-junior-grade{grade}.json')
        topics.update((t['id'], t) for t in data['topics'])
        bank.update((q['id'], q) for q in data['questions'] if not q.get('preview'))
    for name, row in changes.items():
        topic = topics[row['topic']]
        entry = topic['editions'][row['index']]
        pool = [bank[q] for q in entry['diagnostic_questions']]
        if (entry.get('grade', topic['grade']) != 9 or entry['reference'] != row['reference']
                or row['before']['chapter'] == row['after']['chapter']
                or any(entry[k] != row['after'][k] for k in ('chapter', 'location'))
                or any(q['topic'] != topic['id'] for q in pool)
                or {bool(q.get('transfer')) for q in pool} != {False, True}):
            raise ValueError(f'{name}: inconsistent R728 page or question pool')
    return changes, topics, bank


def check_page(api, base, name, row, topic):
    key, index = row['topic'], row['index']
    entry, old = topic['editions'][index], row['before']['chapter']
    detail = api('topics/' + key)
    shown = detail['topic']
    if (shown['id'] != key or shown['grade'] != topic['grade'] or index not in detail['practice_pages']
            or shown['editions'][index] != entry):
        raise ValueError(f'{name}: wrong textbook entry in topic details')
    scope = dict(subject='英语', band='初中', grade=9, edition=entry['name'], volume=entry['volume'],
                 unit=entry['chapter'], q=topic['title'])
    matches = api('topics?' + urlencode(scope))
    if matches['total'] != 1 or matches['items'][0]['id'] != key:
        raise ValueError(f'{name}: corrected chapter not selectable')
    exclude(api, scope, unit=old)
    page = selection(key, 9, entry)
    try:
        api(base, page=dict(page, chapter=old), budget=2)
    except HTTPError as error:
        if error.code != 400:
            raise
    else:
        raise ValueError(f'{name}: accepted stale chapter {old}')
    return page


def submit(api, name, url, session, page, bank, step):
    item = session['next']
    if (api(url) != session or session['report']['answered'] != step
            or session['report']['focus'] != [page['topic']] or not item
            or item['topic'] != page['topic'] or item['id'] not in page['diagnostic_questions']):
        raise ValueError(f'{name}: wrong page question or resumption at step {step}')
    q = bank[item['id']]
    if bool(q.get('transfer')) != bool(step) or any(
        item.get(k) != q.get(k) for k in ('prompt', 'hint', 'type', 'options', 'unit', 'audio')
    ):
        raise ValueError(f'{name}: wrong mode or content for {q["id"]}')
    result = api(url + '/answer', question=q['id'], answer=answer(q))
    correction = result['correction']
    if (not correction['correct'] or correction['question'] != q['id']
            or correction['feedback'] != q['feedback']):
        raise ValueError(f'{name}: incorrect grading or feedback for {q["id"]}')
    return result['session']


def run(executable):
    changes, topics, bank = records()
    pending = []
    # Keep only this test's SQLite file alive across two independent serve processes.
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            learner = api('learners', nickname='R728 九年级选页')['id']
            base = f'learners/{learner}/diagnoses'
            for name, row in changes.items():
                page = check_page(api, base, name, row, topics[row['topic']])
                session = api(base, page=page, budget=2)
                url = base + '/' + session['id']
                paused = submit(api, name, url, session, page, bank, 0)
                pending.append((name, url, paused, page))

        # Verify every candidate, including the undrawn alternatives on four-question pages.
        db = Path(directory) / 'qa.sqlite'
        with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as conn:
            rows = conn.execute('SELECT id, body FROM diagnosis WHERE learner_id = ?', (learner,))
            saved = {sid: json.loads(body) for sid, body in rows}
        if len(saved) != len(changes):
            raise ValueError('Missing diagnoses or extra sessions created for stale chapters')
        for name, _, session, page in pending:
            pools = saved[session['id']]['chapter_questions']
            if set(pools) != {page['topic']} or sorted(pools[page['topic']]) != sorted(page['diagnostic_questions']):
                raise ValueError(f'{name}: saved pool differs from page')

        with serve(executable) as api:
            for name, url, paused, page in pending:
                finished = submit(api, name, url, paused, page, bank, 1)
                report, key = finished['report'], page['topic']
                if (finished['next'] is not None or report['answered'] != 2 or report['focus'] != [key]
                        or report['topics'][key] != 'demonstrated' or api(url) != finished):
                    raise ValueError(f'{name}: incorrect final report')
    print('R728 OK · 14 corrected pages, 14 stale chapters rejected, 28 answers, 14 resumptions after restart')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
