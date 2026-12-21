"""Run R706 Grade 4 math and English plus five PE volumes against a temporary database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R706'
FOOTBALL = 'pe.football-level-4-practice'
GAME = 'pe.preserve-a-traditional-game-while-adapting-participation'
SPORTS = 'english.sports-activity-name-and-action-phrase'


def span(p):
    return tuple(p.get('grade_range', [p['grade'], p['grade']]))



def historical_pages(audit):
    """Resolve every original reference, even when two printings share a chapter selector."""
    wanted = {p['topic'] for p in audit}
    topics = {}
    for pack in ('english-primary', 'math'):
        topics.update((t['id'], t) for t in read(ROOT / f'content/subjects/{pack}.json')['topics']
                      if t['id'] in wanted)
    if len(audit) != 39 or len(wanted) != 23 or topics.keys() != wanted:
        raise ValueError('Missing original math or English topics')
    for p in audit:
        topic = topics[p['topic']]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if p['grade'] != 4 or topic['grade'] != 4 or topic['subject'] != p['subject']:
            raise ValueError(p['reference'])
        yield dict(entry, topic=p['topic'], topic_grade=4, subject=p['subject'], questions=p['questions'])


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    pe = read(BATCH / 'others.json')
    for group, math, english in [(new, 38, 30), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R706 English and math selections')
        for p in group:
            if p['grade'] != 4 or p['topic_grade'] != 4 or p['questions'] != p['route_questions']:
                raise ValueError(f'Wrong grade or question pair for {p["topic"]}')

    ranges = {(p['topic'], p['printed']): span(p) for p in pe if p.get('grade_range')}
    if (len(pe) != 12 or len({p['topic'] for p in pe}) != 11
            or ranges != {(GAME, 196): (2, 3), (FOOTBALL, 97): (6, 8)}
            or any(p['subject'] != '体育与健康' or p['standard_questions'] != p['questions'] for p in pe)):
        raise ValueError('Expected twelve PE pairs with two teaching grade ranges')
    football = {(p['printed'], span(p), p['topic_grade']) for p in pe if p['topic'] == FOOTBALL}
    if football != {(97, (6, 8), 9), (106, (9, 9), 9)}:
        raise ValueError('Expected separate football selections for Grades 6–8 and Grade 9')
    original = list(historical_pages(read(BATCH / 'audit.json')))
    all_pages = new + review + pe + original
    sports = [p for p in all_pages if p['topic'] == SPORTS]
    if (len(sports) != 2 or not set(sports[0]['questions']).isdisjoint(sports[1]['questions'])
            or len({p['name'] for p in sports}) != 2):
        raise ValueError('Expected distinct Yilin and Jijiao sports questions')
    if (len({(p['topic'], p['reference']) for p in all_pages}) != 151
            or any(len(p['questions']) != 2 or not span(p)[0] <= p['grade'] <= span(p)[1] for p in all_pages)):
        raise ValueError('Expected 151 distinct placements')
    bank = question_bank(all_pages)
    if len(bank) != 270 or len({p['topic'] for p in all_pages}) != 133:
        raise ValueError('Expected 135 distinct basic and transfer pairs')
    for p in all_pages:
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if q['topic'] != p['topic'] or bool(q.get('transfer')) != bool(i):
                raise ValueError(f'Wrong topic or pair order for {qid}')
    for p in new + pe:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '体育与健康') or bank[qid].get('audio'):
                raise ValueError(f'Wrong visibility or audio for {qid}')

    # The API filters by chapter, not printing. Check all references via topic detail,
    # but only collapse selectors when the same topic and both question IDs agree.
    unique = {}
    for p in all_pages:
        key = (span(p), p['subject'], p['name'], p['volume'], p['chapter'], p['topic'])
        if unique.setdefault(key, p)['questions'] != p['questions']:
            raise ValueError(f'Ambiguous textbook pair for {key}')
    if len(unique) != 139:
        raise ValueError('Expected 139 distinct chapter selections')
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


def main(executable):
    pages, bank, original = selections()
    counts, pe_grades = Counter(), Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R706 数英体育选练核验')['id']
        check_printings(api, original)
        excluded = check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
            if subject == '体育与健康':
                pe_grades[grade] += len(pairs)
    if pe_grades != {1: 6, 2: 1, 3: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 3}:
        raise ValueError(f'Wrong PE teaching grades: {dict(pe_grades)}')
    if counts != {'数学': 58, '英语': 69, '体育与健康': 15} or excluded != 278:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print('R706 OK: 151 placements, 135 pairs, 142 selections, 284 answers and resumptions, 278 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
