"""Verify the biology register against the curriculum, previous folios and optional originals."""
import argparse
from collections import Counter, defaultdict
import csv
from hashlib import file_digest
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
CHAPTERS = {9: 1, 25: 17, 51: 43, 77: 69, 103: 95}
ZJ = '2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2'
JUNIOR = {'405270eb': {139: 130}, '75de4cf4': {94: 89},
          '5a29010d': {13: 8, 53: 48, 58: 53}, 'f4e7eb1c': {99: 94}}


def require(ok, item):
    if not ok:
        raise ValueError(f'生物定位核验失败 {item}')


def table(archive, name):
    with (HERE.parent / archive / name).open(encoding='utf-8-sig', newline='') as src:
        yield from csv.DictReader(src)


def catalog():
    selected, questions = {}, {}
    for name in ('curriculum.json', 'subjects/biology.json'):
        doc = json.loads((CONTENT / name).read_bytes())
        for q in doc['questions']:
            if not q.get('preview') and q['topic'].startswith('biology.'):
                questions[q['id']] = q['topic']
        for t in doc['topics']:
            if t['subject'] != '生物':
                continue
            for i, e in enumerate(t.get('editions', [])):
                ref = e.get('reference', '')
                if ((e.get('grade', t['grade']) >= 10 and '年级' in e['volume']
                     and '高中选修跨册阅读' in e['name']) or
                    (ZJ in ref and '图版未见页码' in e['location'])):
                    selected[t['id'], i] = (t['grade'], e)
    return selected, questions


def verify(sources=None):
    data = json.loads((HERE / 'biology.json').read_bytes())
    entries, books = data['entries'], {b['uid']: b for b in data['books']}
    require(len(books) == len(data['books']) == 5 and ZJ in books, '五册书目')
    metadata, pages, images, hashes = {}, {}, {}, {}
    for archive in ('R798', 'R801'):
        for b in table(archive, 'books.csv'):
            uid = b['教材编号']
            if uid not in books:
                continue
            require(books[uid] == dict(uid=uid, title=b['平台题名'], url=b['整册地址'],
                                        sha256=b['整册SHA-256'], pages=int(b['文件页数']),
                                        archive=archive), uid)
            metadata[uid] = b
            hashes[uid[:8]+'.pdf'] = b['整册SHA-256']
        for f in table(archive, 'folios.csv'):
            uid = f['教材编号']
            if uid not in books:
                continue
            key = uid, int(f['文件页或图号'])
            if not f["书中页"]:
                continue
            value = (int(f['书中页']), f['整册对应页'], f['页码核查'])
            require(pages.setdefault(key, value) == value, key)
            if f['补充书影']:
                images[key] = (f['补充书影'], f['补图SHA-256'])
            elif f['原图SHA-256']:
                images[key] = (f['原登记'], f['原图SHA-256'])

    selected, questions = catalog()
    require(len(entries) == len(selected) == 22, '登记数')
    require({(x['topic'], x['index']) for x in entries} == selected.keys(), '登记位置')
    groups = defaultdict(list)
    for x in entries:
        topic, i, n = x['topic'], x['index'], x['pdf']
        grade, e = selected[topic, i]
        ids = e.get('diagnostic_questions', [])
        require(all(e[k] == x[k] for k in ('grade', 'name', 'volume', 'reference')), topic)
        require(x['topic_grade'] == grade and x['questions'] == ids and x['continuation'] == [], topic)
        require(len(ids) in (0, 2) and all(questions.get(q) == topic for q in ids), topic)
        uid = x['url'].split('#')[0].split('/')[-1]
        key = uid, n
        groups[key].append(x)
        b, (p, url, basis) = metadata[uid], pages[key]
        require(url == x['url'] == b['整册地址']+f'#page={n}' and p == x['printed'], key)
        require(int(b['年级']) == x['book_grade'] and b['册次'] == e['volume'], key)
        require(x['reference'] in (url, x['scan']) and re.search(fr'第\s*{p}\s*页', e['location']), key)
        original, digest = images[key]
        alias = uid.startswith('5a29010d') and n == 58 and bool(ids)
        require(x['scan'] == (original.replace('https://r2-', 'https://r1-') if alias else original), key)
        require(x['scan_sha256'] == digest and x['scan'].endswith(f'/image/{n}.jpg'), key)
        hashes[f'{uid[:8]}-{n}.jpg'] = digest
        if alias:
            hashes['mirror58.jpg'] = digest
        if uid == ZJ:
            start = next(a for a in CHAPTERS if n in (a, a+1))
            first = CHAPTERS[start]
            require(e['grade'] == grade == 11 and ids and basis == '目录与邻页', key)
            require(x['basis'] == ('目录' if n == start else '目录与邻页') and p == first+n-start, key)
            require(all(s in x['note'] for s in ('未印页码', f'起于第 {first} 页',
                    f'PDF 第 {start+2} 页', f'实印 {first+2}')), key)
        else:
            require(x['grade'] == 12 and x['basis'] == '实印' and basis == 'PDF页边', key)
            require(p == JUNIOR[uid[:8]][n] and f'实印第 {p} 页' in x['note'], key)
            require(bool(ids) == (x['reference'] == x['scan']), key)
    require(len(groups) == 16 and len({q for x in entries for q in x['questions']}) == 32, '页、题去重')
    for key, group in groups.items():
        require(len({x['topic'] for x in group}) == 1, key)
        require(sorted(len(x['questions']) for x in group) == ([2] if key[0] == ZJ else [0, 2]), key)
    require(Counter(x['basis'] for x in entries) == {'实印': 12, '目录': 5, '目录与邻页': 5}, '页码依据')
    if sources is not None:
        for name, digest in hashes.items():
            with (Path(sources) / 'bio' / name).open('rb') as f:
                require(file_digest(f, 'sha256').hexdigest() == digest, name)
    return entries


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--sources', type=Path, help='本地原件的根目录，内含 bio 子目录')
    args = cli.parse_args()
    verify(args.sources)
    print('生物 5 册、16 页、22 处登记、32 道题核对通过。')
    if args.sources:
        print('整册 5 份、书影 17 份（含 1 份镜像）SHA-256 均一致。')
