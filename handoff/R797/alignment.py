"""Look up R797 pairs in the subject standards, without changing the registry."""
from functools import cache
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
R789 = run_path(str(HERE.parent / 'R789/build.py'))
read = R789['read']
STEMS = {'信息科技': 'information-technology-senior', '化学': 'chemistry', '历史': 'history',
         '地理': 'geography', '思想政治': 'politics', '生物': 'biology', '科学': 'science'}


@cache
def _registry(stem):
    rules = read(CONTENT / f'standards/{stem}.json')
    # An unrelated or missing pair must not be presented as a topic-level match.
    questions = read(CONTENT / f'subjects/{stem}.json')['questions']
    return rules, {q['id']: q['topic'] for q in questions}


@cache
def _chemistry_pages():
    # As in R788, the page evidence for these clauses lives outside the registry.
    # Require the exact topic, source ID, section and outcome before using it.
    rows = read(HERE.parent / 'R748/chemistry.json')
    return {(r['topic'], r['standard'], r['section'], r['outcome']): r['standard_sources'][0]
            for r in rows}


def align(subject, topic, ids):
    """Return explicit matches first, otherwise registered topic clauses. Page = start page."""
    if subject not in STEMS or not ids or len(ids) != 2 or ids[0] == ids[1]:
        return []
    rules, topics = _registry(STEMS[subject])
    if any(topics.get(qid) != topic for qid in ids):
        return []
    result = []
    for row in R789['align'](rules, topic, ids):
        source, section = row['standard'], row['section']
        if not source:  # R789 inserts a display-only line for an unmatched half of a pair.
            continue
        url = row['reference']
        page = int(row['printed'].split('、')[0]) if row['printed'] else None
        if subject == '化学' and not url and page is None:
            clause, = (r for r in rules[source] if r['section'] == section and topic in r['topics'])
            evidence = _chemistry_pages().get((topic, source, section, clause['outcome']))
            if evidence:
                url, page = evidence['url'], evidence['printed']
        result.append(dict(standard=source, section=section, reference=url,
                           printed=page, kind=row['kind'].removeprefix('仅')))
    return result
