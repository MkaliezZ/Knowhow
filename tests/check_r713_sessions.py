"""Replay R713 Grade 9 selections and science scopes against a temporary API database."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlencode

from archive_placements import (SCIENCE_CORRECTION, TIDE_CORRECTIONS, before_r747_science,
                                current_science_reference, current_tide_entry)
from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read
from r761_placements import before_r767, before_r783

BATCH = ROOT / 'handoff/R713'
SCIENCE = '科学'
PEP = {'人教版（旧版）', '人教版（2022课标）'}


def content():
    topics, bank = {}, {}
    for name in ('curriculum', 'subjects/math', 'subjects/english-junior-grade9', 'subjects/science'):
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


def grade_nine(topics):
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    audit = read(BATCH / 'audit.json')
    for group, series, math, english in [(new, 'F', 43, 41), (review, 'G', 32, 32)]:
        expected = {f'{code}9-{series}{n:02d}': subject
                    for code, subject, count in [('MA', '数学', math), ('EN', '英语', english)]
                    for n in range(1, count + 1)}
        if len(group) != len(expected) or {p['activity']: p['subject'] for p in group} != expected:
            raise ValueError('Incomplete or duplicate Grade 9 selections')
        for p in group:
            if (p['grade'] != 9 or p['topic_grade'] != 9 or p['band'] != '初中'
                    or p['questions'] != p['route_questions'] or p['section'] != p['route_section']):
                raise ValueError(f'Wrong grade, evidence or question pair for {p["topic"]}')
    tasks = {p['activity']: p for p in review}
    third = {*range(1, 13), *range(14, 18), 19, 21, 22, 26, 31, 32}
    for n in range(1, 33):
        p = tasks[f'MA9-G{n:02d}']
        if ((n in third) != p['questions'][1].endswith('.q3')
                or (n in third and p['questions'][0] != p['topic'] + '.q1')):
            raise ValueError(f'Unexpected third question assignment for {p["topic"]}')
    first, second = tasks['MA9-G21'], tasks['MA9-G28']
    if (first['printed'] != 135 or first['reference'] != second['reference']
            or first['chapter'] == second['chapter'] or len({p['reference'] for p in review}) != 63):
        raise ValueError('The two page 135 tasks must remain separately selectable')
    if (Counter(p['subject'] for p in audit) != {'数学': 13, '英语': 1}
            or len({p['reference'] for p in audit}) != 14):
        raise ValueError('Missing original Grade 9 placements')
    original = []
    for p in audit:
        key = p['topic']
        topic = topics[key]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if (topic['subject'] != p['subject'] or topic['grade'] != 9 or entry['grade'] != 9
                or entry['band'] != '初中' or entry['volume'] != '九年级上册'
                or entry['name'] != ('北京版数学（平台教材）' if p['subject'] == '数学' else '北师大版英语（平台教材）')):
            raise ValueError(f'Wrong Grade 9 textbook for {key}')
        suffixes = ('.q1', '.q2')
        if key in {'math.map-pair-order', 'english.news-channel-reason'}:
            suffixes = ('.r680.basic', '.r680.transfer')
        if (p['questions'] != [key + suffix for suffix in suffixes]
                or not any(r['questions'] == p['questions'] and r['section'] == p['section']
                           for r in p['pair_evidence'])):
            raise ValueError(f'Missing original question evidence for {key}')
        original.append(selection(entry, topic))

    # A shared pair may point to different volumes, grade systems, or an
    # appendix. Use the actual chapter in each entry rather than copying labels.
    mirrors = []
    math = {tasks[f'MA9-G{n:02d}']['topic']: n for n in (1, 2, 4, 7, 8, 10, 11, 13, 17, 21, 28, 32)}
    english = {tasks['EN9-G09']['topic']: {'54.jpg', '113.jpg', '16.jpg'},
               tasks['EN9-G10']['topic']: {'31.jpg', '32.jpg', '38.jpg'}}
    # R723 assigned EN9-G09's pair to an existing short heading on the same page.
    # Verify the live addition before replaying the three original R713 selectors.
    passive = 'english.passive-focus-and-agent'
    change, = [r for r in read(BATCH.parent / 'R723/english.json') if r['topic'] == passive]
    old, current, donor = (change[k] for k in ('original', 'current', 'donor'))
    live = topics[passive]['editions']
    if (tasks['EN9-G09']['topic'] != passive or old['chapter'] != 'Grammar Focus'
            or 'diagnostic_questions' in old or old in live or live.count(current) != 1 or live.count(donor) != 1
            or current != dict(old, location=current['location'], diagnostic_questions=tasks['EN9-G09']['questions'])
            or any(current[k] != donor[k] for k in ('name', 'volume', 'grade', 'unit', 'reference', 'diagnostic_questions'))
            or donor['chapter'] != tasks['EN9-G09']['chapter'] or not current['reference'].endswith('/54.jpg')):
        raise ValueError('Invalid R723 Grade 9 Grammar Focus heading')
    for p in new + review + original:
        key = p['topic']
        topic = topics[key]
        editions = topic['editions']
        if key == passive:
            editions = [old if e == current else e for e in editions]
        entries = [e for e in editions if e.get('diagnostic_questions') == p['questions']]
        selected, = [e for e in entries if all(e.get(k) == p[k] for k in
                     ('name', 'grade', 'volume', 'chapter', 'reference'))]
        if any(e.get('grade', topic['grade']) != 9 or e.get('grade_range') for e in entries):
            raise ValueError(f'Wrong selection grade for {key}')
        if key in math:
            old_volume = '九年级下册' if math[key] == 1 else '九年级上册'
            if (len(entries) != 2 or {e['name'] for e in entries} != PEP
                    or any(e['volume'] != (old_volume if e['name'] == '人教版（旧版）' else '九年级上册')
                           for e in entries)):
                raise ValueError(f'Wrong PEP alternate edition for {key}')
        elif key in english:
            if (len(entries) != 3 or {e['reference'].rsplit('/', 1)[-1] for e in entries} != english[key]
                    or len({e['chapter'] for e in entries}) != 3):
                raise ValueError(f'Wrong shared English chapter for {key}')
        elif len(entries) != 1:
            raise ValueError(f'Unexpected other placement of {key}')
        mirrors.extend(selection(e, topic) for e in entries if e is not selected)
    if len(mirrors) != 16 or len({p['topic'] for p in new + review + original}) != 162:
        raise ValueError('Missing Grade 9 topics or mirrors')
    return new + review + original + mirrors


def science_pages(topics, bank):
    pages = read(BATCH / 'others.json')
    changes = read(BATCH / 'changes.json')
    original = read(BATCH / 'science-original.json')
    if (len(original) != 3 or {t['topic'] for t in original} != {p['topic'] for p in pages}
            or sum(len(t['editions']) for t in original) != 9
            or sum(len(t['questions']) for t in original) != 18):
        raise ValueError('Incomplete science baseline')
    for t in original:
        topic = topics[t['topic']]
        if (topic['grade'] != t['grade'] or any(e not in topic['editions'] for e in t['editions'])
                or any(q != bank[q['id']] for q in t['questions'])):
            raise ValueError(f'Changed original science content for {t["topic"]}')
    current = {(c['topic'], c['current']['reference']): c for c in changes}
    if (len(pages) != 3 or len(changes) != 3 or len(current) != 3 or len({p['topic'] for p in pages}) != 3
            or len({(p['name'], p['volume']) for p in pages}) != 3
            or Counter((p['grade'], p['topic_grade']) for p in pages) != {(5, 5): 2, (6, 6): 1}):
        raise ValueError('Missing science selections or teaching grades')
    for p in pages:
        key = p['topic']
        c = current[key, p['reference']]
        e = c['current']
        if (p['subject'] != SCIENCE or c['action'] != 'append' or e not in topics[key]['editions']
                or any(e[k] != p[k] for k in ('grade', 'name', 'volume', 'chapter', 'unit', 'location'))
                or c['previous'].get('grade', topics[key]['grade']) != p['grade'] or p['topic_grade'] != topics[key]['grade']
                or e.get('grade_range') or p.get('grade_range') or c['section'] != p['section']
                or p['standard_action'] != 'register' or c['standard_action'] != 'register'
                or any(pair != p['questions'] for pair in
                       (e['diagnostic_questions'], c['standard_questions'], p['standard_questions']))
                or p['band'] != '小学' or not p['classroom_observation']):
            raise ValueError(f'Wrong science page, grade or question evidence for {key}')
    return pages


def selections(topics, bank):
    pages = grade_nine(topics) + science_pages(topics, bank)
    if (len(pages) != 181 or len({p['topic'] for p in pages}) != 165
            or len({(p['name'], p['volume'], p['chapter']) for p in pages}) != 181
            or len({tuple(p['questions']) for p in pages}) != 165):
        raise ValueError('Missing or ambiguous textbook placement')
    selected = {}
    for p in pages:
        if len(p['questions']) != 2:
            raise ValueError(f'Expected one pair for {p["chapter"]}')
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if (q['topic'] != p['topic'] or q.get('preview') or bool(q.get('transfer')) != bool(i)
                    or (p['subject'] == SCIENCE and not q.get('textbook_only'))
                    or (p.get('activity', '').startswith('EN9-G')
                        and bool(q.get('textbook_only')) != (int(p['activity'][-2:]) in {7, *range(11, 26)}))
                    or (p.get('activity', '').startswith(('MA9-F', 'EN9-F'))
                        and (q.get('textbook_only') or q.get('audio')))):
                raise ValueError(f'Wrong topic, visibility or pair order for {qid}')
            selected[qid] = q
    if len(selected) != 330 or sum(bool(q.get('audio')) for q in selected.values()) != 0:
        raise ValueError('Wrong number of questions or listening prompts')
    return pages, selected


def exclusions(api, scope, primary=()):
    grade = scope['grade']
    checks = {2, 3} if grade == 1 else {10, 11} if grade == 12 else {grade - 1, grade + 1}
    checks.update(set(primary) - {grade})
    for other in sorted(checks):
        result = api('topics?' + urlencode(dict(scope, grade=other)))
        if result['total'] or result['items']:
            raise ValueError(f'Unexpected grade {other} for {scope}')
    return len(checks)


def science_unit(which):
    edit = SCIENCE_CORRECTION
    return 4, edit['name'], edit['volume'], edit[which]['unit']


def science_members(topics, previous):
    scopes = set()
    for key, e in previous:
        if e not in topics[key]['editions']:
            raise ValueError(f'Original chapter changed for {key}')
        # The R713 curriculum selections refer to units. R792 added distinct
        # chapter names for the exact page routes without retiring these units.
        unit = e.get('unit', topics[key]['unit'])
        label = unit if e['name'] == 'Knowhow 义教科学课标补充' else e.get('chapter', unit)
        scopes.add((e.get('grade', topics[key]['grade']), e['name'], e['volume'], label))
    members = defaultdict(set)
    exact = set()
    assigned = defaultdict(set)
    for key, topic in topics.items():
        if topic['subject'] != SCIENCE:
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
    return scopes, members, exact, assigned


def old_chapters(topics):
    # R767 attached the Hong Kong observations, R777 corrected the screen
    # for the separate diagram. Verify the old scopes before checking both live.
    live = topics
    tide = TIDE_CORRECTIONS['V206']['topic']
    prior = before_r767('V206', topics[tide])
    # Restore catalogue and lesson references, retaining the original topic and chapter pools.
    after_r758 = {k: dict(t, editions=prior if k == tide else before_r783(t))
                  for k, t in topics.items() if t['subject'] == SCIENCE}
    # Validate the original 57 scopes before applying the single R747 merge.
    key = SCIENCE_CORRECTION['topic']
    topics = {**after_r758, key: before_r747_science(after_r758[key])}
    previous = [(c['topic'], c['previous']) for c in read(BATCH / 'changes.json')]
    deferred = read(BATCH / 'deferred.json')
    if (any(e.get('diagnostic_questions') for _, e in previous)
            or sum(bool(d['edition'].get('diagnostic_questions')) for d in deferred) != 0):
        raise ValueError('Unexpected pair in an old science edition')
    previous.extend((d['topic'], current_tide_entry(d['topic'], d['edition'])) for d in deferred)
    if (len(previous), len(deferred), len({k for k, _ in previous})) != (63, 60, 60):
        raise ValueError('Missing original or deferred science scopes')
    # R758 points 15 previously deferred records at actual pages. Reconstruct
    # their old labels for the archive counts, then test the live selectors.
    current = [(k, current_science_reference(k, e)) for k, e in previous]
    corrections = 0
    for (k, original), (_, revised) in zip(previous, current, strict=True):
        if original == revised:
            continue
        books = topics[k]['editions'].copy()
        if books.count(revised) != 1 or revised.get('diagnostic_questions'):
            raise ValueError('Unexpected R758 book or pair for ' + k)
        books[books.index(revised)] = original
        topics[k] = dict(topics[k], editions=books)
        corrections += 1
    if corrections != 15:
        raise ValueError('Incomplete R758 replacements')
    scopes, members, exact, assigned = science_members(topics, previous)
    if (len(scopes) != 57 or len({s[1:3] for s in scopes}) != 24
            or members.keys() != scopes or len(exact) != 37
            or Counter(g[0] for g, keys in members.items() for _ in keys) !=
            {1: 10, 2: 14, 3: 21, 4: 21, 5: 11, 6: 19, 8: 2, 12: 1}
            or Counter(map(len, assigned.values())) != {2: 17}):
        raise ValueError('Unexpected science chapter membership or bound pairs')
    old, new = science_unit('before'), science_unit('after')
    if (members.get(old) != {SCIENCE_CORRECTION['topic']}
            or members.get(new) != {'science.common-animal-groups-and-chinese-examples',
                                    'science.early-human-organs-route-and-care'}
            or any(group in (old, new) for group, _ in exact)):
        raise ValueError('Unexpected R713 membership of the two R747 units')
    members[new].update(members.pop(old))
    if len(members) != 56 or len(members[new]) != 3:
        raise ValueError('Unexpected number of live science scopes after R747')
    current = [(k, dict(e, **SCIENCE_CORRECTION['after'])
                if k == SCIENCE_CORRECTION['topic'] and e.get('unit') == old[-1] else e)
               for k, e in current]
    scopes, members, exact, assigned = science_members(after_r758, current)
    if (len(scopes) != 57 or len({s[1:3] for s in scopes}) != 24
            or members.keys() != scopes or len(exact) != 48
            or Counter(g[0] for g, keys in members.items() for _ in keys) !=
            {1: 10, 2: 13, 3: 20, 4: 21, 5: 15, 6: 19, 8: 2, 12: 1}
            or Counter(map(len, assigned.values())) != {2: 18}):
        raise ValueError('Unexpected science chapter membership after R758')
    current = [(k, live[k]['editions'][after_r758[k]['editions'].index(e)]) for k, e in current]
    for index, expected in ((2, [tide + '.quarry-bay-hourly-' + n for n in ('01', '02')]),
                            (1, [tide + '.r789-v205-' + mode for mode in ('basic', 'transfer')])):
        book = live[tide]['editions'][index]
        chapter = (book['grade'], book['name'], book['volume'], book['chapter'])
        if (chapter, tide) in assigned or book['diagnostic_questions'] != expected:
            raise ValueError('Changed R767 observation or R789 diagram pair')
        assigned[chapter, tide] = set(expected)
    if science_members(live, current) != (scopes, members, exact, assigned):
        raise ValueError('Only the R767 and R789 tide pairs may change the original chapter pools')
    return members, assigned


def check_old_science(api, learner, topics, bank):
    members, assigned = old_chapters(topics)
    base = f'learners/{learner}/diagnoses'
    # The former single-topic unit must no longer resolve, even in Grade 4.
    grade, name, volume, chapter = science_unit('before')
    retired = dict(subject=SCIENCE, grade=grade, edition=name, volume=volume, unit=chapter)
    result = api('topics?' + urlencode(retired))
    if result['total'] or result['items']:
        raise ValueError(f'Obsolete R713 science unit still selectable: {retired}')
    excluded = exclusions(api, retired)
    total = 0
    for group, expected in members.items():
        grade, name, volume, chapter = group
        scope = dict(subject=SCIENCE, grade=grade, edition=name, volume=volume, unit=chapter)
        excluded += exclusions(api, scope, {topics[k]['grade'] for k in expected})
        result = api('topics?' + urlencode(scope) + '&limit=200')
        if result['total'] != len(expected) or {t['id'] for t in result['items']} != expected:
            raise ValueError(f'Wrong original science chapter membership: {scope}')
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
    if total != 101 or excluded != 129:
        raise ValueError('Incomplete original science coverage')
    print(f'R713 science: 57 archived scopes, {len(members)} live scopes, {total} selections, '
          f'{2 * total} answers and resumptions, {excluded} grade exclusions')


def main(executable):
    topics, bank = content()
    pages, selected = selections(topics, bank)
    counts = Counter()
    excluded = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R713 九年级数英和科学选练核验')['id']
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, selected).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            excluded += exclusions(api, scope)
            exercise(api, learner, scope, pairs, selected)
            counts[subject] += len(pairs)
        check_old_science(api, learner, topics, bank)
    if counts != {'数学': 100, '英语': 78, SCIENCE: 3} or excluded != 362:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R713 OK: {len(pages)} placements, {len(selected) // 2} pairs, {counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
