"""Verify public open-reading labels and resume every registered practice pair."""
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
from check_r729_sessions import reject
from check_r731_sessions import saved
from verified_spans import span_choices


REGISTER = ROOT / 'content/textbooks/open-readings.json'


def inputs():
    index = read(REGISTER)
    topics, bank = {}, {}
    for stem in ('geography', 'chemistry'):
        pack = read(ROOT / 'content/subjects' / (stem + '.json'))
        topics.update((t['id'], t) for t in pack['topics'] if t['id'] in index)
        for q in pack['questions']:
            if q['topic'] in index and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(f"Duplicate question {q['id']}")
                bank[q['id']] = q
    if topics.keys() != index.keys() or not all(index.values()):
        raise ValueError('Missing topic or empty group in the open-reading register')
    expected = Counter()
    for tid, group in index.items():
        topic = topics[tid]
        for key, row in group.items():
            i, label = int(key), f'{tid}/{key}'
            if str(i) != key or not 0 <= i < len(topic['editions']):
                raise ValueError(f'{label}: invalid edition index')
            entry = topic['editions'][i]
            if (row['previous'] != entry or row['subject'] != topic['subject']
                    or entry.get('grade') != 12 or entry.get('grade_range')):
                raise ValueError(f'{label}: stale subject, grade or edition')
            labels = row['labels']
            if (not isinstance(labels, list) or not labels or len(labels) != len(row['pages'])
                    or not all(isinstance(text, str) and text.strip() for text in labels)):
                raise ValueError(f'{label}: need one label per page')
            ids = entry.get('diagnostic_questions', [])
            if ids and [(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in ids] != [
                    (tid, False), (tid, True)]:
                raise ValueError(f'{label}: expected a basic question then a transfer question')
            expected[topic['subject'] if ids else 'reading'] += 1
    if set(expected) != {'地理', '化学', 'reading'}:
        raise ValueError(f'Incomplete open-reading coverage: {expected}')
    return index, topics, bank, expected


def borrowed_pair(topic, entry):
    """Avoid negative tests that reconstruct a different, valid paired edition."""
    fields = ('name', 'volume', 'unit', 'chapter', 'reference')
    registered = {tuple(e.get('diagnostic_questions', [])) for e in topic['editions']
                  if all(e.get(k) == entry[k] for k in fields)}
    for other in topic['editions']:
        pair = other.get('diagnostic_questions', [])
        if len(pair) == 2 and tuple(pair) not in registered:
            return pair


def run(executable):
    index, topics, bank, expected = inputs()
    sessions, counts = {}, Counter()
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owner = api('learners', nickname='R813 开放读本')['id']
            base = f'learners/{owner}/diagnoses'
            for tid, group in index.items():
                topic = topics[tid]
                detail = api('topics/' + tid)
                paired = span_choices(topic, detail)
                if detail['topic']['id'] != tid or detail['topic']['grade'] != topic['grade']:
                    raise ValueError(f'{tid}: wrong topic or grade')
                for key, row in group.items():
                    i, label = int(key), f'{tid}/{key}'
                    entry = topic['editions'][i]
                    ids = entry.get('diagnostic_questions', [])
                    public = detail['book_spans'][key]
                    if (public['labels'] != row['labels'] or public['pages'] != row['pages']
                            or detail['topic']['editions'][i] != entry or (i in paired) != bool(ids)
                            or detail['practice_pages'].count(i) != int(bool(ids))
                            or i in detail['practice_sections']):
                        raise ValueError(f'{label}: changed pages, labels or practice selector')
                    choice = selection(tid, entry['grade'], dict(entry, diagnostic_questions=ids))
                    reject(api, base, label, section=choice)
                    if not ids:
                        reject(api, base, label, page=choice)
                        pair = borrowed_pair(topic, entry)
                        if pair:
                            reject(api, base, label, page=dict(choice, diagnostic_questions=pair))
                        counts['reading'] += 1
                        continue
                    reject(api, base, label, page=dict(choice, diagnostic_questions=ids[::-1]))
                    reject(api, base, label, page=dict(choice, grade=11))
                    reject(api, base, label, page=dict(choice, reference=choice['reference'] + '#stale'))
                    first = api(base, budget=2, page=choice)
                    sid = first['id']
                    if sid in sessions or first['next']['id'] != ids[0]:
                        raise ValueError(f'{label}: unexpected first question or session ID')
                    paused = submit(api, label, base + '/' + sid, first, choice, bank, 0)
                    if paused['id'] != sid or paused['next']['id'] != ids[1]:
                        raise ValueError(f'{label}: wrong transfer question')
                    sessions[sid] = label, owner, choice, paused, {ids[0]}
                    counts[topic['subject']] += 1
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (label, owner, choice, paused, answers) in sessions.items():
                path = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, label, path, paused, choice, bank, 1)
                report = final['report']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [choice['topic']] or api(path) != final
                        or report['topics'][choice['topic']] != 'demonstrated'):
                    raise ValueError(f'{label}: unexpected completion after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    if counts != expected or len(sessions) != sum(expected.values()) - expected['reading']:
        raise ValueError(f'Incomplete open-reading sessions: {counts} vs {expected}')
    print(f'R813 OK · {len(topics)} topics, {counts["reading"]} readings, '
          f'{len(sessions)} resumed sessions, {2 * len(sessions)} answers')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
