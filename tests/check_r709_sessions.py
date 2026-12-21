"""Run R709 Grade 3 reviews and all assigned senior arts grades in a temporary database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R709'
POSITION = 'english.answer-where-with-in-or-on'
PRODUCT = 'math.partial-products-two-digit-place-value'


def span(p):
    return tuple(p.get('grade_range', [p['grade'], p['grade']]))


def historical_pages(audit):
    wanted = {p['topic'] for p in audit}
    topics = {}
    for pack in ('english-primary', 'math'):
        topics.update((t['id'], t) for t in read(ROOT / f'content/subjects/{pack}.json')['topics']
                      if t['id'] in wanted)
    if len(audit) != 26 or len(wanted) != 25 or topics.keys() != wanted:
        raise ValueError('Missing original math or English topics')
    for p in audit:
        topic = topics[p['topic']]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if (p['grade'] != 3 or topic['grade'] != 3 or topic['subject'] != p['subject']
                or entry['band'] != '小学' or entry['volume'] != '三年级下册'):
            raise ValueError(p['reference'])
        if not any(r['questions'] == p['questions'] for r in p['pair_evidence']):
            raise ValueError(f'Missing original question evidence for {p["topic"]}')
        yield dict(entry, topic=p['topic'], topic_grade=3, subject=p['subject'], questions=p['questions'])


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    arts = read(BATCH / 'others.json')
    for group, math, english in [(new, 36, 30), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete Grade 3 selections')
        for p in group:
            if (p['grade'] != 3 or p['topic_grade'] != 3 or p['band'] != '小学'
                    or p['questions'] != p['route_questions'] or p['section'] != p['route_section']):
                raise ValueError(f'Wrong grade, evidence or question pair for {p["topic"]}')

    original = list(historical_pages(read(BATCH / 'audit.json')))
    if (len({p['reference'] for p in original}) != 26
            or Counter(p['subject'] for p in original) != {'数学': 11, '英语': 15}):
        raise ValueError('Expected 26 original printing references')
    games = [p for p in original if p['topic'] == POSITION]
    if ({p['unit'] for p in games} != {'Unit 1 · Play and ask', 'Unit 1 · Play and talk'}
            or len({p['chapter'] for p in games}) != 2 or len({p['reader'] for p in games}) != 2
            or any(p['questions'] != [POSITION + '.r657.basic', POSITION + '.r657.transfer'] for p in games)):
        raise ValueError('The two English page 3 games must remain separately selectable')
    partial, = [p for p in original if p['topic'] == PRODUCT]
    if ('印刷第 4 页' not in partial['location']
            or partial['questions'] != [PRODUCT + '.r657.basic', PRODUCT + '.r657.transfer']):
        raise ValueError('Math page 4 must use its R657 questions instead of the default route')
    if Counter(span(p) for p in arts) != {(10, 12): 14, (11, 12): 32} or len({p['volume'] for p in arts}) != 7:
        raise ValueError('Wrong senior arts grade ranges or books')
    for p in arts:
        if (p['subject'] != '艺术' or p['band'] != '高中' or p['grade'] != span(p)[0]
                or p['grade'] != p['topic_grade'] or p['standard_action'] != 'register'
                or p['standard_questions'] != p['questions']):
            raise ValueError(f'Wrong senior arts grade or question evidence for {p["topic"]}')
    all_pages = new + review + original + arts
    if (len({(p['topic'], p['reference']) for p in all_pages}) != 170
            or len({(p['name'], p['volume'], p['chapter'], p['topic']) for p in all_pages}) != 170
            or any(len(p['questions']) != 2 for p in all_pages)):
        raise ValueError('Missing or ambiguous textbook placement')
    bank = question_bank(all_pages)
    if len(bank) != 338 or len({p['topic'] for p in all_pages}) != 169:
        raise ValueError('Wrong question bank size')
    for p in all_pages:
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if q['topic'] != p['topic'] or bool(q.get('transfer')) != bool(i):
                raise ValueError(f'Wrong topic or pair order for {qid}')
    for p in new + arts:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '艺术') or bank[qid].get('audio'):
                raise ValueError(f'Wrong visibility or audio for {qid}')
    return all_pages, bank


def check_boundaries(api, pages):
    count = 0
    for p in pages:
        low, high = span(p)
        # Keep negative probes inside the application's 1–12 grade domain.
        excluded = (low - 1, high + 1) if high < 12 else (low - 2, low - 1)
        for other in excluded:
            query = urlencode(dict(subject=p['subject'], grade=other, edition=p['name'],
                                   volume=p['volume'], unit=p['chapter']))
            result = api('topics?' + query)
            if result['total'] or result['items']:
                raise ValueError(f'Unexpected grade {other} for {p["chapter"]}')
            count += 1
    return count


def check_old_arts(api, learner):
    """The old chapter selectors must keep drawing ordinary questions, including in Grade 10."""
    changes = read(BATCH / 'changes.json')
    deferred = read(BATCH / 'deferred.json')
    previous = [(c['topic'], c['previous']) for c in changes] + [(d['topic'], d['edition']) for d in deferred]
    if (len(changes), len(deferred), len({k for k, _ in previous})) != (46, 7, 53):
        raise ValueError('Missing original or deferred arts chapters')
    data = read(ROOT / 'content/subjects/arts-senior.json')
    bank = {q['id']: q for q in data['questions']}
    base = f'learners/{learner}/diagnoses'
    totals = Counter()
    for key, old in previous:
        topic = api('topics/' + key)['topic']
        fields = ('name', 'band', 'volume', 'grade_range', 'unit', 'chapter', 'location', 'reference')
        entries = [e for e in topic['editions'] if all(e.get(k) == old[k] for k in fields)]
        if len(entries) != 1 or entries[0].get('diagnostic_questions') or old['grade_range'] != [10, 12]:
            raise ValueError(f'Changed original arts registration at {key}')
        for grade in (10, 11, 12):
            scope = dict(subject='艺术', grade=grade, edition=old['name'], volume=old['volume'], unit=old['chapter'])
            result = api('topics?' + urlencode(scope))
            if result['total'] != 1 or [t['id'] for t in result['items']] != [key]:
                raise ValueError(f'Wrong original arts chapter membership: {scope}')
            session = api(base, scope=scope, budget=8)
            url = base + '/' + session['id']
            for i in range(2):
                item = session['next']
                if not item or api(url) != session or session['report']['answered'] != i:
                    raise ValueError(f'Failed to resume arts chapter {scope}')
                q = bank[item['id']]
                if (item['topic'] != key or q['topic'] != key or q.get('textbook_only') or q.get('preview')
                        or bool(q.get('transfer')) != bool(i) or item['prompt'] != q['prompt']):
                    raise ValueError(f'Unexpected question in original chapter {scope}: {item["id"]}')
                result = api(url + '/answer', question=q['id'], answer=answer(q))
                correction = result['correction']
                if (correction['question'] != q['id'] or not correction['correct']
                        or correction['feedback'] != q['feedback']):
                    raise ValueError(f'Incorrect grading in {scope}: {q["id"]}')
                session = result['session']
            report = session['report']
            if (session['next'] or api(url) != session or report['answered'] != 2 or report['focus'] != [key]
                    or report['topics'][key] != 'demonstrated'):
                raise ValueError(f'Incomplete original arts chapter: {scope}')
            totals[grade] += 1
    if totals != {10: 53, 11: 53, 12: 53}:
        raise ValueError('Incomplete original arts coverage')
    print(f'R709 original arts: 46 retained and 7 deferred chapters, {totals.total()} selections, '
          f'{2 * totals.total()} answers and resumptions')


def main(executable):
    pages, bank = selections()
    counts, arts_grades = Counter(), Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R709 三下数英和高中艺术选练核验')['id']
        excluded = check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            if subject == '艺术':
                arts_grades[grade] += len(pairs)
        check_old_arts(api, learner)
    if arts_grades != {10: 14, 11: 46, 12: 46}:
        raise ValueError(f'Wrong senior arts teaching grades: {dict(arts_grades)}')
    if counts != {'数学': 63, '英语': 61, '艺术': 106} or excluded != 340:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R709 OK: {len(pages)} placements, {len(bank) // 2} pairs, {counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
