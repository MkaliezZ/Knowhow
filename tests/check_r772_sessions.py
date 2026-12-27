"""Exercise the ten grade-12 IT catalogue projects without assigning textbook pages."""
import argparse
from collections import Counter
from functools import cache
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page


STANDARD = 'moe-senior-information-technology-2025'
SECTIONS = {f'V{i:03}': value for i, value in enumerate(
    ('1.6', '1.5', '1.5', '1.3', '1.5', '1.5', '1.4', '2.8', '2.1', '2.6'), 20)}


@cache
def catalog():
    rows = [r for r in read(ROOT / 'handoff/R771/remaining.json') if r['id'] in SECTIONS]
    if [r['id'] for r in rows] != list(SECTIONS) or len({r['topic'] for r in rows}) != 10:
        raise ValueError('Expected ten distinct IT projects')
    return {r['id']: r for r in rows}


def before_r772(code, key, book):
    """Undo only the two known question links on the original unpaginated catalogue."""
    gap = catalog()[code]
    volume = '选修1 算法初步' if code < 'V027' else '选修2 移动应用设计'
    pair = [f'{key}.r772-{code.lower()}-{mode}' for mode in ('basic', 'transfer')]
    if ((gap['subject'], gap['kind'], gap['topic'], gap['volume']) != ('信息科技', 'index', key, volume)
            or (book['name'], book['volume'], book['grade']) != (gap['edition'], volume, 12)
            or book['reader'] != gap['reference'] or book['reference'] != gap['reference']
            or has_page(book) or '出版社目录' not in book['location']
            or book.get('diagnostic_questions') != pair):
        raise ValueError(f'{code}: unexpected R772 catalogue or practice')
    return {k: v for k, v in book.items() if k != 'diagnostic_questions'}


def records():
    pack = read(ROOT / 'content/subjects/information-technology-senior.json')
    topics = {t['id']: t for t in pack['topics']}
    fresh = [q for q in pack['questions'] if '.r772-' in q['id']]
    bank = {q['id']: q for q in fresh}
    links = Counter(q for t in topics.values() for e in t['editions']
                    for q in e.get('diagnostic_questions', []) if '.r772-' in q)
    clauses = read(ROOT / 'content/standards/information-technology-senior.json')[STANDARD]
    mapped = Counter(q for c in clauses for q in c['questions'] if '.r772-' in q)
    if len(fresh) != 20 or len(bank) != 20 or not links == mapped == Counter(bank.keys()):
        raise ValueError('Expected 20 unique questions, each in one catalogue entry and one clause')
    cases, previous = [], []
    for code, gap in catalog().items():
        key = gap['topic']
        topic = topics[key]
        book = topic['editions'][0]
        previous.append(before_r772(code, key, book))
        if (topic['source'], topic['subject'], topic['grade']) != (STANDARD, '信息科技', 12):
            raise ValueError(f'{code}: invalid subject or grade')
        number = SECTIONS[code]
        page = 33 if number.startswith('1.') else 34 if number == '2.1' else 35
        section = f"选修模块 {gap['volume'].removeprefix('选修')} · 内容要求 {number} · 印刷第{page}页"
        clause, = [r for r in clauses if r['section'] == section]
        if (key not in clause['topics'] or clause['printed_pages'] != [page]
                or not clause['reference'].endswith(f'#page={page + 3}')):
            raise ValueError(f'{code}: incorrect curriculum reference')
        for pos, qid in enumerate(book['diagnostic_questions']):
            q = bank[qid]
            if (q['topic'] != key or q.get('textbook_only') is not True or q.get('preview')
                    or q['type'] != 'choice' or q['transfer'] is not bool(pos) or qid not in clause['questions']):
                raise ValueError(f'{code}: incorrect question or clause for {qid}')
        row = dict(id=code, topic=key, subject=gap['subject'], title=topic['title'], grade=12,
                   name=book['name'], volume=book['volume'], chapter=book['chapter'], edition=book)
        cases.append((row, 12, 11))
    # All ten R771 entries must match byte for byte after canonical JSON encoding.
    raw = json.dumps(previous, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
    if sha256(raw).hexdigest() != 'a86cf2759f84277bc3b3b153b3864099f26d1c342d45be7e179ffd19d914ae38':
        raise ValueError('R772 unexpectedly rewrote an existing catalogue entry')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R772', *records())
