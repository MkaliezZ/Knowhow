"""Verify the R652 five-four routes in a regenerated core graph or the handoff ZIP."""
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


def verify(path):
    pages = json.loads(Path(__file__).with_name('pages.json').read_bytes())
    expected = {(p['topic'], p['reference']): p for p in pages}
    require(len(expected) == len(pages) == 81, 'duplicate or missing page activities')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        placements = {}
        checked = set()
        for row in rows(z, 'placements'):
            code, key = row[0], (row[9], row[14])
            require(code not in placements, code)
            placements[code] = row
            if key in expected:
                p = expected[key]
                require(key not in checked, key)
                checked.add(key)
                require(row[4] == row[11] == str(p['grade']), key)
                require(row[7:9] == [str(p['printed']), ''], key)
                require(row[12:14] == p['questions'], key)
                require(row[6].startswith(f"第{p['lesson']}课 "), key)
        require(checked == expected.keys(), 'lost activities')
        require(len(placements) == 22148, 'placements')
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
    print('R652 OK')


if __name__ == '__main__':
    verify(sys.argv[1])
