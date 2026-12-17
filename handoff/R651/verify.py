"""Check the R651 handoff artifacts without unpacking them."""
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
    with zipfile.ZipFile(args.directory / 'Knowhow-R651-core-nine.zip') as z:
        topics = {r[0]: r for r in rows(z, 'topics')}
        require(len(topics) == 25834, 'topics')
        require(sum(1 for _ in rows(z, 'relations')) == 50685, 'links')
        require(sum(r[7] == '0' for r in rows(z, 'review/smartedu')) == 671, 'catalog')
        require(not any(rows(z, 'routes/five-four/general-review')), 'fallback')
        books = {r[0]: r for r in rows(z, 'review/smartedu')}
        catalog_path = Path(__file__).with_name('catalog-review.csv')
        if not catalog_path.exists():
            catalog_path = catalog_path.parent.parent / 'R650/catalog-review.csv'
        with catalog_path.open(encoding='utf-8-sig', newline='') as f:
            catalog = list(csv.reader(f))[1:]
        require(len(catalog) == len(books) == 1050, 'catalog size')
        require({r[0] for r in catalog} == set(books), 'platform IDs')
        require(all(r[:6] == books[r[0]][:6] and r[6] for r in catalog), 'catalog metadata')
        require(sum(int(r[-1]) > 1 for r in catalog) == 227, 'multi-ID groups')
        for book in ('f38f12ef-f856-54dc-0064-af0a6441a88b', '85abe93c-f91e-0b0a-0afa-ebe2655e03a0',
                     'be006a8b-9219-af51-5af4-659a04a2baae', 'bd6e3358-ba9e-455d-8042-53a9780287da'):
            require(books[book][7:10] == ['1', '2', '1'], book)
        require(sum(1 for _ in rows(z, 'review/textbooks')) == 21, 'unresolved references')
        expected = {
            'civics.return-a-school-greeting': ('1', '3', '8', 'f3aae044-a6fe-4141-a778-7f57df62673f', '8'),
            'civics.connect-neighborhood-changes-to-daily-errands': ('3', '4', '9', 'feed11fe-4e18-4ff0-9567-9df9eb5314db', '9'),
            'civics.scope-a-public-facility-survey': ('5', '5', '8', '2b637f8b-046b-449f-be01-16f26e4a8c64', '8'),
        }
        placements = set()
        checked = set()
        for r in rows(z, 'routes/five-four/placements'):
            placements.add(r[0])
            if r[9] in expected:
                grade, printed, preview, book, pdf = expected[r[9]]
                require(r[4] == r[11] == grade and r[7:9] == [printed, preview], r[9])
                require(r[14].endswith('/' + book + '#page=' + pdf) and book in r[15], r[9])
                checked.add(r[9])
        require(checked == set(expected), 'missing five-four civics books')
        require(len(placements) == 22067, 'placements')
        need = set()
        for subject, key in [('英语', 'english.match-a-spoken-number-to-a-class-roster'),
                             ('数学', 'math.infer-the-positive-direction-from-a-signed-example')]:
            need.update((subject, key, key + mode) for mode in ('.basic', '.transfer'))
        pages = json.loads(Path(__file__).with_name('pages.json').read_bytes())
        require(len({page['book'] for page in pages}) == 9, 'R651 books')
        require(sum(1 for _ in rows(z, 'politics/pages')) == 183, 'politics pages')
        for page in pages:
            key = page['topic']
            require(books[page['book']][7:10] == ['1', '2', '1'], key)
            if key.startswith('politics.'):
                require(set(page['questions']) <= {r[0] for r in rows(z, 'politics/student')}, key)
            else:
                need.update((topics[key][1], key, q) for q in page['questions'])
        branches = set()
        for r in rows(z, 'routes/five-four/steps'):
            require(r[11] in placements and int(r[12]) <= int(r[1]), r[0])
            branches.add((r[0], r[2]))
            need.update((r[8], r[7], q) for q in r[17:19])
        require(branches == {(k, b) for k in placements for b in ('起点', '同科', '跨科')}, 'branches')
        for prefix, count in [('', 386), ('reading-', 36)]:
            pairs = [set(r[0] for r in rows(z, 'politics/' + prefix + side))
                     for side in ('student', 'teacher')]
            require(pairs[0] == pairs[1] and len(pairs[0]) == count, prefix + 'politics')
    with zipfile.ZipFile(args.directory / 'Knowhow-R651-practice.zip') as z:
        total = 0
        for subject in sorted({r[1] for r in topics.values()}):
            sets = [{(subject, r[1], r[0]) for r in rows(z, side + '/' + subject)}
                    for side in ('student', 'teacher')]
            require(sets[0] == sets[1], subject)
            total += len(sets[0])
            need.difference_update(sets[0])
        require(not need and total == 152006, f'{len(need)} missing, {total} questions')
    print('R651 handoff OK')

if __name__ == '__main__':
    main()
