"""Verify the R661 five-four routes in a regenerated core graph or the handoff ZIP."""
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
    verify_subject(z, pages, '数学')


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


def verify(path, practice_path=None, images=None):
    manifest = Path(__file__).with_name('pages.json')
    pages = json.loads(manifest.read_bytes())
    english = json.loads(manifest.with_name('english-review.json').read_bytes())
    if images:
        for p in pages + english:
            for slide, key in [(p['first_slide'], 'first_sha256'), (p['slide'], 'sha256')]:
                f = Path(images) / f"{p['book']}-{slide}.jpg"
                require(hashlib.sha256(f.read_bytes()).hexdigest() == p[key], f)
    expected = {(p['topic'], p['reference']): p for p in pages if '五四学制' in p['name']}
    require(len(expected) == 2 and len(pages) == 12 and len({q for r in pages for q in r['questions']}) == 20, 'duplicate or missing page activities')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(z, 'review/smartedu')}
        require(len(catalog) == 1050 and sum(r[7] == '0' for r in catalog.values()) == 488, 'catalog')
        require(sum(1 for _ in table(z, 'review/textbooks')) == 21, 'unresolved references')
        if practice_path is None:
            for filename in ('pages.json', 'english-review.json', 'state.json', 'verify.py', 'README.md'):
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
        for grade, count in [('一年级', 18), ('二年级', 18), ('三年级', 17), ('四年级', 17), ('五年级', 17)]:
            math = [r for r in catalog.values() if r[1] == '数学' and r[4] == grade]
            require(len(math) == count and all(int(r[9]) > 0 for r in math), grade)
        for subject, count in [('数学', 92), ('英语', 206)]:
            require(sum(r[1] == subject and r[7] == '0' for r in catalog.values()) == count, subject)
        require(len({p['book'] for p in pages}) == 12, 'duplicate books')
        pending = {r[0] for r in catalog.values()
                   if r[1] == '英语' and r[4] == '四年级' and r[7] == '0'}
        require(len(english) == len(pending) == 52 and {p['book'] for p in english} == pending,
                'Grade 4 review')
        for p in pages + english:
            book = catalog[p['book']]
            require(book[1:4] == [p['subject'], p['stage'], p['edition']]
                    and p['volume'] == book[4] + book[5], p['book'])
            if p['book'] in pending:
                require(p['grade'] == 4 and 'questions' not in p, p['book'])
            else:
                require(p['grade'] == 5 and p['subject'] == '数学'
                        and book[7:10] == ['1', '2', '1'], p['book'])
        prior = [r for r in catalog.values() if r[1] == '英语' and r[4] == '三年级']
        require(len(prior) == 108 and all(int(r[9]) > 0 for r in prior), 'Grade 3 English')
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
        require(len(placements) == 22181, 'placements')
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
    print('R661 OK')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path')
    parser.add_argument('practice_path', nargs='?')
    parser.add_argument('--images', help='Directory with <book>-<slide>.jpg files')
    verify(**vars(parser.parse_args()))
