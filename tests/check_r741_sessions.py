"""Verify R741 graph links in both directions and grade all 114 textbook pairs across a restart."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r731_sessions import saved, workbook
from check_r737_sessions import start
from page_reference import has_page


BATCH = ROOT / 'handoff/R741'


def records():
    data = workbook(BATCH / 'Knowhow-R741-handoff.zip')
    tasks = read(BATCH / 'tasks.json')
    edges = read(BATCH / 'links.json')
    by_pair = {frozenset([e['prerequisite'], e['unlocks']]): e for e in edges}
    if len(tasks) != 114 or len(edges) != 114 or len(by_pair) != 114:
        raise ValueError('Expected 114 different edges')
    keys = {r['topic'] for r in data['rows']}
    topics, bank = {}, {}
    books = ROOT / 'content/subjects'
    for path in [ROOT / 'content/curriculum.json', books / 'math.json', *sorted(books.glob('english*.json'))]:
        pack = read(path)
        topics.update((t['id'], t) for t in pack['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in pack['questions'] if q['topic'] in keys and not q.get('preview'))
    inputs, expected, used = {}, {}, set()
    for row in data['rows']:
        code, key, index = row['id'], row['topic'], row['index']
        topic = topics[key]
        book = topic['editions'][index]
        ids = [data['solutions'][q]['bankId'] for q in row['pair']]
        default = book.get('grade', topic['grade'])
        lo, hi = book.get('grade_range', (default, default))
        token = ['page', 6, *(book[f] for f in ('name', 'volume', 'unit', 'chapter', 'reference', 'location')),
                 sorted(ids)]
        if (code in inputs or used.intersection(ids) or topic['grade'] != 6 or not lo <= 6 <= hi
                or not has_page(book) or row['token'] != token or book['diagnostic_questions'] != ids
                or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
            raise ValueError(f'{code}: invalid placement')
        used.update(ids)
        peer = tasks[code]['peer']
        edge = by_pair.pop(frozenset([key, peer]))
        cross = row['paths'][1]
        if (tasks[code]['topic'] != key or cross['key'] != peer or cross['first'] != edge['reason']
                or cross['via'] or edge['strength'] != 'helpful'):
            raise ValueError(f'{code}: incorrect direct link')
        expected[code] = (key, peer, edge, cross)
        scope = dict(subject=topic['subject'], grade=6, edition=book['name'], volume=book['volume'],
                     unit=book['chapter'], q=topic['title'])
        invalid = next(g for g in range(1, 10) if not lo <= g <= hi)
        inputs[code] = selection(key, 6, book), index, book, invalid, scope, cross['pair'][1]
    if by_pair or Counter(c[0] for c in inputs) != {'M': 96, 'E': 18} or len(used) != 228:
        raise ValueError('Incomplete selection or repeated question')
    return inputs, bank, expected


def verify_neighbors(api, code, record):
    key, peer, edge, cross = record
    for here, there in [(key, peer), (peer, key)]:
        view = api(f'topics/{here}/graph?before=1&after=1')
        nodes = {t['id']: t for t in view['nodes']}
        if (there not in nodes or edge not in view['links'] or nodes[here]['subject'] == nodes[there]['subject']
                or nodes[peer]['grade'] != cross['grade'] or nodes[peer]['title'] != cross['name']
                or nodes[peer]['subject'] != cross['subject']):
            raise ValueError(f'{code}: incomplete neighborhood at {here}')


def run(executable):
    inputs, bank, expected = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owners = {sub: api('learners', nickname='R741 ' + sub)['id'] for sub in ('M', 'E')}
            for code, (choice, *_) in inputs.items():
                verify_neighbors(api, code, expected[code])
                owner = owners[code[0]]
                paused = start(api, f'learners/{owner}/diagnoses', code, inputs, bank)
                sid = paused['id']
                if sid in sessions:
                    raise ValueError(f'{code}: repeated session ID')
                sessions[sid] = (code, owner, choice, paused, {choice['diagnostic_questions'][0]})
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
    n = len(sessions)
    print(f'R741 OK · {2*n} graph views, {n} resumptions, {2*n} graded answers, '
          f'{9*n} invalid pages and {n} out-of-order answers rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
