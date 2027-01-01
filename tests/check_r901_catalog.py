"""Validate reviewed pages and new lessons against the grade-specific IT guide."""

import argparse
import csv
import hashlib
import json
import re
import sys
from collections import Counter
from pathlib import Path


HERE = Path(__file__).resolve().parents[1] / 'handoff' / 'R901'


def image_proof(row, caches):
    name = row['volume'] + '-' + row['printed_page']
    for folder in caches:
        jpg = folder / (name + '.jpg')
        if not jpg.exists():
            continue
        raw = jpg.read_bytes()
        assert raw.startswith(b'\xff\xd8\xff'), jpg
        assert hashlib.sha256(raw).hexdigest() == row['sha256'], jpg
        # Older page caches preserve the image alone. The guide asset ID,
        # page offset and SHA-256 are always checked, even without the sidecar.
        sidecar = jpg.with_suffix('.url')
        if sidecar.exists():
            assert sidecar.read_text(encoding='utf-8').strip() == row['source_url'], jpg
        return
    raise FileNotFoundError(name)


def check(args):
    code = (HERE / 'topics.js').read_text(encoding='utf-8')
    table = code.split('const topics901=', 1)[1].split('];', 1)[0] + ']'
    projects = json.loads(table.replace(',\n]', '\n]'))
    pages = {f'it.r901.{n:03}': (g, p) for n, g, p, *_ in projects}
    assert len(projects) == len(pages) == 48
    assert Counter(g for g, _ in pages.values()) == {1: 19, 2: 20, 3: 4, 4: 5}
    volumes = {int(g): (book, key, int(delta)) for g, book, key, delta in
               re.findall(r"^    (\d):\['([^']+)','([^']+)',(\d)\]", code, re.M)}
    lessons = json.load(sys.stdin) if args.lessons else None
    decisions = Counter()
    matched, seen, hashes = set(), set(), set()
    with (HERE / 'page-review.csv').open(encoding='utf-8-sig', newline='') as src:
        for row in csv.DictReader(src):
            grade, page = int(row['volume']), int(row['printed_page'])
            title, prefix, delta = volumes[grade]
            assert delta == (2 if grade == 2 else 1)
            assert grade == int(row['book_grade']) and page > 0 and row['book'].endswith(title)
            assert (grade, page) not in seen
            seen.add((grade, page))
            assert row['subject'] == 'it' and row['status'] == '已审' and row['anchor'] and row['reason']
            assert int(row['image']) == page + delta
            url = f'https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/{prefix}/transcode/image/{page + delta}.jpg'
            assert row['source_url'] == url, (grade, page)
            assert re.fullmatch(r'[a-f0-9]{64}', row['sha256'])
            hashes.add(row['sha256'])
            if args.cache:
                image_proof(row, args.cache)
            decision = row['decision']
            decisions[decision] += 1
            keys = row['matched_topic'].split('|') if row['matched_topic'] else []
            assert bool(keys) == (decision != '不单列') and len(keys) == len(set(keys))
            for key in keys:
                assert key.startswith('it.') and (key in pages) == (decision == '新增'), key
                if key in pages:
                    assert key not in matched and pages[key] == (grade, page), key
                    matched.add(key)
                if lessons is not None:
                    assert key in lessons, key
                    if key in pages:
                        assert lessons[key][1] == url, key
    assert matched == set(pages) and len(hashes) == 196
    assert decisions == {'新增': 48, '既有覆盖': 125, '不单列': 23}
    assert Counter(g for g, p in seen) == {1: 86, 2: 79, 3: 14, 4: 17}
    for grade, last in ((1, 86), (2, 79)):
        assert {p for g, p in seen if g == grade} == set(range(1, last + 1))
    print('196 IT pages, including selected pages of grades 3 and 4, 48 new lessons')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--cache', action='append', type=Path, help='Local folder of grade-page.jpg and optional .url records')
    parser.add_argument('--lessons', action='store_true', help='Read assembled lesson links from stdin')
    check(parser.parse_args())
