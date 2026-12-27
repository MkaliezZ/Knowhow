"""Verify R784's reading links in the service, then exercise the distinct practice entries."""
import argparse
from collections import defaultdict
from pathlib import Path

from check_r689_sessions import serve
from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page
from r761_placements import before_r784


# Reading index, practice index, assigned grade, exact basic and transfer suffixes.
# Include all six corrected lessons, both lower-secondary editions, and the
# three senior physics curriculum volumes. The two entries can use different pages.
PICKS = {
    'science.magnet-poles-test': (2, 4, 3, 'q1', 'q2'),
    'science.solid-liquid-gas-shape-volume': (1, 3, 3, 'q1', 'q2'),
    'science.breathing-model-moving-boundary': (1, 3, 3, 'r43-a71-basic', 'q4'),
    'science.soil-water-drainage': (1, 3, 3, 'q1', 'q2'),
    'science.plant-life-sequence-dated-record': (1, 8, 2, 'r707-p7-basic', 'r707-p7-transfer'),
    'physics.sound-vibration': (0, 4, 8, 'q1', 'q2'),
    'physics.distinguish-below-audible-and-above-audible-sound-from-sound-that-is-simply-weak': (0, 2, 8, 'q1', 'q3'),
    'physics.trace-light-from-a-source-via-a-nonluminous-object-to-the-eye-and-locate-an-obstruction': (0, 2, 8, 'q1', 'q3'),
    'physics.predict-the-direction-of-density-change-from-volume-change-at-constant-mass': (0, 2, 8, 'q1', 'q3'),
    'physics.work-aligned-force': (0, 4, 8, 'pep-8l-p63-basic', 'q2'),
    'physics.two-force-balance-object': (0, 2, 8, 'q1', 'q2'),
    'physics.circuit-series-current': (0, 4, 9, 'q1', 'pep-9-p49-transfer'),
    'physics.electromagnet-current-effect': (1, 3, 9, 'q1', 'q2'),
    'physics.choose-when-a-newtonian-model-is-a-sufficient-approximation': (1, 4, 12, 'q1', 'q3'),
    'physics.distinguish-raw-accelerometer-readings-from-orientation-inferences-and-dynamic-motion': (1, 7, 12, 'q1', 'q3'),
    'physics.choose-a-particle-model-by-comparing-object-size-and-the-quantity-to-be-predicted': (1, 4, 12, 'q1', 'q3'),
}


def records():
    updates = read(ROOT / 'handoff/R784/locations.json')
    rows = {(r['topic'], r['index']): r for r in updates}
    corrected = {key for key, r in rows.items() if r['scope'] == 'conflict'}
    if (len(rows) != len(updates) or len(corrected) != 6
            or not corrected <= {(k, p[0]) for k, p in PICKS.items()}):
        raise ValueError('Missing or repeated R784 corrections')
    wanted = {f'{key}.{suffix}' for key, p in PICKS.items() for suffix in p[-2:]}
    bank, topics, chapters = {}, {}, defaultdict(list)
    for stem in ('physics', 'science'):
        pack = read(ROOT / f'content/subjects/{stem}.json')
        bank.update((q['id'], q) for q in pack['questions'] if q['id'] in wanted and not q.get('preview'))
        for t in pack['topics']:
            topics[t['id']] = t
            for i, e in enumerate(t['editions']):
                if 'chapter' in e:
                    chapters[e['name'], e['volume'], e['chapter']].append((t['id'], i))
    for key in {r['topic'] for r in updates}:
        topic = topics[key]
        previous = before_r784(topic)
        for i, old in enumerate(previous):
            row = rows.get((key, i))
            if row and (old != row['previous'] or row['current'] != topic['editions'][i]
                        or not has_page(row['current']) or topic['title'] != row['title']):
                raise ValueError(f'{key}: incorrect reading entry {i}')
    cases = []
    for key, (index, practice, grade, basic, transfer) in PICKS.items():
        topic, reading = topics[key], rows[key, index]['current']
        book = topic['editions'][practice]
        pair = [f'{key}.{basic}', f'{key}.{transfer}']
        if (any(reading[f] != book[f] for f in ('name', 'volume'))
                or reading.get('grade', topic['grade']) != grade or book['grade'] != grade
                or chapters[book['name'], book['volume'], book['chapter']] != [(key, practice)]
                or book['diagnostic_questions'] != pair or not has_page(book)
                or any(bank[q]['topic'] != key for q in pair)
                or [bool(bank[q].get('transfer')) for q in pair] != [False, True]):
            raise ValueError(f'{key}: wrong volume, chapter, grade or question pair')
        row = dict(book, id=key, topic=key, title=topic['title'], subject=topic['subject'],
                   topic_grade=topic['grade'], edition=book)
        cases.append((row, grade, topic['grade'] if grade != topic['grade'] else grade - 1))
    if len(bank) != 32 or len({(r['name'], r['volume']) for r, _, _ in cases}) != 12:
        raise ValueError('Expected 16 practice pairs covering all 12 volumes')
    return cases, bank


def run(executable):
    cases, bank = records()
    updates = read(ROOT / 'handoff/R784/locations.json')
    # Inspect each distinct topic once, including multiple revised slots.
    with serve(executable) as api:
        seen = {}
        for row in updates:
            key, i = row['topic'], row['index']
            if key not in seen:
                seen[key] = api('topics/' + key)
            detail = seen[key]
            topic = detail['topic']
            if (topic['id'] != key or topic['editions'][i] != row['current']
                    or i in detail['practice_pages'] or i in detail['practice_sections']):
                raise ValueError(f'{key}: stale reading metadata or unexpected practice slot at {i}')
    print(f'R784 · {len(updates)} reading entries across {len(seen)} topics')
    exercise(executable, 'R784', cases, bank, extra_books=[row for row, _, _ in cases])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
