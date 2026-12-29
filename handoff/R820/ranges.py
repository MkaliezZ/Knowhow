"""Bind multi-page readings to actual book and file pages, apart from exercise selection."""
import argparse
import csv
import hashlib
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
OUTPUT = CONTENT / 'textbooks/reading-ranges.json'
BOOKS = ('794/', '795/', '796/', '798/', '799/', '800/', '800/geo-', '801/')
COUNTS = {'生物': 380, '物理': 217, '化学': 118, '地理': 341}
DAM = 'geography.dujiangyan-irrigation-diversion-sediment-and-downstream-use'
BRAZIL = 'geography.brazil-amazon-basin-and-coastal-urban-population'
NEIGHBOUR = ('db7e6c9c-44b3-4818-96c6-ce81dabb3cc7', 55)


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def read(path):
    return json.loads(path.read_bytes())


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        yield from csv.DictReader(f)


def number_list(text):
    result = []
    for group in re.findall(r'第\s*(\d+(?:[–、]\d+)*)\s*页', text):
        for part in group.split('、'):
            ends = [int(n) for n in part.split('–')]
            check(ends[0] <= ends[-1] and len(ends) <= 2, text)
            result.extend(range(ends[0], ends[-1] + 1))
    return list(dict.fromkeys(result))


def register():
    """Keep all aliases as anchors. The page lookup includes the volume, not just the subject."""
    books, leaves, anchors = {}, {}, {}
    for part in BOOKS:
        stem = 'R' + part
        for r in rows(HERE.parent / (stem + 'books.csv')):
            books[r['教材编号']] = r
        for r in rows(HERE.parent / (stem + 'folios.csv')):
            if not r['书中页'].isdigit() or not r['整册对应页']:
                continue
            key = r['教材编号'], int(r['书中页'])
            url = r['整册对应页']
            if url.split('#')[0] != books[key[0]]['整册地址']:
                continue
            stamp = r['页码核查'] == 'PDF页边'
            leaf = int(url.split('#page=')[-1])
            anchors[r['原登记']] = key
            leaves[key] = leaf, stamp
    fresh = {}
    for r in read(HERE / 'physics.json'):
        uid = r['uid']
        key = uid, r['printed']
        b = books[uid]
        check(key not in leaves and b['整册SHA-256'] == r['pdf_sha256']
              and r['url'] == b['整册地址'] + '#page=' + str(r['pdf']), key)
        leaves[key] = r['pdf'], True
        fresh[key] = r
    return books, leaves, anchors, fresh


def link(label, url):
    return dict(label=label, url=url)


def build():
    books, leaves, anchors, fresh = register()
    catalog = {}
    for stem in ('curriculum', 'subjects/biology', 'subjects/physics', 'subjects/chemistry',
                 'subjects/geography', 'subjects/science'):
        for t in read(CONTENT / (stem + '.json'))['topics']:
            if t['subject'] in COUNTS or t['subject'] == '科学':
                catalog[t['id']] = t
    notes, counts, needed = {}, Counter(), set()

    def put(tid, i, title, note, links):
        group = notes.setdefault(tid, {})
        check(str(i) not in group and len({s['url'] for s in links}) == len(links) >= 2, (tid, i))
        group[str(i)] = dict(previous=catalog[tid]['editions'][i], title=title, note=note, links=links)

    for tid, t in catalog.items():
        if t['subject'] not in COUNTS:
            continue
        for i, e in enumerate(t.get('editions', [])):
            ref, text = e.get('reference'), e['location']
            if (e.get('diagnostic_questions') or ref not in anchors or '目录' in text
                    or not re.search(r'第\s*\d+[–、][\d、–]+\s*页', text)):
                continue
            uid, anchor = anchors[ref]
            nums = number_list(text)
            check(anchor in nums, (tid, nums, anchor))
            counts[t['subject']] += 1
            note, links = '', []
            for n in nums:
                key = uid, n
                prefix = ''
                if tid == DAM and n == 50:
                    other = t['editions'][0]
                    key = anchors[other['reference']]
                    check(e['volume'] == '八年级上册' and other['volume'] == '八年级下册'
                          and key[0] != uid and key[1] == n, tid)
                    prefix = '八年级下册 · '
                    note = '八上第 82 页导语列举都江堰，表 1 以郑国渠为例。沿岷江读分水路线请看八下第 50 页图 8.4。'
                if tid == BRAZIL:
                    note = '第 98 页图 10.9 标出城市和水系，第 99 页介绍人口总量与构成。第 102 页列出工业中心，区域人口分布还要另查。'
                leaf, printed = leaves[key]
                check(printed == (key != NEIGHBOUR), key)
                if not printed:
                    note = '第 55 页的页码被图片遮住，按前后两页定位。'
                if key in fresh:
                    prefix += fresh[key]['label'] + ' · '
                    if n == 74:
                        note = '第 74 页的两处“想想做做”在平台书影中缺失，请看整册 PDF 第 79 页。'
                label = prefix + ('印刷' if printed else '相邻页定位 · 书中') + f'第 {n} 页（PDF {leaf}）'
                links.append(link(label, books[key[0]]['整册地址'] + f'#page={leaf}'))
                needed.add(key)
            put(tid, i, f'逐页查阅 · {len(links)} 页', note, links)
    check(counts == COUNTS and len(needed) == 1897 and fresh.keys() <= needed, (counts, len(needed)))
    extra(catalog, put, books, leaves)
    return notes, {key: leaves[key] for key in sorted(needed)}, books


def extra(catalog, put, books, leaves):
    for r in read(HERE / 'practice.json'):
        tid, i = r['topic'], r['index']
        entry = catalog[tid]['editions'][i]
        check(entry['diagnostic_questions'] == r['questions'] and entry['volume'] == r['volume'], tid)
        check(entry['reference'] in (r['pages'][0]['url'], r['pages'][0]['scan']), tid)
        links = []
        for p in r['pages']:
            check(p['pdf_sha256'] == r['pages'][0]['pdf_sha256'] and p['basis'] == '实印', tid)
            if p['uid'] == 'old2':
                base = entry['reference'].split('#')[0]
                check((p['printed'], p['pdf']) in ((140, 147), (142, 149)), tid)
            else:
                b = books[p['uid']]
                base = b['整册地址']
                check(b['整册SHA-256'] == p['pdf_sha256'], tid)
            check(p['url'] == base + '#page=' + str(p['pdf']), tid)
            links.append(link(f"{p['label']} · 印刷第 {p['printed']} 页（PDF {p['pdf']}）", p['url']))
        title = '原页与背景阅读' if r['background'] else '原页与练习'
        put(tid, i, title + ' · ' + r['volume'], r['note'], links)

    for r in read(HERE / 'companions.json'):
        tid, i = r['topic'], r['index']
        entry = catalog[tid]['editions'][i]
        links = []
        for p in r['pages']:
            b = books[p['uid']]
            key = p['uid'], p['printed']
            check(not entry.get('diagnostic_questions') and b['整册SHA-256'] == p['pdf_sha256']
                  and p['url'] == b['整册地址'] + '#page=' + str(p['pdf'])
                  and leaves[key] == (p['pdf'], p['basis'] == '实印'), key)
            where = ('印刷' if p['basis'] == '实印' else '相邻页定位 · 书中') + f"第 {p['printed']} 页"
            links.append(link(f"{p['volume']} · {where}（PDF {p['pdf']}）", p['url']))
        check(r['pages'][0]['uid'] in entry['reference'], tid)
        put(tid, i, '正文与补读页', r['note'], links)

    for book in read(HERE / 'overseas.json'):
        for r in book['readings']:
            tid, i = r['topic'], r['index']
            entries = catalog[tid]['editions']
            check(not entries[i].get('diagnostic_questions')
                  and entries[i]['reference'] == book['chapter']['url'], tid)
            links = []
            for leaf in r['pages']:
                folio, label = book['pages'][str(leaf)]
                url = book['pdf']['url'] + '#page=' + str(leaf)
                links.append(link(f'印刷第 {folio} 页（PDF {leaf}） · {label}', url))
            for j in r['paired_indices']:
                check(entries[j]['diagnostic_questions'] == r['paired_questions']
                      and any(entries[j]['reference'] == a['url'] for a in links), (tid, j))
            put(tid, i, r['title'] + ' · 原书页码', r['note'] + r['limit'], links)

    for r in read(HERE / 'science.json'):
        tid, i = r['topic'], r['index']
        entry = catalog[tid]['editions'][i]
        check(entry.get('diagnostic_questions', []) == r['questions']
              and all(entry[k] == r[k] for k in ('name', 'volume', 'chapter')), tid)
        links = []
        for p in r['pages']:
            check(p['uid'] in entry['reference'], tid)
            source = f"PDF {p['pdf']}" if p['pdf'] else f"平台第 {p['image']} 图"
            links.append(link(f"{p['label']} · 印刷第 {p['printed']} 页（{source}）", p['url'] or p['scan']))
        put(tid, i, '原页与练习 · ' + r['chapter'] if r['questions'] else '跨科阅读 · ' + r['chapter'],
            r['note'], links)


def originals(folder, pages, books, result):
    """Verify all final destinations, including the five image-only teaching guide pages."""
    import pypdfium2 as pdf
    stamped = run_path(str(HERE.parent / 'R799/verify.py'))['stamped']
    files, scans, dest = {}, {}, {}

    def add(uid, base, sha, n, leaf, visible):
        check(files.setdefault(uid, (base, sha)) == (base, sha), uid)
        key = base + '#page=' + str(leaf)
        value = (uid, n, leaf, visible)
        check(dest.setdefault(key, value) == value, key)

    for (uid, n), (leaf, visible) in pages.items():
        b = books[uid]
        add(uid, b['整册地址'], b['整册SHA-256'], n, leaf, visible)
    for name in ('practice', 'companions', 'science'):
        for r in read(HERE / (name + '.json')):
            for p in r['pages']:
                if p['pdf']:
                    add(p['uid'], p['url'].split('#')[0], p['pdf_sha256'], p['printed'], p['pdf'],
                        p['basis'] != '相邻页')
                else:
                    path = folder / f"{p['uid']}-{p['image']}.jpg"
                    check(hashlib.sha256(path.read_bytes()).hexdigest() == p['sha256'], path)
                    scans[p['scan']] = p['printed']
    for uid, b in zip(('fao', 'operations'), read(HERE / 'overseas.json'), strict=True):
        for leaf, (n, _) in b['pages'].items():
            add(uid, b['pdf']['url'], b['pdf']['sha256'], n, int(leaf), True)
    urls = {link['url'] for group in result.values() for r in group.values() for link in r['links']}
    check(urls == dest.keys() | scans.keys() and len(urls) == 1943, 'Page coverage')
    grouped = defaultdict(list)
    for uid, n, leaf, visible in dest.values():
        grouped[uid].append((n, leaf, visible))
    indirect = []
    for uid, targets in grouped.items():
        path = folder / (uid + '.pdf')
        with path.open('rb') as f:
            check(hashlib.file_digest(f, 'sha256').hexdigest() == files[uid][1], path)
        with pdf.PdfDocument(path) as doc:
            for number, leaf, visible in targets:
                if visible:
                    check(stamped(doc[leaf-1], number), (uid, number, leaf))
                else:
                    # One image covers the number, the other leaf has no printed number.
                    indirect.append((number, leaf))
                    check(stamped(doc[leaf-2], number-1) and stamped(doc[leaf], number+1), uid)
    check(sorted(indirect) == [(49, 54), (55, 60)], indirect)
    print(len(grouped), 'PDFs,', len(dest)-len(indirect), 'printed pages,',
          len(indirect), 'by adjacent pages and', len(scans), 'teaching guide scans')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path)
    args = parser.parse_args()
    result, pages, books = build()
    if args.sources:
        originals(args.sources, pages, books, result)
    data = (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()
    if args.write:
        OUTPUT.write_bytes(data)
    check(OUTPUT.read_bytes() == data, OUTPUT)
    print(len(result), 'topics,', sum(map(len, result.values())), 'readings')
