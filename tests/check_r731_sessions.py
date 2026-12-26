"""Use all 741 workbook tokens to start, save, restart and finish actual page diagnoses."""
import argparse
from collections import Counter, defaultdict
from contextlib import closing, nullcontext
import json
from pathlib import Path
import re
import sqlite3
import tempfile
from unittest.mock import patch
from zipfile import ZipFile

from archive_placements import before_r744_listening
from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r728_sessions import submit
from check_r730_sessions import check_correction, resolve


BATCH = ROOT / 'handoff/R731'
ARCHIVE = BATCH / 'Knowhow-R731-handoff.zip'
PREVIOUS = ROOT / 'handoff/R730/Knowhow-R730-handoff.zip'
BY_GRADE = {'数学': (48, 38, 62, 75, 53, 44, 8, 2, 126), '英语': (0, 0, 27, 23, 29, 13, 55, 70, 68)}


def workbook(path):
    with ZipFile(path) as z:
        marker = b'<script id="data" type="application/json">'
        html = z.read('index.html')
        if html.count(marker) != 1:
            raise ValueError('Expected one embedded workbook')
        return json.loads(html.split(marker)[1].split(b'</script>')[0])


def records():
    data = workbook(ARCHIVE)
    advice = read(BATCH / 'age.json')
    previous = {r['id']: r for r in workbook(PREVIOUS)['rows']}
    groups, selectors, wanted = {}, defaultdict(list), set()
    counts, placement = Counter(), Counter()
    for row in data['rows']:
        code, grade, topic = row['id'], row['grade'], row['topic']
        old = previous.pop(code)
        for key in ('grade', 'main', 'subject', 'topic', 'title', 'pick', 'token', 'origin', 'original', 'bank', 'supplement'):
            if row[key] != old[key]:
                raise ValueError(f'{code}: changed {key} in unit group')
        if grade < row['main']:
            expected_note = f"本组按{grade}年级选练，知识点主年级为{row['main']}年级。"
            if expected_note not in row['advice'] or advice.pop(code) not in row['advice']:
                raise ValueError(f'{code}: missing guidance for a younger learner')
        counts[row['subject'], grade] += 1
        placement[(grade > row['main']) - (grade < row['main'])] += 1
        selectors[row['pick']].append(code)
        by_mode = {'基础': [], '迁移': []}
        for ref in row['bank']:
            mode = data['questions'][ref]['mode']
            by_mode[mode].append(data['solutions'][ref]['bankId'])
        pool = sorted(by_mode['基础'] + by_mode['迁移'])
        expected = ['page', grade, row['edition'], row['volume'], row['unit'], row['chapter'],
                    row['reference'], row['location'], pool]
        if (row['token'] != expected or not all(by_mode.values()) or len(set(pool)) != len(pool)
                or not 1 <= grade <= 9 or type(grade) is not int):
            raise ValueError(f'{code}: malformed workbook token or question pool')
        # Location is part of the UI token and is separately checked by resolve().
        _, year, edition, volume, unit, chapter, reference, _, ids = row['token']
        page = dict(topic=topic, grade=year, edition=edition, volume=volume, unit=unit, chapter=chapter,
                    reference=reference, diagnostic_questions=ids)
        card = dict(row, id=row['pick'], basic=by_mode['基础'], transfer=by_mode['迁移'])
        groups[code] = (page, card)
        wanted.update(ids)

    expected_counts = {(subject, i): n for subject, values in BY_GRADE.items() for i, n in enumerate(values, 1) if n}
    shared = {key: sorted(codes) for key, codes in selectors.items() if len(codes) > 1}
    if (previous or advice or len(groups) != 741 or len(wanted) != 1418 or counts != expected_counts
            or placement != {-1: 41, 0: 603, 1: 97} or shared != {'M3-0071': ['M0260', 'M0261']}):
        raise ValueError(f'Wrong groups, grade distribution or aliases: {counts}, {placement}, {shared}')
    if groups['M0260'][0] != groups['M0261'][0] or groups['M0260'][1]['origin'] == groups['M0261'][1]['origin']:
        raise ValueError('The shared selector must keep its two distinct origins')

    bank = {}
    subjects = ROOT / 'content/subjects'
    for source in [ROOT / 'content/curriculum.json', subjects / 'math.json', *subjects.glob('english*.json')]:
        for q in read(source)['questions']:
            key = q['id']
            if key in wanted:
                if key in bank or q.get('preview'):
                    raise ValueError(key)
                bank[key] = q
    for code, (page, card) in groups.items():
        for ref in card['bank']:
            item, answer = data['questions'][ref], data['solutions'][ref]
            q = before_r744_listening(bank[answer['bankId']])
            if (q['topic'] != page['topic'] or bool(q.get('transfer')) != (item['mode'] == '迁移')
                    or item['prompt'] != q['prompt'] or item['options'] != q.get('options', [])
                    or answer['feedback'] != q['feedback']):
                raise ValueError(f'{code}: workbook question {ref} differs from the graph')
    return groups, bank


def saved(directory, sessions):
    """Check both intermediate and final saves, including every undrawn alternative."""
    db = Path(directory) / 'qa.sqlite'
    remaining = set(sessions)
    with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as conn:
        for sid, learner, raw in conn.execute('SELECT id, learner_id, body FROM diagnosis'):
            if sid not in remaining:
                raise ValueError(f'Unexpected saved session {sid}')
            remaining.remove(sid)
            code, owner, page, _, answers = sessions[sid]
            body = json.loads(raw)
            key = page['topic']
            if (learner != owner or body['focus'] != [key] or body['budget'] != 2
                    or body['chapter_questions'] != {key: sorted(page['diagnostic_questions'])}
                    or set(body['answers']) != answers or not all(c['correct'] for c in body['answers'].values())):
                raise ValueError(f'{code}: wrong learner, page pool or answers in saved session {sid}')
    if remaining:
        raise ValueError(f'Missing {len(remaining)} diagnoses')


def run(executable):
    groups, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            learners = {g: api('learners', nickname=f'R731 {g} 年级')['id'] for g in range(1, 10)}
            if len(set(learners.values())) != 9:
                raise ValueError('Grade profiles collided')
            for code, (page, card) in groups.items():
                grade = page['grade']
                owner = learners[grade]
                base = f'learners/{owner}/diagnoses'
                index, live = resolve(api, code, grade, card)
                # ui/app.js compares sorted IDs to resolve a token. The API then takes the
                # edition's original order (src/diagnosis.rs) rather than this canonical sort.
                if page != dict(live, diagnostic_questions=sorted(live['diagnostic_questions'])):
                    raise ValueError(f'{code}: token differs from practice page')
                page = live
                if code == 'M1136':
                    # R730 records the image and ordinal separately. The workbook includes both in its location.
                    mark = re.match(r'章首页序 (\d+)（无页脚，国家平台第 (\d+) 图）', card['location'])
                    if not mark or not page['reference'].endswith('/8.jpg'):
                        raise ValueError('M1136: wrong unnumbered image')
                    check_correction(api, base, dict(card, ordinal=mark[1], image=mark[2]), index, page)
                first = api(base, budget=2, page=page)
                sid = first['id']
                if sid in sessions or first['report']['budget'] != 2 or first['next']['id'] not in card['basic']:
                    raise ValueError(f'{code}: duplicate session or invalid first question')
                paused = submit(api, code, f'{base}/{sid}', first, page, bank, 0)
                if paused['id'] != sid or not paused['next'] or paused['next']['id'] not in card['transfer']:
                    raise ValueError(f'{code}: missing paired transfer item')
                sessions[sid] = (code, owner, page, paused, {first['next']['id']})

        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, owner, page, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, page, bank, 1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [page['topic']] or report['topics'][page['topic']] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect completed diagnosis after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    print(f'{ARCHIVE.name} OK · 741 group sessions, 740 selectors, 9 grade profiles, 741 resumptions, '
          '1482 graded answers, intermediate and final saves, M1136 stale chapter rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
