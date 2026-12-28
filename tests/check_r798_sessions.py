"""Exercise all junior biology pages and keep external readings on their chapter route."""
import argparse
from collections import Counter
from contextlib import closing, nullcontext
import json
from pathlib import Path
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.parse import urlsplit

from check_r689_sessions import serve
from verified_spans import span_choices
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, senior_book_readings
from check_r795_sessions import drawn
from page_reference import has_page


def records():
    pages = read(ROOT / 'content/textbooks/biology-pages.json')
    topics, placements, bank, chapters = {}, {}, {}, {}
    counts, grades, external = Counter(), Counter(), Counter()
    refs, pools, introductions = set(), set(), set()
    for name in ('curriculum', 'subjects/biology'):
        data = read(ROOT / 'content' / (name + '.json'))
        for t in data['topics']:
            if t['subject'] != '生物':
                continue
            key = t['id']
            for i, e in enumerate(t['editions']):
                grade = e.get('grade', t['grade'])
                if grade not in (6, 7, 8):
                    continue
                if topics.setdefault(key, t) is not t:
                    raise ValueError(f'{key}: duplicate topic')
                indices = placements.setdefault(key, {})
                ref = e['reference']
                host = urlsplit(ref).hostname
                ids = tuple(e.get('diagnostic_questions', ()))
                if not (e.get('unit') and e.get('chapter')) or e.get('grade_range'):
                    raise ValueError(f'{key}/{i}: missing chapter or ambiguous grade')
                # An outside source may have a PDF page and still not be a schoolbook.
                if host != 'jks-ai.bdfz.net' and not host.endswith('.ykt.cbern.com.cn'):
                    external[len(ids), has_page(e)] += 1
                    if ids:
                        scope = grade, e['name'], e['volume'], e['chapter']
                        chapters.setdefault(scope, {})[key] = sorted(ids)
                    continue
                refs.add(ref)
                page = pages[ref]
                if not has_page(e) or (ref.startswith('https://jks-ai.bdfz.net/') and page['url'] != ref):
                    raise ValueError(f'{key}/{i}: incorrect schoolbook reference')
                if page['printed'] == 0:
                    if '目录后导问，未印页码' not in page.get('note', '') or '目录后导问' not in e['location']:
                        raise ValueError(f'{key}/{i}: missing unnumbered introduction note')
                    introductions.add((e['volume'], page['pdf']))
                counts[name, len(ids)] += 1
                if not ids:
                    continue
                if e.get('band') != '初中' or len(set(ids)) != len(ids):
                    raise ValueError(f'{key}/{i}: wrong grade band or duplicated question')
                pools.add(ids)
                grades[t['grade'], grade] += 1
                indices[i] = grade
        for q in data['questions']:
            if q['topic'] in topics and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(f"Duplicate question ID {q['id']}")
                bank[q['id']] = q

    if (len(topics) != 1250 or not all(placements.values()) or refs != pages.keys()
            or len(refs) != 1787 or len(pools) != 1640
            or counts != {('curriculum', 2): 6, ('curriculum', 0): 3,
                          ('subjects/biology', 2): 1763, ('subjects/biology', 4): 37,
                          ('subjects/biology', 0): 257}
            or grades != {(7, 6): 81, (7, 7): 1035, (7, 8): 94,
                          (8, 6): 3, (8, 7): 10, (8, 8): 581, (11, 7): 2}
            or introductions != {('七年级上册', 9), ('七年级下册', 5), ('八年级下册', 5)}):
        raise ValueError(f'Wrong biology coverage, grades or introductions: {counts}, {grades}, {introductions}')
    if (external != {(2, True): 17, (2, False): 1, (0, True): 6, (0, False): 7}
            or len(chapters) != 17 or sum(map(len, chapters.values())) != 18):
        raise ValueError(f'Wrong external reading coverage: {external}')
    ids = {qid for pool in pools for qid in pool}
    if (Counter(bank[q]['type'] for q in ids) != {'choice': 3231, 'number': 102}
            or sum(bool(bank[q].get('figure')) for q in ids) != 25):
        raise ValueError('Unexpected question types or figures')
    for key, indices in placements.items():
        for i in indices:
            pool = topics[key]['editions'][i]['diagnostic_questions']
            if (any(bank[q]['topic'] != key for q in pool)
                    or [bool(bank[q].get('transfer')) for q in pool] != [False, True] * (len(pool) // 2)):
                raise ValueError(f'{key}/{i}: bad topic or wrong pair order')
    return topics, placements, bank, pages, chapters


def verify_topic(api, base, topic, indices, pages):
    key = topic['id']
    detail = api('topics/' + key)
    expected = senior_book_readings(topic)
    active = set(indices) | span_choices(topic, detail) | {int(i) for i in expected if topic['editions'][int(i)].get('diagnostic_questions')}
    valid = [selection(key, grade, topic['editions'][i]) for i, grade in indices.items()]
    aliases = 0
    for i, e in enumerate(topic['editions']):
        grade = e.get('grade', topic['grade'])
        if grade in (6, 7, 8) and e['reference'] in pages:
            expected[str(i)] = pages[e['reference']]
        if i in indices:
            continue
        code = f'{key}/{i}'
        choice = selection(key, grade, dict(e, diagnostic_questions=e.get('diagnostic_questions', [])))
        if i not in active:
            reject(api, base, code, page=choice)
        if not choice['diagnostic_questions']:
            forged = dict(choice, diagnostic_questions=valid[0]['diagnostic_questions'])
            # A read-only citation can share every other field with a paired
            # edition. That exact request is exercised in the positive loop.
            if forged in valid:
                aliases += 1
                forged = dict(forged, diagnostic_questions=forged['diagnostic_questions'][::-1])
            if forged in valid:
                raise ValueError(f'{code}: ambiguous negative test')
            reject(api, base, code, page=forged)
        if grade > 9:
            reject(api, base, code, page=dict(choice, grade=7))
    if (detail.get('biology_pages') != expected or detail['practice_pages'] != sorted(active)
            or detail['practice_sections'] or any(field in detail for field in (
                'it_pages', 'primary_pages', 'science_pages', 'physics_pages', 'chemistry_pages',
                'geography_pages'))
            or any(detail['topic'][k] != topic[k] for k in ('id', 'grade', 'subject', 'editions'))):
        raise ValueError(f'{key}: wrong public page map, editions or practice selector')
    return aliases


def verify_external(api, base, chapters, directory):
    # Two topics share one chapter. Verify both saved pools, even the one not drawn.
    db = Path(directory) / 'qa.sqlite'
    with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as conn:
        for (grade, name, volume, unit), pools in chapters.items():
            scope = dict(subject='生物', grade=grade, edition=name, volume=volume, unit=unit)
            session = api(base, scope=scope, budget=2)
            item = session['next']
            raw, = conn.execute('SELECT body FROM diagnosis WHERE id = ?', (session['id'],)).fetchone()
            if (set(session['report']['focus']) != pools.keys() or not item
                    or item['id'] not in pools[item['topic']] or json.loads(raw)['chapter_questions'] != pools):
                raise ValueError(f'{scope}: external reading no longer selects its own questions')


def run(executable):
    topics, placements, bank, pages, chapters = records()
    sessions, aliases = {}, 0
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R798 初中生物学按页选练')['id']
            base = f'learners/{owner}/diagnoses'
            for key, topic in topics.items():
                aliases += verify_topic(api, base, topic, placements[key], pages)
                for i, grade in placements[key].items():
                    entry = topic['editions'][i]
                    code = f'{key}/{i} grade {grade}'
                    choice = selection(key, grade, entry)
                    page = pages[entry['reference']]
                    for link in (page['url'], page.get('scan'), entry.get('reader')):
                        if link and link != entry['reference']:
                            reject(api, base, code, page=dict(choice, reference=link))
                    ids = choice['diagnostic_questions']
                    if len(ids) == 4:
                        reject(api, base, code, page=dict(choice, diagnostic_questions=ids[:2]))
                    wrong = topic['grade'] if grade != topic['grade'] else (8 if grade == 7 else 7)
                    first = check_entry(api, base, code, 'page', choice, i, entry, wrong)
                    sid = first['id']
                    if sid in sessions:
                        raise ValueError(f'{code}: reused session')
                    url = base + '/' + sid
                    basic = drawn(code, first, choice, bank, False)
                    reject_answer(api, url, first, next(bank[q] for q in ids if bank[q].get('transfer')))
                    paused = submit(api, code, url, first, choice, bank, 0)
                    drawn(code, paused, choice, bank, True)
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
            verify_external(api, base, chapters, directory)
    if (len(sessions), aliases) != (1806, 3):
        raise ValueError(f'Unexpected placement or shared-selector total: {len(sessions)}, {aliases}')
    print(f'R798 biology OK · {len(topics)} topics · {len(pages)} references · 18 external readings · '
          f'{len(sessions)} resumed sessions · {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
