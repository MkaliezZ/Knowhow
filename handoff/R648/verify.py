"""Check the R648 handoff artifacts without unpacking them."""
import argparse
import csv
import hashlib
import io
import json
import zipfile
from pathlib import Path

def require(ok, message):
    if not ok:
        raise ValueError(message)

def rows(z, name):
    with z.open(name + '.csv') as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig'))
        next(reader)
        yield from reader

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('directory', type=Path)
    ap.add_argument('--exact', action='store_true')
    args = ap.parse_args()
    state = json.loads(Path(__file__).with_name('state.json').read_bytes())
    for name, digest in state['sha256'].items():
        p = args.directory / name
        if args.exact:
            with p.open('rb') as f:
                require(hashlib.file_digest(f, 'sha256').hexdigest() == digest, name)
        with zipfile.ZipFile(p) as z:
            require(z.testzip() is None, name)
    with zipfile.ZipFile(args.directory / 'Knowhow-R648-core-nine.zip') as z:
        topics = {r[0]: r for r in rows(z, 'topics')}
        require(len(topics) == 25822, 'topics')
        require(sum(1 for _ in rows(z, 'relations')) == 50658, 'links')
        require(sum(r[7] == '0' for r in rows(z, 'review/smartedu')) == 687, 'catalog')
        require(not any(rows(z, 'routes/five-four/general-review')), 'fallback')
        placements = {r[0] for r in rows(z, 'routes/five-four/placements')}
        require(len(placements) == 22064, 'placements')
        need = set()
        branches = set()
        for r in rows(z, 'routes/five-four/steps'):
            require(r[11] in placements and int(r[12]) <= int(r[1]), r[0])
            branches.add((r[0], r[2]))
            need.update((r[8], r[7], q) for q in r[17:19])
        require(branches == {(k, b) for k in placements for b in ('起点', '同科', '跨科')}, 'branches')
        for prefix, count in [('', 384), ('reading-', 36)]:
            pairs = [set(r[0] for r in rows(z, 'politics/' + prefix + side))
                     for side in ('student', 'teacher')]
            require(pairs[0] == pairs[1] and len(pairs[0]) == count, prefix + 'politics')
    with zipfile.ZipFile(args.directory / 'Knowhow-R606-practice.zip') as z:
        total = 0
        for subject in sorted({r[1] for r in topics.values()}):
            sets = [{(subject, r[1], r[0]) for r in rows(z, side + '/' + subject)}
                    for side in ('student', 'teacher')]
            require(sets[0] == sets[1], subject)
            total += len(sets[0])
            need.difference_update(sets[0])
        require(not need and total == 151980, f'{len(need)} missing, {total} questions')
    print('R648 handoff OK')

if __name__ == '__main__':
    main()
