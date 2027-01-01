"""Check the reviewed page list separately from the assigned grades."""

import argparse
import csv
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path


HERE = Path(__file__).resolve().parents[1] / 'handoff' / 'R900'
# File fingerprints refer to each complete document, not to an individual page.
SOURCES = {
    'ld': (
        'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf',
        'd5f080fee80df073ef67f6b0dbe303250913777aee32f98bea4f22df1c6247d8', 8, 60),
    'jn': (
        'https://www.jining.gov.cn/jpolicypub/jpolicy_file/filedata/2024/09/10/5065b7a8d99740d3b4f50c2313ba0385.pdf',
        '5aa8698954597fe57e22bea5f784ff621b2115853c9e147899d2cd562ed1bc10', 0, 12),
}


def check(args):
    for volume, source in zip(SOURCES, (args.ld, args.jn)):
        if source:
            assert hashlib.sha256(Path(source).read_bytes()).hexdigest() == SOURCES[volume][1], volume
    lessons = json.load(sys.stdin) if args.lessons else None
    data = (HERE / 'topics.js').read_text(encoding='utf-8')
    table = data.split('const topics900=', 1)[1].split('];', 1)[0] + ']'
    topics = json.loads(table.replace(',\n]', '\n]'))
    pages = {f'labor.r900.{n:03}': (v, page) for n, grade, v, page, *_ in topics}
    assert len(topics) == len(pages) == 50
    assert [Counter(t[1] for t in topics)[i] for i in range(1, 10)] == [5, 5, 6, 5, 6, 7, 5, 6, 5]
    matched, local = set(), {}
    expected = {(v, p) for v, (_, _, _, end) in SOURCES.items() for p in range(1, end + 1)}
    decisions = Counter()
    with (HERE / 'page-review.csv').open(encoding='utf-8-sig', newline='') as src:
        for row in csv.DictReader(src):
            v, p = row['volume'], int(row['printed_page'])
            url, digest, offset, _ = SOURCES[v]
            expected.remove((v, p))
            assert row['status'] == '已审' and row['subject'] == 'labor'
            assert not row['book_grade'] and row['anchor'] and row['reason']
            assert row['source_url'] == f'{url}#page={p + offset}'
            assert row['sha256'] == digest and int(row['image']) == p + offset
            decision = row['decision']
            decisions[decision] += 1
            assert v != 'jn' or decision == '不单列'
            ids = row['matched_topic'].split('|') if row['matched_topic'] else []
            assert len(set(ids)) == len(ids)
            if v == 'jn':
                # The four local checklists provide context for existing activities.
                assert bool(ids) == (p >= 9)
                for key in ids:
                    assert key in pages and key not in local, key
                    local[key] = row['source_url']
                continue
            assert bool(ids) == (decision != '不单列')
            for key in ids:
                assert key.startswith('labor.') and (key in pages) == (decision == '新增'), key
                if key in pages:
                    assert key not in matched and pages[key] == (v, p), key
                    matched.add(key)
                if lessons is not None:
                    assert key in lessons, key
                    if key in pages:
                        assert lessons[key][1] == row['source_url'], key
    assert not expected and matched == set(pages)
    assert len(local) == 12
    if lessons is not None:
        for key in pages:
            assert lessons[key][2] == ([local[key]] if key in local else []), key
    assert decisions == {'新增': 25, '既有覆盖': 18, '不单列': 29}
    print('72 labor pages reviewed, 50 topics on 25 source pages, 12 local references kept separate')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--ld', help='Local copy of the national 2022 labor curriculum document')
    parser.add_argument('--jn', help='Local copy of the Jining reference document')
    parser.add_argument('--lessons', action='store_true', help='Read assembled lesson links from stdin')
    check(parser.parse_args())
