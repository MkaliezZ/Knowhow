"""Run R707 Grade 5 math and English plus science lessons against a temporary database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R707'
BOOKS = 'english.explain-a-book-preference'


def span(p):
    return tuple(p.get('grade_range', [p['grade'], p['grade']]))


def historical_pages(audit):
    """Resolve every original reference, even when two printings share a chapter selector."""
    wanted = {p['topic'] for p in audit}
    topics = {}
    for pack in ('english-primary', 'math'):
        topics.update((t['id'], t) for t in read(ROOT / f'content/subjects/{pack}.json')['topics']
                      if t['id'] in wanted)
    if len(audit) != 26 or len(wanted) != 21 or topics.keys() != wanted:
        raise ValueError('Missing original math or English topics')
    for p in audit:
        topic = topics[p['topic']]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if p['grade'] != 5 or topic['grade'] != 5 or topic['subject'] != p['subject']:
            raise ValueError(p['reference'])
        yield dict(entry, topic=p['topic'], topic_grade=5, subject=p['subject'], questions=p['questions'])


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    science = read(BATCH / 'others.json')
    for group, math, english in [(new, 40, 30), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R707 English and math selections')
        for p in group:
            if p['grade'] != 5 or p['topic_grade'] != 5 or p['questions'] != p['route_questions']:
                raise ValueError(f'Wrong grade or question pair for {p["topic"]}')

    original = list(historical_pages(read(BATCH / 'audit.json')))
    if len({p['reference'] for p in original}) != 26:
        raise ValueError('Expected 26 original printing references')
    printings = [p for p in original if p['topic'] == BOOKS]
    if (len(printings) != 2 or len({p['chapter'] for p in printings}) != 1
            or any(p['questions'] != [BOOKS + '.r665.basic', BOOKS + '.r665.transfer'] for p in printings)):
        raise ValueError('Expected two printings of the same book preference pair')
    if Counter(p['standard_action'] for p in science) != {'register': 14, 'retain': 4, 'register_prior_pair': 1}:
        raise ValueError('Wrong science evidence inventory')
    for p in science:
        if p['subject'] != '科学' or span(p) != (p['grade'], p['grade']):
            raise ValueError(f'Wrong science subject or grade for {p["topic"]}')
        if p['standard_action'] == 'register':
            if p['standard_questions'] != p['questions'] or 'prior_evidence' in p:
                raise ValueError(f'Wrong direct evidence for {p["topic"]}')
        elif (p['topic_grade'] == p['grade'] or not set(p['questions']).isdisjoint(p['standard_questions'])
              or p['prior_evidence']['questions'] != p['standard_questions']):
            raise ValueError(f'Wrong cross-grade evidence for {p["topic"]}')
    if Counter((p['grade'], p['topic_grade']) for p in science if p['standard_action'] != 'register') != {
            (3, 5): 2, (3, 6): 1, (2, 4): 1, (2, 3): 1}:
        raise ValueError('Expected five science workbooks with evidence from higher grades')
    all_pages = new + review + original + science
    if (len({(p['topic'], p['reference']) for p in all_pages}) != 147
            or any(len(p['questions']) != 2 or not span(p)[0] <= p['grade'] <= span(p)[1] for p in all_pages)):
        raise ValueError('Missing or ambiguous textbook placement')
    bank = question_bank(all_pages)
    if len(bank) != 284 or len({p['topic'] for p in new + review + original}) != 123:
        raise ValueError('Wrong question bank size')
    for p in all_pages:
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if q['topic'] != p['topic'] or bool(q.get('transfer')) != bool(i):
                raise ValueError(f'Wrong topic or pair order for {qid}')
    for p in new + science:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '科学') or bank[qid].get('audio'):
                raise ValueError(f'Wrong visibility or audio for {qid}')

    # The API filters by chapter, not printing. Check all references via topic detail,
    # but only collapse selectors when the same topic and both question IDs agree.
    unique = {}
    for p in all_pages:
        key = (span(p), p['subject'], p['name'], p['volume'], p['chapter'], p['topic'])
        if unique.setdefault(key, p)['questions'] != p['questions']:
            raise ValueError(f'Ambiguous textbook pair for {key}')
    if len(unique) != 146:
        raise ValueError('Wrong number of distinct chapter selections')
    return list(unique.values()), bank, original


def check_printings(api, original):
    for topic in sorted({p['topic'] for p in original}):
        editions = api('topics/' + topic)['topic']['editions']
        for p in original:
            if p['topic'] != topic:
                continue
            fields = ('name', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'diagnostic_questions')
            if sum(all(e.get(k) == p[k] for k in fields) for e in editions) != 1:
                raise ValueError(f'Missing or ambiguous original printing: {p["reference"]}')


def check_boundaries(api, pages):
    count = 0
    for p in pages:
        low, high = span(p)
        excluded = {low - 1, high + 1} if low > 1 else {high + 1, high + 2}
        if not low <= p['topic_grade'] <= high:
            excluded.add(p['topic_grade'])
        for other in sorted(excluded):
            query = urlencode(dict(subject=p['subject'], grade=other, edition=p['name'],
                                   volume=p['volume'], unit=p['chapter']))
            result = api('topics?' + query)
            if result['total'] or result['items']:
                raise ValueError(f'Unexpected grade {other} for {p["chapter"]}')
            count += 1
    return count


def check_original_science_lessons(api, learner):
    """Exercise the original lesson selectors separately from the new page activities."""
    changes = read(BATCH / 'changes.json')
    extra = {qid for row in changes for qid in row['current']['diagnostic_questions']}
    bank = {q['id']: q for q in read(ROOT / 'content/subjects/science.json')['questions']}
    base = f'learners/{learner}/diagnoses'
    checked = 0
    for row in changes:
        old, page = row['previous'], row['current']
        if '2022课标' not in page['name'] or old.get('unit') == page['unit']:
            continue
        for chapter in [old.get('chapter'), page['chapter'].split(' · ')[0]]:
            if not chapter:
                continue
            scope = dict(subject='科学', grade=page['grade'], edition=page['name'],
                         volume=page['volume'], unit=chapter)
            topics = api('topics?' + urlencode(scope) + '&limit=200')['items']
            focus = {t['id'] for t in topics}
            if not focus or (row['topic'] in focus) != (chapter == old.get('chapter')):
                raise ValueError(f'Wrong original lesson membership: {chapter}')
            session = api(base, scope=scope, budget=100)
            url = base + '/' + session['id']
            seen = set()
            while item := session['next']:
                qid = item['id']
                if qid in extra or qid in seen or item['topic'] not in focus:
                    raise ValueError(f'Unexpected or repeated question in {chapter}: {qid}')
                seen.add(qid)
                result = api(url + '/answer', question=qid, answer=answer(bank[qid]))
                if not result['correction']['correct']:
                    raise ValueError(f'Incorrect grading in {chapter}: {qid}')
                session = result['session']
            if {bank[q]['topic'] for q in seen} != focus or api(url) != session:
                raise ValueError(f'Incomplete original lesson: {chapter}')
            checked += 1
    if checked != 5:
        raise ValueError(f'Expected five original lesson selectors, got {checked}')


def main(executable):
    pages, bank, original = selections()
    counts, science_grades = Counter(), Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R707 数英科学选练核验')['id']
        check_printings(api, original)
        check_original_science_lessons(api, learner)
        excluded = check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            if subject == '科学':
                science_grades[grade] += len(pairs)
    if science_grades != {1: 7, 2: 7, 3: 5}:
        raise ValueError(f'Wrong science teaching grades: {dict(science_grades)}')
    if counts != {'数学': 62, '英语': 65, '科学': 19} or excluded != 296:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R707 OK: {len(pages) + 1} placements, {len(bank) // 2} pairs, {counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
