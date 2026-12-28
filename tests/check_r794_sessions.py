"""Submit and resume every grade 8–9 physics placement through the live service."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import re
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, senior_physics_readings
from check_r793_sessions import verify_item
from page_reference import has_page


def records():
    pack = read(ROOT / 'content/subjects/physics.json')
    bank = {q['id']: q for q in pack['questions'] if not q.get('preview')}
    topics, placements = {}, {}
    refs, pairs, books, grades = set(), set(), set(), Counter()
    for t in pack['topics']:
        if t['subject'] != '物理':
            raise ValueError(t['id'])
        key = t['id']
        for i, e in enumerate(t['editions']):
            grade = e.get('grade', t['grade'])
            if grade not in (8, 9):
                continue
            topics[key] = t
            indices = placements.setdefault(key, {})
            refs.add(e['reference'])
            books.add((e['name'], e['volume']))
            if not (pair := e.get('diagnostic_questions')):
                continue
            if (len(pair) != 2 or not e.get('unit') or not e.get('chapter') or not has_page(e)
                    or e.get('grade_range') or e.get('band') != '初中'
                    or any(bank[q]['topic'] != key for q in pair)
                    or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
                raise ValueError(f'{key}/{i}: invalid chapter, grade or pair')
            pairs.add(tuple(pair))
            grades[t['grade'], grade] += 1
            indices[i] = grade
    ids = {q for pair in pairs for q in pair}
    if (len(topics) != 1180 or not all(placements.values()) or len(books) != 34
            or len(refs) != 1743 or len(pairs) != 1641
            or grades != {(8, 8): 1158, (8, 9): 29, (9, 9): 587, (10, 9): 1, (11, 8): 1, (12, 8): 2}
            or Counter(bank[q]['type'] for q in ids) != {'choice': 2799, 'number': 461}
            or sum(bool(bank[q].get('figure')) for q in ids) != 17):
        raise ValueError('Unexpected physics coverage or book grades')
    return topics, placements, bank, refs


def verify_topic(api, base, topic, indices, pages):
    key = topic['id']
    detail = api('topics/' + key)
    public = detail['topic']
    expected = senior_physics_readings(topic)
    active = set(indices)
    for i, e in enumerate(topic['editions']):
        grade = e.get('grade', topic['grade'])
        if grade in (8, 9):
            expected[str(i)] = pages[e['reference']]
        if i in indices:
            continue
        # Senior selectors on a shared topic still cannot be used with a junior grade.
        other = dict(e, unit=e.get('unit', ''), chapter=e.get('chapter', ''),
                     diagnostic_questions=e.get('diagnostic_questions', []))
        choice = selection(key, grade, other)
        if grade > 9 and str(i) in expected and choice['diagnostic_questions']:
            active.add(i)
        else:
            reject(api, base, f'{key}/{i}', page=choice)
        if grade > 9 and choice['diagnostic_questions']:
            reject(api, base, f'{key}/{i}', page=dict(choice, grade=9))
    if (detail.get('physics_pages') != expected or detail['practice_pages'] != sorted(active)
            or detail['practice_sections'] or 'it_pages' in detail or 'science_pages' in detail
            or any(public[k] != topic[k] for k in ('id', 'grade', 'subject', 'editions'))):
        raise ValueError(f'{key}: incorrect page map, public placements or selectors')


def run(executable):
    topics, placements, bank, refs = records()
    pages = read(ROOT / 'content/textbooks/physics-pages.json')
    if refs != pages.keys():
        raise ValueError('Page map must cover the exact set of junior physics references')
    scans = {ref: page['scan'] for ref, page in pages.items() if page.get('scan')}
    if not scans or any(ref == image or not (ref.endswith(f"#page={pages[ref]['pdf']}")
                                             or re.search(r'/image/[1-9]\d*\.jpg$', ref))
                        or not re.fullmatch(r'https://[^/]+/.+/image/[1-9]\d*\.jpg', image)
                        for ref, image in scans.items()):
        raise ValueError('Invalid or missing platform cross-links')
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R794 初中物理按页选练')['id']
            base = f'learners/{owner}/diagnoses'
            for key, t in topics.items():
                verify_topic(api, base, t, placements[key], pages)
                for i, grade in placements[key].items():
                    e = t['editions'][i]
                    choice = selection(key, grade, e)
                    basic, transfer = choice['diagnostic_questions']
                    code = f'{key}/{i} grade {grade}'
                    # Cross-links are for reading, not substitutes for the registered URL.
                    page = pages[e['reference']]
                    for link in (page['url'], page.get('scan')):
                        if link and link != e['reference']:
                            reject(api, base, code, page=dict(choice, reference=link))
                    wrong = t['grade'] if grade != t['grade'] else 17 - grade
                    first = check_entry(api, base, code, 'page', choice, i, e, wrong)
                    sid = first['id']
                    if sid in sessions:
                        raise ValueError(f'{code}: reused a session')
                    url = base + '/' + sid
                    verify_item(code, first, bank[basic])
                    reject_answer(api, url, first, bank[transfer])
                    paused = submit(api, code, url, first, choice, bank, 0)
                    verify_item(code, paused, bank[transfer])
                    if paused['id'] != sid:
                        raise ValueError(f'{code}: unexpected session after the basic question')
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
                    raise ValueError(f'{code}: incorrect report or resume result')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if len(sessions) != 1778:
        raise ValueError('Incomplete session coverage')
    print(f'R794 physics OK · {len(topics)} topics, {len(refs)} references, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
