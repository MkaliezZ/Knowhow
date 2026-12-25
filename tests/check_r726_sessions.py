"""Check nine math selectors, four English activities and ordinary versus scoped pools."""
import argparse
from contextlib import closing
import json
from pathlib import Path
import sqlite3
import tempfile
from unittest.mock import patch
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, exercise, read
from check_r718_sessions import exclude
from check_r720_sessions import check_pool
from test_r726_scope import first_placements


# Original topic, textbook grade, original main grade, narrow and broad
# selectors and the pre-existing broad-scope pair from R725.
MATH = (
    ('equality-balance-both-expressions', 1, 2, '复习中的等值算式', '20以内的退位减法', ('q1', 'q2')),
    ('mental-round-ten-compensate-add-subtract', 1, 2, '十几减9', '20以内的退位减法',
     ('one-lower-page-basic', 'q2')),
    ('data-missing-excluded-valid-denominator', 4, 5, '平均数', '平均数与条形统计图', 'r717-g4-p88'),
    ('compare-two-part-cost-plans-with-fixed-charge', 4, 5, '解决问题', '四则运算', ('q2', 'q4')),
    ('ratio-batch-limiting-material-and-feasible-scale', 2, 6, '制作水果拼盘', '有余数的除法', 'r717-g2-p20'),
    ('spinner-color-likelihood-by-total-angle', 5, 6, '转盘和可能性', '复习与关联', 'r718-g5-p113'),
    ('three-dimensional-uniform-scale-volume-factor', 5, 6, '长方体的体积', '长方体和正方体', 'r719-g5-p30'),
    ('derive-weighted-category-selection-from-two-distinct-random-stage-rules', 5, 9,
     '摸球与记录', '可能性', 'r717-g5-p106'),
    ('compare-historical-measures-by-the-standard-behind-the-unit', 3, 4,
     '生活中的质量单位和秤、成语中的质量单位', '曹冲称象的故事', 'r718-g3-p37'),
)
MOVED = {
    '解决问题': 'math.find-when-a-group-ticket-costs-less-as-the-child-to-adult-mix-changes',
    '摸球与记录': 'math.random-repeated-results-data-tendency-limits',
}
NEW_TRANSFER = {
    '制作水果拼盘': 20,
    '生活中的质量单位和秤、成语中的质量单位': 37,
    '平均数': 88,
    '转盘和可能性': 113,
    '长方体的体积': 30,
}
CONTROLS = (
    ('english.present-perfect-past-anchor', 8, 9, '人教版初中英语（新教材）', '八年级下册',
     'Unit 7 A Good Read', 'unit'),
    ('english.modal-verb-past-correspondence-and-no-participle', 7, 8, '译林版初中英语（新教材）', '七年级下册',
     'Grammar B · Using can, could and may', 'chapter'),
    ('english.present-habits', 5, 5, '人教版 PEP（三年级起点·新教材）', '五年级上册', 'Unit 3 Work and play', 'ordinary'),
    ('math.integer-axis', 7, 7, '人教版（2022课标）', '七年级上册', '第一章 有理数', 'ordinary'),
    ('math.literal-formula-express-varying-quantity', 5, 5, '人教版（2022课标）', '五年级上册',
     '用字母表示数和数量关系', 'ordinary'),
    ('math.triangle-inequality-check', 8, 5, '人教版（2022课标）', '八年级上册', '第十三章 三角形', 'ordinary'),
)
SENIOR_ONLY = {
    'math.literal-formula-express-varying-quantity': 'pep-s2-sequence-3',
    'math.triangle-inequality-check': 'pep-s1-concept-1-0',
}
PREREQUISITES = (
    ('math.formula-assign-values-and-check-units', 'math.literal-formula-express-varying-quantity',
     {'grade': 5}),
    ('math.triangle-third-side-open-interval-and-whole-lengths', 'math.triangle-inequality-check',
     {'volume': '八年级上册'}),
)


def ordinary_pool(topic, grade, bank):
    first = first_placements(topic)
    return {qid for qid, q in bank.items() if q['topic'] == topic['id']
            and not q.get('textbook_only') and first.get(qid, grade) <= grade}


def records():
    english = read(ROOT / 'handoff/R726/english.json')
    if len(english) != 4 or {r['grade'] for r in english} != {3, 6, 7, 9}:
        raise ValueError('Expected four R726 English activities')
    keys = {'math.' + x[0] for x in MATH} | set(MOVED.values()) | {x[0] for x in CONTROLS}
    keys.update(r['topic'] for r in english)
    keys.update(focus for focus, _, _ in PREREQUISITES)
    content = ROOT / 'content'
    topics, bank = {}, {}
    for path in [content / 'curriculum.json', content / 'subjects/math.json',
                 *sorted((content / 'subjects').glob('english*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in data['questions'] if q['topic'] in keys and not q.get('preview'))
    cases, preserved = [], []
    for name, grade, main, chapter, unit, suffix in MATH:
        old = 'math.' + name
        key = MOVED.get(chapter, old)
        topic = topics[key]
        if isinstance(suffix, str):
            suffix = (suffix + '-basic', suffix + '-transfer')
        prior = [old + '.' + part for part in suffix]
        rows = [e for e in topic['editions'] if e.get('chapter') == chapter and e.get('unit') == unit
                and e.get('grade', topic['grade']) == grade]
        # R727 restored a second catalog name on three PEP PDFs. Exercise
        # both scopes and require identical references, grades and question IDs.
        if chapter in ('解决问题', '平均数', '长方体的体积'):
            row, mirror = sorted(rows, key=lambda e: e['name'])
            if row['name'] != '人教版（2011课标）' or mirror != dict(row, name='人教版（旧版）'):
                raise ValueError(f'Unexpected alias for {key}')
        else:
            row, = rows
        pair = row['diagnostic_questions']
        if (topics[old]['grade'] != main or topic['grade'] != (grade if chapter in MOVED else main)
                or row.get('band', '小学') != '小学' or len(pair) != 2
                or any(bank[q]['topic'] != key or bool(bank[q].get('transfer')) != bool(i)
                       for i, q in enumerate(pair))):
            raise ValueError(f'Wrong grade or math pair for {key}')
        scope = dict(subject='数学', grade=grade, band='小学', edition=row['name'],
                     volume=row['volume'], q=topic['title'])
        # For the two retargeted pages the main grade now equals the book
        # grade. A broad selection therefore uses the ordinary topic bank.
        if chapter in MOVED:
            old_topic = topics[old]
            anchor, = [e for e in old_topic['editions'] if e['name'] == row['name']
                       and e['volume'] == row['volume'] and e.get('diagnostic_questions') == prior]
            preserved.append((old, dict(scope, unit=anchor['chapter'], q=old_topic['title']), prior))
            broad = ordinary_pool(topic, grade, bank)
        elif chapter in NEW_TRANSFER:
            # The long title remains the original page pair. Only broader
            # selectors may mix its transfer with the new short-title transfer.
            printed = NEW_TRANSFER[chapter]
            long_title, = [e for e in topic['editions']
                           if (e['name'], e['volume'], e.get('unit')) == (row['name'], row['volume'], unit)
                           and f'第{printed}页' in e.get('chapter', '')]
            new_id = f'{key}.r726-p{printed}-transfer'
            if (long_title.get('diagnostic_questions') != prior or pair != [prior[0], new_id]
                    or bank[new_id]['type'] != 'choice' or not bank[new_id].get('textbook_only')):
                raise ValueError(f'Expected distinct short and long selections for {chapter}')
            preserved.append((key, dict(scope, unit=long_title['chapter']), prior))
            broad = {*prior, new_id}
        else:
            broad = set(pair)
            if chapter == '十几减9':
                original, = [e for e in topic['editions'] if e['name'] == row['name']
                             and e['volume'] == row['volume'] and '第9页' in e.get('chapter', '')]
                if pair[0] != prior[0] or pair[1] == prior[1] or original['diagnostic_questions'] != pair:
                    raise ValueError('Expected a new subtraction transfer in both page 9 selectors')
                preserved.append((key, dict(scope, unit=original['chapter']), pair))
            elif pair != prior:
                raise ValueError(f'Changed earlier pair for {chapter}')
        for entry in rows:
            cases.append((key, entry, dict(scope, edition=entry['name']), main, pair, broad))
    controls = []
    for key, grade, main, edition, volume, selector, kind in CONTROLS:
        topic = topics[key]
        band = '小学' if grade < 7 else '初中'
        scope = dict(subject=topic['subject'], grade=grade, band=band, edition=edition,
                     volume=volume, q=topic['title'], unit=selector)
        matches = []
        for e in topic['editions']:
            level = e.get('grade', topic['grade'])
            lo, hi = e.get('grade_range', (level, level))
            if (lo <= grade <= hi and e.get('band', band) == band
                    and (e['name'], e['volume']) == (edition, volume)
                    and selector in (e.get('chapter'), e.get('unit', topic['unit']))):
                matches.append(e)
        exact = [e for e in matches if e.get('chapter') == selector and e.get('diagnostic_questions')]
        if (topic['grade'] != main or not matches or bool(exact) != (kind == 'chapter')
                or (grade < main) != (kind != 'ordinary')):
            raise ValueError(f'Unexpected control case for {scope}')
        if kind == 'ordinary':
            allowed = ordinary_pool(topic, grade, bank)
        else:
            allowed = {qid for e in exact or matches for qid in e.get('diagnostic_questions', [])}
        if {(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in allowed} != {(key, False), (key, True)}:
            raise ValueError(f'Invalid pool for {scope}')
        controls.append((key, scope, allowed))
    lessons = []
    for r in english:
        key, grade = r['topic'], r['grade']
        topic, row = topics[key], r['current']
        pair = [f'{key}.r726-g{grade}-{mode}' for mode in ('basic', 'transfer')]
        if (topic['grade'] != grade or row['grade'] != grade or r['target'] != key
                or topic['editions'][r['n']] != r['original'] or topic['editions'][r['target_n']] != row
                or row['diagnostic_questions'] != pair
                or any(bank[q]['topic'] != key or bank[q]['type'] != 'choice'
                       or not bank[q].get('textbook_only') or bool(bank[q].get('transfer')) != bool(i)
                       for i, q in enumerate(pair))):
            raise ValueError(f'Wrong English activity for {key}')
        scope = dict(subject='英语', grade=grade, band='小学' if grade <= 6 else '初中',
                     edition=row['name'], volume=row['volume'], unit=row['chapter'], q=topic['title'])
        lessons.append((key, row, scope, pair))
    return cases, preserved, controls, lessons, bank


def check_saved_pool(directory, learner, key, allowed, focus=None):
    """Check all possible draws, independently of the random order in this session."""
    path, = Path(directory).glob('*/qa.sqlite')
    with closing(sqlite3.connect(path.as_uri() + '?mode=ro', uri=True)) as conn:
        body, = conn.execute('SELECT body FROM diagnosis WHERE learner_id = ? ORDER BY rowid DESC LIMIT 1',
                             (learner,)).fetchone()
    session = json.loads(body)
    saved = set(session.get('grade_questions', {}).get(key, []))
    excluded = {f'{key}.{SENIOR_ONLY[key]}-{mode}' for mode in ('basic', 'transfer')}
    if session['focus'] != [focus or key] or saved != allowed or saved & excluded:
        raise ValueError(f'Incorrect saved grade pool for {key}: {saved}')


def check_prerequisites(api, learner, directory, controls, bank):
    """Miss both focus questions and resume into a grade-constrained prerequisite."""
    pools = {key: ids for key, _, ids in controls}
    base = f'learners/{learner}/diagnoses'
    for focus, key, level in PREREQUISITES:
        title = api('topics/' + focus)['topic']['title']
        scope = dict(level, subject='数学', q=title)
        session = api(base, scope=scope, budget=4)
        url = base + '/' + session['id']
        check_saved_pool(directory, learner, key, pools[key], focus)
        for step, expected in enumerate((focus, focus, key, key)):
            item = session['next']
            if (not item or item['topic'] != expected or session['report']['answered'] != step
                    or session['report']['focus'] != [focus] or api(url) != session):
                raise ValueError(f'Unexpected step {step} or resume in {scope}')
            q = bank[item['id']]
            if bool(q.get('transfer')) != bool(step % 2) or q['topic'] != expected:
                raise ValueError(f'Wrong question order for {item["id"]}')
            if step < 2:
                if q['type'] == 'choice':
                    response = q['options'][(q['correct'] + 1) % len(q['options'])]
                else:
                    response = str(q['value'] + q.get('tolerance', 0) + 1)
            else:
                if item['id'] not in pools[key]:
                    raise ValueError(f'Out-of-grade prerequisite: {item["id"]}')
                response = answer(q)
            result = api(url + '/answer', question=q['id'], answer=response)
            correction = result['correction']
            if (correction['correct'] != (step >= 2) or correction['question'] != q['id']
                    or correction['feedback'] != q['feedback']):
                raise ValueError(f'Wrong correction for {q["id"]}')
            session = result['session']
        report = session['report']
        if (session['next'] or api(url) != session or report['answered'] != 4
                or report['focus'] != [focus] or report['topics'][key] != 'demonstrated'):
            raise ValueError(f'Incomplete prerequisite probe for {focus}')
        check_saved_pool(directory, learner, key, pools[key], focus)
    return 4 * len(PREREQUISITES)


def main(executable, prerequisites_only=False):
    cases, preserved, controls, lessons, bank = records()
    graded = excluded = 0
    # Restrict inspection to this run's isolated server database.
    with tempfile.TemporaryDirectory() as directory, patch.object(tempfile, 'tempdir', directory), serve(executable) as api:
        learner = api('learners', nickname='R726 教材选练核验')['id']
        graded += check_prerequisites(api, learner, directory, controls, bank)
        if prerequisites_only:
            print(f'R726 OK · {len(PREREQUISITES)} prerequisite probes, {graded} answers and resumptions')
            return
        for key, row, book, old_grade, pair, broad in cases:
            public = api('topics/' + key)['topic']
            expected = book['grade'] if row['chapter'] in MOVED else old_grade
            if public['grade'] != expected or public['editions'].count(row) != 1:
                raise ValueError(f'Unexpected public math placement for {key}')
            for field in ('chapter', 'unit', None):
                scope = dict(book, unit=row[field]) if field else book
                facets = api('facets?' + urlencode(scope))
                if any(scope[f] not in facets[f] for f in ('edition', 'volume', 'unit') if f in scope):
                    raise ValueError(f'Missing selector for {scope}')
                if field == 'chapter':
                    exercise(api, learner, scope, {key: pair}, bank)
                else:
                    check_pool(api, learner, scope, key, broad, bank)
                graded += 2
                # Omit the band for the wrong-grade check so that inconsistent
                # primary/junior filters cannot mask an incorrect placement.
                exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=old_grade)
                exclude(api, scope, band='初中')
                excluded += 2
        for key, scope, pair in preserved:
            exercise(api, learner, scope, {key: pair}, bank)
            graded += 2
        for key, scope, allowed in controls:
            check_pool(api, learner, scope, key, allowed, bank)
            if key in SENIOR_ONLY:
                check_saved_pool(directory, learner, key, allowed)
            graded += 2
        for key, row, scope, pair in lessons:
            public = api('topics/' + key)['topic']
            if public['grade'] != scope['grade'] or public['editions'].count(row) != 1:
                raise ValueError(f'Unexpected English page for {scope}')
            facets = api('facets?' + urlencode(scope))
            if any(scope[f] not in facets[f] for f in ('edition', 'volume', 'unit')):
                raise ValueError(f'Missing selector for {scope}')
            exercise(api, learner, scope, {key: pair}, bank)
            exclude(api, {k: v for k, v in scope.items() if k != 'band'}, grade=scope['grade'] - 1)
            exclude(api, scope, band='初中' if scope['band'] == '小学' else '小学')
            graded += 2
            excluded += 2
    print(f'R726 OK · {graded} answers and resumptions, {excluded} exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    parser.add_argument('--prerequisites-only', action='store_true', help='Run the two prerequisite probes only')
    args = parser.parse_args()
    main(args.executable.resolve(), args.prerequisites_only)
