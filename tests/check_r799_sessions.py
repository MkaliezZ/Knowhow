"""Replay both senior physics registers, including mixed junior/senior topics."""
import argparse
from collections import Counter, defaultdict
from contextlib import closing, nullcontext
import json
from pathlib import Path
import re
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.parse import urlsplit

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, senior_physics_pages
from check_r793_sessions import verify_item
from page_reference import has_page


def records():
    topics, placements, bank = {}, {}, {}
    refs, pairs, books, shared = set(), set(), set(), set()
    counts, grades, external = Counter(), Counter(), Counter()
    chapters = defaultdict(dict)
    for name in ('curriculum', 'subjects/physics'):
        data = read(ROOT / 'content' / (name + '.json'))
        for t in data['topics']:
            if t['subject'] != '物理':
                continue
            key = t['id']
            for i, e in enumerate(t['editions']):
                grade = e.get('grade', t['grade'])
                if grade < 10:
                    continue
                if (topics.setdefault(key, t) is not t or grade > 12 or e.get('grade_range')
                        or not e.get('unit') or not e.get('chapter')):
                    raise ValueError(f'{key}/{i}: incorrect grade, book, or duplicate topic')
                indices = placements.setdefault(key, {})
                ref = e['reference']
                ids = tuple(e.get('diagnostic_questions', ()))
                host = urlsplit(ref).hostname
                if host != 'jks-ai.bdfz.net' and not host.endswith('.ykt.cbern.com.cn'):
                    # External reports and standards retain their chapter route, even for PDFs.
                    external[len(ids), has_page(e)] += 1
                    chapters[grade, e['name'], e['volume'], e['chapter']].setdefault(key, set()).update(ids)
                    continue
                if not has_page(e):
                    raise ValueError(f'{key}/{i}: not a fixed page')
                refs.add(ref)
                books.add((e['name'], e['volume']))
                counts[name, len(ids)] += 1
                if not ids:
                    continue
                if e.get('band') != '高中':
                    raise ValueError(f'{key}/{i}: incorrect grade band')
                grades[t['grade'], grade] += 1
                pairs.add(ids)
                indices[i] = grade
        for q in data['questions']:
            if q['topic'] in topics and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(f"Duplicate physics question {q['id']}")
                bank[q['id']] = q

    for key, t in topics.items():
        if any(e.get('grade', t['grade']) < 10 for e in t['editions']):
            shared.add(key)
        for i in placements[key]:
            ids = t['editions'][i]['diagnostic_questions']
            if (any(bank[q]['topic'] != key for q in ids)
                    or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
                raise ValueError(f'{key}/{i}: mixed topic or wrong question order')
    if (len(topics) != 1307 or sum(map(bool, placements.values())) != 1301 or len(shared) != 76
            or len(books) != 41 or len(refs) != 1838 or len(pairs) != 1734
            or counts != {('curriculum', 2): 8, ('curriculum', 0): 3,
                          ('subjects/physics', 2): 1782, ('subjects/physics', 0): 630}
            or grades != {(8, 10): 43, (8, 11): 5, (8, 12): 2, (9, 11): 35, (9, 12): 21,
                          (10, 10): 824, (10, 11): 18, (10, 12): 1, (11, 11): 494,
                          (11, 12): 16, (12, 10): 19, (12, 11): 16, (12, 12): 296}):
        raise ValueError(f'Wrong senior physics coverage: {counts}, {grades}')
    ids = {qid for pair in pairs for qid in pair}
    if (Counter(bank[q]['type'] for q in ids) != {'choice': 2765, 'number': 632}
            or sum(bool(bank[q].get('figure')) for q in ids) != 95):
        raise ValueError('Unexpected question types or figures')
    routes = {scope: pools for scope, pools in chapters.items() if any(pools.values())}
    if (external != {(2, True): 124, (2, False): 5, (0, True): 87, (0, False): 8}
            or len(routes) != 123 or sum(sum(map(bool, g.values())) for g in routes.values()) != 129):
        raise ValueError(f'Wrong external chapter coverage: {external}')
    return topics, placements, bank, refs, routes


def verify_topic(api, base, topic, indices, junior, senior):
    key = topic['id']
    detail = api('topics/' + key)
    expected, active = {}, []
    for i, e in enumerate(topic['editions']):
        grade = e.get('grade', topic['grade'])
        ref = e['reference']
        page = (senior if grade >= 10 else junior).get(ref)
        if page:
            expected[str(i)] = page
        if page and e.get('diagnostic_questions'):
            active.append(i)
            if grade >= 10 and i not in indices:
                raise ValueError(f'{key}/{i}: extra senior practice entry')
        elif grade >= 10:
            choice = selection(key, grade, dict(e, diagnostic_questions=e.get('diagnostic_questions', [])))
            reject(api, base, key, page=choice)
            reject(api, base, key, section=choice)
            if page:
                # A companion may share the image, but its selector belongs to another chapter.
                other = next(topic['editions'][j] for j, g in indices.items() if g == grade
                             and all(topic['editions'][j][f] == e[f] for f in ('name', 'volume')))
                reject(api, base, key, page=dict(choice, diagnostic_questions=other['diagnostic_questions']))
    if (detail.get('physics_pages', {}) != expected or detail['practice_pages'] != active
            or detail['practice_sections'] or any(k in detail for k in (
                'it_pages', 'science_pages', 'primary_pages', 'chemistry_pages', 'geography_pages', 'biology_pages'))
            or any(detail['topic'][k] != topic[k] for k in ('id', 'grade', 'subject', 'editions'))):
        raise ValueError(f'{key}: changed selectors, public editions, or page metadata')


def verify_external(api, base, routes, directory):
    with closing(sqlite3.connect((Path(directory) / 'qa.sqlite').as_uri() + '?mode=ro', uri=True)) as db:
        for (grade, name, volume, chapter), groups in routes.items():
            scope = dict(subject='物理', grade=grade, edition=name, volume=volume, unit=chapter)
            first = api(base, scope=scope, budget=2)
            raw, = db.execute('SELECT body FROM diagnosis WHERE id = ?', (first['id'],)).fetchone()
            # A chapter can include an additional, unpaired topic alongside paired topics.
            paired = {key: sorted(pool) for key, pool in groups.items() if pool}
            if (set(first['report']['focus']) != groups.keys()
                    or json.loads(raw)['chapter_questions'] != paired
                    or (first['next']['topic'] in paired and first['next']['id'] not in paired[first['next']['topic']])):
                raise ValueError(f'{scope}: external chapter selection changed')


def run(executable):
    topics, placements, bank, refs, routes = records()
    senior = senior_physics_pages()
    junior = read(ROOT / 'content/textbooks/physics-pages.json')
    junior.update(read(ROOT / 'content/textbooks/core-pages.json')['physics'])
    if refs != senior.keys() or refs.intersection(junior):
        raise ValueError('Expected only the registered senior textbook references')
    for ref, page in senior.items():
        if (page['printed'] <= 0 or bool(page['pdf']) != bool(page['url'])
                or (page['pdf'] and not page['url'].endswith(f"#page={page['pdf']}"))
                or ('#page=' in ref and page['url'] != ref)
                or (page.get('scan') and not re.search(r'/image/[1-9]\d*\.jpg$', page['scan']))):
            raise ValueError(f'{ref}: invalid registration, scan or PDF link')
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R799 高中物理按页选练')['id']
            base = f'learners/{owner}/diagnoses'
            for key, topic in topics.items():
                verify_topic(api, base, topic, placements[key], junior, senior)
                for i, grade in placements[key].items():
                    e = topic['editions'][i]
                    code = f'{key}/{i} grade {grade}'
                    choice = selection(key, grade, e)
                    basic, transfer = choice['diagnostic_questions']
                    page = senior[e['reference']]
                    for link in {page.get('url'), page.get('scan'), e.get('reader')} - {None, e['reference']}:
                        reject(api, base, code, page=dict(choice, reference=link))
                    wrong = topic['grade'] if topic['grade'] != grade else 9
                    first = check_entry(api, base, code, 'page', choice, i, e, wrong)
                    if grade == 12:
                        reject(api, base, code, page=dict(choice, grade=13))
                    sid = first['id']
                    if sid in sessions:
                        raise ValueError(f'{code}: reused a session')
                    url = base + '/' + sid
                    verify_item(code, first, bank[basic])
                    reject_answer(api, url, first, bank[transfer])
                    paused = submit(api, code, url, first, choice, bank, 0)
                    verify_item(code, paused, bank[transfer])
                    if paused['id'] != sid:
                        raise ValueError(f'{code}: switched session')
                    sessions[sid] = code, owner, choice, paused, {basic}
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, learner, choice, paused, answers) in sessions.items():
                url = f'learners/{learner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect report after restart')
                answers.add(paused['next']['id'])
            saved(directory, sessions)
            verify_external(api, base, routes, directory)
    if len(sessions) != 1790:
        raise ValueError('Incomplete senior physics coverage')
    print(f'R799 physics OK · {len(refs)} references, {len(routes)} external chapters, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
