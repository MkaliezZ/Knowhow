"""Bind exact, read-only scans to existing registrations. No page offsets are inferred."""
import argparse
import csv
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
OUTPUT = CONTENT / 'textbooks/lesson-notes.json'


def read(path):
    return json.loads(path.read_bytes())


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def expand(text):
    for part in text.split('、'):
        ends = re.split('[–—-]', part)
        yield from range(int(ends[0]), int(ends[-1]) + 1)


def build():
    books = [read(CONTENT / 'subjects' / (name + '.json'))
             for name in ('information-technology', 'information-technology-senior', 'geography')]
    bank = {n['id']: n for book in books for n in book['topics']}
    notes = {}
    guides, senior = set(), set()
    focus = {(r['topic'], r['index']): r for r in read(HERE / 'it.json')}
    evidence = {r['题组']: r for r in rows(HERE.parent / 'R793/review.csv')}
    hashes = {r['平台原图']: r['原图SHA-256'] for r in rows(HERE.parent / 'R793/folios.csv')}
    images = {}
    for r in rows(HERE.parent / 'R806/pages.csv'):
        if r['实印页码']:
            key = (r['书影'].rsplit('/', 1)[0].split('/', 3)[-1], int(r['实印页码']))
            # Grade 6 includes two scans with the same printed number.
            images.setdefault(key, []).append(r)

    def put(tid, i, title, note, links):
        group = notes.setdefault(tid, {})
        check(str(i) not in group and len(links) >= 2, (tid, i))
        group[str(i)] = dict(previous=bank[tid]['editions'][i], title=title, note=note, links=links)

    def scan(p):
        label = f"印刷第 {p['printed']} 页 · 平台第 {p['image']} 图"
        return dict(label=label + (' · ' + p['label'] if p.get('label') else ''), url=p['url'])

    for topic in books[0]['topics']:
        tid = topic['id']
        for i, e in enumerate(topic.get('editions', [])):
            ref = e.get('reference', '')
            match = re.search(r'第(\d+[、–—-][\d、–—-]+)页', e['location'])
            if not match or '/transcode/image/' not in ref:
                continue
            # CDN host aliases are accepted only for identical file paths and bytes.
            folder = ref.rsplit('/', 1)[0].split('/', 3)[-1]
            pages = list(expand(match[1]))
            lesson = focus.pop((tid, i), None)
            pair = e.get('diagnostic_questions')
            check(bool(pair) == bool(lesson), (tid, i))
            detail, labels = '', {}
            if lesson:
                row = evidence[lesson['id']]
                check([row['基础题'], row['迁移题']] == pair and row['配题原件'] == ref, tid)
                labels = {p['printed']: p['label'] for p in lesson['pages']}
                check(pages == list(labels), tid)
                basic, transfer = lesson['assess']
                detail = f'基础题{basic}，迁移题{transfer}。' + lesson['note']
            links = []
            for n in pages:
                candidates = images[folder, n]
                check(len(candidates) == 1, (tid, n))
                r = candidates[0]
                check(int(r['用书年级']) == e['grade'], tid)
                guides.add(r['书影'])
                links.append(scan(dict(printed=n, image=r['平台图号'], url=r['书影'], label=labels.get(n))))
            check(any(images[folder, n][0]['书影SHA-256'] == hashes[ref]
                      and images[folder, n][0]['书影'].split('/', 3)[-1] == ref.split('/', 3)[-1]
                      for n in pages), (tid, i, ref))
            title = ('题目与原页' if pair else '教学指南') + f' · 第 {match[1]} 页'
            put(tid, i, title, detail, links)

    for (tid, i), item in focus.items():
        e = bank[tid]['editions'][i]
        ref = e['reference']
        check(not e.get('diagnostic_questions') and '目录' not in e['location'], tid)
        listed = {n for text in re.findall(r'第([\d、–—-]+)页', e['location']) for n in expand(text)}
        pages = item['pages']
        check(listed | set(item.get('supplement', [])) == {p['printed'] for p in pages}, tid)
        check(any(p['url'] == ref and p['sha256'] == hashes[ref] for p in pages), tid)
        for p in pages:
            check(p['url'] == ref.rsplit('/', 1)[0] + f"/{p['image']}.jpg", tid)
            check(hashes.setdefault(p['url'], p['sha256']) == p['sha256'], p)
            senior.add(p['url'])
        put(tid, i, '教材原页 · ' + e['chapter'], item['note'], list(map(scan, pages)))

    geo = read(HERE / 'geography.json')
    for r in geo['readings']:
        tid, i = r['topic'], r['index']
        entry = bank[tid]['editions'][i]
        check(entry['reference'] == geo['chapter']['url'] and not entry.get('diagnostic_questions'), tid)
        links = []
        for leaf in r['pages']:
            folio, label = geo['pages'][str(leaf)]
            links.append(dict(label=f'章内 {folio} · {label}（PDF {leaf}）',
                              url=geo['pdf']['url'] + f'#page={leaf}'))
        put(tid, i, '第 8 章讲解分册 · ' + r['title'], r['note'], links)
    size = sum(map(len, notes.values()))
    check((size, len(guides), len(senior)) == (301, 655, 50), (size, len(guides), len(senior)))
    return notes


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--write', action='store_true')
    args = cli.parse_args()
    result = build()
    data = (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()
    if args.write:
        OUTPUT.write_bytes(data)
    check(OUTPUT.read_bytes() == data, OUTPUT)
    print(len(result), 'topics, 301 registrations, 705 scans and 8 chapter pages')
