"""Verify the R825 decision boundaries, protected rows and reader without needing Git."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
from io import TextIOWrapper
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from zipfile import ZipFile

from check_r824 import BOOKS, CONTENT, ROOT, read_table, require, span

HERE = ROOT / 'handoff/R825'
# Snapshot c433dd05. Exclude only the pending reasons for the 37 items under review.
BASE = '6b75ad47c4f37688bb383c59838b3d2174e072216b2289ff14c5dc6ae8f2616d'
SCOPE = '6b304fcec4557f0d30d556912245d269159eade1c05325720c1ef7265031fde2'


def verify(path=None):
    delta = json.loads((CONTENT / 'practice/concept-supplement.json').read_bytes())
    records = delta.pop('review')
    require(records == json.loads((HERE / 'review.json').read_bytes()), 'Stale review')
    require(sha256('\n'.join(sorted(records)).encode()).hexdigest() == SCOPE, 'Review cohort')
    require(Counter(r['scope'] for r in records.values()) ==
            {'BT': 3, 'B': 10, 'T': 1, 'K': 11, 'XBT': 1, 'P': 11}, 'Scope counts')
    matches, pending = read_table('matches.csv'), read_table('pending.csv')
    with ZipFile(HERE / 'Knowhow-R825.zip') as archive:
        require(archive.testzip() is None and len(archive.namelist()) == 16, 'Offline archive')
        for name, label in [('books', '教材原页'), ('recheck', '逐项复核'), ('subjects', '本轮分科')]:
            require(archive.read('核验/' + label + '.csv') == (HERE / (name + '.csv')).read_bytes(), name)
        with TextIOWrapper(archive.open('核验/逐项复核.csv'), encoding='utf-8-sig') as stream:
            audit = list(csv.DictReader(stream, strict=True))
        require(len(audit) == 37 and {r['原任务编号'] for r in audit} == records.keys(), 'Review export')
    hashes, books, qids = set(), set(), set()
    for row in audit:
        tid = row['原任务编号']
        entry = records[tid]
        scope = entry['scope']
        require(not tid.startswith(('math.', 'english.')), tid)
        if 'book' in entry:
            name, url, digest, note = entry['book']
            require(name == row['教材定位'] and note.strip() and urlsplit(url).scheme == 'https'
                    and re.fullmatch('[0-9a-f]{64}', digest), tid)
            books.add(tid)
            hashes.add(digest)
        if scope in ('P', 'XBT'):
            source, section, printed, pdf, goal = entry['comparison']
            require(tid in pending and pending[tid]['类型'] == '依据不足' and tid not in matches and
                    tid not in delta['notes'] and delta['evidence'][tid][1] is None, tid)
            require(not any(row[f] for f in ('登记基础题号', '登记迁移题号', '直接登记编号')), tid)
            require(row['核对结果与限制'] == pending[tid]['暂缓原因'], tid)
            require(row['查阅条目'] == section and row['条目概述'] == goal, tid)
            require((scope == 'XBT') == (tid.split('.')[0] != BOOKS[source][0]), tid)
            del delta['pending'][tid]
        else:
            match = matches[tid]
            i = delta['evidence'][tid][1]
            require(i >= 1536 and tid not in pending and 'comparison' not in entry, tid)
            require(row['直接登记编号'] == delta['clauses'][i][0], tid)
            why, printed, pdf, source = delta['notes'].pop(tid)
            require(row['核对结果与限制'] == why, tid)
            for letter, field in [('B', '登记基础题号'), ('T', '登记迁移题号')]:
                q = row[field]
                require(q == match[field] and bool(q) == (letter in scope) and q not in qids, tid)
                if q:
                    qids.add(q)
            delta['evidence'][tid][:2] = ['条款表未直接登记该任务或题号', None]
        ref = delta['originals'][source]
        hashes.add(ref['sha256'])
        require(row['原件链接'] == ref['url'] + '#page=' + str(span(pdf).start), tid)
        require(row['印刷页'] == printed and row['PDF页'] == pdf and
                list(span(pdf)) == [p + BOOKS[source][3] for p in span(printed)], tid)
    require(len(qids) == 17 and len(books) == 12, 'Evidence inventory')
    delta['clauses'] = delta['clauses'][:1536]
    raw = json.dumps(delta, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()
    require(sha256(raw).hexdigest() == BASE, 'R824 registrations, examples, deferrals or links changed')
    if path is not None:
        # The PDFs and textbook images are external, omitted from the distribution.
        for f in path.rglob('*'):
            if f.is_file() and f.suffix.lower() in ('.pdf', '.jpg', '.jpeg', '.png'):
                hashes.discard(sha256(f.read_bytes()).hexdigest())
        require(not hashes, ('Missing or changed originals', sorted(hashes)))
        print('Local source hashes verified')
    print('R825 verified 37 reviews, 25 mappings, 17 questions, 12 deferrals and the R824 baseline')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Optional local folder of original source files')
    verify(parser.parse_args().sources)
