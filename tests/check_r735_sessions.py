"""Exercise the Shanghai five-four Grade 6 pages against a restartable SQLite service."""
import argparse
from collections import Counter
from contextlib import nullcontext
from pathlib import Path
import tempfile
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved
from page_reference import has_page, page_numbers


BATCH = ROOT / 'handoff/R735'
TERMS = {
    'R735': ('六年级下册', 85, 81, ['H003'], 4, {3: 1, 5: 4, 6: 58, 7: 22}),
    'R736': ('六年级上册', 147, 144, [f'A{n:03d}' for n in range(1, 43)], 5, {3: 6, 4: 8, 5: 7, 6: 21, 7: 105}),
}
EDITION = '沪教版（五四学制，2022课标）'


def records(revision='R735'):
    volume, size, count, existing, new, expected_grades = TERMS[revision]
    batch = BATCH.parent / revision
    lessons = read(batch / 'lessons.json')
    sources = read(batch / 'sources.json')
    keys = {r['topic'] for r in lessons}
    if (len(lessons) != size or len(keys) != count or len({(r['topic'], r['index']) for r in lessons}) != size
            or [r['code'] for r in lessons if not r['added']] != existing
            or sum(r['new'] for r in lessons) != new):
        raise ValueError(f'Unexpected {revision} placement inventory')

    topics, bank = {}, {}
    for path in ('curriculum.json', 'subjects/math.json'):
        data = read(ROOT / 'content' / path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in keys and not q.get('preview'))

    inputs, seen, grades = {}, set(), Counter()
    for row in lessons:
        code, key, index = row['code'], row['topic'], row['index']
        topic = topics[key]
        book = topic['editions'][index]
        source = sources[book['reference']]
        printed = source['printed']
        if printed is None and (code != 'A001' or '无页脚章首页' not in book['location']):
            raise ValueError(f'{code}: unexpected unnumbered page')
        if (code in inputs or book != row['edition'] or topic['subject'] != '数学'
                or (book['name'], book['volume'], book['band'], book['grade']) != (EDITION, volume, '初中', 6)
                or not has_page(book) or page_numbers(book) != (str(printed or ''), str(source['image']))
                or int(code[1:4]) != (printed or source['sequence'])):
            raise ValueError(f'{code}: incorrect textbook page')
        grades[topic['grade']] += 1
        choice = selection(key, 6, book)
        ids = choice['diagnostic_questions']
        scoped = not row['new'] and code not in {'H003', 'A011', 'A015', 'A037'}
        if (len(set(ids)) != 2 or seen.intersection(ids)
                or [(bank[q]['topic'], bool(bank[q].get('transfer')), bool(bank[q].get('textbook_only')))
                    for q in ids] != [(key, False, scoped), (key, True, scoped)]):
            raise ValueError(f'{code}: wrong basic/transfer pair or scope')
        seen.update(ids)
        inputs[code] = choice, index, book
    if grades != expected_grades or len(seen) != 2*size:
        raise ValueError(f'Incomplete review or early practice coverage: {grades}')
    return inputs, bank


def open_page(api, base, code, choice, index, book, bank, transfers):
    scope = dict(subject='数学', grade=6, band='初中', edition=EDITION, volume=book['volume'], unit=book['chapter'])
    matches = api('topics?' + urlencode(scope))
    if matches['total'] != 1 or matches['items'][0]['id'] != choice['topic']:
        raise ValueError(f'{code}: chapter is not uniquely selectable at the book grade')

    # check_entry tests grade 7, stale page fields, a truncated pool and both wrong selector modes.
    # Also try grade 5 and a full-size pool containing a real transfer question from another page.
    basic, transfer = choice['diagnostic_questions']
    # Prefer a different placement of this very topic when it has two pages in the volume.
    wrong = min(transfers - {transfer}, key=lambda q: (bank[q]['topic'] != choice['topic'], q))
    reject(api, base, code, page=dict(choice, grade=5))
    reject(api, base, code, page=dict(choice, diagnostic_questions=[basic, wrong]))
    first = check_entry(api, base, code, 'page', choice, index, book, 7)
    if first['report']['budget'] != 2 or first['next']['id'] != basic:
        raise ValueError(f'{code}: expected the page basic question first')
    # A real but out-of-turn question must not advance the session. submit checks the unchanged GET.
    url = f"{base}/{first['id']}"
    try:
        api(url + '/answer', question=transfer, answer=answer(bank[transfer]))
    except HTTPError as exc:
        if exc.code != 400:
            raise
        exc.close()
    else:
        raise ValueError(f'{code}: accepted a transfer answer before the basic question')
    paused = submit(api, code, url, first, choice, bank, 0)
    if paused['id'] != first['id'] or paused['next']['id'] != transfer:
        raise ValueError(f'{code}: did not advance to the selected transfer question')
    return paused


def run(executable, revision='R735'):
    inputs, bank = records(revision)
    count = len(inputs)
    transfers = {page['diagnostic_questions'][1] for page, _, _ in inputs.values()}
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname=revision+' 沪教五四制'+TERMS[revision][0])['id']
            base = f'learners/{owner}/diagnoses'
            for code, (choice, index, book) in inputs.items():
                paused = open_page(api, base, code, choice, index, book, bank, transfers)
                sid = paused['id']
                if sid in sessions:
                    raise ValueError(f'{code}: reused diagnosis ID')
                sessions[sid] = (code, owner, choice, paused, {choice['diagnostic_questions'][0]})

        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, _, choice, paused, answers) in sessions.items():
                url = f'{base}/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: invalid report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    print(f'{revision} OK · {count} sets, {8*count} invalid selections and {count} out-of-turn answers rejected, '
          f'{count} saved pools and resumptions, {2*count} graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    parser.add_argument('revision', choices=TERMS, nargs='?', default='R735')
    args = parser.parse_args()
    run(args.executable.resolve(), args.revision)
