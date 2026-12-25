"""Exercise R729 page and section selectors against a real, restartable SQLite service."""
import argparse
from collections import Counter
from contextlib import closing, nullcontext
import json
from pathlib import Path
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.error import HTTPError

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from page_reference import has_page


def records():
    sources = read(ROOT / 'handoff/R729/sources.json')
    keys = {r['topic'] for r in sources.values()}
    if len(sources) != 195 or len({(r['topic'], r['index'], r['grade']) for r in sources.values()}) != 195:
        raise ValueError('Expected 195 distinct R729 placements')
    topics, bank = {}, {}
    books = ROOT / 'content/subjects'
    for file in [ROOT / 'content/curriculum.json', books / 'math.json', *sorted(books.glob('english*.json'))]:
        data = read(file)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in keys and not q.get('preview'))
    inputs = {}
    for code, source in sources.items():
        key, index, grade = source['topic'], source['index'], source['grade']
        topic = topics[key]
        book = topic['editions'][index]
        mode = 'page' if has_page(book) else 'section'
        default = book.get('grade', topic['grade'])
        lo, hi = book.get('grade_range', (default, default))
        if not 1 <= grade <= 9 or not lo <= grade <= hi or not 1 <= topic['grade'] <= 9:
            raise ValueError(f'{code}: grade mismatch')
        if mode == 'page' and book['reference'] not in {s['url'] for s in source['sources']}:
            raise ValueError(f'{code}: no matching page evidence')
        choice = selection(key, grade, dict(book, reference=book.get('reference') or ''))
        ids = choice['diagnostic_questions']
        if (len(ids) != len(set(ids)) or any(bank[q]['topic'] != key for q in ids)
                or {bool(bank[q].get('transfer')) for q in ids} != {False, True}):
            raise ValueError(f'{code}: incomplete or mixed-topic pool')
        invalid_grade = next((g for g in range(1, 10) if not lo <= g <= hi), 10)
        inputs[code] = mode, choice, index, book, invalid_grade
    if Counter(mode for mode, *_ in inputs.values()) != {'page': 62, 'section': 133}:
        raise ValueError('Wrong split between fixed pages and sections')
    return inputs, bank


def reject(api, base, code, **fields):
    try:
        api(base, budget=2, **fields)
    except HTTPError as exc:
        if exc.code != 400:
            raise
        exc.close()
    else:
        raise ValueError(f'{code}: accepted invalid request {fields}')


def check_entry(api, base, code, mode, choice, index, book, invalid_grade):
    key = choice['topic']
    other = 'section' if mode == 'page' else 'page'
    details = api('topics/' + key)
    # Edition serializes a missing URL as null, while PracticeSelection expects "".
    expected = dict(book, reference=book.get('reference'))
    if (details['topic']['id'] != key or details['topic']['editions'][index] != expected
            or details['practice_' + mode + 's'].count(index) != 1
            or index in details['practice_' + other + 's']):
        raise ValueError(f'{code}: wrong public selector for {key} / {index}')
    reject(api, base, code, **{other: choice})
    reject(api, base, code, page=choice, section=choice)
    for field, wrong in [('reference', choice['reference'] + '#stale'),
                         ('chapter', choice['chapter'] + ' · stale'),
                         ('grade', invalid_grade),
                         ('diagnostic_questions', choice['diagnostic_questions'][:-1])]:
        reject(api, base, code, **{mode: dict(choice, **{field: wrong})})
    return api(base, budget=2, **{mode: choice})


def run(executable):
    inputs, bank = records()
    pending = {}
    no_url = sum(not choice['reference'] for _, choice, *_ in inputs.values())
    if no_url != 13:
        raise ValueError('Expected 13 reference-free sections')
    # Keep the same temporary SQLite file across the two independent serve processes.
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            learner = api('learners', nickname='R729 按页与按栏目选练')['id']
            base = f'learners/{learner}/diagnoses'
            for code, args in inputs.items():
                choice = args[1]
                session = check_entry(api, base, code, *args)
                url = base + '/' + session['id']
                paused = submit(api, code, url, session, choice, bank, 0)
                pending[code] = url, paused, choice

        # A rejected request must not leave a diagnosis. Compare the whole saved pool
        # even for entries whose alternative questions were not drawn in this run.
        db = Path(directory) / 'qa.sqlite'
        with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as conn:
            rows = conn.execute('SELECT id, body FROM diagnosis WHERE learner_id = ?', (learner,))
            saved = {sid: json.loads(body) for sid, body in rows}
        if len(saved) != len(inputs) or set(saved) != {s['id'] for _, s, _ in pending.values()}:
            raise ValueError('Missing or unexpected R729 diagnoses')
        for code, (_, paused, choice) in pending.items():
            pools = saved[paused['id']]['chapter_questions']
            topic = choice['topic']
            if set(pools) != {topic} or sorted(pools[topic]) != sorted(choice['diagnostic_questions']):
                raise ValueError(f'{code}: persisted question pool does not match placement')

        with serve(executable) as api:
            for code, (url, paused, choice) in pending.items():
                finished = submit(api, code, url, paused, choice, bank, 1)
                report, topic = finished['report'], choice['topic']
                if (finished['next'] is not None or report['answered'] != 2 or report['focus'] != [topic]
                        or report['topics'][topic] != 'demonstrated' or api(url) != finished):
                    raise ValueError(f'{code}: incorrect report after restart')
    print(f'R729 OK · 62 pages, 133 sections ({no_url} without URL), 1170 invalid requests rejected, '
          '195 saved pools, 195 resumptions after restart, 390 graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
