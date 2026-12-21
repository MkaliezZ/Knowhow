"""Verify the current core export, including new five-four editions and grade worksheets."""
import argparse
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
# Keep published checks reproducible against the original R688 download.
BASE = runpy.run_path(str(HANDOFF / 'R688/verify.py'))
require, rows, table = (BASE[k] for k in ('require', 'rows', 'table'))


def read(path):
    return json.loads(path.read_bytes())


def verify_placements(graph, pages, total):
    placements = {}
    expected = {tuple(p['questions']): p for p in pages if '五四' in p['name']}
    require(len(expected) == 4, 'R694 five-four pairs')
    for r in rows(graph, 'placements'):
        require(r[0] not in placements, r[0])
        placements[r[0]] = r
        p = expected.pop(tuple(r[12:14]), None)
        if p:
            require(r[1:12] == [p['subject'], p['name'], p['volume'], str(p['grade']), p['unit'],
                                 p['chapter'], str(p['printed']), str(p['leaf']), p['topic'],
                                 p['title'], str(p['topic_grade'])], r[0])
            require(r[14:16] == [p['reference'], p['reader']], r[0])
    require(not expected and len(placements) == total, 'five-four placement inventory')
    branches = set()
    for r in rows(graph, 'steps'):
        start, source = placements[r[0]], placements[r[11]]
        require(r[1] == start[4] and int(r[12]) <= int(r[1]), r[0])
        require(r[7] == source[9] and r[17:19] == source[12:14], r[0])
        if r[2] == '起点':
            require(r[0] == r[11], r[0])
        if r[2] == '同科':
            require(r[8] == start[1] and r[7] != start[9], r[0])
        if r[2] != '跨科' or r[8] != start[1]:
            branches.add((r[0], r[2]))
    require(branches == {(code, branch) for code in placements
                         for branch in ('起点', '同科', '跨科')}, 'incomplete routes')
    require(not any(rows(graph, 'general-review')), 'fallback')


def verify_sources(graph, pages, grade_pages):
    expected = {(q, p['reference'], p['name'], p['unit'], p['chapter']): p
                for p in pages for q in p['questions']}
    seen = set()
    for r in table(graph, 'practice-sources'):
        if grade_pages and r[6] == '已登记页码':
            grade_pages.discard(tuple(r[:4] + r[5:6] + r[7:14]))
        key = (r[0], r[13], r[7], r[10], r[11])
        if key not in expected:
            continue
        p = expected[key]
        require(key not in seen and r[3] == p['topic'], key)
        require(r[7:10] == [p['name'], p['volume'], str(p['grade'])], key)
        if 'location' in p:
            require(r[12] == p['location'] and r[14] == p['reader'], key)
        else:
            require(r[12].startswith(f"印刷第 {p['printed']} 页 · {p['observation']}。"), key)
            require(p['book'] in r[14], key)
        seen.add(key)
    require(seen == expected.keys(), 'missing practice sources')
    require(not grade_pages, f'Unmatched grade pages: {list(grade_pages)[:2]}')
    keys = {p['topic'] for p in pages}
    edges = {(a, b) for a, b, *_, reason in table(graph, 'relations') if (a in keys or b in keys) and reason.strip()}
    sections = {(r[0], r[4]): (r[1], r[2]) for r in table(graph, 'outcomes') if r[4] in keys}
    evidence = {(topic, q, *sections[uid, topic]) for uid, topic, q, _ in table(graph, 'outcome-questions')
                if topic in keys}
    for p in pages:
        k = p['topic']
        if 'prior_section' in p:
            if 'new_cross' in p:
                require((p['new_cross'], k) in edges, k)
            for q in p['prior_questions']:
                require((k, q, p['standard'], p['prior_section']) in evidence, q)
        else:
            for peer in (p['same'], p['cross']):
                require((peer, k) in edges or ('location' in p and (k, peer) in edges), (k, peer))
        for q in p['questions']:
            require((k, q, p['standard'], p['section']) in evidence, q)


def verify(path, practice_path, routes, grades, senior):
    state = read(HANDOFF / 'R694/state.json')
    current = [p for p in read(HANDOFF / 'R694/pages.json') if p['subject'] == '数学']
    require(len(current) == 46, 'R694 math pages')
    previous = read(HANDOFF / 'R688/pages.json')
    grade_pages, alignments = BASE['verify_grades'](grades, previous, routes)
    with ZipFile(path) as graph, ZipFile(practice_path) as practice:
        require(graph.testzip() is None and practice.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(graph, 'review/smartedu')}
        require(len(catalog) == 1050 and all(int(r[7]) > 0 and int(r[9]) > 0 for r in catalog.values()), 'catalog')
        require(sum(1 for _ in table(graph, 'review/textbooks')) == state['pending_textbook_references'],
                'unresolved references')
        for p in previous:
            book = catalog[p['book']]
            grade = '一二三四五六七八九'[p['grade'] - 1] + '年级'
            require(book[1] == p['subject'] and book[2].startswith(p['band']), p['book'])
            require(book[4] == grade and grade + book[5] == p['volume'], p['book'])
        verify_sources(graph, BASE['reviewed']() + previous + current, grade_pages)
        verify_placements(graph, current, state['five_four_placements'])
        BASE['practice'](practice, previous + current)
        BASE['verify_routes'](routes, graph, practice, alignments=alignments)
        BASE['verify_routes'](senior, graph, practice, senior=True)
    print('Core exports, five-four paths and grade worksheets OK')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path', type=Path)
    parser.add_argument('practice_path', type=Path)
    for flag in ('routes', 'grades', 'senior'):
        parser.add_argument('--' + flag, type=Path, required=True)
    verify(**vars(parser.parse_args()))
