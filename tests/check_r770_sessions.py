"""Exercise seven unpaginated biology readings and resume each after a service restart."""
import argparse
from collections import Counter
from pathlib import Path

from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page
from r761_placements import before_r788


STANDARD = 'moe-senior-biology-2025'
LEVELS = {'V129': 3, 'V131': 1, 'V134': 2, 'V140': 2, 'V141': 1, 'V143': 1, 'V145': 1}


def before_r770(code, key, book):
    """Restore a specific archived reading only after validating its exact live change."""
    record, = [r for r in read(ROOT / 'handoff/R770/biology.json') if r['id'] == code]
    old = record['before']
    pair = [f'{key}.r770-{code.lower()}-{mode}' for mode in ('basic', 'transfer')]
    if (code not in LEVELS or record['topic'] != key or record['after'] != book
            or 'diagnostic_questions' in old or has_page(old) or has_page(book)
            or not book['location'].strip() or book['location'] == old['location']
            or dict(old, location=book['location'], diagnostic_questions=pair) != book):
        raise ValueError(f'{code}: wrong original web entry or unexpected R770 change')
    return old


def records():
    pending = {r['id']: r for r in read(ROOT / 'handoff/R769/remaining.json')}
    changes = read(ROOT / 'handoff/R770/biology.json')
    if Counter(r['id'] for r in changes) != Counter(LEVELS.keys()):
        raise ValueError('Expected exactly seven R770 web placements')
    pack = read(ROOT / 'content/subjects/biology.json')
    topics = {t['id']: t for t in pack['topics']}
    questions = [q for q in pack['questions'] if '.r770-' in q['id']]
    bank = {q['id']: q for q in questions}
    # Each question belongs to only one reading, even for V134 and V143 on the same topic.
    uses = Counter(q for t in topics.values() for b in t['editions']
                   for q in b.get('diagnostic_questions', []) if '.r770-' in q)
    if len(questions) != 14 or len(bank) != 14 or uses != Counter(bank.keys()):
        raise ValueError('Each R770 question must occur once in the bank and in one web reading')
    rules = read(ROOT / 'content/standards/biology.json')[STANDARD]
    cases = []
    for code, level in LEVELS.items():
        gap = pending[code]
        key, grade = gap['topic'], 10 if code == 'V129' else 11
        topic = topics[key]
        book, = [e for e in topic['editions'] if e.get('reference') == gap['reference']]
        index = topic['editions'].index(book)
        before_r770(code, key, before_r788(topic)[index])
        if ((gap['subject'], gap['kind'], topic['subject'], topic['source']) != ('生物', 'web', '生物', STANDARD)
                or (book['name'], book['volume']) != (gap['edition'], gap['volume'])
                or topic['grade'] != grade or book['grade'] != grade or 'grade_range' in book
                or index != int(code == 'V143')):
            raise ValueError(f'{code}: wrong reading, grade or registration index')
        page, skill = (76, '科学探究') if level == 3 else (75, '科学思维')
        section = f'附录1 · {skill}水平{level}（第 {page} 页）'
        clause, = [c for c in rules if c['section'] == section]
        pair = book['diagnostic_questions']
        if (clause['printed_pages'] != [page] or key not in clause['topics']
                or any(clause['questions'].count(q) != 1 for q in pair)):
            raise ValueError(f'{code}: incorrect standard or pair')
        for step, qid in enumerate(pair):
            q = bank[qid]
            if (q['topic'] != key or q.get('textbook_only') is not True or q.get('preview')
                    or q['type'] != 'choice' or q['transfer'] is not bool(step)):
                raise ValueError(f'{code}: wrong diagnostic question {qid}')
        row = dict(id=code, topic=key, subject=gap['subject'], title=topic['title'], grade=grade,
                   name=book['name'], volume=book['volume'], chapter=book['chapter'], edition=book)
        cases.append((row, grade, grade - 1))
    if len({row['topic'] for row, _, _ in cases}) != 6 or pending['V134']['topic'] != pending['V143']['topic']:
        raise ValueError('V134 and V143 must remain two separate readings for one topic')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R770', *records())
