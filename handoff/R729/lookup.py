"""Resolve grade-specific selections against the catalog and the original placement tables."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import runpy
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
LAST = HERE.parent/'R728'
sys.path.insert(0, str(LAST))
legacy = runpy.run_path(str(LAST/'build.py'))
prior = runpy.run_path(str(HERE.parent/'R726/build.py'))
from lessons import collect, read, table, valid
from locator import locate
from export_grade_practice import curriculum_entries, entry
from grade_stage import edition_note
from archive_placements import before_r730, before_r735
from page_reference import has_page, page_numbers

MARKER = b'<script id="data" type="application/json">'


def payload(archive, name):
    return json.loads(archive.read(name).split(MARKER)[1].split(b'</script>')[0])


def rows(archive, name):
    with io.TextIOWrapper(archive.open(name), encoding='utf-8-sig', newline='') as handle:
        reader = csv.reader(handle)
        next(reader)
        yield from reader


def earlier(revision, suffix):
    path = HERE.parent/revision/f'Knowhow-{revision}-{suffix}.zip'
    state = read(path.parent/'state.json')
    expected = state['sha256'] if revision == 'R728' else state['archives'][path.name]
    valid(sha256(path.read_bytes()).hexdigest() == expected, path)
    return ZipFile(path)


def signature(topic, grade, book):
    return (topic, grade, book['name'], book['volume'], book['unit'], book['chapter'],
            book['location'], book.get('reference', ''), frozenset(book['diagnostic_questions']))


def selection(row, grade):
    return (row['topic'], grade, row['edition'], row['volume'], row['unit'], row['chapter'],
            row['location'], row['reference'], frozenset(row['basic'] + row['transfer']))


def historical(books, sources):
    """Map the old selection and the live selection, including exact page corrections."""
    edits = {(r['topic'], r['index']): r for r in read(HERE/'changes.json')}
    for r in read(LAST/'changes.json').values():
        edits[r['topic'], r['index']] = r
    reverse = {}
    for (key, idx), item in edits.items():
        live = books[key][idx]
        valid(all(live[k] == v for k, v in item['after'].items()), (key, idx))
        reverse[key, idx] = dict(live, **item['before'])
    valid(len(reverse) == 76, 'Correction count')
    with earlier('R726', 'index') as z:
        selected = {}
        for name in ('math', 'english-1-6', 'english-7-9'):
            for r in rows(z, name+'.csv'):
                if r[14] != '原题组' or int(r[12]) > 9 or has_page(dict(reference=r[8], location=r[7])):
                    continue
                sig = (r[10], int(r[1]), *r[2:6], r[7], r[8], frozenset(r[18].split('、')+r[19].split('、')))
                valid(sig not in selected and r[21], r[:6])
                selected[sig] = r
    evidence = {}
    for code, item in sources.items():
        key, idx, grade = item['topic'], item['index'], item['grade']
        book = books[key][idx]
        old = reverse.get((key, idx), book)
        evidence[code] = selected.pop(signature(key, grade, old))
    valid(len(evidence) == 195 and not selected, 'Unreviewed records')
    return evidence, reverse


def related():
    """Use the complete selected position. A title, a URL or the pair alone can be ambiguous."""
    routes = defaultdict(list)
    with earlier('R726', 'handoff') as z:
        by_id = {r[0]: r for r in rows(z, 'teacher/题目出处.csv')}
        for r in rows(z, 'teacher/原入口.csv'):
            if r[14] == '校正栏目' or int(r[13]) > 9:
                continue
            picked = by_id[r[0]]
            target = (r[11], int(r[2]), r[3], r[4], *picked[1:5],
                      frozenset(picked[5].split('、')+picked[6].split('、')))
            routes[target].append([r[0], r[14], r[5], r[6], r[8], r[9]])
    valid(sum(map(len, routes.values())) == 2124, 'Reference count')
    return routes


def build_index():
    topics, books, bank, ordinary, links = collect()
    books = {k: before_r735(k, pages) for k, pages in books.items()}
    sources = read(HERE/'sources.json')
    detail, previous = historical(books, sources)
    outcomes = curriculum_entries()
    direct = prior['common_sections'](bank)
    sets, cards, live, pending = {}, {}, {}, Counter()
    with earlier('R728', 'handoff') as z:
        old_cards = payload(z, 'teacher/备课.html')['rows']
        for grade in range(1, 10):
            for stem in ['math', 'english']:
                name = f'{stem}-{grade}.html'
                data = sets[name] = payload(z, name)
                for row in data['rows']:
                    row.pop('headings', None)
                    row['mode'] = 'page'
                    live[selection(row, grade)] = row
    valid(len(live) == 61178, 'Baseline selections')

    def peer(key):
        return [key, topics[key][2], topics[key][1]]

    for code, source in sources.items():
        key, idx, grade = source['topic'], source['index'], source['grade']
        s, main, title = topics[key]
        book = books[key][idx]
        data = sets[('math' if s == '数学' else 'english')+f'-{grade}.html']
        ids = book['diagnostic_questions']
        r = detail[code]
        section = r[21]
        valid(all(bank[q]['topic'] == key and section in direct[q] for q in ids), code)
        _, use, hint = prior['alignment'](s, grade, section)
        school = edition_note(s, grade, book['name'])
        band = book.get('band', '小学' if grade <= 6 else '初中')
        fixed = has_page(book)
        row = dict(id=code, topic=key, title=title, main=main, band=band, edition=book['name'],
                   volume=book['volume'], unit=book['unit'], chapter=book['chapter'],
                   printed=page_numbers(book)[0] if fixed else '', location=book['location'],
                   reference=book.get('reference', ''), mode='page' if fixed else 'section',
                   basic=[q for q in ids if not bank[q].get('transfer')],
                   transfer=[q for q in ids if bank[q].get('transfer')], status='同条登记',
                   section=section, standardUrl=outcomes[s, section][2], note=use+'。'+hint+' '+school,
                   same=peer(r[22]), via=None, cross=peer(r[24]), kind=source['kind'], scope=source['scope'])
        valid(not r[23] and row['basic'] and row['transfer'], code)
        if fixed:
            row.update(locate(row))
            valid(int(row['printed']) == source['sources'][0]['printed'], code)
        data['rows'].append(row)
        live[selection(row, grade)] = row
        cards[code] = row
    valid(len(live) == 61373, 'Current selections')
    referrals = related()
    for key, places in books.items():
        for idx, book in enumerate(places):
            for grade in prior['grades'](book, topics[key][1]):
                if topics[key][1] > 9 or not book.get('diagnostic_questions'):
                    continue
                book = before_r730(key, idx, book)
                row = live.pop(signature(key, grade, book))
                old = previous.get((key, idx), book)
                if matches := referrals.pop(signature(key, grade, old), None):
                    row['alternatives'] = matches
                    pending.update(a[1] for a in matches)
    valid(not live and not referrals, ('Unmatched', len(live), len(referrals)))
    return sets, (old_cards, cards, topics, bank, ordinary, links, outcomes, direct, sources), pending


if __name__ == '__main__':
    indexes, context, counts = build_index()
    print(len(context[1]), counts)
