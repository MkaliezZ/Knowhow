"""Check R723's exact English and math chapter selections against a temporary API database."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read
from check_r718_sessions import exclude
from check_r722_sessions import selected


HERE = ROOT / 'handoff/R723'
COUNTS = {
    'english': ('英语', {6: 2, 7: 7, 8: 60, 9: 11}),
    'math': ('数学', {1: 4, 2: 2, 3: 2, 5: 1}),
}


def active_topic(row):
    # Two math entries moved to topics that preserve the condition given on the page.
    return row['lesson']['topic'] if 'lesson' in row else row['topic']


def records():
    batches = {tag: read(HERE / f'{tag}.json') for tag in COUNTS}
    wanted = {active_topic(r) for batch in batches.values() for r in batch}
    if {r['id'] for r in batches['math'] if active_topic(r) != r['topic']} != {259, 369}:
        raise ValueError('Expected the rectangle and same-denominator math reassignments')
    topics, bank = {}, {}
    content = ROOT / 'content'
    for path in [content / 'curriculum.json', content / 'subjects/math.json',
                 *sorted((content / 'subjects').glob('english*.json'))]:
        pack = read(path)
        topics.update((t['id'], t) for t in pack['topics'] if t['id'] in wanted)
        bank.update((q['id'], q) for q in pack['questions'] if q['topic'] in wanted)
    groups, seen = [], set()
    for tag, rows in batches.items():
        subject, counts = COUNTS[tag]
        if Counter(r['current']['grade'] for r in rows) != counts:
            raise ValueError(f'Incomplete R723 {tag} handoff')
        cases = []
        for r in rows:
            key, entry = active_topic(r), r['current']
            topic = topics[key]
            if entry not in topic['editions'] or entry['grade'] != r['original']['grade']:
                raise ValueError(f'Missing R723 source or changed textbook grade: {key}')
            row = dict(entry, subject=subject, topic=key, edition=entry['name'],
                       title=topic['title'], topic_grade=topic['grade'])
            scope, _, pool, other = selected(row, topic, bank)
            pair = entry['diagnostic_questions']
            if pool != set(pair):
                raise ValueError(f'Unexpected questions in {scope}: {pool}')
            marker = tuple(scope.items())
            if marker in seen:
                raise ValueError(f'Duplicate selector: {scope}')
            seen.add(marker)
            cases.append((scope, key, pair, other))
        groups.append((tag, cases))
    return groups, bank


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        for label, cases in groups:
            learner = api('learners', nickname='R723 ' + label)['id']
            for scope, key, pair, other in cases:
                exercise(api, learner, scope, {key: pair}, bank)
                exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=other)
                exclude(api, scope, band='初中' if scope['band'] == '小学' else '小学')
            print(f'R723 {label} OK · {len(cases)} selections, {len(cases) * 2} answers, '
                  'resumptions, grade and stage exclusions', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
