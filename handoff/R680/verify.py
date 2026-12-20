"""Verify the R680 five-four routes in a regenerated core graph or the handoff ZIP."""
import csv
import io
import json
import hashlib
from pathlib import Path
import argparse
from zipfile import ZipFile


def require(ok, message):
    if not ok:
        raise ValueError(message)


def rows(z, name):
    with z.open('routes/five-four/' + name + '.csv') as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
        next(reader)
        yield from reader


def table(z, name):
    with z.open(name + '.csv') as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
        next(reader)
        yield from reader


def practice(z, pages):
    for name in ('数学', '英语'):
        subset = [p for p in pages if p['subject'] == name]
        verify_subject(z, subset, name)


def verify_subject(z, pages, name):
    need = {q: (r['topic'], str(r['grade']), mode)
            for r in pages
            for q, mode in zip(r['questions'], ['基础', '迁移'], strict=True)}
    options = {}
    figures = set()
    for side in ('student', 'teacher'):
        found = set()
        for r in table(z, side + '/' + name):
            if r[0] not in need:
                continue
            topic, grade, mode = need[r[0]]
            require(r[0] not in found and r[1] == topic, r[0])
            if side == 'student':
                require(r[2] == grade and r[4] == mode and r[6], r[0])
                require(not r[-1], r[0])
                options[r[0]] = dict(zip('ABCD', r[7:11], strict=True))
                if r[13]:
                    from xml.etree import ElementTree
                    svg = ElementTree.fromstring(z.read('student/' + r[13]))
                    require(svg.findtext('{http://www.w3.org/2000/svg}title') == r[12] and r[12], r[0])
                    figures.add(r[13])
                for media in r[13:15]:
                    if media:
                        require('student/' + media in z.namelist(), media)
            else:
                require(r[4] and options[r[0]].get(r[3]) == r[4], r[0])
                require(r[-1] and r[-2], r[0])
            found.add(r[0])
        require(found == need.keys(), side + name)
    require(len(figures) == {'数学': 2}.get(name, 0), "missing diagrams")


def verify_routes(path, practice_path):
    from collections import Counter
    with ZipFile(path) as z:
        data = list(table(z, 'grade-routes'))
    require(Counter(r[0] for r in data) == {'数学': 3713, '英语': 4752}, 'route counts')
    grades = {r[2]: int(r[1]) for r in data}
    require(len(grades) == len(data), 'duplicate topics')
    for r in data:
        chain = r[9].split(' → ')
        require(chain[0] == r[2] and len(chain) >= 2 and r[0] != r[10], r[2])
        require(r[8] != r[2] and all(grades[k] <= int(r[1]) for k in [r[8], *chain[:-1]]), r[2])
        require(r[5].startswith('预备级 表21 ') == (r[0] == '英语' and int(r[1]) < 3), r[2])
    if practice_path:
        with ZipFile(practice_path) as bank:
            for name in ('数学', '英语'):
                tasks = {r[0]: (r[1], r[4]) for r in table(bank, 'student/' + name)}
                for r in data:
                    if r[0] == name:
                        for start in (6, 11):
                            require(tasks[r[start]] == (r[2], '基础'), r[start])
                            require(tasks[r[start + 1]] == (r[2], '迁移'), r[start + 1])


def verify(path, practice_path=None, images=None, routes=None):
    if routes:
        verify_routes(routes, practice_path)
    manifest = Path(__file__).with_name('pages.json')
    pages = json.loads(manifest.read_bytes())
    if images:
        for p in pages:
            for slide, key in [(p['first_slide'], 'first_sha256'), (p['slide'], 'sha256')]:
                f = Path(images) / f"{p['book']}-{slide}.jpg"
                require(hashlib.sha256(f.read_bytes()).hexdigest() == p[key], f)
    expected = {(p['topic'], p['reference']): p for p in pages if '五四学制' in p['name']}
    require(len(expected) == 3 and len(pages) == 25 and len({q for r in pages for q in r['questions']}) == 50, 'duplicate or missing page activities')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(z, 'review/smartedu')}
        require(len(catalog) == 1050 and sum(r[7] == '0' for r in catalog.values()) == 177, 'catalog')
        require(sum(1 for _ in table(z, 'review/textbooks')) == 21, 'unresolved references')
        if practice_path is None:
            for filename in ('pages.json', 'state.json', 'verify.py', 'README.md'):
                require(z.read(filename) == manifest.with_name(filename).read_bytes(), filename)
        else:
            wanted = {(q, p['reference']): p for p in pages for q in p['questions']}
            seen = set()
            for r in table(z, 'practice-sources'):
                key = (r[0], r[13])
                if key not in wanted:
                    continue
                p = wanted[key]
                require(key not in seen and r[3] == p['topic'], key)
                require(r[7:10] == [p['name'], p['volume'], str(p['grade'])], key)
                require(r[12].startswith(f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图"), key)
                require(p['book'] in r[14], key)
                seen.add(key)
            require(seen == wanted.keys(), 'missing practice sources')
        for grade, count in [('一年级', 18), ('二年级', 18), ('三年级', 17), ('四年级', 17), ('五年级', 17), ('六年级', 18), ('七年级', 24), ('八年级', 23), ('九年级', 23)]:
            math = [r for r in catalog.values() if r[1] == '数学' and r[4] == grade]
            require(len(math) == count and all(int(r[9]) > 0 for r in math), grade)
        for subject, count in [('数学', 26), ('英语', 41), ('地理', 15), ('地理图册', 25), ('生物学', 20), ('物理', 33), ('化学', 17)]:
            require(sum(r[1] == subject and r[7] == '0' for r in catalog.values()) == count, subject)
        require(len({p['book'] for p in pages}) == 25, 'duplicate books')
        for p in pages:
            book = catalog[p['book']]
            require(book[1:4] == [p['subject'], p['stage'], p['edition']]
                    and p['volume'] == book[4] + book[5], p['book'])
            require(p['grade'] == 9
                    and book[7:10] == ['1', '2', '1'], p['book'])
        for grade, count in [('三年级', 108), ('四年级', 70), ('五年级', 47), ('六年级', 56), ('七年级', 49), ('八年级', 32), ('九年级', 16)]:
            prior = [r for r in catalog.values() if r[1] == '英语' and r[4] == grade]
            require(len(prior) == count and all(int(r[9]) > 0 for r in prior), grade + '英语')
        for subject, count in [('地理', 20), ('地理图册', 18), ('生物学', 18)]:
            records = [r for r in catalog.values() if r[1] == subject and r[4] == '七年级']
            require(len(records) == count and all(int(r[9]) > 0 for r in records), subject)
        eighth = [r for r in catalog.values() if r[4] == '八年级']
        require(len(eighth) == 134 and all(int(r[9]) > 0 for r in eighth), '八年级')
        books = {'f3aae044-a6fe-4141-a778-7f57df62673f': (1, 16),
                 'feed11fe-4e18-4ff0-9567-9df9eb5314db': (3, 12),
                 '2b637f8b-046b-449f-be01-16f26e4a8c64': (5, 12)}
        lessons = {book: set() for book in books}
        placements = {}
        checked = set()
        for row in rows(z, 'placements'):
            code, key = row[0], (row[9], row[14])
            require(code not in placements, code)
            placements[code] = row
            for book, (grade, count) in books.items():
                if book in row[15]:
                    require(book in row[14] and row[4] == str(grade) and all(row[12:14]), code)
                    lessons[book].add(int(row[6].split('课')[0][1:]))
            if key in expected:
                p = expected[key]
                require(key not in checked, key)
                checked.add(key)
                require(row[4] == str(p['grade']) and row[11] == str(p['grade']), key)
                require(row[7:9] == [str(p['printed'] or ''), str(p['slide'])], key)
                require(row[12:14] == p['questions'], key)
                require(p['book'] in row[15], key)
        for book, (_, count) in books.items():
            require(lessons[book] == set(range(1, count + 1)), book)
        require(checked == expected.keys(), 'lost activities')
        require(len(placements) == 22220, 'placements')
        branches = set()
        for r in rows(z, 'steps'):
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
        require(not any(rows(z, 'general-review')), 'fallback')
        if practice_path is None:
            practice(z, pages)
    if practice_path is not None:
        with ZipFile(practice_path) as companion:
            require(companion.testzip() is None, 'practice CRC')
            practice(companion, pages)
    print('R680 OK')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path')
    parser.add_argument('practice_path', nargs='?')
    parser.add_argument('--images', help='Directory with <book>-<slide>.jpg files')
    parser.add_argument('--routes', help='Grade 1–9 math and English route ZIP')
    verify(**vars(parser.parse_args()))
