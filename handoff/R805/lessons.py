"""Exact textbook registrations and direct question alignments for R805."""
import json
from collections import defaultdict
from pathlib import Path

CONTENT = Path(__file__).resolve().parents[2] / 'content'
INDEXES = {'物理': 'physics', '地理': 'geography', '生物': 'biology',
           '化学': 'chemistry', '信息科技': 'it'}
STEMS = ('physics', 'geography', 'biology', 'chemistry',
         'information-technology', 'information-technology-senior')


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def catalogs():
    paths = [CONTENT / 'curriculum.json']
    paths.extend(CONTENT / 'subjects' / f'{stem}.json' for stem in STEMS)
    for path in paths:
        yield read(path)


def bank():
    """Original diagnostic questions, keyed by unique ID across both catalog layers."""
    result, topics = {}, set()
    for data in catalogs():
        # A subject file can supply questions for a topic declared in curriculum.json.
        topics.update(t['id'] for t in data['topics'] if t['subject'] in INDEXES)
        for q in data['questions']:
            if q.get('preview'):
                continue
            if result.setdefault(q['id'], q) != q:
                raise ValueError(f"同一题号内容不一致 {q['id']}")
    return {k: q for k, q in result.items() if q['topic'] in topics}


def lessons(refs):
    """Preserve read-only entries and aliases. Never substitute a contents-page target."""
    result = {ref: [] for ref in sorted(set(refs))}
    owners = {}
    # A cross-disciplinary reference can already have a PDF in another subject.
    missing = {}
    for subject, stem in INDEXES.items():
        suffixes = ('',) if stem == 'it' else ('', '-senior')
        missing[subject] = {ref for suffix in suffixes
                            for ref, page in read(CONTENT / 'textbooks' / f'{stem}{suffix}-pages.json').items()
                            if ref in result and page['pdf'] is None}
    for data in catalogs():
        for t in data['topics']:
            if t['subject'] not in missing:
                continue
            for index, e in enumerate(t.get('editions', [])):
                ref = e.get('reference')
                if ref not in missing[t['subject']]:
                    continue
                result[ref].append(dict(
                    topic=t['id'], index=index, grade=e.get('grade', t['grade']),
                    topic_grade=t['grade'], subject=t['subject'], title=t['title'],
                    volume=e['volume'], chapter=e['chapter'], unit=e['unit'],
                    questions=list(e.get('diagnostic_questions', [])),
                    location=e['location'], name=e['name']))
        for q in data['questions']:
            if not q.get('preview'):
                owners[q['id']] = (q['topic'], bool(q.get('transfer')))
    for ref, entries in result.items():
        if not entries:
            raise ValueError(f'找不到五科原登记 {ref}')
        for row in entries:
            ids = row['questions']
            if (len(ids) not in (0, 2, 4) or len(ids) != len(set(ids))
                    or any(owners.get(q) != (row['topic'], bool(i % 2)) for i, q in enumerate(ids))):
                raise ValueError(f"题号、归属或基础迁移顺序异常 {row['topic']} / {row['index']}")
    return result


def alignment():
    """Only direct question IDs count. Topic links do not assign standards to every question."""
    result = defaultdict(list)
    for stem in STEMS:
        for source, rows in read(CONTENT / 'standards' / f'{stem}.json').items():
            for row in rows:
                key = source, row['section']
                for q in row.get('questions', []):
                    if key not in result[q]:
                        result[q].append(key)
    return dict(result)
