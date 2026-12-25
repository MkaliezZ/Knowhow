"""Exercise every R722 textbook entry, including alternate labels and shared chapter pools."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, exercise, read
from check_r718_sessions import exclude
from check_r720_sessions import check_pool


HERE = ROOT / 'handoff/R722'
COUNTS = {
    'english': ('英语', {3: 165, 4: 124, 5: 108, 6: 49}),
    'math': ('数学', {1: 1, 3: 1, 4: 6, 5: 3, 7: 6, 8: 22, 9: 2}),
}


def band(grade):
    return '小学' if grade <= 6 else '初中'


def selected(row, topic, bank):
    """Check an exact page independently of what its public chapter selector can pool."""
    key, grade, ids = row['topic'], row['grade'], row['diagnostic_questions']
    if (topic['subject'], topic['title'], topic['grade']) != (
            row['subject'], row['title'], row['topic_grade']):
        raise ValueError(f'Wrong topic or main grade for {key}')
    if (len(ids) != 2 or ids[0] == ids[1]
            or any(bank[q]['topic'] != key or bank[q].get('preview')
                   or bool(bank[q].get('transfer')) != bool(i) for i, q in enumerate(ids))):
        raise ValueError(f'Wrong basic/transfer pair: {ids}')
    stage = band(grade)
    selector = row['chapter']
    if not selector:
        raise ValueError(f'Missing chapter for {key}')
    scope = dict(subject=row['subject'], grade=grade, band=stage, edition=row['edition'],
                 volume=row['volume'], unit=selector, q=topic['title'])
    # The API gives populated chapters precedence over broader units with the
    # same name. Keep the textbook grade here even if the topic belongs elsewhere.
    matches = []
    for e in topic['editions']:
        level = e.get('grade', topic['grade'])
        lo, hi = e.get('grade_range', (level, level))
        if (lo <= grade <= hi and e.get('band', band(grade)) == stage
                and (e['name'], e['volume'], e.get('chapter')) ==
                (row['edition'], row['volume'], selector)):
            matches.append(e)
    anchors = [e for e in matches if e.get('grade', topic['grade']) == grade
               and e.get('unit', topic['unit']) == row['unit']
               and e.get('reference') == row['reference'] and e.get('diagnostic_questions') == ids]
    if len(anchors) != 1:
        raise ValueError(f'No unique source for {scope} / {row["reference"]}')
    allowed = {q for e in matches for q in e.get('diagnostic_questions', [])}
    other = topic['grade'] if topic['grade'] != grade else grade + (1 if grade < 9 else -1)
    return scope, key, allowed, other


def records():
    groups = [(tag, read(HERE / f'{tag}.json')) for tag in COUNTS]
    needed = {r['topic'] for _, rows in groups for r in rows}
    topics, bank = {}, {}
    content = ROOT / 'content'
    for file in [content / 'curriculum.json', content / 'subjects/math.json',
                 *sorted((content / 'subjects').glob('english*.json'))]:
        data = read(file)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in needed)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in needed)
    checked = []
    for tag, rows in groups:
        subject, by_grade = COUNTS[tag]
        if (Counter(r['grade'] for r in rows) != by_grade or any(r['subject'] != subject for r in rows)):
            raise ValueError(f'Incomplete R722 {tag} handoff')
        declared = defaultdict(set)
        seen, cases = set(), []
        for row in rows:
            case = selected(row, topics[row['topic']], bank)
            scope, key, allowed, other = case
            selector = key, tuple(scope.items())
            page = selector, row['reference'], row['unit'], tuple(row['diagnostic_questions'])
            if page in seen:
                raise ValueError(f'Duplicate registration: {scope} / {row["reference"]}')
            seen.add(page)
            declared[selector].update(row['diagnostic_questions'])
            # Two placements with the same public selector still get separate runs.
            cases.append(case)
        for scope, key, allowed, _ in cases:
            if allowed != declared[key, tuple(scope.items())]:
                raise ValueError(f'Undeclared questions in chapter pool: {scope}')
        checked.append((tag, cases))
        if tag == 'math':
            aliases = []
            for row in rows:
                if row['index'] in (36, 37):
                    case = selected(dict(row, edition='人教版（旧版）'), topics[row['topic']], bank)
                    if case[2] != set(row['diagnostic_questions']):
                        raise ValueError(f"Reprint mismatch: {row['chapter']}")
                    aliases.append(case)
            if len(aliases) != 2:
                raise ValueError('Missing fourth-grade reprints')
            checked.append(('reprints', aliases))
    return checked, bank


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        for label, cases in groups:
            learner = api('learners', nickname='R722 ' + label)['id']
            pooled = 0
            for scope, key, allowed, other in cases:
                if len(allowed) == 2:
                    pair = sorted(allowed, key=lambda q: bool(bank[q].get('transfer')))
                    exercise(api, learner, scope, {key: pair}, bank)
                else:
                    pooled += 1
                    check_pool(api, learner, scope, key, allowed, bank)
                exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=other)
                exclude(api, scope, band='小学' if scope['band'] == '初中' else '初中')
            print(f'R722 {label} OK · {len(cases)} entries ({pooled} pooled), '
                  f'{2 * len(cases)} answers, resumptions, grade and stage exclusions', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
