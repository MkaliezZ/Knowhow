"""Run R705 Grade 3 math, English and six primary art volumes against a temporary database."""
import argparse
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode

from check_r689_sessions import serve
from check_r692_sessions import ROOT, chapters, exercise, read
from check_r693_sessions import question_bank

BATCH = ROOT / 'handoff/R705'


def historical_pages(audit):
    """Resolve every original reference, even when two printings share a chapter selector."""
    wanted = {p['topic'] for p in audit}
    topics = {}
    for pack in ('english-primary', 'math'):
        topics.update((t['id'], t) for t in read(ROOT / f'content/subjects/{pack}.json')['topics']
                      if t['id'] in wanted)
    if len(audit) != 54 or len(wanted) != 18 or topics.keys() != wanted:
        raise ValueError('Missing original math or English topics')
    for p in audit:
        topic = topics[p['topic']]
        entry, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                  and all(e.get(k) == p[k] for k in ('name', 'volume', 'grade', 'reference'))]
        if p['grade'] != 3 or topic['grade'] != 3 or topic['subject'] != p['subject']:
            raise ValueError(p['reference'])
        yield dict(entry, topic=p['topic'], topic_grade=3, subject=p['subject'], questions=p['questions'])


def selections():
    new = read(BATCH / 'new.json')
    review = read(BATCH / 'review.json')
    arts = read(BATCH / 'others.json')
    for group, math, english in [(new, 36, 30), (review, 16, 16)]:
        if Counter(p['subject'] for p in group) != {'数学': math, '英语': english}:
            raise ValueError('Incomplete R705 English and math selections')
        for p in group:
            if p['grade'] != 3 or p['topic_grade'] != 3 or p['questions'] != p['route_questions']:
                raise ValueError(f'Wrong grade or question pair for {p["topic"]}')

    if (Counter(p['grade'] for p in arts) != {1: 7, 3: 4, 5: 2, 6: 1}
            or len({(p['name'], p['volume']) for p in arts}) != 6
            or sum(p['grade'] != p['topic_grade'] for p in arts) != 7
            or sum(p['standard_questions'] != p['questions'] for p in arts) != 5):
        raise ValueError('Expected six art volumes and five prior evidence pairs')
    for p in arts:
        if p['subject'] != '艺术' or (p['standard_action'] == 'register') != (p['standard_questions'] == p['questions']):
            raise ValueError(f'Incorrect art evidence for {p["topic"]}')

    original = list(historical_pages(read(BATCH / 'audit.json')))
    all_pages = new + review + arts + original
    if (len({(p['topic'], p['reference']) for p in all_pages}) != 166
            or any(p.get('grade_range') or len(p['questions']) != 2 for p in all_pages)):
        raise ValueError('Expected 166 distinct single-grade placements')
    bank = question_bank(all_pages)
    if len(bank) != 260 or len({p['topic'] for p in all_pages}) != 130:
        raise ValueError('Expected 130 distinct basic and transfer pairs')
    for p in all_pages:
        for i, qid in enumerate(p['questions']):
            q = bank[qid]
            if q['topic'] != p['topic'] or bool(q.get('transfer')) != bool(i):
                raise ValueError(f'Wrong topic or pair order for {qid}')
    for p in new + arts:
        for qid in p['questions']:
            if bool(bank[qid].get('textbook_only')) != (p['subject'] == '艺术') or bank[qid].get('audio'):
                raise ValueError(f'Wrong visibility or audio for {qid}')

    # The API filters by chapter, not printing. Check all references via topic detail,
    # but only collapse selectors when the same topic and both question IDs agree.
    unique = {}
    for p in all_pages:
        key = tuple(p[k] for k in ('subject', 'grade', 'name', 'volume', 'chapter', 'topic'))
        if unique.setdefault(key, p)['questions'] != p['questions']:
            raise ValueError(f'Ambiguous textbook pair for {key}')
    if len(unique) != 145:
        raise ValueError('Expected 145 distinct chapter selections')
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
        grade = p['grade']
        excluded = {2, 3} if grade == 1 else {grade - 1, grade + 1}
        if p['topic_grade'] != grade:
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
    counts = Counter()
    with serve(executable) as api:
        learner = api('learners', nickname='R705 数英艺术选练核验')['id']
        check_printings(api, original)
        excluded = check_boundaries(api, pages)
        for (subject, grade, name, volume, chapter), pairs in chapters(api, pages, bank).items():
            scope = dict(subject=subject, grade=grade, edition=name, volume=volume, unit=chapter)
            exercise(api, learner, scope, pairs, bank)
            counts[subject] += len(pairs)
    if counts != {'数学': 58, '英语': 73, '艺术': 14} or excluded != 292:
        raise ValueError(f'Incomplete selections or grade exclusions: {dict(counts)}, {excluded}')
    print('R705 OK: 166 placements, 130 pairs, 145 selections, 290 answers and resumptions, 292 grade exclusions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    main(parser.parse_args().executable.resolve())
