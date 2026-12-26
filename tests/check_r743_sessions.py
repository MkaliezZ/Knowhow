"""Check R743 page diagnoses, direct links and formal standards across a SQLite restart."""
import argparse
from contextlib import nullcontext
import csv
import io
from pathlib import Path
import tempfile
from unittest.mock import patch
from zipfile import ZipFile

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r728_sessions import submit
from check_r731_sessions import saved, workbook
from check_r742_sessions import endpoints, start
from export_grade_practice import curriculum_entries
from grade_nine_routes import SOURCES
from page_reference import has_page


BATCH = ROOT / 'handoff/R743'
ARCHIVE = BATCH / 'Knowhow-R743-handoff.zip'
YEARS = (3, 4, 5, 7, 8)
# Two unnumbered prefaces and five chapter openings retain real page selectors.
LOCATORS = {'M0076': 'PDF 文件第 3 页', 'M0325': 'PDF 文件第 3 页',
            'M0603': '国家平台第 46 图', 'M0740': '国家平台第 33 图',
            'M0746': '国家平台第 10 图', 'M0753': '国家平台第 154 图', 'M0972': '国家平台第 130 图'}


def lessons():
    expected = {}
    for prefix, subject, counts in [('M', '数学', (117, 204, 113, 214, 391)),
                                    ('E', '英语', (21, 19, 27, 46, 76))]:
        grades = (g for g, n in zip(YEARS, counts, strict=True) for _ in range(n))
        expected.update((f'{prefix}{i:04d}', (subject, g)) for i, g in enumerate(grades, 1))
    for offset, subject in [(0, '数学'), (5, '英语')]:
        expected.update((f'N{i:04d}', (subject, g)) for i, g in enumerate(YEARS, offset + 1))
    return expected


def review_index():
    """Keep the live checks anchored to the same selections as the Grades 1–9 table."""
    keys, selected = set(), {}
    with ZipFile(ARCHIVE) as package, package.open('teacher/全年级复习题号.csv') as raw:
        for row in csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig')):
            key, code = row['知识点编号'], row['选练组号']
            if (not key or key in keys or row['跨科路径'] != '直接' or row['中间编号']
                    or not row['跨科编号'] or row['跨科学科'] == row['学科'] or code in selected):
                raise ValueError(f'{key}: wrong or duplicate direct route')
            keys.add(key)
            if code:
                selected[code] = row
    if len(keys) != 9601 or selected.keys() != lessons().keys():
        raise ValueError('Expected 9601 direct routes including all 1238 workbook groups')
    return selected


def records():
    data = workbook(ARCHIVE)
    review = review_index()
    tasks = read(BATCH / 'tasks.json')
    edges = read(BATCH / 'links.json')
    new = {endpoints(e): e for e in edges}
    expected = lessons()
    keys = {r['topic'] for r in data['rows']}
    if (len(data['rows']) != 1238 or len(keys) != 1238 or {r['id'] for r in data['rows']} != expected.keys()
            or tasks.keys() != expected.keys() or len(edges) != 1248 or len(new) != 1248
            or any(e['strength'] != 'helpful' for e in edges)):
        raise ValueError('Expected 1238 lessons and 1248 distinct helpful links')

    topics, bank = {}, {}
    books = ROOT / 'content/subjects'
    for path in [ROOT / 'content/curriculum.json', books / 'math.json', *sorted(books.glob('english*.json'))]:
        pack = read(path)
        topics.update((t['id'], t) for t in pack['topics'] if t['id'] in keys)
        bank.update((q['id'], q) for q in pack['questions'] if q['topic'] in keys and not q.get('preview'))

    entries = curriculum_entries()
    clauses = {(subject, row['section']): row for subject, (file, source) in SOURCES.items()
               for row in read(ROOT / f'content/standards/{file}.json')[source]}
    groups, seen = {}, set()
    for row in data['rows']:
        code, key = row['id'], row['topic']
        subject, grade = expected[code]
        topic, task = topics[key], tasks[code]
        index = row['index']
        book = topic['editions'][index]
        default = book.get('grade', topic['grade'])
        lo, hi = book.get('grade_range', (default, default))
        pair = [data['solutions'][ref]['bankId'] for ref in row['pair']]
        token = ['page', grade, *(book[f] for f in ('name', 'volume', 'unit', 'chapter', 'reference', 'location')),
                 sorted(pair)]
        if (not lo <= grade <= hi or (topic['subject'], topic['grade']) != (subject, grade)
                or (row['subject'], row['year'], row['title']) != (subject, grade, topic['title'])
                or index < 0 or not has_page(book) or row['token'] != token or row['edition'] != book['name']
                or any(row[k] != book[k] for k in ('volume', 'unit', 'reference', 'location'))
                or (row['page'] is None) != (code in LOCATORS) or row.get('locator') != LOCATORS.get(code)
                or pair != book['diagnostic_questions'] or len(set(pair)) != 2 or seen.intersection(pair)):
            raise ValueError(f'{code}: wrong grade, page token or question pair')
        seen.update(pair)

        section = row['section']
        clause = clauses[subject, section]
        goal, _, url = entries[subject, section]
        if (key not in clause['topics'] or not set(pair) <= set(clause['questions'])
                or (row['outcome'], row['url']) != (goal, url)):
            raise ValueError(f'{code}: lesson and both questions must share the official standard')
        for step, ref in enumerate(row['pair']):
            item, solution = data['questions'][ref], data['solutions'][ref]
            q = bank[pair[step]]
            if (q['topic'] != key or bool(q.get('transfer')) != bool(step) or item['mode'] != ('基础', '迁移')[step]
                    or item['prompt'] != q['prompt'] or item['options'] != q.get('options', [])
                    or solution['feedback'] != q['feedback'] or section not in solution['sections']):
                raise ValueError(f'{code}: workbook question {ref} differs from the registered question')

        same, cross = row['paths']
        entry = review[code]
        if ((entry['知识点编号'], entry['学科'], int(entry['年级'])) != (key, subject, grade)
                or (entry['对应条目'], entry['课标原文']) != (section, url)
                or [entry['同页基础题'], entry['同页迁移题']] != pair
                or (entry['同科编号'], entry['跨科编号']) != (same['key'], cross['key'])):
            raise ValueError(f'{code}: grade review and workbook disagree')
        if (task['topic'] != key or task['peer'] != cross['key'] or cross['subject'] == subject
                or same['subject'] != subject or (task['activity'], task['rubric']) != (row['activity'], row['rubric'])):
            raise ValueError(f'{code}: wrong task or review subject')
        links = []
        for path, link in zip(row['paths'], row['links'], strict=True):
            # N lessons add both edges. The other lessons already had a same-subject edge.
            edge = None
            if path is cross or code.startswith('N'):
                edge = new.pop(frozenset((key, path['key'])))
            if (path['via'] or path['second'] or not path['first'] or not 1 <= path['grade'] <= grade
                    or (edge is not None and edge['reason'] != path['first'])
                    or (link['title'], link['grade'], link['subject']) != (path['name'], path['grade'], path['subject'])
                    or [data['solutions'][q]['bankId'] for q in link['pair']] != path['pair']):
                raise ValueError(f'{code}: incorrect direct review path')
            links.append((path, edge))
        scope = dict(subject=subject, grade=grade, edition=book['name'], volume=book['volume'],
                     unit=book['chapter'], q=topic['title'])
        invalid = next(g for g in range(1, 10) if not lo <= g <= hi)
        groups[code] = (selection(key, grade, book), index, book, scope, invalid, pair, links)
    if new or len(seen) != 2476:
        raise ValueError(f'Unexpected coverage: {len(seen)} questions, {len(new)} unused links')
    return groups, bank


def run(executable):
    groups, bank = records()
    sessions = {}
    with tempfile.TemporaryDirectory() as directory, patch('check_r689_sessions.tempfile') as storage:
        storage.TemporaryDirectory.side_effect = lambda: nullcontext(directory)
        with serve(executable) as api:
            owners = {(s, g): api('learners', nickname=f'R743 {g} 年级{s}')['id']
                      for s in ('数学', '英语') for g in YEARS}
            if len(set(owners.values())) != 10:
                raise ValueError('Grade or subject profiles collided')
            for code, (choice, _, _, scope, _, pair, _) in groups.items():
                owner = owners[scope['subject'], choice['grade']]
                sid, paused, answers = start(api, f'learners/{owner}/diagnoses', code, groups, bank)
                if sid in sessions or answers != {pair[0]} or paused['next']['id'] != pair[1]:
                    raise ValueError(f'{code}: reused session or wrong basic and transfer order')
                sessions[sid] = (code, owner, choice, paused, answers)
        saved(directory, sessions)
        with serve(executable) as api:
            for sid, (code, owner, choice, paused, answers) in sessions.items():
                url = f'learners/{owner}/diagnoses/{sid}'
                final = submit(api, code, url, paused, choice, bank, 1)
                report, key = final['report'], choice['topic']
                if (final['id'] != sid or final['next'] is not None or report['answered'] != 2
                        or report['focus'] != [key] or report['topics'][key] != 'demonstrated'
                        or api(url) != final):
                    raise ValueError(f'{code}: incorrect report after restart')
                answers.add(paused['next']['id'])
        saved(directory, sessions)
    n = len(sessions)
    print(f'R743 OK · {n} standards-aligned pairs, {4*n} graph views, {n} resumptions, {2*n} graded answers, '
          f'{10*n} invalid selections and {n} out-of-order answers rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
