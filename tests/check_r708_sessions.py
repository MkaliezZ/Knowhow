"""Run R708 Grade 6 math and English plus science lessons against a temporary database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, answer, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R708'
TRIP = 'english.jieli6b-role-p47'
GREETING = 'english.address-the-speaker-in-a-morning-greeting'
ORGANIC = 'science.compare-organic-material-uses-and-life-cycle-evidence'
WATER = 'science.water-downhill-route'
FESTIVAL = 'english.holiday-names-versus-events-in-english-calendars'


def span(p):
    return tuple(p.get('grade_range', [p['grade'], p['grade']]))


def historical_editions(topic, page):
    """Verify the R723 companion heading before replaying the R708 calendar selection."""
    live = topic['editions']
    if page['topic'] != FESTIVAL:
        return live
    change, = [r for r in read(BATCH.parent / 'R723/english.json') if r['topic'] == FESTIVAL]
    old, current, donor = (change[k] for k in ('original', 'current', 'donor'))
    if (donor != read(BATCH / 'yilin-calendar.json')['edition'] or change['sha256'] != page['sha256']
            or old['chapter'] != 'Cartoon time · Happy Double Ninth Festival'
            or 'diagnostic_questions' in old or old in live or live.count(current) != 1 or live.count(donor) != 1
            or current != dict(old, diagnostic_questions=page['questions'])
            or any(current[k] != donor[k] for k in ('name', 'volume', 'grade', 'unit', 'reference', 'diagnostic_questions'))):
        raise ValueError('Invalid R723 Grade 6 Cartoon time heading')
    return [old if e == current else e for e in live]


def historical_pages(audit):
    """Resolve every original reference, even when three printings share a chapter selector."""
    wanted = {p['topic'] for p in audit}
    topics = {}
    for pack in ('english-primary', 'math'):
        topics.update((t['id'], t) for t in read(ROOT / f'content/subjects/{pack}.json')['topics']
                      if t['id'] in wanted)
    if len(audit) != 29 or len(wanted) != 27 or topics.keys() != wanted:
        raise ValueError('Missing original math or English topics')
    for p in audit:
        topic = topics[p['topic']]
        entry, = [e for e in historical_editions(topic, p) if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if p['grade'] != 6 or topic['grade'] != 6 or topic['subject'] != p['subject']:
            raise ValueError(p['reference'])
        page = dict(entry, topic=p['topic'], topic_grade=6, subject=p['subject'], questions=p['questions'])
        if p['topic'] == TRIP:
            page['shared'], = [e for e in topic['editions'] if e['name'] == '接力版小学英语（三年级起点·刘文渊主编）']
        yield page


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    science = read(BATCH / 'others.json')
    for group, math, english in [(new, 40, 34), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R708 English and math selections')
        for p in group:
            if p['grade'] != 6 or p['topic_grade'] != 6 or p['questions'] != p['route_questions']:
                raise ValueError(f'Wrong grade or question pair for {p["topic"]}')

    original = list(historical_pages(read(BATCH / 'audit.json')))
    if len({p['reference'] for p in original}) != 29 or Counter(p['band'] for p in original) != {'小学': 24, '初中': 5}:
        raise ValueError('Expected 29 original printing references')
    printings = [p for p in original if p['topic'] == GREETING]
    if (len(printings) != 3 or len({p['chapter'] for p in printings}) != 1
            or any(p['questions'] != [GREETING + '.r667.basic', GREETING + '.r667.transfer'] for p in printings)):
        raise ValueError('Expected three printings of the same greeting pair')
    # Exercise the same travel questions from their original Jieli PDF as well.
    beijing, = [p for p in original if p['topic'] == TRIP]
    entry = beijing.pop('shared')
    source, = [s for s in read(BATCH / 'english-sources.json') if s['filename'] == 'jieli.pdf']
    if (entry != read(BATCH / 'english-related.json')
            or beijing['name'] != '北京版小学英语（平台教材）' or beijing['volume'] != '六年级上册'
            or entry['reference'] != source['url'] + '#page=53' or entry['grade'] != 6 or entry['volume'] != '六年级下册'
            or entry['diagnostic_questions'] != beijing['questions']
            or beijing['questions'] != [TRIP + '.read', TRIP + '.apply']):
        raise ValueError('Wrong travel pair or Jieli PDF page')
    original.append(dict(entry, topic=TRIP, topic_grade=6, subject='英语', questions=beijing['questions']))
    middle = {f'EN6-E{i:02}' for i in (7, 8, 9, 10, 11, 16)}
    if {p['activity'] for p in review if p['band'] == '初中'} != middle:
        raise ValueError('Wrong Grade 6 middle-school review selections')
    if Counter(p['standard_action'] for p in science) != {'register': 27, 'retain': 1}:
        raise ValueError('Wrong science evidence inventory')
    uses = [p for p in science if p['topic'] == ORGANIC]
    if sorted((p['topic_grade'], p['grade']) for p in uses) != [(8, 7), (8, 8), (8, 9)]:
        raise ValueError('Expected organic materials in three science workbooks')
    for p in science:
        if p['subject'] != '科学' or span(p) != (p['grade'], p['grade']):
            raise ValueError(f'Wrong science subject or grade for {p["topic"]}')
        if p['standard_action'] == 'register':
            if p['standard_questions'] != p['questions'] or 'prior_evidence' in p:
                raise ValueError(f'Wrong direct evidence for {p["topic"]}')
        elif (p['topic_grade'] == p['grade'] or not set(p['questions']).isdisjoint(p['standard_questions'])
              or p['prior_evidence']['questions'] != p['standard_questions']):
            raise ValueError(f'Wrong cross-grade evidence for {p["topic"]}')
    retained, = [p for p in science if p['standard_action'] == 'retain']
    if (retained['topic'], retained['topic_grade'], retained['grade'], retained['printed']) != (WATER, 1, 3, 43):
        raise ValueError('Expected first-stage evidence for Grade 3 water flow')
    all_pages = new + review + original + science
    if (len({(p['topic'], p['reference']) for p in all_pages}) != 164
            or any(len(p['questions']) != 2 or not span(p)[0] <= p['grade'] <= span(p)[1] for p in all_pages)):
        raise ValueError('Missing or ambiguous textbook placement')
    bank = question_bank(all_pages)
    if len(bank) != 322 or len({p['topic'] for p in new + review + original}) != 133:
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
    if len(unique) != 162:
        raise ValueError('Wrong number of distinct chapter selections')
    return list(unique.values()), bank, original + [dict(p, diagnostic_questions=p['questions']) for p in review]


def check_printings(api, original):
    for topic in sorted({p['topic'] for p in original}):
        detail = api('topics/' + topic)['topic']
        editions = detail['editions']
        for p in original:
            if p['topic'] != topic:
                continue
            if 'activity' in p and p['band'] == '初中' and detail['band'] != '小学':
                raise ValueError(f'Expected Grade 6 topic with a middle-school textbook: {topic}')
            fields = ('name', 'band', 'volume', 'grade', 'unit', 'chapter', 'location', 'reference', 'diagnostic_questions')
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
    """The old selectors must still work, without drawing the appended page-only questions."""
    changes = read(BATCH / 'changes.json')
    extra = {qid for row in changes for qid in row['current']['diagnostic_questions']}
    scopes = {}
    for row in changes:
        old = row['previous']
        if old is None:
            continue
        key = (old['grade'], old['name'], old['volume'], old.get('chapter') or old['unit'])
        scopes.setdefault(key, set()).add(row['topic'])
    if len(scopes) != 12 or sum(map(len, scopes.values())) != 13:
        raise ValueError('Expected thirteen original science placements in twelve lessons')

    data = read(ROOT / 'content/subjects/science.json')
    bank = {q['id']: q for q in data['questions']}
    base = f'learners/{learner}/diagnoses'
    answered = 0
    for (grade, name, volume, unit), required in scopes.items():
        scope = dict(subject='科学', grade=grade, edition=name, volume=volume, unit=unit)
        allowed = {}
        for topic in data['topics']:
            for entry in topic.get('editions', []):
                if ((entry['name'], entry['volume'], entry.get('grade', topic['grade'])) == (name, volume, grade)
                        and unit in (entry.get('unit', topic['unit']), entry.get('chapter'))):
                    ids = allowed.setdefault(topic['id'], set())
                    if entry.get('chapter') == unit:
                        ids.update(entry.get('diagnostic_questions', []))
        result = api('topics?' + urlencode(scope) + '&limit=200')
        focus = {t['id'] for t in result['items']}
        if not required <= focus or focus != allowed.keys() or result['total'] != len(focus):
            raise ValueError(f'Wrong original science lesson membership: {scope}')
        session = api(base, scope=scope, budget=100)
        url = base + '/' + session['id']
        counts = Counter()
        while item := session['next']:
            qid, topic = item['id'], item['topic']
            q = bank[qid]
            if (api(url) != session or qid in extra or q['topic'] != topic or topic not in focus
                    or counts[topic] >= 2 or bool(q.get('transfer')) != bool(counts[topic])
                    or (qid not in allowed[topic] if allowed[topic] else q.get('textbook_only'))):
                raise ValueError(f'Unexpected science question in {unit}: {qid}')
            result = api(url + '/answer', question=qid, answer=answer(q))
            correction = result['correction']
            if not correction['correct'] or correction['feedback'] != q['feedback']:
                raise ValueError(f'Incorrect grading in {unit}: {qid}')
            counts[topic] += 1
            session = result['session']
        if counts != {t: 2 for t in focus} or api(url) != session:
            raise ValueError(f'Incomplete original science lesson: {scope}')
        answered += counts.total()
    if answered != 44:
        raise ValueError(f'Expected 44 answers across the twelve old science lessons, got {answered}')
    print(f'R708 original science lessons: {len(scopes)} selectors, {answered} answers and resumptions')


def main(executable):
    pages, bank, original = selections()
    counts, science_grades = Counter(), Counter()
    middle = {p['topic'] for p in original if 'activity' in p and p['band'] == '初中'}
    band_checks = 0
    with serve(executable) as api:
        learner = api('learners', nickname='R708 数英科学选练核验')['id']
        check_printings(api, original)
        check_original_science_lessons(api, learner)
        excluded = check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            if middle.intersection(pairs):
                wrong = api('topics?' + urlencode(dict(scope, band='小学')))
                if wrong['total'] or wrong['items']:
                    raise ValueError(f'Matched the topic band instead of the textbook band: {scope}')
                scope['band'] = '初中'
                band_checks += len(pairs)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            if subject == '科学':
                science_grades[grade] += len(pairs)
    if band_checks != 6:
        raise ValueError('Expected six reviews to require the middle-school textbook band')
    if science_grades != {3: 1, 4: 4, 5: 4, 6: 8, 7: 3, 8: 5, 9: 3}:
        raise ValueError(f'Wrong science teaching grades: {dict(science_grades)}')
    if counts != {'数学': 62, '英语': 72, '科学': 28} or excluded != 325:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print(f'R708 OK: {len(pages) + 1} batch placements + 1 Jieli cross-check, {len(bank) // 2} pairs, '
          f'{counts.total()} selections, '
          f'{2 * counts.total()} answers and resumptions, {excluded} grade exclusions, {band_checks} band exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
