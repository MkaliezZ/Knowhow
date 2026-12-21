"""Run R710 Grade 4 reviews and all assigned senior arts grades in a temporary database."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R710'
def span(p):
    return tuple(p.get('grade_range', [p['grade'], p['grade']]))


def historical_pages(audit):
    wanted = {p['topic'] for p in audit}
    topics = {}
    for pack in ('english-primary', 'math'):
        topics.update((t['id'], t) for t in read(ROOT / f'content/subjects/{pack}.json')['topics']
                      if t['id'] in wanted)
    if len(audit) != 34 or len(wanted) != 34 or topics.keys() != wanted:
        raise ValueError('Missing original math or English topics')
    for p in audit:
        topic = topics[p['topic']]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if (p['grade'] != 4 or topic['grade'] != 4 or topic['subject'] != p['subject']
                or entry['band'] != '小学' or entry['volume'] != '四年级下册'):
            raise ValueError(p['reference'])
        if not any(r['questions'] == p['questions'] for r in p['pair_evidence']):
            raise ValueError(f'Missing original question evidence for {p["topic"]}')
        yield dict(entry, topic=p['topic'], topic_grade=4, subject=p['subject'], questions=p['questions'])


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    arts = read(BATCH / 'others.json')
    for group, math, english in [(new, 36, 30), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete Grade 4 selections')
        for p in group:
            if (p['grade'] != 4 or p['topic_grade'] != 4 or p['band'] != '小学'
                    or p['questions'] != p['route_questions'] or p['section'] != p['route_section']):
                raise ValueError(f'Wrong grade, evidence or question pair for {p["topic"]}')

    original = list(historical_pages(read(BATCH / 'audit.json')))
    if len({p['reference'] for p in original}) != 34 or Counter(p['subject'] for p in original) != {'数学': 17, '英语': 17}:
        raise ValueError('Expected 34 Beijing textbook pages')
    # The two PEP catalog names share the page and the question IDs used on Beijing page 4.
    digits, = (p for p in original if p['topic'] == 'math.pep4b-digits')
    shared = read(BATCH / 'math-shared.json')
    if ({p['edition']['name'] for p in shared} != {'人教版（2011课标）', '人教版（旧版）'}
            or len({p['reference'] for p in shared}) != 1 or len(shared) != 2):
        raise ValueError('Missing original decimal-place aliases')
    for p in shared:
        if (p['topic'] != digits['topic'] or p['printed'] != 36 or p['leaf'] != 41
                or p['edition']['diagnostic_questions'] != digits['questions']):
            raise ValueError('Question pair mismatch for the shared page')
        original.append(dict(p['edition'], topic=p['topic'], topic_grade=4, subject='数学',
                             questions=digits['questions']))
    if (Counter(span(p) for p in arts) != {(10, 12): 14, (11, 12): 50}
            or len({(p['name'], p['volume']) for p in arts}) != 12):
        raise ValueError('Wrong senior arts grade ranges or books')
    for p in arts:
        if (p['subject'] != '艺术' or p['band'] != '高中' or p['grade'] != span(p)[0]
                or p['grade'] != p['topic_grade'] or p['standard_action'] != 'register'
                or p['standard_questions'] != p['questions']):
            raise ValueError(f'Wrong senior arts grade or question evidence for {p["topic"]}')
    all_pages = new + review + original + arts
    if (len({(p['topic'], p['name'], p['reference']) for p in all_pages}) != 198
            or len({(p['name'], p['volume'], p['chapter'], p['topic']) for p in all_pages}) != 198
            or any(len(p['questions']) != 2 for p in all_pages)):
        raise ValueError('Missing or ambiguous textbook placement')
    bank = question_bank(all_pages)
    if len(bank) != 392 or len({p['topic'] for p in all_pages}) != 183:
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
    """Replay whole chapters, including other topics sharing the same chapter."""
    changes = read(BATCH / 'changes.json')
    deferred = read(BATCH / 'deferred.json')
    previous = [(c['topic'], c['previous']) for c in changes] + [(d['topic'], d['edition']) for d in deferred]
    if (len(changes), len(deferred), len({key for key, _ in previous})) != (64, 1, 52):
        raise ValueError('Missing original or deferred arts chapters')
    def selector(e):
        return e['name'], e['volume'], e.get('chapter')
    scopes = {selector(old) for key, old in previous}
    members = defaultdict(set)
    assigned = defaultdict(set)
    bank = {}
    topics = {}
    for file in sorted((ROOT / 'content/subjects').glob('arts*.json')):
        data = read(file)
        bank.update((q['id'], q) for q in data['questions'])
        for topic in data['topics']:
            key = topic['id']
            topics[key] = topic
            for e in topic['editions']:
                group = selector(e)
                if group in scopes and e.get('grade_range') == [10, 12]:
                    members[group].add(key)
                    assigned[group, key].update(e.get('diagnostic_questions', []))
    if len(members) != 60 or sum(map(len, members.values())) != 88:
        raise ValueError('Unexpected original chapter membership')
    for key, old in previous:
        if old not in topics[key]['editions'] or old.get('diagnostic_questions') or key not in members[selector(old)]:
            raise ValueError(f'Original arts chapter changed for {key}')
    base = f'learners/{learner}/diagnoses'
    totals = Counter()
    for group, expected in members.items():
        name, volume, chapter = group
        for grade in (10, 11, 12):
            scope = dict(subject='艺术', grade=grade, edition=name, volume=volume, unit=chapter)
            result = api('topics?' + urlencode(scope))
            if result['total'] != len(expected) or {t['id'] for t in result['items']} != expected:
                raise ValueError(f'Wrong original arts chapter membership: {scope}')
            count = 2 * len(expected)
            session = api(base, scope=scope, budget=max(8, count))
            url = base + '/' + session['id']
            seen = Counter()
            for i in range(count):
                item = session['next']
                if not item or api(url) != session or session['report']['answered'] != i:
                    raise ValueError(f'Failed to resume arts chapter {scope}')
                key = item['topic']
                q = bank[item['id']]
                choices = assigned[group, key]
                if (key not in expected or q['topic'] != key or q.get('preview') or seen[key] >= 2
                        or (q['id'] not in choices if choices else q.get('textbook_only'))
                        or bool(q.get('transfer')) != bool(seen[key]) or item['prompt'] != q['prompt']):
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
                raise ValueError(f'Incomplete original arts chapter: {scope}')
            totals[grade] += len(expected)
    if totals != {10: 88, 11: 88, 12: 88}:
        raise ValueError('Incomplete original arts coverage')
    print(f'R710 original arts: {len(scopes)} chapters, {totals.total()} selections, '
          f'{2 * totals.total()} answers and resumptions')


def main(executable):
    pages, bank = selections()
    counts, arts_grades = Counter(), Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R710 四下数英和高中艺术选练核验')['id']
        excluded = check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            if subject == '艺术':
                arts_grades[grade] += len(pairs)
        check_old_arts(api, learner)
    if arts_grades != {10: 14, 11: 64, 12: 64}:
        raise ValueError(f'Wrong senior arts teaching grades: {dict(arts_grades)}')
    if counts != {'数学': 71, '英语': 63, '艺术': 142} or excluded != 396:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R710 OK: {len(pages)} placements, {len(bank) // 2} pairs, {counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
