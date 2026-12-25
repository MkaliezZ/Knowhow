"""Check the R721 textbook exercises, same-page labels and reviewed math on an isolated API."""
import argparse
from collections import Counter
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read
from check_r718_sessions import exclude
from check_r720_sessions import check_pool


HERE = ROOT / 'handoff/R721'


def scopes(row, topic, bank):
    grade, key, ids = row['grade'], row['topic'], row['diagnostic_questions']
    if (topic['subject'] != row['subject'] or topic['grade'] != row.get('topic_grade', topic['grade'])
            or not 1 <= grade <= 9 or not ids or len(set(ids)) != len(ids)):
        raise ValueError(f'Incorrect selection for {key}')
    if (any(bank[q]['topic'] != key or bank[q].get('preview') for q in ids)
            or [bool(bank[q].get('transfer')) for q in ids] != [False, True] * (len(ids) // 2)):
        raise ValueError(f'Invalid diagnostic modes for {key}')
    # Reused PEP 4–6 rows retain their original opening page. The matched exercise can
    # occur on the second page of that spread, which has a different selector.
    primary = row.get('current') or row.get('original') or row
    refs = [primary] + [a['current'] for a in row.get('aliases', [])]
    for ref in refs:
        names = ref.get('editions') or [ref.get('name') or ref['edition']]
        for name in names:
            volume, chapter = ref['volume'], ref['chapter']
            candidates = [
                e for e in topic['editions']
                if (e['name'], e['volume']) == (name, volume)
                and e.get('grade', topic['grade']) == grade
                and e.get('chapter') == chapter
            ]
            anchored = [e for e in candidates if e.get('diagnostic_questions') == ids
                        and e.get('reference') == ref['reference']
                        and e.get('unit', topic['unit']) == ref.get('unit', topic['unit'])]
            if not chapter or len(anchored) != 1:
                raise ValueError(f'No unique selection for {name} / {volume} / {chapter} / {key}')
            expected = '初中' if grade >= 7 or (grade == 6 and '五四' in name) else '小学'
            band = anchored[0].get('band', '小学' if grade <= 6 else '初中')
            if band != expected:
                raise ValueError(f'Wrong stage for {name} / {volume}')
            # For a populated chapter, the exact chapter takes precedence over broader
            # unit matches. A second row with the same selector must not leak other IDs.
            actual = {q for e in candidates if e.get('band', band) == band
                      for q in e.get('diagnostic_questions', [])}
            if actual != set(ids):
                raise ValueError(f'Unexpected additional page in {name} / {chapter} / {key}')
            scope = dict(subject=topic['subject'], grade=grade, band=band, edition=name,
                         volume=volume, unit=chapter, q=topic['title'])
            other = topic['grade'] if grade != topic['grade'] else grade + (1 if grade < 9 else -1)
            yield scope, key, ids, other


def records():
    groups = []
    for tag, count in [('english', 23), ('primary', 16), ('three', 10), ('pep3', 84),
                       ('pep46', 3), ('math-review', 137), ('math', 12)]:
        rows = read(HERE / f'{tag}.json')
        if tag == 'pep46':
            rows = rows['restored']
        subject = '数学' if tag.startswith('math') else '英语'
        if len(rows) != count or any(r['subject'] != subject for r in rows):
            raise ValueError(f'Incomplete {tag} handoff')
        groups.append((tag, rows))
    wanted = {r['topic'] for _, rows in groups for r in rows}
    topics, bank = {}, {}
    content = ROOT / 'content'
    for path in [content / 'curriculum.json', content / 'subjects/math.json',
                 *sorted((content / 'subjects').glob('english*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in wanted)
    checked = []
    seen = set()
    for tag, rows in groups:
        cases = [case for r in rows for case in scopes(r, topics[r['topic']], bank)]
        if tag == 'three' and len(cases) != 20:
            raise ValueError('Expected all ten short PEP grade 3 labels as well')
        if tag == 'pep3' and Counter(len(c[2]) for c in cases) != {2: 83, 12: 1}:
            raise ValueError('Missing the PEP alphabet question pool')
        for scope, key, _, _ in cases:
            marker = key, tuple(scope.items())
            if marker in seen:
                raise ValueError(f'Duplicate textbook selection for {key}: {scope}')
            seen.add(marker)
        checked.append((tag, cases))
    return checked, bank


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        for label, cases in groups:
            learner = api('learners', nickname='R721 ' + label)['id']
            for scope, key, ids, other in cases:
                if len(ids) == 2:
                    exercise(api, learner, scope, {key: ids}, bank)
                else:
                    check_pool(api, learner, scope, key, set(ids), bank)
                exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=other)
                exclude(api, scope, band='小学' if scope['band'] == '初中' else '初中')
            print(f'R721 {label} OK · {len(cases)} selections, {len(cases) * 2} answers, '
                  'resumptions, grade and stage exclusions', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
