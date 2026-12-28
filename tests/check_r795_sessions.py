"""Exercise chemistry and shared science/physics page entries against a real service."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch

from check_r689_sessions import serve
from verified_spans import span_choices
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from check_r739_sessions import reject_answer, senior_book_readings
from check_r793_sessions import verify_item
from page_reference import has_page

FIELDS = {'化学': 'chemistry_pages', '科学': 'primary_pages', '物理': 'physics_pages'}
BOOKS = ROOT / 'content/textbooks'


def records():
    core = read(BOOKS / 'core-pages.json')
    physics = read(BOOKS / 'physics-pages.json')
    if any(physics[ref] != core['physics'][ref] for ref in physics.keys() & core['physics'].keys()):
        raise ValueError('Different pages for one physics reference')
    indexes = {'化学': read(BOOKS / 'chemistry-pages.json'), '科学': core['science'], '物理': core['physics']}
    topics, placements, pages, bank = {}, {}, {}, {}
    counts, queries, four, refs = Counter(), set(), [], {s: set() for s in FIELDS}
    for name in ('curriculum', 'subjects/chemistry', 'subjects/science'):
        data = read(ROOT / 'content' / (name + '.json'))
        # Three shared science questions are stored in the separate subject bank.
        for t in data['topics'] if name != 'subjects/science' else ():
            key, subject = t['id'], t['subject']
            if subject not in FIELDS:
                continue
            for i, e in enumerate(t['editions']):
                grade = e.get('grade', t['grade'])
                if grade > 9:
                    continue
                topics[key] = t
                indices = placements.setdefault(key, {})
                expected = pages.setdefault(key, {})
                ref = e['reference']
                if ref in indexes[subject]:
                    expected[str(i)] = indexes[subject][ref]
                    refs[subject].add(ref)
                if not (ids := e.get('diagnostic_questions')):
                    continue
                if (str(i) not in expected or len(ids) not in (2, 4) or len(set(ids)) != len(ids)
                        or not e.get('unit') or not e.get('chapter') or e.get('grade_range')):
                    raise ValueError(f'{key}/{i}: incomplete page selection')
                if not has_page(e):
                    if subject != '科学' or not ref.startswith('https://basic.smartedu.cn/'):
                        raise ValueError(f'{key}/{i}: not a verified page')
                    queries.add(ref.rsplit('&page=', 1)[-1])
                if len(ids) == 4:
                    four.append(subject)
                counts[subject, name == 'curriculum'] += 1
                indices[i] = grade
        for q in data['questions']:
            if q['topic'] in topics and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(f"Duplicate bank ID {q['id']}")
                bank[q['id']] = q
    if (refs['化学'] != indexes['化学'].keys() or refs['科学'] != core['science'].keys()
            or refs['物理'] != core['physics'].keys()
            or counts != {('化学', False): 1380, ('化学', True): 12,
                          ('物理', True): 30, ('科学', True): 11}
            or queries != {'6', '56'} or four != ['化学'] * 14 or len(topics) != 802):
        raise ValueError(f'Unexpected book coverage {counts}, {queries}, {len(four)}, {len(topics)}')
    for key, indices in placements.items():
        for i in indices:
            ids = topics[key]['editions'][i]['diagnostic_questions']
            if (any(bank[q]['topic'] != key for q in ids)
                    or Counter(bool(bank[q].get('transfer')) for q in ids)
                    != {False: len(ids) // 2, True: len(ids) // 2}):
                raise ValueError(f'{key}/{i}: mixed topic or unbalanced question pool')
    return topics, placements, bank, pages


def verify_shared_aliases(api, base):
    """A subject-bank topic may cite a shared page without inheriting its review."""
    core = read(BOOKS / 'core-pages.json')['science']
    aliases = paired = 0
    for topic in read(ROOT / 'content/subjects/science.json')['topics']:
        entries = [(i, e) for i, e in enumerate(topic['editions']) if e.get('reference') in core]
        if not entries:
            continue
        key = topic['id']
        detail = api('topics/' + key)
        direct = span_choices(topic, detail)
        if 'primary_pages' in detail:
            raise ValueError(f'{key}: shared science notes leaked into another topic')
        for i, e in entries:
            aliases += 1
            if (i in detail['practice_pages']) != (i in direct) or i in detail['practice_sections']:
                raise ValueError(f'{key}/{i}: unverified shared-page selector')
            if e.get('diagnostic_questions'):
                paired += 1
                choice = selection(key, e.get('grade', topic['grade']), e)
                # A separately verified PDF task is now eligible. It must still
                # reject reordered IDs, and no task inherits the shared notes.
                if i in direct:
                    choice = dict(choice, diagnostic_questions=choice['diagnostic_questions'][::-1])
                reject(api, base, f'{key}/{i}', page=choice)
    if (aliases, paired) != (9, 5):
        raise ValueError(f'Unexpected shared science references {aliases}, {paired}')


def verify_topic(api, base, t, indices, expected):
    key, subject = t['id'], t['subject']
    detail = api('topics/' + key)
    senior = senior_book_readings(t)
    expected = {**expected, **senior}
    active = set(indices) | span_choices(t, detail) | {int(i) for i in senior if t['editions'][int(i)].get('diagnostic_questions')}
    if (detail.get(FIELDS[subject], {}) != expected
            or any(k in detail for k in (*FIELDS.values(), 'it_pages', 'science_pages')
                   if k != FIELDS[subject])
            or any(detail['topic'][k] != t[k] for k in ('id', 'grade', 'subject', 'editions'))
            or detail['practice_pages'] != sorted(active) or detail['practice_sections']):
        raise ValueError(f'{key}: wrong public edition, page map, or practice eligibility')
    for i, e in enumerate(t['editions']):
        if i in indices:
            continue
        grade = e.get('grade', t['grade'])
        other = dict(e, unit=e.get('unit', ''), chapter=e.get('chapter', ''),
                     diagnostic_questions=e.get('diagnostic_questions', []))
        choice = selection(key, grade, other)
        if i not in active:
            reject(api, base, f'{key}/{i}', page=choice)
        if grade > 9 and choice['diagnostic_questions']:
            reject(api, base, f'{key}/{i}', page=dict(choice, grade=9))


def drawn(code, session, choice, bank, transfer):
    # Four-question editions draw one of each type. The saved pool still has all four.
    item = session['next']
    if not item or item['id'] not in choice['diagnostic_questions']:
        raise ValueError(f'{code}: drawn question outside selected edition')
    q = bank[item['id']]
    if bool(q.get('transfer')) != transfer:
        raise ValueError(f'{code}: wrong difficulty')
    verify_item(code, session, q)
    return item['id']


def run(executable):
    topics, placements, bank, pages = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R795 按教材原页选练')['id']
            base = f'learners/{owner}/diagnoses'
            verify_shared_aliases(api, base)
            for key, topic in topics.items():
                verify_topic(api, base, topic, placements[key], pages[key])
                for i, grade in placements[key].items():
                    entry = topic['editions'][i]
                    code = f'{key}/{i} grade {grade}'
                    choice = selection(key, grade, entry)
                    page = pages[key][str(i)]
                    for link in (page['url'], page.get('scan')):
                        if link and link != entry['reference']:
                            reject(api, base, code, page=dict(choice, reference=link))
                    ids = choice['diagnostic_questions']
                    if len(ids) == 4:
                        reject(api, base, code, page=dict(choice, diagnostic_questions=ids[:2]))
                    wrong = topic['grade'] if grade != topic['grade'] else (8 if grade == 9 else 9)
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
    if len(sessions) != 1433:
        raise ValueError('Not all placements were exercised')
    print(f'R795 OK · {len(topics)} topics · 1392 chemistry, 30 physics, 11 science · '
          f'{len(sessions)} resumed sessions · {2 * len(sessions)} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
