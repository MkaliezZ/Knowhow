"""Start and resume all R737 replacements without mixing them with the earlier review pairs."""
import argparse
from collections import Counter
from contextlib import nullcontext
import csv
import io
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.parse import urlencode
from zipfile import ZipFile

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from page_reference import has_page


BATCH = ROOT / 'handoff/R737'
EXPECTED = {'E3': 1, 'E4': 21, 'E5': 2, 'E8': 2, 'E9': 30, 'M5': 1, 'M6': 1}


def records():
    with ZipFile(BATCH.parent / 'R735/Knowhow-R735-handoff.zip') as z:
        rows = csv.DictReader(io.StringIO(z.read('teacher/备课参考复核.csv').decode('utf-8-sig')))
        earlier = {r['选练编号']: r for r in rows}
    lessons = read(BATCH / 'lessons.json')
    if (Counter(r['code'][:2] for r in lessons) != EXPECTED
            or {r['code'] for r in lessons} != set(earlier) or len(earlier) != 58
            or len({(r['topic'], r['index']) for r in lessons}) != 58):
        raise ValueError('Expected one R737 placement per R735 review entry')

    keys = {r['topic'] for r in lessons}
    old_ids = {q for r in earlier.values() for field in ('基础题', '迁移题') for q in r[field].split('、')}
    topics, bank = {}, {}
    books = ROOT / 'content/subjects'
    for path in [ROOT / 'content/curriculum.json', books / 'math.json', *sorted(books.glob('english*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in data['questions']
                    if not q.get('preview') and (q['topic'] in keys or q['id'] in old_ids))
    if not old_ids.issubset(bank):
        raise ValueError('Missing earlier question IDs')

    inputs, seen = {}, set()
    for row in lessons:
        code, key, index = row['code'], row['topic'], row['index']
        topic, old = topics[key], earlier[code]
        book = topic['editions'][index]
        grade = int(old['教材年级'])
        default = book.get('grade', topic['grade'])
        lo, hi = book.get('grade_range', (default, default))
        if (not row['added'] or index < 0 or book != row['edition'] or not has_page(book)
                or topic['subject'] != {'M': '数学', 'E': '英语'}[code[0]]
                or grade != int(code[1]) or not 1 <= lo <= grade <= hi <= 9):
            raise ValueError(f'{code}: invalid replacement or textbook grade')
        choice = selection(key, grade, book)
        ids = choice['diagnostic_questions']
        if (len(ids) != 2 or len(set(ids)) != 2 or seen.intersection(ids) or old_ids.intersection(ids)
                or [(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in ids] != [(key, False), (key, True)]):
            raise ValueError(f'{code}: incorrect or reused pair')
        seen.update(ids)
        invalid_grade = next(g for g in range(1, 10) if not lo <= g <= hi)
        scope = dict(subject=topic['subject'], grade=grade, edition=book['name'], volume=book['volume'],
                     unit=book['chapter'], q=topic['title'])
        inputs[code] = choice, index, book, invalid_grade, scope, old['迁移题'].split('、')[0]
    return inputs, bank


def start(api, base, code, inputs, bank):
    choice, index, book, invalid_grade, scope, old_transfer = inputs[code]
    matches = api('topics?' + urlencode(scope))
    if not any(t['id'] == choice['topic'] for t in matches['items']):
        raise ValueError(f'{code}: placement missing from textbook search')
    # Prefer a different real page for this same topic, then the same volume and grade.
    other = min((p for p, *_ in inputs.values() if p['reference'] != choice['reference']),
                key=lambda p: tuple(p[k] != choice[k] for k in ('topic', 'edition', 'volume', 'grade')))
    basic, transfer = choice['diagnostic_questions']
    reject(api, base, code, page=dict(choice, reference=other['reference']))
    for wrong in (other['diagnostic_questions'][1], old_transfer):
        reject(api, base, code, page=dict(choice, diagnostic_questions=[basic, wrong]))
    # Also reject a different grade, stale fields, an incomplete pair and both invalid selector modes.
    first = check_entry(api, base, code, 'page', choice, index, book, invalid_grade)
    if first['report']['budget'] != 2 or first['next']['id'] != basic:
        raise ValueError(f'{code}: wrong initial question')
    url = f"{base}/{first['id']}"
    try:
        api(url + '/answer', question=transfer, answer=answer(bank[transfer]))
    except HTTPError as exc:
        if exc.code != 400:
            raise
        exc.close()
    else:
        raise ValueError(f'{code}: accepted transfer before basic')
    paused = submit(api, code, url, first, choice, bank, 0)
    if paused['id'] != first['id'] or paused['next']['id'] != transfer:
        raise ValueError(f'{code}: did not advance to the selected transfer')
    return paused


def run(executable):
    inputs, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owners = {group: api('learners', nickname='R737 ' + group)['id'] for group in EXPECTED}
            if len(set(owners.values())) != len(owners):
                raise ValueError('Learner IDs collided')
            for code, (choice, *_) in inputs.items():
                owner = owners[code[:2]]
                paused = start(api, f'learners/{owner}/diagnoses', code, inputs, bank)
                sid = paused['id']
                if sid in sessions:
                    raise ValueError(f'{code}: diagnosis ID reused')
                sessions[sid] = (code, owner, choice, paused, {choice['diagnostic_questions'][0]})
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
    print(f'R737 OK · {n} sets, {9*n} invalid selections and {n} out-of-turn answers rejected, '
          f'{n} saved pools and resumptions, {2*n} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
