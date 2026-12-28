"""Exercise grade 6–8 geography pages, including shared and senior-topic entries."""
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
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, senior_book_readings
from check_r793_sessions import verify_item
from page_reference import has_page
from verified_spans import span_choices


def records():
    pages = read(ROOT / 'content/textbooks/geography-pages.json')
    topics, placements, bank = {}, {}, {}
    refs, pairs, grades = set(), set(), Counter()
    counts = Counter()
    for name in ('curriculum', 'subjects/geography'):
        data = read(ROOT / 'content' / (name + '.json'))
        for t in data['topics']:
            if t['subject'] != '地理':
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
                refs.add(ref)
                if not (e.get('unit') and e.get('chapter') and has_page(e)) or e.get('grade_range'):
                    raise ValueError(f'{key}/{i}: missing single-grade chapter or page')
                pair = e.get('diagnostic_questions')
                counts[name, bool(pair)] += 1
                if not pair:
                    continue
                if len(pair) != 2 or e.get('band') != '初中':
                    raise ValueError(f'{key}/{i}: wrong grade band or question count')
                pairs.add(tuple(pair))
                grades[t['grade'], grade] += 1
                indices[i] = grade
        for q in data['questions']:
            if q['topic'] in topics and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(f"Duplicate question ID {q['id']}")
                bank[q['id']] = q

    if (len(topics) != 1253 or not all(placements.values()) or refs != pages.keys()
            or len(refs) != 1671 or len(pairs) != 1595
            or counts != {('curriculum', True): 6, ('curriculum', False): 3,
                          ('subjects/geography', True): 1648, ('subjects/geography', False): 167}
            or grades != {(7, 6): 92, (7, 7): 777, (7, 8): 10, (8, 7): 34,
                          (8, 8): 738, (10, 7): 1, (12, 7): 2}):
        raise ValueError(f'Wrong geography coverage or grades: {counts}, {grades}')
    ids = {qid for pair in pairs for qid in pair}
    if (Counter(bank[q]['type'] for q in ids) != {'choice': 2995, 'number': 191}
            or sum(bool(bank[q].get('figure')) for q in ids) != 52):
        raise ValueError('Unexpected question types or figures')
    for key, indices in placements.items():
        for i in indices:
            pair = topics[key]['editions'][i]['diagnostic_questions']
            if (any(bank[q]['topic'] != key for q in pair)
                    or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
                raise ValueError(f'{key}/{i}: bad topic or wrong order')
    return topics, placements, bank, pages


def verify_topic(api, base, topic, indices, pages):
    key = topic['id']
    detail = api('topics/' + key)
    expected = senior_book_readings(topic)
    active = set(indices) | {int(i) for i in expected if topic['editions'][int(i)].get('diagnostic_questions')}
    active.update(span_choices(topic, detail))
    sample = topic['editions'][next(iter(indices))]['diagnostic_questions']
    for i, e in enumerate(topic['editions']):
        grade = e.get('grade', topic['grade'])
        if grade in (6, 7, 8):
            expected[str(i)] = pages[e['reference']]
        if i in indices:
            continue
        # Neither a reading-only source nor a senior book can borrow a junior pair.
        code = f'{key}/{i}'
        choice = selection(key, grade, dict(e, diagnostic_questions=e.get('diagnostic_questions', [])))
        if i not in active:
            reject(api, base, code, page=choice)
        if not choice['diagnostic_questions']:
            reject(api, base, code, page=dict(choice, diagnostic_questions=sample))
        if grade > 9:
            reject(api, base, code, page=dict(choice, grade=7))
    if (detail.get('geography_pages') != expected or detail['practice_pages'] != sorted(active)
            or detail['practice_sections'] or any(field in detail for field in (
                'it_pages', 'primary_pages', 'science_pages', 'physics_pages', 'chemistry_pages'))
            or any(detail['topic'][k] != topic[k] for k in ('id', 'grade', 'subject', 'editions'))):
        raise ValueError(f'{key}: wrong public page map, editions or practice selector')


def run(executable):
    topics, placements, bank, pages = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R796 初中地理按页选练')['id']
            base = f'learners/{owner}/diagnoses'
            for key, topic in topics.items():
                verify_topic(api, base, topic, placements[key], pages)
                for i, grade in placements[key].items():
                    e = topic['editions'][i]
                    code = f'{key}/{i} grade {grade}'
                    choice = selection(key, grade, e)
                    basic, transfer = choice['diagnostic_questions']
                    page = pages[e['reference']]
                    for link in (page['url'], page.get('scan'), e.get('reader')):
                        if link and link != e['reference']:
                            reject(api, base, code, page=dict(choice, reference=link))
                    wrong = topic['grade'] if grade != topic['grade'] else (8 if grade == 7 else 7)
                    first = check_entry(api, base, code, 'page', choice, i, e, wrong)
                    sid = first['id']
                    if sid in sessions:
                        raise ValueError(f'{code}: reused session')
                    url = base + '/' + sid
                    verify_item(code, first, bank[basic])
                    reject_answer(api, url, first, bank[transfer])
                    paused = submit(api, code, url, first, choice, bank, 0)
                    verify_item(code, paused, bank[transfer])
                    if paused['id'] != sid:
                        raise ValueError(f'{code}: unexpected diagnosis after the first answer')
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
    if len(sessions) != 1654:
        raise ValueError('Incomplete geography practice coverage')
    print(f'R796 geography OK · {len(topics)} topics, {len(pages)} references, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
