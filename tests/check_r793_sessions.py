"""Exercise every information technology page at each registered book grade."""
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
from check_r739_sessions import reject_answer
from page_reference import has_page


def records():
    topics, bank = {}, {}
    for stem in ('information-technology', 'information-technology-senior'):
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics.update((t['id'], t) for t in pack['topics'])
        bank.update((q['id'], q) for q in pack['questions'] if not q.get('preview'))
    pages, pairs, rejected, grades = {}, set(), Counter(), Counter()
    for key, topic in topics.items():
        pages[key] = {}
        if topic['subject'] != '信息科技':
            raise ValueError(f'{key}: unexpected subject')
        for index, book in enumerate(topic['editions']):
            pair = book.get('diagnostic_questions', [])
            if not pair:
                rejected['unpaired'] += 1
                continue
            if not has_page(book):
                rejected[book['name']] += 1
                continue
            if (not book.get('unit') or not book.get('chapter') or len(pair) != 2
                    or any(bank[q]['topic'] != key for q in pair)
                    or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
                raise ValueError(f'{key}/{index}: missing chapter or wrong pair')
            grade = book.get('grade', topic['grade'])
            lo, hi = book.get('grade_range', (grade, grade))
            pages[key][index] = range(lo, hi + 1)
            grades.update(pages[key][index])
            pairs.add(tuple(pair))
    if (len(topics) != 371 or not all(pages.values()) or sum(map(len, pages.values())) != 872
            or len(pairs) != 533 or rejected != {'unpaired': 626, '沪科教版普通高中信息技术': 10,
                                                  'Runestone Academy 高中计算机科学补充读本': 5}
            or grades != dict(enumerate((22, 16, 74, 68, 69, 91, 84, 76, 136, 54, 168, 15), 1))
            or [list(g) for indices in pages.values() for g in indices.values() if len(g) != 1] != [[10, 11]]):
        raise ValueError('Unexpected IT pages, pairs, exclusions or book grades')
    return topics, pages, bank


def verify_topic(api, base, topic, indices, images, contents):
    key = topic['id']
    detail = api('topics/' + key)
    public = detail['topic']
    expected = {}
    for index, record in enumerate(topic['editions']):
        ref = record.get('reference')
        reading = contents.get(key, {}).get(str(index))
        if reading:
            if reading['reference'] != ref or index in indices:
                raise ValueError(f'{key}/{index}: wrong catalogue reference')
            expected[str(index)] = {k: v for k, v in reading.items() if k != 'reference'}
        elif ref in images:
            expected[str(index)] = images[ref]
    if detail.get('it_pages', {}) != expected:
        raise ValueError(f'{key}: incorrect original page links or notes')
    if (public['id'] != key or public['subject'] != topic['subject'] or public['grade'] != topic['grade']
            or public['editions'] != topic['editions'] or detail['practice_pages'] != list(indices)
            or detail['practice_sections'] or 'science_pages' in detail):
        raise ValueError(f'{key}: incorrect public placements or selectors')
    for index, book in enumerate(topic['editions']):
        if index in indices:
            continue
        # A matching chapter or a fixed image alone cannot create a selector.
        grade = book.get('grade', topic['grade'])
        choice = selection(key, grade, dict(book, diagnostic_questions=book.get('diagnostic_questions', [])))
        reject(api, base, f'{key}/{index}', page=choice)
        if choice['diagnostic_questions']:
            reject(api, base, f'{key}/{index}', section=choice)


def verify_item(code, session, question):
    item = session['next']
    if (not item or item['id'] != question['id'] or item.get('figure') != question.get('figure')
            or any(k in item for k in ('correct', 'value', 'feedback'))):
        raise ValueError(f'{code}: wrong question, figure or exposed answer')


def run(executable):
    topics, pages, bank = records()
    images = read(ROOT / 'content/textbooks/it-pages.json')
    contents = read(ROOT / 'content/textbooks/it-contents.json')
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R793 信息科技逐页选练')['id']
            base = f'learners/{owner}/diagnoses'
            for key, topic in topics.items():
                verify_topic(api, base, topic, pages[key], images, contents)
                for index, levels in pages[key].items():
                    book = topic['editions'][index]
                    basic, transfer = book['diagnostic_questions']
                    wrong = levels.start - 1 if levels.start > 1 else levels.stop
                    for grade in levels:
                        choice = selection(key, grade, book)
                        code = f'{key}/{index} grade {grade}'
                        first = check_entry(api, base, code, 'page', choice, index, book, wrong)
                        sid = first['id']
                        if sid in sessions:
                            raise ValueError(f'{code}: duplicate session')
                        url = base + '/' + sid
                        verify_item(code, first, bank[basic])
                        reject_answer(api, url, first, bank[transfer])
                        paused = submit(api, code, url, first, choice, bank, 0)
                        verify_item(code, paused, bank[transfer])
                        if paused['id'] != sid:
                            raise ValueError(f'{code}: session changed after basic question')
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
                    raise ValueError(f'{code}: wrong report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if len(sessions) != 873:
        raise ValueError('Incomplete grade coverage')
    print(f'R793 OK · {len(topics)} IT topics, 872 pages, 533 distinct pairs, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} graded answers, '
          '15 unpaginated and 626 unpaired entries excluded')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
