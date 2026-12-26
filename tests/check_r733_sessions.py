"""Resolve an R733 or R734 workbook pages, check whole pools and resume one pair per learner and page."""
import argparse
from collections import Counter
from contextlib import nullcontext
import json
from pathlib import Path
import tempfile
from unittest.mock import patch
from zipfile import ZipFile

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r728_sessions import submit
from check_r729_sessions import check_entry, reject
from check_r731_sessions import saved, workbook
from check_r732_sessions import lookup


BATCH = ROOT / 'handoff/R733'
EXPECTED = {'M1': 17, 'M2': 25, 'M3': 22, 'M4': 8, 'M5': 35, 'M6': 34, 'M7': 194, 'M8': 424, 'M9': 295,
            'E4': 26, 'E5': 42, 'E6': 26, 'E8': 1, 'E9': 5}
OPENINGS = {'M8-0230': ('123', '130', 'M0731'), 'M8-0263': ('137', '144', 'M0751')}


def originals():
    """Read the original 1,161 alias mappings independently of the new workbook."""
    placements, aliases = {}, set()
    with ZipFile(ROOT / 'handoff/R729/Knowhow-R729-handoff.zip') as archive:
        marker = b'<script id="data" type="application/json">'
        for file in archive.namelist():
            if not file.startswith(('math-', 'english-')):
                continue
            rows = json.loads(archive.read(file).split(marker)[1].split(b'</script>')[0])['rows']
            for row in rows:
                names = [a[0] for a in row.get('alternatives', []) if a[1] == '同页参照']
                if not names:
                    continue
                code = row['id']
                if (code in placements or row['mode'] != 'page' or aliases.intersection(names)
                        or len(set(names)) != len(names)):
                    raise ValueError(f'{code}: ambiguous original placement')
                aliases.update(names)
                placements[code] = (row, sorted(names))
    if len(aliases) != 1161 or Counter(k[:2] for k in placements) != EXPECTED:
        raise ValueError('Unexpected original aliases or grade coverage')
    return placements


def answer_key(q):
    if q['type'] == 'choice':
        index = q['correct']
        return 'ABCD'[index] + ' · ' + q['options'][index]
    if q['type'] == 'text':
        return ' 或 '.join(q['accepted'])
    return f"{q['value']:g} {q.get('unit', '')}".strip()


def corrected(code, old, aliases, card, change):
    """Only the chapter label and its location changed on two unnumbered opening pages."""
    ordinal, image, alias = OPENINGS[code]
    before, after = change['before'], change['after']
    if (change['topic'] != old['topic'] or aliases != [alias] or change['alias'] != alias
            or old['printed'] != ordinal or old['image'] != image
            or str(change['ordinal']) != ordinal or str(change['image']) != image
            or card['printed'] != '' or card['ordinal'] != ordinal or card['image'] != image
            or not old['reference'].endswith('/' + image + '.jpg') or old['reference'] not in change['evidence']
            or before != {f: old[f] for f in ('chapter', 'location')} or before.keys() != after.keys()
            or any(before[k] == after[k] for k in before) or '章首' not in after['chapter']
            or not after['location'].startswith(f'章首页序 {ordinal}（无页脚，国家平台第 {image} 图）')):
        raise ValueError(f'{code}: invalid chapter-opening correction')
    return dict(old, **after)


def records(revision='R733'):
    if revision not in ('R733', 'R734'):
        raise ValueError(revision)
    folder = BATCH.parent / revision
    data = workbook(folder / f'Knowhow-{revision}-handoff.zip')
    pending = originals()
    changes = read(BATCH / 'changes.json')
    if changes.keys() != OPENINGS.keys():
        raise ValueError('Expected exactly two corrected chapter openings')
    classroom = {}
    for name in ('math_a', 'math_b', 'math_c', 'english'):
        lessons = read(BATCH / f'{name}.json')
        if lessons.keys() & classroom.keys():
            raise ValueError(f'{name}: repeated classroom ID')
        classroom.update(lessons)
    if len(classroom) != 395 or classroom.keys() != {k for k in pending if k.startswith(('M9-', 'E'))}:
        raise ValueError('Classroom supplements must cover grade-nine math and all English pages')

    if revision == 'R734':
        for suffix in ('1', '2', '3', '4', '5', '6', '7', '8a', '8b'):
            batch = read(folder / f'math{suffix}.json')
            if batch.keys() & classroom.keys() or any(not k.startswith('M'+suffix[0]+'-') for k in batch):
                raise ValueError(f'{suffix}: invalid or repeated classroom ID')
            classroom.update(batch)
        if classroom.keys() != pending.keys():
            raise ValueError('Missing lesson')

    keys = {row['topic'] for row, _ in pending.values()}
    bank, topics = {}, {}
    books = ROOT / 'content/subjects'
    for file in [ROOT / 'content/curriculum.json', books / 'math.json', *books.glob('english*.json')]:
        content = read(file)
        topics.update((t['id'], t) for t in content['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in content['questions'] if q['topic'] in keys and not q.get('preview'))
        del content

    inputs, used, ages, sizes = {}, set(), Counter(), Counter()
    for card in data['rows']:
        code, key = card['id'], card['topic']
        old, aliases = pending.pop(code)
        if code in changes:
            old = corrected(code, old, aliases, card, changes[code])
        if (sorted(card['aliases']) != aliases or any(card[f] != old[f] for f in
                ('topic', 'edition', 'volume', 'unit', 'chapter', 'reference', 'location'))):
            raise ValueError(f'{code}: incorrect alias or textbook location')
        if len(card['classroom']) != (2 if code in classroom else 0):
            raise ValueError(f'{code}: missing or unexpected classroom questions')
        for field, ref in zip(('basic', 'transfer'), card['classroom']):
            shown, solution = data['questions'][ref], data['solutions'][ref]
            if (solution.get('bankId') or shown['mode'] != ('基础' if field == 'basic' else '迁移')
                    or [shown['prompt'], solution['answer'], solution['feedback']] != classroom[code][field]):
                raise ValueError(f'{code}: mixed or incorrect supplemental question {ref}')

        ids = []
        for ref in card['bank']:
            shown, solution = data['questions'][ref], data['solutions'][ref]
            qid = solution['bankId']
            q = bank[qid]
            if (q['topic'] != key or shown['mode'] != ('迁移' if q.get('transfer') else '基础')
                    or shown['prompt'] != q['prompt'] or shown['options'] != q.get('options', [])
                    or solution['answer'] != answer_key(q) or solution['feedback'] != q['feedback']):
                raise ValueError(f'{code}: workbook and live bank disagree for {ref}')
            ids.append(qid)
        for field, transfer in [('basic', False), ('transfer', True)]:
            group = [qid for qid in ids if bool(bank[qid].get('transfer')) == transfer]
            if not group or sorted(group) != sorted(old[field]) or len(set(group)) != len(group):
                raise ValueError(f'{code}: incorrect {field} pool')
        used.update(ids)
        sizes[len(ids)] += 1
        grade, main = card['grade'], card['main']
        ages[(grade > main) - (grade < main)] += 1
        # Resolve by sorted token. Send the edition's original question order to the API.
        inputs[code] = lookup(card, topics[key], ids)
        if inputs[code][0] != 'page':
            raise ValueError(f'{code}: unexpected section')
        if code in changes and inputs[code][2] != changes[code]['index']:
            raise ValueError(f'{code}: corrected edition index changed')
    if (pending or len(keys) != 1097 or len(used) != 2298 or ages != {-1: 7, 0: 1088, 1: 59}
            or sizes != {2: 1147, 3: 1, 4: 4, 5: 1, 49: 1}):
        raise ValueError(f'Incomplete workbook, pool sizes or grade mismatch: {len(pending)}, {sizes}, {ages}')
    return inputs, bank, changes


def run(executable, revision='R733'):
    inputs, bank, changes = records(revision)
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            profiles = {grade: api('learners', nickname=f'{revision} {grade} 年级')['id'] for grade in range(1, 10)}
            if len(set(profiles.values())) != 9:
                raise ValueError('Expected distinct grade profiles')
            for code, args in inputs.items():
                choice = args[1]
                owner = profiles[choice['grade']]
                base = f'learners/{owner}/diagnoses'
                if code in changes:
                    reject(api, base, code, page=dict(choice, chapter=changes[code]['before']['chapter']))
                first = check_entry(api, base, code, *args)
                sid = first['id']
                if sid in sessions or first['report']['budget'] != 2:
                    raise ValueError(f'{code}: unexpected session')
                paused = submit(api, code, f'{base}/{sid}', first, choice, bank, 0)
                if (paused['id'] != sid or not paused['next']
                        or paused['next']['id'] not in choice['diagnostic_questions']
                        or not bank[paused['next']['id']].get('transfer')):
                    raise ValueError(f'{code}: missing selected transfer item')
                sessions[sid] = (code, owner, choice, paused, {first['next']['id']})

        # The two-answer budget draws a pair even when the persisted pool holds up to 49 candidates.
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
    pairs = 1154 if revision == 'R734' else 395
    print(f'{revision} OK · 1154 pages, 1161 aliases, {pairs} classroom pairs, 9 grades, '
          '6926 invalid selections rejected (including two obsolete chapter names), '
          '1154 stored pools and resumptions, 2308 graded answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    parser.add_argument('--revision', choices=('R733', 'R734'), default='R733')
    args = parser.parse_args()
    run(args.executable.resolve(), args.revision)
