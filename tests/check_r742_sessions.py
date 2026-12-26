"""Check all R742 workbook links and resume real diagnoses with complete page pools."""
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
from check_r731_sessions import saved, workbook
from check_r739_sessions import reject_answer
from page_reference import has_page


BATCH = ROOT / 'handoff/R742'
GRADES = {('M', 1): 66, ('M', 2): 127, ('N', 1): 2, ('N', 2): 3, ('E', 1): 17, ('E', 2): 65}
POOLS = {2: 269, 3: 2, 4: 8, 5: 1}


def endpoints(edge):
    return frozenset((edge['prerequisite'], edge['unlocks']))


def records():
    data = workbook(BATCH / 'Knowhow-R742-handoff.zip')
    tasks = read(BATCH / 'tasks.json')
    edges = read(BATCH / 'links.json')
    new = {endpoints(e): e for e in edges}
    codes = {f'{prefix}{i:03}' for prefix, n in [('M', 193), ('N', 5), ('E', 82)] for i in range(1, n+1)}
    keys = {r['topic'] for r in data['rows']}
    if (len(data['rows']) != 280 or len(keys) != 280 or {r['id'] for r in data['rows']} != codes
            or tasks.keys() != codes or len(edges) != 203 or len(new) != 203
            or any(e['strength'] != 'helpful' for e in edges)):
        raise ValueError('Expected 280 different lessons and 203 new links')

    topics, bank = {}, {}
    books = ROOT / 'content/subjects'
    for path in [ROOT / 'content/curriculum.json', books / 'math.json', books / 'english-primary.json']:
        pack = read(path)
        topics.update((t['id'], t) for t in pack['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in pack['questions'] if q['topic'] in keys and not q.get('preview'))

    groups, seen, sizes, counts = {}, set(), Counter(), Counter()
    for row in data['rows']:
        code, key, grade = row['id'], row['topic'], row['year']
        topic, task = topics[key], tasks[code]
        subject = '英语' if code.startswith('E') else '数学'
        index = row['index']
        book = topic['editions'][index]
        default = book.get('grade', topic['grade'])
        lo, hi = book.get('grade_range', (default, default))
        pool = book['diagnostic_questions']
        pair = [data['solutions'][ref]['bankId'] for ref in row['pair']]
        # The UI sorts all IDs for matching. The server accepts the edition's original order.
        token = ['page', grade, *(book[f] for f in ('name', 'volume', 'unit', 'chapter', 'reference', 'location')),
                 sorted(pool)]
        if (not 1 <= lo <= grade <= hi <= 2 or topic['grade'] != grade or topic['subject'] != subject
                or row['subject'] != subject or row['title'] != topic['title'] or index < 0
                or not has_page(book) or row['token'] != token or len(set(pool)) != len(pool)
                or seen.intersection(pool) or any(bank[q]['topic'] != key for q in pool)
                or not set(pair) <= set(pool) or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
            raise ValueError(f'{code}: invalid page, offline pair or online question pool')
        seen.update(pool)
        counts[code[0], grade] += 1
        sizes[len(pool)] += 1
        same, cross = row['paths']
        if (task['topic'] != key or task['peer'] != cross['key'] or cross['subject'] == subject
                or same['subject'] != subject or (task['activity'], task['rubric']) != (row['activity'], row['rubric'])):
            raise ValueError(f'{code}: wrong task or review subject')
        links = []
        for path in ([cross, same] if code.startswith('N') else [cross]):
            edge = None if code.startswith('E') else new.pop(frozenset((key, path['key'])))
            if (path['via'] or not path['first'] or not 1 <= path['grade'] <= grade
                    or (edge is not None and edge['reason'] != path['first'])):
                raise ValueError(f'{code}: incorrect direct review path')
            links.append((path, edge))
        scope = dict(subject=subject, grade=grade, edition=book['name'], volume=book['volume'],
                     unit=book['chapter'], q=topic['title'])
        invalid = next(g for g in range(1, 10) if not lo <= g <= hi)
        groups[code] = (selection(key, grade, book), index, book, scope, invalid, pair, links)
    if new or counts != GRADES or sizes != POOLS or len(seen) != 581:
        raise ValueError(f'Unexpected R742 coverage: {counts}, {sizes}, {len(seen)} IDs, {len(new)} unused links')
    return groups, bank


def neighbors(api, code, choice, scope, links):
    key = choice['topic']
    for path, expected in links:
        peer = path['key']
        pair = frozenset((key, peer))
        for center in (key, peer):
            view = api(f'topics/{center}/graph?before=1&after=1')
            nodes = {t['id']: t for t in view['nodes']}
            direct = [e for e in view['links'] if endpoints(e) == pair]
            if (len(direct) != 1 or direct[0]['reason'] != path['first']
                    or (expected is not None and direct[0] != expected)):
                raise ValueError(f'{code}: incorrect direct edge at {center}')
            # English reuses existing links, including prerequisites. Check the same edge from both ends.
            expected = direct[0]
            for topic, subject, grade, title in [(key, scope['subject'], choice['grade'], scope['q']),
                                                 (peer, path['subject'], path['grade'], path['name'])]:
                node = nodes.get(topic, {})
                if (node.get('subject'), node.get('grade'), node.get('title')) != (subject, grade, title):
                    raise ValueError(f'{code}: unexpected graph node {topic} at {center}')


def start(api, base, code, groups, bank):
    choice, index, book, scope, invalid, pair, links = groups[code]
    neighbors(api, code, choice, scope, links)
    for grade in (choice['grade'], invalid):
        found = api('topics?' + urlencode(dict(scope, grade=grade)))
        hit = any(t['id'] == choice['topic'] for t in found['items'])
        if hit != (grade == choice['grade']):
            raise ValueError(f'{code}: wrong textbook search at grade {grade}')

    pool = choice['diagnostic_questions']
    other = next(p for p, *_ in groups.values() if p['reference'] != choice['reference'])
    reject(api, base, code, page=choice, scope=scope)
    reject(api, base, code, page=dict(choice, reference=other['reference']))
    reject(api, base, code, page=dict(choice, diagnostic_questions=list(reversed(pool))))
    reject(api, base, code, page=dict(choice, diagnostic_questions=[*pool[:-1], other['diagnostic_questions'][-1]]))
    if len(pool) > 2:
        reject(api, base, code, page=dict(choice, diagnostic_questions=pair))
    # check_entry rejects six more stale or conflicting selectors, including the invalid grade.
    first = check_entry(api, base, code, 'page', choice, index, book, invalid)
    sid = first['id']
    url = f'{base}/{sid}'
    if first['report']['budget'] != 2 or not first['next']:
        raise ValueError(f'{code}: missing initial question')
    reject_answer(api, url, first, bank[pair[1]])
    paused = submit(api, code, url, first, choice, bank, 0)
    if (paused['id'] != sid or not paused['next'] or paused['next']['id'] not in pool
            or not bank[paused['next']['id']].get('transfer')):
        raise ValueError(f'{code}: missing transfer from selected page')
    return sid, paused, {first['next']['id']}


def run(executable):
    groups, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owners = {(s, g): api('learners', nickname=f'R742 {g} 年级{s}')['id']
                      for s in ('数学', '英语') for g in (1, 2)}
            if len(set(owners.values())) != 4:
                raise ValueError('Grade or subject profiles collided')
            for code, (choice, _, _, scope, *_) in groups.items():
                owner = owners[scope['subject'], choice['grade']]
                sid, paused, answers = start(api, f'learners/{owner}/diagnoses', code, groups, bank)
                if sid in sessions:
                    raise ValueError(f'{code}: repeated diagnosis ID')
                sessions[sid] = (code, owner, choice, paused, answers)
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
    views = 2 * sum(len(args[-1]) for args in groups.values())
    print(f'R742 OK · {views} graph views, {n} resumptions, {2*n} graded answers, 581 saved pool IDs, '
          f'{10*n + n - POOLS[2]} invalid selections and {n} out-of-order answers rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
