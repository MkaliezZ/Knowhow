"""Verify the three historical chemistry books against the registry and optional local PDFs."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
NAME = '人教版（2003课标选修·历史教材）'
REVISION = 'c7953957a897fab909e6274347db0b518686a180'
# Pairs are transcribed from the printed footers. File page 16 in book 2 continues page 15.
PAGES = {
    '1': [(80, 83), (81, 84), (91, 94), (93, 96), (96, 99), (97, 100)],
    '2': [(12, 15), (13, 16), (73, 76), (74, 77), (90, 93)],
    '6': [(2, 7), (16, 21), (42, 47), (44, 49), (45, 50), (46, 51),
          (47, 52), (48, 53), (50, 55), (54, 59), (59, 64)],
}
SUPPORT = {'1': [1, 2, 105], '2': [1, 2, 3, 109], '6': [1, 2, 3, 4, 5, 87]}


def require(ok, detail):
    if not ok:
        raise ValueError(str(detail))


def read(path):
    return json.loads(path.read_bytes())


def verify_file(path, book):
    import pypdfium2 as pdfium
    require(path.stat().st_size == book['bytes'] and
            sha256(path.read_bytes()).hexdigest() == book['sha256'], path)
    with pdfium.PdfDocument(path) as pdf:
        require(len(pdf) == book['pdf_pages'], path)
        for row in book['pages'] + book['support']:
            page = pdf[row['pdf'] - 1]
            try:
                image, = page.get_objects()
                require(isinstance(image, pdfium.PdfImage) and image.get_filters() == ['DCTDecode']
                        and sha256(image.get_data()).hexdigest() == row['image_sha256'],
                        (path, row['pdf']))
            finally:
                page.close()


def verify(data, sources=None):
    books, rows = data['books'], data['entries']
    require(books.keys() == PAGES.keys(), '分册')
    pages = {}
    for k, b in books.items():
        require(b['file'] == 'chem/' + k + '.pdf' and b['name'] == NAME
                and b['volume'].startswith('选修' + k + ' ') and b['title'].endswith(b['volume'])
                and b['publisher'] == '人民教育出版社' and b['printing'] is None, k)
        require((b['edition'], b['copyright_pdf'], b['isbn']) ==
                (('2007年2月第2版', 2, '978-7-107-18631-8') if k == '2' else (None, None, None)), k)
        require(b['url'] == b['reference'].replace('/main/', '/' + REVISION + '/')
                and '/resolve/' + REVISION + '/' in b['url']
                and re.fullmatch('[0-9a-f]{64}', b['sha256']), k)
        require([p['pdf'] for p in b['support']] == SUPPORT[k] and b['pdf_pages'] == SUPPORT[k][-1], k)
        require([(p['printed'], p['pdf']) for p in b['pages']] == PAGES[k], k)
        for p in b['support'] + b['pages']:
            require(re.fullmatch('[0-9a-f]{64}', p['image_sha256']), (k, p['pdf']))
        for p in b['pages']:
            require(p['footer'] and p['note'], (k, p['pdf']))
            pages[k, p['pdf']] = p
        if sources is not None:
            verify_file(sources / b['file'], b)

    places, bank = {}, {}
    for name in ('curriculum.json', 'subjects/chemistry.json'):
        content = read(CONTENT / name)
        for topic in content['topics']:
            if topic['subject'] == '化学':
                for i, e in enumerate(topic.get('editions', [])):
                    if e['name'] == NAME:
                        places[topic['id'], i] = (topic['grade'], e)
        bank.update((q['id'], q) for q in content['questions'])
    require(len(rows) == len(places) == 71, '登记总数')
    rules = read(CONTENT / 'standards/chemistry.json')['moe-senior-chemistry-2025']
    pairs, used = {}, set()
    for row in rows:
        key = row['topic'], row['index']
        grade, e = places.pop(key)
        k, n, p = row['book'], row['pdf'], row['printed']
        b, source = books[k], pages[k, n]
        require(row['grade'] == e.get('grade', grade) == 12 and grade == row['topic_grade']
                and b['volume'] == e['volume'] and row['chapter'] == e['chapter'], key)
        require(row['reference'] == e['reference'] == b['reference'] + f'#page={n}'
                and row['url'] == b['url'] + f'#page={n}' and p == source['printed']
                and row['note'] == source['note'], key)
        location = re.sub(r'\s+', '', e['location'])
        require(f'印刷第{p}页' in location or (k, n) == ('2', 15) and '印刷第12–13页' in location, key)
        require(row['continuation'] == ([dict(printed=13, pdf=16, url=b['url']+'#page=16')]
                                        if (k, n) == ('2', 15) else []), key)
        used.add((k, n))
        qs = row['questions']
        require(qs == e.get('diagnostic_questions', []), key)
        if qs:
            require(len(qs) == 2 and [(bank[q]['topic'], bool(bank[q].get('transfer'))) for q in qs]
                    == [(key[0], False), (key[0], True)], key)
            require(any(set(qs) <= set(line.get('questions', [])) for line in rules), key)
            require(pairs.setdefault(key[0], (k, n, qs)) == (k, n, qs), key)
    require(not places and used == pages.keys() - {('2', 16)}, '原登记或续页')
    require(sum(bool(r['questions']) for r in rows) == 57 and len(pairs) == 25, '选练数')
    different = [r for r in rows if pairs[r['topic']][:2] != (r['book'], r['pdf'])]
    require([(r['book'], r['printed'], r['questions'], pairs[r['topic']][1]) for r in different]
            == [('1', 93, [], 94)], '垃圾调查的阅读页与配题页应分开')
    ids = {q for _, _, qs in pairs.values() for q in qs}
    require(Counter(bank[q]['type'] for q in ids) == {'choice': 42, 'number': 8}, '题型')
    print('旧人教化学 3 册，21 个起始页、1 个续页，57 处配题、14 处阅读，25 组 50 题。')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='原件目录，内含 chem/1.pdf、chem/2.pdf、chem/6.pdf')
    verify(read(HERE / 'chemistry.json'), parser.parse_args().sources)
