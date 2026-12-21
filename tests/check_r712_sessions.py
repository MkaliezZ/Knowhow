"""Replay R712 Grade 6 selections and IT chapters against a temporary API database."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read

BATCH = ROOT / 'handoff/R712'
IT = '信息科技'
PEP = {'人教版（旧版）', '人教版（2011课标）'}
DISC = 'math.bnu-six-lower-exposed-disc'


def content():
    topics, bank = {}, {}
    for name in ('curriculum', 'subjects/math', 'subjects/english-primary', 'subjects/information-technology',
                 'subjects/information-technology-senior'):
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


def grade_six(topics):
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    audit = read(BATCH / 'audit.json')
    for group, series, math, english in [(new, 'F', 40, 41), (review, 'G', 16, 16)]:
        expected = {f'{code}6-{series}{n:02d}': subject
                    for code, subject, count in [('MA', '数学', math), ('EN', '英语', english)]
                    for n in range(1, count + 1)}
        if len(group) != len(expected) or {p['activity']: p['subject'] for p in group} != expected:
            raise ValueError('Incomplete or duplicate Grade 6 selections')
        junior = {'EN6-G02', 'EN6-G05', 'EN6-G09', 'EN6-G12', 'EN6-G13', 'MA6-G13'}
        for p in group:
            five_four = p['activity'] in junior
            if (p['grade'] != 6 or p['topic_grade'] != 6 or p['band'] != ('初中' if five_four else '小学')
                    or five_four != ('五四' in p['name'])
                    or p['questions'] != p['route_questions'] or p['section'] != p['route_section']):
                raise ValueError(f'Wrong grade, evidence or question pair for {p["topic"]}')
    tasks = {p['activity']: p for p in review}
    for code in ('MA6-G03', 'MA6-G05', 'MA6-G11'):
        p = tasks[code]
        if p['questions'] != [p['topic'] + suffix for suffix in ('.q1', '.q3')]:
            raise ValueError(f'{code} must use q1 and q3')

    if (Counter(p['subject'] for p in audit) != {'数学': 21, '英语': 21}
            or len({p['reference'] for p in audit}) != 42):
        raise ValueError('Missing original Beijing placements')
    original = []
    for p in audit:
        key = p['topic']
        topic = topics[key]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if (topic['subject'] != p['subject'] or topic['grade'] != 6 or entry['grade'] != 6
                or entry['band'] != '小学' or entry['volume'] != '六年级下册'
                or entry['name'] != ('北京版' if p['subject'] == '数学' else '北京版小学英语（平台教材）')):
            raise ValueError(f'Wrong Beijing textbook for {key}')
        suffixes = ('.q1', '.q2')
        if key == DISC:
            suffixes = ('.bnu-six-lower-page-guide-p6-basic', '.bnu-six-lower-page-guide-p6-transfer')
        elif key == 'english.match-a-lost-pet-to-a-description':
            suffixes = ('.r668.basic', '.r668.transfer')
        if (p['questions'] != [key + suffix for suffix in suffixes]
                or not any(r['questions'] == p['questions'] and r['section'] == p['section']
                           for r in p['pair_evidence'])):
            raise ValueError(f'Missing original question evidence for {key}')
        original.append(selection(entry, topic))

    # Replay seven PEP aliases, the senior cylinder volume pair, the second
    # English chapter on have got, and the BNU copy of the Beijing page 5 pair.
    mirrors = []
    aliases = {tasks[f'MA6-G{n:02d}']['topic'] for n in (1, 2, 8, 9, 11, 12, 15)}
    cylinder, family = (tasks[code]['topic'] for code in ('MA6-G01', 'EN6-G02'))
    shared, = read(BATCH / 'math-shared.json')
    for p in new + review + original:
        key = p['topic']
        topic = topics[key]
        entries = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']]
        selected, = [e for e in entries if all(e.get(k) == p[k] for k in
                     ('name', 'grade', 'volume', 'chapter', 'reference'))]
        if key in aliases:
            first, second = [e for e in entries if e['name'] in PEP]
            if ({first['name'], second['name']} != PEP or first != dict(second, name=first['name'])
                    or len(entries) != 2 + int(key == cylinder) or first['grade'] != 6
                    or first['volume'] != '六年级下册'):
                raise ValueError(f'Out-of-sync PEP entries for {key}')
            if key == cylinder:
                senior, = [e for e in entries if e['name'] == '人教A版']
                if (senior['grade'] != 10 or senior['band'] != '高中' or senior['volume'] != '必修 第二册'
                        or not senior['reference'].endswith('#page=129')):
                    raise ValueError('Missing senior cylinder classroom selection')
        elif key == family:
            other, = [e for e in entries if e is not selected]
            if (other['name'] != selected['name'] or other['volume'] != selected['volume']
                    or other['grade'] != 6 or other['chapter'] == selected['chapter']
                    or other['reference'] != selected['reference'].removesuffix('/26.jpg') + '/27.jpg'):
                raise ValueError('The two have got chapters must stay independently selectable')
        elif key == DISC:
            other, = [e for e in entries if e is not selected]
            if (shared['topic'] != DISC or shared['edition'] != other or shared['printed'] != 6
                    or shared['leaf'] != 10 or shared['reference'] != other['reference']
                    or other['name'] != '北师大版（2011课标）' or other['grade'] != 6):
                raise ValueError('Missing the BNU page 6 copy of the Beijing page 5 pair')
        elif len(entries) != 1:
            raise ValueError(f'Unexpected other placement of {key}')
        mirrors.extend(selection(e, topic) for e in entries if e is not selected)
    if len(mirrors) != 10 or len({p['topic'] for p in new + review + original}) != 155:
        raise ValueError('Missing Grade 6 topics or mirrors')
    return new + review + original + mirrors


def it_pages(topics, bank):
    pages = read(BATCH / 'others.json')
    changes = read(BATCH / 'changes.json')
    original = read(BATCH / 'it-original.json')
    if (len(original) != 32 or {t['topic'] for t in original} != {p['topic'] for p in pages}
            or sum(len(t['editions']) for t in original) != 120
            or sum(len(t['questions']) for t in original) != 120):
        raise ValueError('Incomplete IT baseline')
    for t in original:
        topic = topics[t['topic']]
        if (topic['grade'] != t['grade'] or any(e not in topic['editions'] for e in t['editions'])
                or any(q != bank[q['id']] for q in t['questions'])):
            raise ValueError(f'Changed original IT content for {t["topic"]}')
    current = {(c['topic'], c['current']['reference']): c for c in changes}
    if (len(pages) != 34 or len(changes) != 34 or len(current) != 34 or len({p['topic'] for p in pages}) != 32
            or len({(p['name'], p['volume']) for p in pages}) != 20
            or Counter((p['grade'], p['topic_grade']) for p in pages) !=
            {
                (10, 10): 8, (10, 12): 2, (11, 11): 19, (11, 10): 2,
                (12, 12): 1, (10, 11): 1, (11, 12): 1,
            }):
        raise ValueError('Missing IT selections or teaching grades')
    for p in pages:
        key = p['topic']
        c = current[key, p['reference']]
        e = c['current']
        if (p['subject'] != IT or c['action'] != 'append' or e not in topics[key]['editions']
                or any(e[k] != p[k] for k in ('grade', 'name', 'volume', 'chapter', 'unit', 'location'))
                or c['previous'].get('grade', topics[key]['grade']) != p['grade'] or p['topic_grade'] != topics[key]['grade']
                or e.get('grade_range') or p.get('grade_range') or c['section'] != p['section']
                or p['standard_action'] != 'register' or c['standard_action'] != 'register'
                or any(pair != p['questions'] for pair in
                       (e['diagnostic_questions'], c['standard_questions'], p['standard_questions']))
                or (p['grade'] != p['topic_grade'] and
                    not (p.get('classroom_observation')
                         and f"原登记{p['grade']}年级" in p['grade_note']
                         and f"主年级为{p['topic_grade']}" in p['grade_note']))):
            raise ValueError(f'Wrong IT page, grade or question evidence for {key}')
    return pages


def selections(topics, bank):
    pages = grade_six(topics) + it_pages(topics, bank)
    if (len(pages) != 199 or len({p['topic'] for p in pages}) != 187
            or len({(p['name'], p['volume'], p['chapter']) for p in pages}) != 199
            or len({tuple(p['questions']) for p in pages}) != 189):
        raise ValueError('Missing or ambiguous textbook placement')
    selected = {}
    for p in pages:
        if len(p['questions']) != 2:
            raise ValueError(f'Expected one pair for {p["chapter"]}')
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if (q['topic'] != p['topic'] or q.get('preview') or bool(q.get('transfer')) != bool(i)
                    or (p['subject'] == IT and not q.get('textbook_only'))
                    or (p.get('activity', '').startswith(('MA6-F', 'EN6-F'))
                        and (q.get('textbook_only') or q.get('audio')))):
                raise ValueError(f'Wrong topic, visibility or pair order for {qid}')
            selected[qid] = q
    if len(selected) != 378 or sum(bool(q.get('audio')) for q in selected.values()) != 12:
        raise ValueError('Wrong number of questions or listening prompts')
    return pages, selected


def exclusions(api, scope):
    grade = scope['grade']
    checks = sorted({10, 11, 12} - {grade}) if grade >= 10 else (grade - 1, grade + 1)
    if scope['edition'] == '人教A版':
        checks.append(6)
    for grade in checks:
        result = api('topics?' + urlencode(dict(scope, grade=grade)))
        if result['total'] or result['items']:
            raise ValueError(f'Unexpected grade {grade} for {scope}')
    return len(checks)


def old_chapters(topics):
    previous = [(c['topic'], c['previous']) for c in read(BATCH / 'changes.json')]
    deferred = read(BATCH / 'deferred.json')
    if (any(e.get('diagnostic_questions') for _, e in previous)
            or sum(bool(d['edition'].get('diagnostic_questions')) for d in deferred) != 3):
        raise ValueError('Unexpected pair in an old IT edition')
    previous.extend((d['topic'], d['edition']) for d in deferred)
    if (len(previous), len(deferred), len({k for k, _ in previous})) != (52, 18, 46):
        raise ValueError('Missing original or deferred IT chapters')
    scopes = set()
    for key, e in previous:
        if e not in topics[key]['editions']:
            raise ValueError(f'Original chapter changed for {key}')
        scopes.add((e.get('grade', topics[key]['grade']), e['name'], e['volume'], e['chapter']))
    members = defaultdict(set)
    exact = set()
    assigned = defaultdict(set)
    for key, topic in topics.items():
        if topic['subject'] != IT:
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
    if (len(scopes) != 50 or members.keys() != scopes or len(exact) != 60
            or Counter(g[0] for g, keys in members.items() for _ in keys) != {5: 2, 8: 3, 10: 12, 11: 27, 12: 16}
            or Counter(map(len, assigned.values())) != {2: 4}):
        raise ValueError('Unexpected IT chapter membership or bound pairs')
    return members, assigned


def check_old_it(api, learner, topics, bank):
    members, assigned = old_chapters(topics)
    base = f'learners/{learner}/diagnoses'
    total = excluded = 0
    for group, expected in members.items():
        grade, name, volume, chapter = group
        scope = dict(subject=IT, grade=grade, edition=name, volume=volume, unit=chapter)
        excluded += exclusions(api, scope)
        result = api('topics?' + urlencode(scope) + '&limit=200')
        if result['total'] != len(expected) or {t['id'] for t in result['items']} != expected:
            raise ValueError(f'Wrong original IT chapter membership: {scope}')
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
    if total != 60 or excluded != 100:
        raise ValueError('Incomplete original IT coverage')
    print(f'R712 original IT: {len(members)} chapters, {total} selections, '
          f'{2 * total} answers and resumptions, {excluded} grade exclusions')


def main(executable):
    topics, bank = content()
    pages, selected = selections(topics, bank)
    counts = Counter()
    excluded = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R712 六下数英和信息科技选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, selected).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            excluded += exclusions(api, scope)
            exercise(api, learner, scope, pairs, selected)
            counts[subject] += len(pairs)
        check_old_it(api, learner, topics, bank)
    if counts != {'数学': 86, '英语': 79, IT: 34} or excluded != 399:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R712 OK: {len(pages)} placements, {len(selected) // 2} pairs, {counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
