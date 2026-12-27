"""R786 — verify every revised reader and resume 33 exact chapter pairs after restart."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path

from check_r689_sessions import serve
from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page
from r761_placements import before_r786


BATCH = ROOT / 'handoff/R786'
SUBJECTS = {'science': '科学', 'history': '历史'}
# The lesson index retains its question pool. A separate activity in that lesson
# exposes the same two IDs through an unambiguous chapter filter.
SCIENCE = {
    '1a': 'toy-restores-upright-from-a-rounded-weighted-base',
    '1b': 'record-cardinal-directions-at-a-fixed-place',
    '2a': 'pot-planting-and-care-record',
    '2b': 'weather-phenomena-symbols-and-week-record',
    '3a': 'magnet-poles-strongest-and-named',
    '3b': 'solubility-limit-and-fair-test',
    '4a': 'seed-structure-and-germination-parts',
    '4b': 'air-temperature-shade-compare',
    '5a': 'iron-rust-conditions-and-prevention',
    '5b': 'day-night-earth-spin',
    '6a': 'biodiversity-classification-and-naming',
    '6b': 'earth-interior-layers-model',
}
HISTORY = {'h0': 5, 'h1': 4, 'h2': 2, 'h3': 1, 'h4': 9}


def chapter(book):
    return book['name'], book['volume'], book.get('chapter')


def check_pair(bank, key, ids):
    questions = [bank[q] for q in ids]
    if (any(q['topic'] != key or q.get('preview') for q in questions)
            or [bool(q.get('transfer')) for q in questions] != [False, True]):
        raise ValueError(f'{key}: expected a basic question followed by transfer')


def records():
    updates = read(BATCH / 'locations.json')
    if (len(updates) != 539 or len({(r['topic'], r['index']) for r in updates}) != 539
            or len({r['topic'] for r in updates}) != 438
            or Counter(r['stem'] for r in updates) != {'science': 518, 'history': 21}):
        raise ValueError('Unexpected R786 reading inventory')
    lessons = {(x['book'], x['chapter']): x for x in read(BATCH / 'lessons.json')}
    cases, selected, used = [], {}, Counter()
    retained, retained_ids = 0, set()
    for stem, subject in SUBJECTS.items():
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        bank = {q['id']: q for q in pack['questions']}
        chapters = Counter(chapter(e) for t in topics.values() for e in t['editions'])
        for r in updates:
            if r['stem'] != stem:
                continue
            key, index, code = r['topic'], r['index'], r['book']
            t = topics[key]
            old, reading = r['previous'], r['current']
            ids = reading.get('diagnostic_questions', [])
            if (t['subject'] != subject or t['title'] != r['title'] or not has_page(reading)
                    or t['editions'][index] != reading or before_r786(t)[index] != old
                    or reading['reader'] != old['reference'] or reading['chapter'] != r['chapter']
                    or ids != old.get('diagnostic_questions', [])):
                raise ValueError(f'{key}: wrong reading, reader or question IDs at {index}')
            if stem == 'science':
                lesson = lessons[code, r['chapter']]
                if (reading['unit'] != lesson['unit'] or reading['grade'] != int(code[0])
                        or any(r[k] != lesson[k] for k in ('printed', 'end', 'pdf', 'last_pdf'))):
                    raise ValueError(f'{key}: wrong science lesson or page range')
                if ids:
                    check_pair(bank, key, ids)
                    retained += 1
                    retained_ids.update(ids)
                if key != 'science.' + SCIENCE[code]:
                    continue
            elif ids or code not in HISTORY:
                raise ValueError(f'{key}: expected a separate history reading and practice entry')
            # History uses the only in-volume practice entry, even if the reading is a different lesson.
            peers = [e for e in t['editions'] if chapter(e)[:2] == chapter(reading)[:2]
                     and e.get('diagnostic_questions')]
            if stem == 'science':
                peers = [e for e in peers if e.get('chapter', '').startswith(r['chapter'] + ' · ')
                         and e['diagnostic_questions'] == ids]
            if len(peers) != 1:
                raise ValueError(f'{key}: expected one matching activity, found {len(peers)}')
            book = peers[0]
            grade = book['grade']
            if (chapters[chapter(book)] != 1 or not has_page(book) or ' · ' not in book['chapter']
                    or grade != reading['grade'] or book.get('grade_range', [grade, grade]) != [grade, grade]):
                raise ValueError(f'{key}: ambiguous chapter or incorrect grade')
            pair = book['diagnostic_questions']
            check_pair(bank, key, pair)
            selected.update((qid, bank[qid]) for qid in pair)
            case = dict(book, id=key, topic=key, title=t['title'], subject=subject,
                        topic_grade=t['grade'], edition=book)
            cases.append((case, grade, 2 if grade == 1 else grade - 1))
            used[code] += 1
    if (retained, len(retained_ids)) != (363, 684):
        raise ValueError('Changed science lesson question pools')
    if (used != Counter(dict.fromkeys(SCIENCE, 1)) + Counter(HISTORY) or len(selected) != 66
            or len({chapter(r)[:2] for r, _, _ in cases}) != 17):
        raise ValueError('Expected 12 science activities and all 21 history pairs from 17 volumes')
    return cases, selected


def run(executable):
    cases, bank = records()
    updates = read(BATCH / 'locations.json')
    by_topic = defaultdict(list)
    for r in updates:
        by_topic[r['topic']].append(r)
    with serve(executable) as api:
        for key, rows in by_topic.items():
            detail = api('topics/' + key)
            topic = detail['topic']
            for r in rows:
                i, expected = r['index'], r['current']
                if (topic['id'] != key or topic['title'] != r['title']
                        or topic['subject'] != SUBJECTS[r['stem']] or topic['editions'][i] != expected
                        or i in detail['practice_pages'] or i in detail['practice_sections']):
                    raise ValueError(f'{key}: stale or misclassified service entry {i}')
    print(f'R786 · {len(updates)} entries across {len(by_topic)} topics, 363 lesson pairs retained')
    exercise(executable, 'R786', cases, bank, extra_books=[r for r, _, _ in cases])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
