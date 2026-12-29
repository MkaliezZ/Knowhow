"""Verify cumulative R825–R827 decisions and reconstruct both frozen baselines without Git."""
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

from check_r824 import BOOKS, CONTENT, ROOT, TRANSFER_REF, WEATHER, read_table, require, span

HERE = ROOT / 'handoff/R825'
# Snapshot c433dd05. Exclude only the pending reasons for the 37 items under review.
BASE = '6b75ad47c4f37688bb383c59838b3d2174e072216b2289ff14c5dc6ae8f2616d'
SCOPE = '6b304fcec4557f0d30d556912245d269159eade1c05325720c1ef7265031fde2'
# The R825 snapshot excludes only the review records and pending reasons of these 12 tasks.
BASE_825 = 'e9b76c1ef5a3180aa8f70a9418bc19b9562aae82b69fb23315416704634ed99e'
REVISED = '462a29cf32f276e0d53f69a823721c0a0554595237fa38e4863129371b161f26'
BOOK_HASHES = '39fe2954a65085e67779e905f4b0a934d5641a2fdaee3be70ba8032d85d2e72d'
ADDED_826 = {
    WEATHER: ('BT', 'r824/science-2017/0'),
    'science.lunar-calendar-and-phase-cycle': ('B', 'r824/science-2017/2'),
    'pe.distinguish-a-sports-history-illustration-from-a-documented-object': ('T', 'r824/moe-pe-health-2025/1'),
}
ADDED_827 = {
    'pe.read-the-labels-of-a-traditional-wushu-exhibition': ('B', 'r824/moe-pe-health-2025/2', '73–74', '76–77'),
    'science.eclipse-sun-earth-moon-alignment': ('K', 'r824/stm-science/44', '39', '42'),
    'science.food-nutrients-and-balanced-meals': ('K', 'r824/science-2022/0', '183', '190'),
}


def digest(data):
    return sha256(json.dumps(data, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def verify(path=None):
    delta = json.loads((CONTENT / 'practice/concept-supplement.json').read_bytes())
    records = delta.pop('review')
    require(records == json.loads((HERE / 'review.json').read_bytes()), 'Stale review')
    require(sha256('\n'.join(sorted(records)).encode()).hexdigest() == SCOPE, 'Review cohort')
    require(Counter(r['scope'] for r in records.values()) ==
            {'BT': 4, 'B': 12, 'T': 2, 'K': 13, 'P': 6}, 'Scope counts')
    revised = {k for k, r in records.items() if r.get('revision') == 826}
    require(len(revised) == 12 and digest(sorted(revised)) == REVISED, 'R826 cohort')
    rechecked = {k for k, r in records.items() if r.get('last_review') == 827}
    require(rechecked == revised - ADDED_826.keys() and all(records[k]['checks'] for k in rechecked), 'R827 cohort')
    require({k for k in rechecked if records[k]['scope'] != 'P'} == ADDED_827.keys(), 'R827 registrations')
    require({k for k in revised if records[k]['scope'] != 'P'} ==
            ADDED_826.keys() | ADDED_827.keys(), 'Cumulative registrations')
    require({k for k, r in records.items() if 'transfer' in r} == {WEATHER}, 'Separate transfer clause')
    require(digest({k: r['book'][2] for k, r in records.items() if 'book' in r}) == BOOK_HASHES, 'Textbook hashes')
    require(len(delta['clauses']) == 1563, 'Primary clause count')
    matches, pending = read_table('matches.csv'), read_table('pending.csv')
    with ZipFile(HERE / 'Knowhow-R825.zip') as archive:
        require(archive.testzip() is None and len(archive.namelist()) == 16, 'Offline archive')
        for name, label in [('books', '教材原页'), ('recheck', '逐项复核'), ('subjects', '本轮分科')]:
            require(archive.read('核验/' + label + '.csv') == (HERE / (name + '.csv')).read_bytes(), name)
        with TextIOWrapper(archive.open('核验/逐项复核.csv'), encoding='utf-8-sig') as stream:
            audit = list(csv.DictReader(stream, strict=True))
        require(len(audit) == 37 and {r['原任务编号'] for r in audit} == records.keys(), 'Review export')
        with TextIOWrapper(archive.open('核验/条目.csv'), encoding='utf-8-sig') as stream:
            tasks = {r['原编号']: r for r in csv.DictReader(stream, strict=True) if r['原编号'] in records}
        with TextIOWrapper(archive.open('核验/教材原页.csv'), encoding='utf-8-sig') as stream:
            original_pages = list(csv.DictReader(stream, strict=True))
        require(len(original_pages) == 19 and {r['原任务编号'] for r in original_pages} ==
                {k for k, r in records.items() if 'book' in r}, 'Textbook export')
        for r in original_pages:
            require([r['教材与位置'], r['原页链接'], r['SHA-256'], r['核对说明']] ==
                    records[r['原任务编号']]['book'], r['原任务编号'])
    hashes, books, qids = set(), set(), set()
    for row in audit:
        tid = row['原任务编号']
        entry = records[tid]
        scope = entry['scope']
        require(not tid.startswith(('math.', 'english.')), tid)
        if 'book' in entry:
            name, url, checksum, note = entry['book']
            require(name == row['教材定位'] and note.strip() and urlsplit(url).scheme == 'https'
                    and re.fullmatch('[0-9a-f]{64}', checksum), tid)
            books.add(tid)
            hashes.add(checksum)
        if scope in ('P', 'XBT'):
            source, section, printed, pdf, goal = entry['comparison']
            require(tid in pending and pending[tid]['类型'] == '依据不足' and tid not in matches and
                    tid not in delta['notes'] and delta['evidence'][tid][1] is None, tid)
            require(not any(row[f] for f in ('登记基础题号', '登记迁移题号', '直接登记编号')), tid)
            require(row['核对结果与限制'] == pending[tid]['暂缓原因'], tid)
            require(row['查阅条目'] == section and row['条目概述'] == goal, tid)
            require((scope == 'XBT') == (tid.split('.')[0] != BOOKS[source][0]), tid)
            if tid == 'science.shadow-blocking-path-start':
                require(row['主年级'] == '1' and entry['edition_grade'] == 4 and scope == 'P' and
                        entry['edition_questions'] == [tasks[tid]['基础题'], tasks[tid]['迁移题']], tid)
            del delta['pending'][tid]
        else:
            match = matches[tid]
            i = delta['evidence'][tid][1]
            require(i >= 1536 and tid not in pending and 'comparison' not in entry, tid)
            code, section, goal = delta['clauses'][i]
            why, printed, pdf, source = delta['notes'][tid]
            if tid in rechecked:
                require(i >= 1560 and (scope, code, printed, pdf) == ADDED_827[tid], tid)
            elif tid in revised:
                require(1557 <= i < 1560 and (scope, code) == ADDED_826[tid], tid)
            else:
                require(i < 1557, tid)
            refs = code
            if tid == WEATHER:
                extra, title, outcome, reason, pages, pdf_pages, key = entry['transfer']
                require(extra == TRANSFER_REF and title and outcome and reason and
                        (pages, pdf_pages, key) == ('51–52', '54–55', 'science-2017'), tid)
                refs += ' ' + extra
            require(row['直接登记编号'] == refs and row['查阅条目'] == section and row['条目概述'] == goal, tid)
            require(row['核对结果与限制'] == why, tid)
            for letter, field in [('B', '登记基础题号'), ('T', '登记迁移题号')]:
                q = row[field]
                require(q == match[field] and bool(q) == (letter in scope) and q not in qids, tid)
                if q:
                    require(q == tasks[tid]['基础题' if letter == 'B' else '迁移题'], tid)
                    qids.add(q)
        ref = delta['originals'][source]
        hashes.add(ref['sha256'])
        require(row['原件链接'] == ref['url'] + '#page=' + str(span(pdf).start), tid)
        require(row['印刷页'] == printed and row['PDF页'] == pdf and
                list(span(pdf)) == [p + BOOKS[source][3] for p in span(printed)], tid)
    require(len(qids) == 22 and len(books) == 19, 'Evidence inventory')
    # Undo the six R826/R827 references first. This checks all 1557 prior indices,
    # the unchanged 25 review records and all nine deferrals lacking an original.
    for tid in ADDED_826.keys() | ADDED_827.keys():
        del delta['notes'][tid]
        delta['evidence'][tid][:2] = ['条款表未直接登记该任务或题号', None]
    del delta['originals']['science-2017']
    del delta['originals']['science-2022']
    delta['clauses'] = delta['clauses'][:1557]
    previous = {k: v for k, v in records.items() if k not in revised}
    require(digest(dict(delta, review=previous)) == BASE_825, 'R825 registrations or protected content changed')
    for tid in previous:
        del delta['notes'][tid]
        delta['evidence'][tid][:2] = ['条款表未直接登记该任务或题号', None]
    delta['clauses'] = delta['clauses'][:1536]
    require(digest(delta) == BASE, 'R824 registrations, examples, deferrals or links changed')
    if path is not None:
        # The PDFs and textbook images are external, omitted from the distribution.
        for f in path.rglob('*'):
            if f.is_file() and f.suffix.lower() in ('.pdf', '.jpg', '.jpeg', '.png'):
                hashes.discard(sha256(f.read_bytes()).hexdigest())
        require(not hashes, ('Missing or changed originals', sorted(hashes)))
        print('Local source hashes verified')
    print('R825–R827 verified 37 reviews, 31 mappings, 22 questions, 6 deferrals and the R824/R825 baselines')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Optional local folder of original source files')
    verify(parser.parse_args().sources)
