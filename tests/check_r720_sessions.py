"""Check the new pages and earlier-grade English selections on an isolated local server."""
import argparse
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, exercise, read
from check_r718_sessions import exclude
from check_r719_sessions import placements

HERE = ROOT / 'handoff/R720'


def reviewed(row, topic, bank):
    current = row.get('current', {})
    grade = row['grade']
    name = current.get('name', row.get('edition'))
    volume = current.get('volume', row.get('volume'))
    selector = row.get('selector') or row.get('chapter') or row['unit']
    band = row.get('band', '初中')
    scope = dict(subject='英语', grade=grade, band=band, edition=name, volume=volume,
                 unit=selector, q=topic['title'])
    entries = [e for e in topic['editions']
               if (e.get('grade'), e['name'], e['volume']) == (grade, name, volume)
               and selector in (e.get('chapter'), e.get('unit', topic['unit']))
               and e.get('band', '小学' if grade <= 6 else '初中') == band
               and e.get('diagnostic_questions')]
    exact = [e for e in entries if e.get('chapter') == selector]
    allowed = {q for e in exact or entries for q in e['diagnostic_questions']}
    if 'active' in row:
        expected = {q for e in row['active'] for q in e['diagnostic_questions']}
    elif row['chapter']:
        expected = set(row['questions'])
    else:
        # The two PEP unit navigation entries resolve to their scored sections.
        expected = {q for e in entries for q in e['diagnostic_questions'] if e.get('chapter')}
    if allowed != expected or topic['grade'] != row['topic_grade'] or grade >= topic['grade']:
        raise ValueError(f'Different textbook scope: {scope}')
    if (any(bank[q].get('preview') or bank[q]['topic'] != row['topic'] for q in allowed)
            or {bool(bank[q].get('transfer')) for q in allowed} != {True, False}):
        raise ValueError(f'Invalid practice modes: {scope}')
    return scope, row['topic'], allowed


def check_pool(api, learner, scope, topic, allowed, bank):
    """Several historical selectors pool multiple alternatives. Check the actual draws."""
    result = api('topics?' + urlencode(scope))
    if result['total'] != 1 or result['items'][0]['id'] != topic:
        raise ValueError(f'Expected a single topic for {scope}')
    path = f'learners/{learner}/diagnoses'
    session = api(path, scope=scope, budget=8)
    url = path + '/' + session['id']
    for step in range(2):
        item = session['next']
        if (not item or item['topic'] != topic or item['id'] not in allowed
                or api(url) != session or session['report']['answered'] != step):
            raise ValueError(f'Wrong choice or resume for {scope}')
        q = bank[item['id']]
        if bool(q.get('transfer')) != bool(step) or any(
            item.get(k) != q.get(k) for k in ('prompt', 'hint', 'type', 'options', 'unit', 'audio')
        ):
            raise ValueError(q['id'])
        result = api(url + '/answer', question=q['id'], answer=answer(q))
        c = result['correction']
        if not c['correct'] or c['question'] != q['id'] or c['feedback'] != q['feedback']:
            raise ValueError(f'Wrong correction for {q["id"]}')
        session = result['session']
    report = session['report']
    if (session['next'] or report['answered'] != 2 or report['focus'] != [topic]
            or report['topics'][topic] != 'demonstrated' or api(url) != session):
        raise ValueError(f'Unexpected extra exercise or lost report: {scope}')


def records():
    lessons = [read(HERE / f'{group}.json') for group in ('math', 'six', 'nine')]
    new = sum(lessons, [])
    earlier = read(HERE / 'placements.json')
    bridge = read(HERE / 'bridge.json')
    if ([len(g) for g in lessons] != [8, 5, 14] or len({r['topic'] for r in new}) != 27
            or len(earlier) != 39 or len(bridge) != 28):
        raise ValueError('Incomplete R720 selections')
    needed = {r['topic'] for r in new + earlier + bridge}
    topics, questions = {}, {}
    content = ROOT / 'content'
    for path in [content / 'curriculum.json', content / 'subjects/math.json',
                 *sorted((content / 'subjects').glob('english*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in needed)
        questions.update((q['id'], q) for q in data['questions'] if q['topic'] in needed)
    groups = [('new', [(s, k, set(pair)) for s, k, pair, _ in placements(new, topics, questions)])]
    for label, rows in [('restored', [r for r in earlier if r['action'] != '已有入口']),
                        ('retained', [r for r in earlier if r['action'] == '已有入口']),
                        ('bridge', bridge)]:
        groups.append((label, [reviewed(r, topics[r['topic']], questions) for r in rows]))
    return groups, questions


def main(executable):
    groups, bank = records()
    with serve(executable) as api:
        for label, cases in groups:
            learner = api('learners', nickname='R720 ' + label)['id']
            for scope, topic, allowed in cases:
                if len(allowed) == 2:
                    pair = sorted(allowed, key=lambda k: bool(bank[k].get('transfer')))
                    exercise(api, learner, scope, {topic: pair}, bank)
                else:
                    check_pool(api, learner, scope, topic, allowed, bank)
                grade = scope['grade']
                exclude(api, {k: v for k, v in scope.items() if k != 'band'},
                        grade=grade + (1 if grade < 9 else -1))
                exclude(api, scope, band='小学' if scope['band'] == '初中' else '初中')
            print(f'R720 {label} OK · {len(cases)} selections, {2 * len(cases)} answers, '
                  'resumptions, grade and stage exclusions', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
