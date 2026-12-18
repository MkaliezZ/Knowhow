"""Verify the R653 five-four routes in a regenerated core graph or the handoff ZIP."""
import csv
import io
import json
from pathlib import Path
import sys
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
    for key, name in [('civics', '道德与法治'), ('english', '英语'), ('math', '数学')]:
        need = {q: (r['topic'], str(r['grade']), mode)
                for r in pages if r['topic'].startswith(key + '.')
                for q, mode in zip(r['questions'], ['基础', '迁移'], strict=True)}
        for side in ('student', 'teacher'):
            found = set()
            for r in table(z, side + '/' + name):
                if r[0] not in need:
                    continue
                topic, grade, mode = need[r[0]]
                require(r[0] not in found and r[1] == topic, r[0])
                if side == 'student':
                    require(r[2] == grade and r[4] == mode and r[6], r[0])
                    for media in r[13:15]:
                        if media:
                            require('student/' + media in z.namelist(), media)
                else:
                    require(r[-1] and r[-2], r[0])
                found.add(r[0])
            require(found == need.keys(), side + name)


def verify(path, practice_path=None):
    pages = json.loads(Path(__file__).with_name('pages.json').read_bytes())
    expected = {(p['topic'], p['reference']): p for p in pages if 'lesson' in p}
    require(len(expected) == 9 and len(pages) == 12 and len({q for r in pages for q in r['questions']}) == 24, 'duplicate or missing page activities')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(z, 'review/smartedu')}
        require(len(catalog) == 1050 and sum(r[7] == '0' for r in catalog.values()) == 669, 'catalog')
        require(sum(1 for _ in table(z, 'review/textbooks')) == 21, 'unresolved references')
        for p in pages:
            if 'book' in p:
                count = ['1', '2', '1'] if p['grade'] == 4 else ['2', '4', '2']
                require(catalog[p['book']][7:10] == count, p['book'])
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
                require(row[4] == row[11] == str(p['grade']), key)
                require(row[7:9] == [str(p['printed']), ''], key)
                require(row[12:14] == p['questions'], key)
                require(row[6].startswith(f"第{p['lesson']}课 "), key)
        for book, (_, count) in books.items():
            require(lessons[book] == set(range(1, count + 1)), book)
        require(checked == expected.keys(), 'lost activities')
        require(len(placements) == 22157, 'placements')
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
    print('R653 OK')


if __name__ == '__main__':
    verify(*sys.argv[1:])
