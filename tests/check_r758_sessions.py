"""Exercise R758's four geography pairs and inspect all 15 science references via HTTP."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r718_sessions import exclude
from check_r728_sessions import submit
from check_r729_sessions import reject
from check_r731_sessions import saved
from check_r740_sessions import start
from check_r745_sessions import CURRENT_GAPS, check_coverage
from r761_placements import before_r761, before_r789
from test_r758_geography import DIAOYU, NANSHA, SECTION, STANDARD, WHITE_PAPER


BATCH = ROOT / 'handoff/R758'
SCIENCE = {f'V{i}' for i in (180, 181, 182, 183, 186, 187, 188, 189, 191, 194, 195, 199, 200, 201, 204)}
DRILLING = 'geography.deep-sea-observation-platforms-scale-sampling-and-evidence'
DRILLING_PAIR = [DRILLING + '.r758-drilling-' + mode for mode in ('basic', 'transfer')]


def records():
    rows = read(BATCH / 'science.json')
    if len(rows) != 15 or {r['id'] for r in rows} != SCIENCE:
        raise ValueError('Expected the fifteen R758 science references')
    gaps = {r['id']: r for r in read(ROOT / 'handoff/R754/remaining.json')}
    for row in rows:
        gap, book, proof = gaps[row['id']], row['after'], row['sources'][0]
        if ((gap['topic'], gap['edition'], gap['volume']) != (row['topic'], book['name'], book['volume'])
                or book.get('diagnostic_questions') or book['reference'] != proof['url']
                or not book['reference'].endswith(f"#page={proof['pdf']}")
                or not book['location'].startswith(f"印刷第{proof['printed']}页")):
            raise ValueError(f"{row['id']}: expected an unpaired science reference")

    geo = {r['id']: r for r in read(BATCH / 'geography.json')}
    marine = read(BATCH / 'marine.json')
    image, reading = geo['V038']['school_image'], geo['V038']['shared_reading']
    if (image['printed'] is not None or marine['printed'] is not None or marine['web_image'] != 84
            or marine['reference'] != image['url'] or set(marine['topics']) != {DIAOYU, NANSHA}
            or reading['questions'] != WHITE_PAPER or geo['V040']['topic'] != DRILLING
            or geo['V043']['shared_reading_id'] != 'V038'):
        raise ValueError('Expected an unnumbered book image and one shared white paper')
    # The HTTP detail gives the topic source and section. Individual question
    # registrations are only available in the curriculum file.
    clauses = read(ROOT / 'content/standards/geography.json')[STANDARD]
    pack = read(ROOT / 'content/subjects/geography.json')
    topics = {t['id']: t for t in pack['topics']}
    bank = {q['id']: q for q in pack['questions'] if q['topic'] in (DIAOYU, NANSHA, DRILLING)}
    cases, selected = [], {}
    for key, figure, pair in (
        (DIAOYU, 84, [DIAOYU + '.marine-84-basic', DIAOYU + '.q3']),
        (NANSHA, 84, [NANSHA + '.marine-84-basic', NANSHA + '.q3']),
        (DIAOYU, None, WHITE_PAPER),
        (DRILLING, 8, DRILLING_PAIR),
    ):
        topic = topics[key]
        section = '高中选修2 · 海洋地理 · 2.6' if key == DRILLING else SECTION
        number = section.rsplit(' · ', 1)[1]
        clause, = [c for c in clauses if c['section'] == section]
        if (clause['reference'] != reading['standard']['url'] or clause['printed_pages'] != [19]
                or key not in clause['topics']):
            raise ValueError(f'{key}: wrong ocean geography {number} reference')
        reference = f'https://www.dljs.net/uploads/allimg/rjxx2/{figure}.jpg' if figure else reading['print']['url']
        (index, book), = [(i, e) for i, e in enumerate(before_r789(topic))
                          if e['reference'] == reference and e.get('diagnostic_questions') == pair]
        if figure and ((book['name'], book['volume']) != (marine['edition'], marine['volume'])
                       or f' · 书影{figure} · ' not in book['chapter'] or '未见印刷页脚' not in book['location']):
            raise ValueError(f'{key}: expected an image number, not a verified page')
        if (topic['grade'] != 12 or book['grade'] != 12 or topic['source'] != STANDARD
                or not topic['section'].startswith(number + ' ')):
            raise ValueError(f'{key}: wrong geography grade or section')
        for step, qid in enumerate(pair):
            q = bank[qid]
            if (qid in selected or q['topic'] != key or q.get('preview')
                    or (key == DRILLING and q.get('textbook_only') is not True)
                    or bool(q.get('transfer')) != bool(step) or clause['questions'].count(qid) != 1):
                raise ValueError(f'{qid}: wrong chapter pair or missing {number} registration')
            selected[qid] = q
        cases.append(dict(topic=key, title=topic['title'], edition=topic['editions'][index], subject='地理',
                          grade=12, clause=number, image=figure))
    return rows, cases, selected


def check_science(api, rows):
    for row in rows:
        code, key, ix, book = row['id'], row['topic'], row['index'], row['after']
        detail = api('topics/' + key)
        topic = detail['topic']
        # Validate the later same-volume exercise entries before checking
        # that the original R758 reference is still unique and unpaired.
        same_book = [e for e in before_r761(code, topic)
                     if (e['name'], e['volume']) == (book['name'], book['volume'])]
        if ((topic['id'], topic['subject'], topic['grade'], topic['title']) !=
                (key, '科学', row['topic_grade'], row['title']) or topic['editions'][ix] != book
                or same_book != [book] or ix in detail['practice_pages'] or ix in detail['practice_sections']):
            raise ValueError(f'{code}: missing reference or unexpected same-book questions')
        grade = book.get('grade', topic['grade'])
        scope = dict(subject='科学', grade=grade, edition=book['name'], volume=book['volume'],
                     unit=book['chapter'], q=topic['title'])
        found = api('topics?' + urlencode(scope))
        if found['total'] != 1 or [t['id'] for t in found['items']] != [key]:
            raise ValueError(f'{code}: wrong textbook grade or chapter in search')
        if grade != topic['grade']:
            exclude(api, scope, grade=topic['grade'])


def run(executable):
    rows, cases, bank = records()
    gaps = check_coverage(executable)
    if gaps != CURRENT_GAPS:
        raise ValueError(f'Expected {CURRENT_GAPS} volume gaps, found {gaps}')
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            check_science(api, rows)
            owner = api('learners', nickname='R758 海洋地理')['id']
            for row in cases:
                topic = api('topics/' + row['topic'])['topic']
                if topic['source'] != STANDARD or not topic['section'].startswith(row['clause'] + ' '):
                    raise ValueError(f"{row['topic']}: wrong API source or section")
                book = row['edition']
                if row['image']:
                    stale = dict(subject='地理', grade=12, edition=book['name'], volume=book['volume'],
                                 unit=f"{book['unit']} · 第{row['image']}页 · {row['title']}")
                    exclude(api, stale)
                    reject(api, f'learners/{owner}/diagnoses', row['topic'], scope=stale)
                result = start(api, owner, row, 12, 11, bank)
                sid = result[3]['id']
                if sid in sessions:
                    raise ValueError(f'Duplicate session {sid}')
                sessions[sid] = result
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
    if set().union(*(s[-1] for s in sessions.values())) != bank.keys():
        raise ValueError('Incomplete R758 geography answers')
    print(f'R758 OK · {gaps} volume gaps, {len(rows)} unpaired science references, '
          f'{len(sessions)} resumed geography sessions, {len(bank)} graded answers in 2.6 and 2.11')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
