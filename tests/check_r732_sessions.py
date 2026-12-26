"""Resolve the R732 handoff tokens, check both selectors and resume all 196 pairs."""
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
from check_r729_sessions import check_entry
from check_r731_sessions import saved, workbook
from page_reference import has_page


BATCH = ROOT / 'handoff/R732'
ARCHIVE = BATCH / 'Knowhow-R732-handoff.zip'
SECTION_IDS = {'M6-0777', 'M6-0778'}
SIX = SECTION_IDS | {'E6-1371', 'E6-5963', 'E6-5969', 'E6-7088', 'E6-7089'}
EXPECTED = {'M1': 1, 'M2': 4, 'M3': 5, 'M4': 11, 'M5': 2, 'M6': 7, 'M7': 35, 'M8': 27, 'M9': 18,
            'E3': 16, 'E4': 33, 'E5': 11, 'E6': 6, 'E7': 5, 'E8': 13, 'E9': 2}


def lookup(card, topic, ids):
    code, key, grade = card['id'], card['topic'], card['grade']
    mode = 'section' if code in SECTION_IDS else 'page'
    fields = ('edition', 'volume', 'unit', 'chapter', 'reference', 'location')
    token = [mode, grade, *(card[f] for f in fields), sorted(ids)]
    if (card['token'] != token or code != card['pick'] or grade != int(code[1])
            or card['subject'] != ('数学' if code.startswith('M') else '英语')
            or (card['subject'], card['title'], card['main']) != (topic['subject'], topic['title'], topic['grade'])):
        raise ValueError(f'{code}: invalid token, placement number or topic')
    matches = []
    for index, entry in enumerate(topic['editions']):
        year = entry.get('grade', topic['grade'])
        low, high = entry.get('grade_range', (year, year))
        if (low <= grade <= high and entry['name'] == token[2]
                and [entry.get(k, '') for k in fields[1:]] == token[3:8]
                and sorted(entry.get('diagnostic_questions', [])) == token[8]):
            matches.append((index, entry, low, high))
    if len(matches) != 1:
        raise ValueError(f'{code}: {len(matches)} exact placements for this token')
    index, book, low, high = matches[0]
    if has_page(book) != (mode == 'page'):
        raise ValueError(f'{code}: page/section mismatch')
    # The UI resolves the sorted token, then sends the matched edition's question order.
    choice = selection(key, grade, book)
    wrong_grade = next((n for n in range(1, 10) if not low <= n <= high), 10)
    return mode, choice, index, book, wrong_grade


def records():
    data = workbook(ARCHIVE)
    requested = set()
    for name in ('english', 'math17', 'math89', 'six'):
        codes = set(read(BATCH / f'{name}.json'))
        if requested & codes or (name == 'six' and codes != SIX):
            raise ValueError(f'{name}: duplicate or missing exercise IDs')
        requested.update(codes)
    if len(requested) != 196 or Counter(k[:2] for k in requested) != EXPECTED:
        raise ValueError('Unexpected grade coverage')
    keys = {row['topic'] for row in data['rows']}
    bank, topics = {}, {}
    books = ROOT / 'content/subjects'
    for file in [ROOT / 'content/curriculum.json', books / 'math.json', *books.glob('english*.json')]:
        content = read(file)
        topics.update((t['id'], t) for t in content['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in content['questions'] if q['topic'] in keys and not q.get('preview'))
        del content
    inputs, used, ages = {}, set(), Counter()
    for card in data['rows']:
        code, key = card['id'], card['topic']
        requested.remove(code)
        ids = []
        for ref in card['bank']:
            shown, solution = data['questions'][ref], data['solutions'][ref]
            qid = solution['bankId']
            q = bank[qid]
            if (q['topic'] != key or shown['mode'] != ('迁移' if q.get('transfer') else '基础')
                    or shown['prompt'] != q['prompt'] or shown['options'] != q.get('options', [])
                    or solution['feedback'] != q['feedback']):
                raise ValueError(f'{code}: workbook and live bank disagree for {ref}')
            ids.append(qid)
        if [bool(bank[q].get('transfer')) for q in ids] != [False, True]:
            raise ValueError(f'{code}: expected one basic and one transfer item')
        used.update(ids)
        grade, main = card['grade'], card['main']
        ages[(grade > main) - (grade < main)] += 1
        inputs[code] = lookup(card, topics[key], ids)
    if requested or len(keys) != 169 or len(used) != 368 or ages != {-1: 14, 0: 167, 1: 15}:
        raise ValueError(f'Incomplete workbook or grade mismatch: {requested}, {ages}')
    a, b = (inputs[k][1] for k in sorted(SECTION_IDS))
    if (a['topic'] != b['topic'] or a['reference'] != b['reference'] or a['chapter'] == b['chapter']
            or a['diagnostic_questions'] != b['diagnostic_questions']):
        raise ValueError('Two Ratio Sharing sections must keep distinct selectable chapter names')
    return inputs, bank


def run(executable):
    inputs, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            profiles = {grade: api('learners', nickname=f'R732 {grade} 年级')['id'] for grade in range(1, 10)}
            if len(set(profiles.values())) != 9:
                raise ValueError('Expected distinct grade profiles')
            for code, args in inputs.items():
                choice = args[1]
                owner = profiles[choice['grade']]
                base = f'learners/{owner}/diagnoses'
                # Check actual practice_pages/practice_sections and reject six invalid variants.
                first = check_entry(api, base, code, *args)
                sid = first['id']
                if sid in sessions or first['report']['budget'] != 2:
                    raise ValueError(f'{code}: unexpected session')
                paused = submit(api, code, f'{base}/{sid}', first, choice, bank, 0)
                if (paused['id'] != sid or not paused['next']
                        or {paused['next']['id'], first['next']['id']} != set(choice['diagnostic_questions'])):
                    raise ValueError(f'{code}: missing selected transfer item')
                sessions[sid] = (code, owner, choice, paused, {first['next']['id']})

        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [choice['topic']] or report['topics'][choice['topic']] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect completion after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    print('R732 OK · 194 pages, 2 sections, 9 grades, 1176 invalid selections rejected, '
          '196 stored pools and resumptions, 392 graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
