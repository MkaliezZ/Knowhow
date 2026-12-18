"""Verify the R656 five-four routes in a regenerated core graph or the handoff ZIP."""
import csv
import io
import json
import re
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
    for prefix, name in [('math.', '数学'), ('english.', '英语')]:
        verify_subject(z, [p for p in pages if p['topic'].startswith(prefix)], name)


def verify_subject(z, pages, name):
    need = {q: (r['topic'], str(r['grade']), mode)
            for r in pages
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
    manifest = Path(__file__).with_name('pages.json')
    pages = json.loads(manifest.read_bytes())
    expected = {(p['topic'], p['reference']): p for p in pages if '五四学制' in p['name']}
    require(len(expected) == 2 and len(pages) == 15 and len({q for r in pages for q in r['questions']}) == 30, 'duplicate or missing page activities')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(z, 'review/smartedu')}
        require(len(catalog) == 1050 and sum(r[7] == '0' for r in catalog.values()) == 604, 'catalog')
        require(sum(1 for _ in table(z, 'review/textbooks')) == 21, 'unresolved references')
        pending = json.loads(manifest.with_name('grade3-review.json').read_bytes())
        expected_pending = {r[0] for r in catalog.values()
                            if r[4] == '三年级' and r[7] == '0'
                            and (r[1] == '数学' or (r[1] == '英语' and r[3] == '北京版'))}
        require(len(pending) == 17 and {r['book'] for r in pending} == expected_pending,
                'grade three review IDs')
        for item in pending:
            book = catalog[item['book']]
            require(book[1:4] == [item['subject'], item['stage'], item['edition']]
                    and item['grade'] == 3 and item['volume'] == book[4] + book[5]
                    and item['printed'] > 0 and item['observation'] and 'questions' not in item,
                    item['book'])
            for field, slide, digest in [('cover', 1, 'cover_sha256'),
                                         ('reference', item['slide'], 'sha256')]:
                require(item[field].endswith(f'/image/{slide}.jpg')
                        and re.fullmatch('[0-9a-f]{64}', item[digest]), item['book'])
        if practice_path is None:
            for filename in ('pages.json', 'grade3-review.json', 'state.json', 'verify.py', 'README.md'):
                require(z.read(filename) == manifest.with_name(filename).read_bytes(), filename)
        grade_one = [r for r in catalog.values() if r[1] == '数学' and r[4] == '一年级']
        require(len(grade_one) == 18 and all(int(r[9]) > 0 for r in grade_one), 'grade one math')
        grade_two = [r for r in catalog.values() if r[1] == '数学' and r[4] == '二年级']
        require(len(grade_two) == 18 and all(int(r[9]) > 0 for r in grade_two), 'grade two math')
        require({p['book'] for p in pages if p['topic'].startswith('math.')} ==
                {r[0] for r in grade_two if r[3] not in ('人教版', '沪教版', '北师大版')}, 'math IDs')
        for subject, count in [('数学', 126), ('英语', 288)]:
            require(sum(r[1] == subject and r[7] == '0' for r in catalog.values()) == count, subject)
        require(len({p['book'] for p in pages if p['topic'].startswith('english.')}) == 3,
                'English IDs')
        for p in pages:
            if 'comparison' in p:
                original = catalog[p['comparison']]
                require(original[1:6] == catalog[p['book']][1:6] and int(original[9]) > 0, p['book'])
            require(catalog[p['book']][7:10] == ['1', '2', '1'], p['book'])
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
                require(row[7:9] == [str(p['printed'] or ''), str(p['slide'])], key)
                require(row[12:14] == p['questions'], key)
                require(p['book'] in row[15], key)
        for book, (_, count) in books.items():
            require(lessons[book] == set(range(1, count + 1)), book)
        require(checked == expected.keys(), 'lost activities')
        require(len(placements) == 22173, 'placements')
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
    print('R656 OK')


if __name__ == '__main__':
    verify(*sys.argv[1:])
