"""Exercise all 83 grade-eight physics chapters and resume each at its transfer question."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path

from check_r692_sessions import ROOT, read
from check_r745_sessions import exercise
from page_reference import has_page, page_numbers


PHYSICS = ROOT / 'handoff/R748/physics'


def records():
    rows = read(PHYSICS / 'mappings.json')
    volumes = read(PHYSICS / 'volumes.json')
    if ([r['id'] for r in rows] != [f'PH{i:03d}' for i in range(1, 84)]
            or len({r['topic'] for r in rows}) != 70
            or Counter(r['textbook_source']['name'] for r in rows) != {
                '北师大版（2022课标修订·郭玉英主编）': 81, '人教版（2022课标）': 2}):
        raise ValueError('Expected 83 physics placements in two books across 70 topics')
    books = {(v['name'], v['volume']): v['reader'] for v in volumes}
    if len(books) != 2:
        raise ValueError('Missing physics volume')
    pack = read(ROOT / 'content/subjects/physics.json')
    # A topic can occur on several pages, even within the same book. Diagnose by
    # exact chapter, not by topic, and reject a chapter that pools other pairs.
    chapters = defaultdict(list)
    for topic in pack['topics']:
        for page in topic['editions']:
            book = page['name'], page['volume']
            if book in books and page.get('chapter'):
                chapters[book, page['chapter']].append((topic, page))
    wanted = {q for r in rows for q in r['questions']}
    bank = {}
    for q in pack['questions']:
        if q['id'] in wanted:
            if q['id'] in bank:
                raise ValueError(f"Duplicate question {q['id']}")
            bank[q['id']] = q
    if len(wanted) != 166 or bank.keys() != wanted:
        raise ValueError('Expected 166 distinct physics questions')
    rules = read(ROOT / 'content/standards/physics.json')['moe-physics-2025']
    cases = []
    for row in rows:
        code, key, pair = row['id'], row['topic'], row['questions']
        ref = row['textbook_source']
        book = ref['name'], ref['volume']
        matches = chapters[book, ref['chapter']]
        if len(matches) != 1:
            raise ValueError(f'{code}: ambiguous or missing chapter')
        topic, page = matches[0]
        if (topic['id'] != key or topic['subject'] != '物理' or topic['band'] != '初中'
                or not topic['grade'] == page['grade'] == row['grade'] == row['topic_grade'] == 8
                or page['unit'] != ref['unit'] or page['reference'] != ref['url']
                or not page['reader'] == ref['reader'] == books[book] or not has_page(page)
                or page_numbers(page) != (str(ref['printed']), str(ref['image']))
                or page['diagnostic_questions'] != pair or len(pair) != 2):
            raise ValueError(f'{code}: wrong physics topic, book, page or ordered pair')
        if (row['standard'] != 'moe-physics-2025'
                or [s['section'] for s in rules if key in s['topics'] and set(pair) <= set(s['questions'])]
                != [row['section']]):
            raise ValueError(f'{code}: expected the reviewed common clause')
        for qid, transfer in zip(pair, (False, True), strict=True):
            q = bank[qid]
            if (q['topic'] != key or q.get('preview') or q['transfer'] is not transfer
                    or q['type'] != 'choice' or type(q['correct']) is not int
                    or q['correct'] not in range(len(q['options']))
                    or len(set(q['options'])) != len(q['options']) or len(q['options']) not in (3, 4)
                    or not all(s.strip() for s in [q['prompt'], q['hint'], q['feedback'], *q['options']])):
                raise ValueError(f'{code}: invalid choice or answer for {qid}')
        case = dict(row, subject=topic['subject'], title=topic['title'], edition=page,
                    name=page['name'], volume=page['volume'], chapter=page['chapter'])
        cases.append((case, 8, 7))
    return cases, bank


def run(executable):
    cases, bank = records()
    exercise(executable, 'R748 physics', cases, bank)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
