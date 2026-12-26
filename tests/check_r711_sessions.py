"""Replay R711 Grade 5 selections and senior politics chapters against a temporary API database."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read

BATCH = ROOT / 'handoff/R711'
POLITICS = '思想政治'
PEP = {'人教版（旧版）', '人教版（2011课标）'}
EDGES = 'math.cuboid-edge-lengths-by-parallel-groups'


def content():
    # Two old politics chapter members and MA5-G06 are in the base curriculum.
    topics, bank = {}, {}
    for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/politics'):
        data = read(ROOT / f'content/{name}.json')
        for rows, target in ((data['topics'], topics), (data['questions'], bank)):
            for row in rows:
                if row['id'] in target:
                    raise ValueError(f'Duplicate ID: {row["id"]}')
                target[row['id']] = row
    return topics, bank


def selection(entry, topic):
    return dict(entry, topic=topic['id'], subject=topic['subject'], topic_grade=topic['grade'],
                questions=entry['diagnostic_questions'])


def grade_five(topics):
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    audit = read(BATCH / 'audit.json')
    for group, series, math, english in [(new, 'F', 39, 32), (review, 'G', 16, 16)]:
        expected = {f'{code}5-{series}{n:02d}': subject
                    for code, subject, count in [('MA', '数学', math), ('EN', '英语', english)]
                    for n in range(1, count + 1)}
        if len(group) != len(expected) or {p['activity']: p['subject'] for p in group} != expected:
            raise ValueError('Incomplete or duplicate Grade 5 selections')
        for p in group:
            if (p['grade'] != 5 or p['topic_grade'] != 5 or p['band'] != '小学'
                    or p['questions'] != p['route_questions'] or p['section'] != p['route_section']):
                raise ValueError(f'Wrong grade, evidence or question pair for {p["topic"]}')
    tasks = {p['activity']: p for p in review}
    paired = tasks['MA5-G11']
    if (paired['topic'] != 'math.simple-paired-random-outcomes-organized-count'
            or paired['questions'] != [paired['topic'] + suffix for suffix in ('.q1', '.q3')]):
        raise ValueError('MA5-G11 must use q1 and q3')
    if (tasks['EN5-G09']['reference'] != tasks['EN5-G10']['reference']
            or tasks['EN5-G09']['chapter'] == tasks['EN5-G10']['chapter']):
        raise ValueError('The two English tasks on page 51 must remain separately selectable')

    if (Counter(p['subject'] for p in audit) != {'数学': 21, '英语': 21}
            or len({p['reference'] for p in audit}) != 42):
        raise ValueError('Missing original Beijing placements')
    original = []
    for p in audit:
        key = p['topic']
        topic = topics[key]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if (topic['subject'] != p['subject'] or topic['grade'] != 5 or entry['grade'] != 5
                or entry['band'] != '小学' or entry['volume'] != '五年级下册'
                or entry['name'] != ('北京版' if p['subject'] == '数学' else '北京版小学英语（平台教材）')):
            raise ValueError(f'Wrong Beijing textbook for {key}')
        suffixes = ('.q1', '.q2')
        if key == EDGES:
            suffixes = ('.q1', '.q3')
        elif key == 'english.ask-about-a-found-item':
            suffixes = ('.r665.basic', '.r665.transfer')
        if (p['questions'] != [key + suffix for suffix in suffixes]
                or not any(r['questions'] == p['questions'] and r['section'] == p['section']
                           for r in p['pair_evidence'])):
            raise ValueError(f'Missing original question evidence for {key}')
        original.append(selection(entry, topic))

    # Eight paired tasks have a second PEP name. The Beijing edge task also
    # appears on PEP page 19 under both names. Check the material, then replay all ten.
    mirrors = []
    aliases = {tasks[f'MA5-G{n:02d}']['topic'] for n in (1, 4, 6, 7, 10, 14, 15, 16)}
    for p in new + review + original:
        key = p['topic']
        entries = [e for e in topics[key]['editions'] if e.get('diagnostic_questions') == p['questions']]
        selected, = [e for e in entries if e['name'] == p['name'] and e['reference'] == p['reference']]
        if p.get('activity') == 'EN5-G14':
            # R721 also lets students start this two-page reading on the left page.
            reading, = [r for r in read(BATCH.parent / 'R721/pep46.json')['restored']
                        if r['topic'] == key]
            start = dict(reading['original'], diagnostic_questions=p['questions'])
            if (len(entries) != 2 or start not in entries or selected != reading['matched']
                    or not start['reference'].endswith('/77.jpg')
                    or not selected['reference'].endswith('/78.jpg')):
                raise ValueError(f'Wrong two-page source for {key}')
            continue
        if key not in aliases | {EDGES}:
            if len(entries) != 1:
                raise ValueError(f'Unexpected other placement of {key}')
            continue
        first, second = [e for e in entries if e['name'] in PEP]
        if ({first['name'], second['name']} != PEP or first != dict(second, name=first['name'])
                or len(entries) != 2 + int(key == EDGES) or first['grade'] != 5
                or first['volume'] != '五年级下册'):
            raise ValueError(f'Out-of-sync PEP entries for {key}')
        if key == EDGES and ('第19页' not in first['chapter'] or not first['reference'].endswith('/24.jpg')):
            raise ValueError('Missing PEP page 19 for the original Beijing page 3 pair')
        mirrors.extend(selection(e, topics[key]) for e in entries if e is not selected)
    shared = read(BATCH / 'math-shared.json')
    if (len(shared) != 2 or {p['edition']['name'] for p in shared} != PEP
            or any(p['topic'] != EDGES or p['printed'] != 19 or p['leaf'] != 24
                   or p['reference'] != p['edition']['reference']
                   or selection(p['edition'], topics[EDGES]) not in mirrors for p in shared)):
        raise ValueError('PEP shared sources differ from the selected content entries')
    if len(mirrors) != 10 or len({p['topic'] for p in new + review + original}) != 145:
        raise ValueError('Missing Grade 5 topics or mirrors')
    return new + review + original + mirrors


def politics_pages(topics):
    pages = read(BATCH / 'others.json')
    changes = read(BATCH / 'changes.json')
    current = {(c['topic'], c['current']['reference']): c for c in changes}
    if (len(changes) != 45 or len(current) != 45 or len({p['topic'] for p in pages}) != 30
            or len({(p['name'], p['volume']) for p in pages}) != 21
            or Counter((p['grade'], p['topic_grade']) for p in pages) !=
            {(10, 10): 1, (10, 12): 4, (11, 11): 17, (11, 12): 3, (12, 12): 20}):
        raise ValueError('Missing politics selections or teaching grades')
    for p in pages:
        key = p['topic']
        c = current[key, p['reference']]
        e = c['current']
        if (p['subject'] != POLITICS or c['action'] != 'append' or e not in topics[key]['editions']
                or any(e[k] != p[k] for k in ('grade', 'name', 'volume', 'chapter', 'unit', 'location'))
                or c['previous']['grade'] != p['grade'] or p['topic_grade'] != topics[key]['grade']
                or e.get('grade_range') or p.get('grade_range') or c['section'] != p['section']
                or p['standard_action'] != 'register' or c['standard_action'] != 'register'
                or any(pair != p['questions'] for pair in
                       (e['diagnostic_questions'], c['standard_questions'], p['standard_questions']))
                or (p['grade'] != p['topic_grade'] and
                    not (p.get('bridge_outcome') and p.get('bridge_standard_pages')))):
            raise ValueError(f'Wrong politics page, grade or question evidence for {key}')
    return pages


def selections(topics, bank):
    pages = grade_five(topics) + politics_pages(topics)
    if (len(pages) != 200 or len({p['topic'] for p in pages}) != 175
            or len({(p['name'], p['volume'], p['chapter']) for p in pages}) != 200
            or len({tuple(p['questions']) for p in pages}) != 190):
        raise ValueError('Missing or ambiguous textbook placement')
    selected = {}
    for p in pages:
        if len(p['questions']) != 2:
            raise ValueError(f'Expected one pair for {p["chapter"]}')
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if (q['topic'] != p['topic'] or q.get('preview') or bool(q.get('transfer')) != bool(i)
                    or (p['subject'] == POLITICS and not q.get('textbook_only'))
                    or (p.get('activity', '').startswith(('MA5-F', 'EN5-F'))
                        and (q.get('textbook_only') or q.get('audio')))):
                raise ValueError(f'Wrong topic, visibility or pair order for {qid}')
            selected[qid] = q
    if len(selected) != 380 or sum(bool(q.get('audio')) for q in selected.values()) != 6:
        raise ValueError('Wrong number of questions or listening prompts')
    return pages, selected


def exclusions(api, scope):
    # Always probe both other high school grades, including a different topic's
    # primary grade when a book uses an earlier teaching grade.
    checks = (4, 6) if scope['grade'] == 5 else sorted({10, 11, 12} - {scope['grade']})
    for grade in checks:
        result = api('topics?' + urlencode(dict(scope, grade=grade)))
        if result['total'] or result['items']:
            raise ValueError(f'Unexpected grade {grade} for {scope}')
    return len(checks)


def old_chapters(topics):
    previous = [(c['topic'], c['previous']) for c in read(BATCH / 'changes.json')]
    deferred = read(BATCH / 'deferred.json')
    previous.extend((d['topic'], d['edition']) for d in deferred)
    if (len(previous), len(deferred), len({k for k, _ in previous})) != (54, 9, 37):
        raise ValueError('Missing original or deferred politics chapters')
    scopes = set()
    for key, e in previous:
        if e not in topics[key]['editions'] or e.get('diagnostic_questions'):
            raise ValueError(f'Original chapter changed for {key}')
        scopes.add((e['grade'], e['name'], e['volume'], e['chapter']))
    members = defaultdict(set)
    exact = set()
    assigned = defaultdict(set)
    for key, topic in topics.items():
        if topic['subject'] != POLITICS:
            continue
        for e in topic['editions']:
            grade = e.get('grade', topic['grade'])
            # Search accepts either a unit or chapter. Only an exact chapter
            # binds its own question IDs in Session::start_in_scope.
            for label in {e.get('unit', topic['unit']), e.get('chapter')}:
                group = grade, e['name'], e['volume'], label
                if group not in scopes:
                    continue
                members[group].add(key)
                if label == e.get('chapter'):
                    exact.add((group, key))
                    if e.get('diagnostic_questions'):
                        assigned[group, key].update(e['diagnostic_questions'])
    # R739 adds one topic via the Grade 10 unit, not via an exact legacy chapter.
    extra = ((10, '统编版普通高中思想政治', '必修2 经济与社会', '第二课 我国的社会主义市场经济体制'),
             'politics.externality-cost-incidence')
    if (extra[1] not in members.get(extra[0], set()) or extra in exact or extra in assigned):
        raise ValueError('The additional R739 topic must match the unit only')
    if (len(scopes) != 49 or members.keys() != scopes or len(exact) != 80
            or Counter(g[0] for g, keys in members.items() for _ in keys) != {10: 29, 11: 34, 12: 21}
            or Counter(map(len, assigned.values())) != {2: 2}):
        raise ValueError('Unexpected politics chapter membership or bound pairs')
    return members, assigned


def check_old_politics(api, learner, topics, bank):
    members, assigned = old_chapters(topics)
    base = f'learners/{learner}/diagnoses'
    total = excluded = 0
    for group, expected in members.items():
        grade, name, volume, chapter = group
        scope = dict(subject=POLITICS, grade=grade, edition=name, volume=volume, unit=chapter)
        excluded += exclusions(api, scope)
        result = api('topics?' + urlencode(scope) + '&limit=200')
        if result['total'] != len(expected) or {t['id'] for t in result['items']} != expected:
            raise ValueError(f'Wrong original politics chapter membership: {scope}')
        count = 2 * len(expected)
        session = api(base, scope=scope, budget=max(8, count))
        url = base + '/' + session['id']
        seen = Counter()
        for i in range(count):
            item = session['next']
            if not item or api(url) != session or session['report']['answered'] != i:
                raise ValueError(f'Failed to resume original chapter {scope}')
            key = item['topic']
            q = bank[item['id']]
            choices = assigned.get((group, key))
            if (key not in expected or q['topic'] != key or q.get('preview') or seen[key] >= 2
                    or (q['id'] not in choices if choices else q.get('textbook_only'))
                    or bool(q.get('transfer')) != bool(seen[key])
                    or any(item.get(k) != q.get(k) for k in ('prompt', 'hint', 'type', 'options', 'unit', 'audio'))):
                raise ValueError(f'Unexpected question in original chapter {scope}: {item["id"]}')
            result = api(url + '/answer', question=q['id'], answer=answer(q))
            correction = result['correction']
            if (correction['question'] != q['id'] or not correction['correct']
                    or correction['feedback'] != q['feedback']):
                raise ValueError(f'Incorrect grading in {scope}: {q["id"]}')
            session = result['session']
            seen[key] += 1
        report = session['report']
        if (session['next'] or api(url) != session or report['answered'] != count or set(report['focus']) != expected
                or any(seen[k] != 2 or report['topics'][k] != 'demonstrated' for k in expected)):
            raise ValueError(f'Incomplete original chapter: {scope}')
        total += len(expected)
    if total != 84 or excluded != 98:
        raise ValueError('Incomplete original politics coverage')
    print(f'R711 original politics: {len(members)} chapters, {total} selections, '
          f'{2 * total} answers and resumptions, {excluded} grade exclusions')


def main(executable):
    topics, bank = content()
    pages, selected = selections(topics, bank)
    counts = Counter()
    excluded = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R711 五下数英和高中思想政治选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, selected).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            excluded += exclusions(api, scope)
            exercise(api, learner, scope, pairs, selected)
            counts[subject] += len(pairs)
        check_old_politics(api, learner, topics, bank)
    if counts != {'数学': 86, '英语': 69, POLITICS: 45} or excluded != 400:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R711 OK: {len(pages)} placements, {len(selected) // 2} pairs, {counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
