"""Check field-reading citations, reject mismatched pages and resume every exercise."""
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
from check_r793_sessions import verify_item
from check_r813_sessions import borrowed_pair
from verified_spans import span_choices


REGISTER = ROOT / 'content/textbooks/field-readings.json'
# (topics, eligible editions, reading-only editions)
COVERAGE = {'地理': (31, 54, 23), '生物': (17, 31, 14), '科学': (2, 2, 2)}


def inputs():
    index = read(REGISTER)
    topics, bank = {}, {}
    for stem in ('curriculum', 'subjects/geography', 'subjects/biology', 'subjects/science'):
        pack = read(ROOT / f'content/{stem}.json')
        for topic in pack['topics']:
            tid = topic['id']
            if tid in index:
                if tid in topics:
                    raise ValueError(f'Duplicate topic {tid}')
                topics[tid] = topic
        for q in pack['questions']:
            if q['topic'] in index and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(f"Duplicate question {q['id']}")
                bank[q['id']] = q
    if topics.keys() != index.keys() or not all(index.values()):
        raise ValueError('Missing topic or empty field-reading group')

    counts = Counter()
    for tid, rows in index.items():
        topic = topics[tid]
        subject = topic['subject']
        counts[subject, 'topics'] += 1
        for key, row in rows.items():
            label, i = f'{tid}/{key}', int(key)
            if str(i) != key or not 0 <= i < len(topic['editions']):
                raise ValueError(f'{label}: invalid edition index')
            book = topic['editions'][i]
            if (row['previous'] != book or row['subject'] != subject or book.get('grade_range')
                    or not 1 <= book['grade'] <= 12):
                raise ValueError(f'{label}: stale edition, subject or grade')
            pages, labels = row['pages'], row['labels']
            # Related pages can precede the registered page in document order.
            if (not pages or len(pages) != len(labels) or not isinstance(labels, list)
                    or any(not isinstance(s, str) or not s.strip() for s in labels)
                    or len({leaf for _, leaf in pages}) != len(pages)
                    or any(leaf < 1 or (printed is not None and printed < 1) for printed, leaf in pages)
                    or book['reference'] not in {f"{row['base']}#page={leaf}" for _, leaf in pages}):
                raise ValueError(f'{label}: wrong registered page, label or continuation')
            ids = book.get('diagnostic_questions', [])
            if ids and [(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in ids] != [
                    (tid, False), (tid, True)]:
                raise ValueError(f'{label}: expected a basic and a transfer question for this topic')
            counts[subject, 'practice' if ids else 'reading'] += 1
    coverage = {s: tuple(counts[s, key] for key in ('topics', 'practice', 'reading'))
                for s, _ in counts}
    if coverage != COVERAGE:
        raise ValueError(f'Incomplete field-reading coverage: {coverage}')
    return index, topics, bank


def start(api, owner, topic, rows, bank, sessions):
    tid = topic['id']
    base = f'learners/{owner}/diagnoses'
    detail = api('topics/' + tid)
    paired = span_choices(topic, detail)
    if any(detail['topic'][k] != topic[k] for k in ('id', 'subject', 'grade')):
        raise ValueError(f'{tid}: wrong public topic')
    for key, row in rows.items():
        label, i = f'{tid}/{key}', int(key)
        book = topic['editions'][i]
        # Some science references have no unit. The request requires a string.
        fields = {'unit': '', 'chapter': '', 'diagnostic_questions': [], **book}
        choice = selection(tid, book['grade'], fields)
        ids = choice['diagnostic_questions']
        if (detail['topic']['editions'][i] != book or (i in paired) != bool(ids)
                or detail['practice_pages'].count(i) != int(bool(ids))
                or i in detail['practice_sections']):
            raise ValueError(f'{label}: wrong book or public selector')
        pair = borrowed_pair(topic, fields)
        if pair:
            reject(api, base, label, page=dict(choice, diagnostic_questions=pair))
        if not ids:
            reject(api, base, label, page=choice)
            reject(api, base, label, section=choice)
            continue

        reject(api, base, label, page=dict(choice, diagnostic_questions=ids[::-1]))
        for _, leaf in row['pages']:
            url = f"{row['base']}#page={leaf}"
            if not any(e.get('reference') == url for e in topic['editions']):
                reject(api, base, label, page=dict(choice, reference=url))
        wrong_grade = book['grade'] - 1 if book['grade'] > 1 else 2
        first = check_entry(api, base, label, 'page', choice, i, book, wrong_grade)
        sid = first['id']
        if sid in sessions:
            raise ValueError(f'{label}: duplicate session')
        path = base + '/' + sid
        verify_item(label, first, bank[ids[0]])
        reject_answer(api, path, first, bank[ids[1]])
        paused = submit(api, label, path, first, choice, bank, 0)
        verify_item(label, paused, bank[ids[1]])
        if paused['id'] != sid:
            raise ValueError(f'{label}: session changed after first answer')
        sessions[sid] = label, owner, choice, paused, {ids[0]}


def run(executable):
    index, topics, bank = inputs()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R814 原页选练')['id']
            for tid, rows in index.items():
                start(api, owner, topics[tid], rows, bank, sessions)
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (label, learner, choice, paused, answers) in sessions.items():
                path = f'learners/{learner}/diagnoses/{sid}'
                final = submit(api, label, path, paused, choice, bank, 1)
                report, tid = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or api(path) != final
                        or report['answered'] != 2 or report['focus'] != [tid]
                        or report['topics'][tid] != 'demonstrated'):
                    raise ValueError(f'{label}: incorrect report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if len(sessions) != sum(total for _, total, _ in COVERAGE.values()):
        raise ValueError('Incomplete field-reading sessions')
    print(f'R814 OK · {len(topics)} topics, {sum(map(len, index.values()))} entries, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
