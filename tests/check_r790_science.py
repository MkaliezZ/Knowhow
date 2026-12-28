"""Select all 31 same-grade science pairs and finish each after a server restart."""
import argparse
from contextlib import nullcontext
import csv
from pathlib import Path
import re
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r718_sessions import exclude
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r731_sessions import saved
from check_r739_sessions import start
from check_r745_sessions import ROOT, check_coverage, read
from page_reference import has_page
from r761_placements import before_r792


# V147–V177 in order. Each tuple fixes the edition index, grade and source leaf.
PICKS = (
    (4, 2, 17), (3, 2, 39), (16, 2, 59), (3, 2, 25), (3, 2, 69), (2, 2, 13),
    (3, 1, 33), (2, 2, 63), (2, 2, 17), (2, 2, 28), (6, 6, 68), (3, 5, 81),
    (3, 4, 61), (3, 4, 17), (7, 4, 36), (3, 4, 26), (6, 4, 75), (5, 4, 61),
    (3, 4, 102), (4, 4, 68), (6, 4, 82), (7, 4, 65), (2, 3, 36), (4, 4, 84),
    (1, 5, 39), (5, 5, 33), (4, 6, 36), (4, 6, 124), (6, 6, 25), (4, 5, 68), (7, 6, 58),
)
IMAGES = {'V147', 'V148', 'V151', 'V169'}


def records():
    with (ROOT / 'handoff/R790/grades.csv').open(encoding='utf-8-sig', newline='') as f:
        rows = list(csv.DictReader(f))
    gaps = {r['id']: r for r in read(ROOT / 'handoff/R789/remaining.json')
            if r['subject'] == '科学' and r['kind'] == 'standard'}
    if ([r['id'] for r in rows] != [f'V{i}' for i in range(147, 178)]
            or gaps.keys() != {r['id'] for r in rows} or len({r['topic'] for r in rows}) != 31):
        raise ValueError('Expected one science textbook reading per V147–V177 registration')
    pack = read(ROOT / 'content/subjects/science.json')
    topics = {t['id']: t for t in pack['topics']}
    wanted = {r[field] for r in rows for field in ('basic', 'transfer')}
    bank = {q['id']: q for q in pack['questions'] if q['id'] in wanted and not q.get('preview')}
    if len(wanted) != 62 or bank.keys() != wanted:
        raise ValueError('Missing, repeated or preview science questions')
    clauses = read(ROOT / 'content/standards/science.json')['moe-science-2025']
    cases = []
    for row, (index, grade, leaf) in zip(rows, PICKS, strict=True):
        code, key = row['id'], row['topic']
        gap, topic = gaps[code], topics[key]
        original, = [e for e in before_r792(topic) if (e['name'], e['volume'], e.get('reference')) ==
                     (gap['edition'], gap['volume'], gap['reference'])]
        book = topic['editions'][index]
        if (gap['topic'] != key or original.get('diagnostic_questions') or topic['subject'] != '科学'
                or not grade == topic['grade'] == book['grade'] == int(row['grade'])
                or index != int(row['index']) or not row['title'].strip()
                or any(book[k] != row[k] for k in ('name', 'volume', 'chapter', 'reference'))):
            raise ValueError(f'{code}: wrong registered topic, grade or textbook')
        # V171 covers the entire lesson. V172 puts its approval year before the folio.
        printed = re.search(r'印刷第\s*([0-9、]+)\s*页', book['location'])
        fmt = 'image' if code in IMAGES else 'PDF'
        suffix = f'/transcode/image/{leaf}.jpg' if fmt == 'image' else f'#page={leaf}'
        if (not has_page(book) or not printed or row['printed'] != printed[1]
                or (printed[1] != '36、37、38' if code == 'V171' else not printed[1].isdigit())
                or (row['format'], int(row['leaf'])) != (fmt, leaf) or not row['reference'].endswith(suffix)):
            raise ValueError(f'{code}: wrong printed page, PDF leaf or platform image')
        pair = [row['basic'], row['transfer']]
        if (book['diagnostic_questions'] != pair
                or any(bank[q]['topic'] != key or bank[q]['type'] != 'choice' for q in pair)
                or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
            raise ValueError(f'{code}: wrong basic and transfer pool')
        clause, = [c for c in clauses if c['section'] == row['section']]
        if (key not in clause['topics'] or not set(pair) <= set(clause['questions'])
                or clause['reference'] != row['standard_reference']
                or clause['printed_pages'] != [int(row['standard_page'])]
                or (clause['reference'] != gap['reference']) != (code in {'V157', 'V158'})):
            raise ValueError(f'{code}: incorrect curriculum clause or source')
        cases.append(dict(row, subject='科学', edition=book, index=index, grade=grade))
    return cases, bank


def run(executable):
    cases, bank = records()
    check_coverage(executable, cases)
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            for i, row in enumerate(cases):
                key, grade, book = row['topic'], row['grade'], row['edition']
                scope = dict(subject='科学', grade=grade, edition=book['name'],
                             volume=book['volume'], unit=book['chapter'])
                if row['id'] == 'V171':
                    # This grade-five chapter has three topics. Narrow it before starting.
                    found = api('topics?' + urlencode(scope))
                    shared = {key, 'science.daily-habits-traceable-record',
                              'science.growth-bmi-and-healthy-habits'}
                    if found['total'] != 3 or {t['id'] for t in found['items']} != shared:
                        raise ValueError('V171: incorrect shared chapter')
                    scope['q'] = key
                exclude(api, scope, grade=grade + 1)
                choice = selection(key, grade, book)
                owner = api('learners', nickname='R790 科学 ' + row['id'])['id']
                paused = start(api, owner, scope, choice, row['index'], book, cases[i - 1]['basic'], bank)
                sid = paused['id']
                if sid in sessions:
                    raise ValueError(f'{key}: repeated session')
                sessions[sid] = key, owner, choice, paused, {row['basic']}
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (key, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, key, url, paused, choice, bank, 1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{key}: incorrect final report')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    print('R790 science OK · 31 same-grade textbook pairs, 31 resumptions, 62 graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
