"""Cross-check the R824 registration table, its original questions and the R823 baseline."""
from collections import Counter
import csv
from hashlib import sha256
from io import TextIOWrapper
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R824'
CONTENT = ROOT / 'content'
BASELINE = 'e2d3005f128e6b0aaad0307df4d933eaa1d99e32b3c4b0cedee16182f5584408'
WEATHER = 'science.climate-weather-and-hazard-defense'
TRANSFER_REF = 'r824/science-2017/1'
REF_COLUMN = '登记文件/来源/从零起条号'
# Task family, minimum/maximum grade, one-based PDF page minus printed page.
BOOKS = {
    'ja-junior': ('ja', 7, 9, 7), 'ja-senior': ('ja', 10, 12, 8),
    'ru-junior': ('ru', 7, 9, 7), 'ru-senior': ('ru', 10, 12, 8),
    'fr-2020': ('fr', 7, 12, 8), 'es-2020': ('es', 7, 12, 9), 'de-2020': ('de', 7, 12, 8),
    'moe-pe-health-2025': ('pe', 1, 9, 3), 'moe-information-technology-2025': ('it', 1, 9, 3),
    'moe-senior-politics-2025': ('politics', 10, 12, 3), 'stm-science': ('science', 1, 9, 3),
    'stm-music': ('arts', 10, 12, 8), 'stm-visual': ('arts', 10, 12, 8),
    'stm-senior': ('arts', 10, 12, 8),
    'science-2017': ('science', 1, 6, 3), 'science-2022': ('science', 1, 9, 7),
}


def require(ok, value):
    if not ok:
        raise AssertionError(value)


def span(value):
    require(re.fullmatch(r'[1-9]\d*(?:–[1-9]\d*)?', value), value)
    ends = list(map(int, value.split('–')))
    require(ends == sorted(set(ends)), value)
    return range(ends[0], ends[-1] + 1)


def read_table(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as stream:
        records = list(csv.DictReader(stream, strict=True))
    rows = {r['原任务编号']: r for r in records}
    require(len(rows) == len(records), name)
    return rows


def main():
    db = json.loads((CONTENT / 'standards/r824.json').read_bytes())
    delta = json.loads((CONTENT / 'practice/concept-supplement.json').read_bytes())
    sources, pending = db.pop('_sources'), db.pop('_pending')
    matches, deferred = read_table('matches.csv'), read_table('pending.csv')
    require(db.keys() == sources.keys() == BOOKS.keys() and sources == delta['originals'], 'Sources')
    require(pending.keys() == deferred.keys() and pending == delta['pending'], 'Deferrals')
    require(matches.keys() == delta['notes'].keys() and matches.keys().isdisjoint(pending), 'Matches')
    require((len(matches), len(pending)) == (651, 15), 'Review scope')
    require(Counter(r['类型'] for r in deferred.values()) == {'缺课标原件': 9, '依据不足': 6}, 'Deferral types')
    require(len(delta['clauses']) == 1563 and
            {k for k, r in delta['review'].items() if 'transfer' in r} == {WEATHER}, 'Split registration')
    require(sources['science-2017']['sha256'] ==
            '4c9ad9c14ac23cc82c57456497c01150f97fdc9f8da142650ab27042f4b48aa1', '2017 original')
    require(sources['science-2022']['sha256'] ==
            '630b2fb082aed2f0b6aaff1cd30cdea530c41459ee0ffd5847e3e07b7324546f', '2022 original')
    for tid, row in deferred.items():
        require(pending[tid] == dict(category=row['类型'], reason=row['暂缓原因']) and
                row['暂缓原因'].strip() and delta['evidence'][tid][1] is None, tid)
    reviewed, cited, pages, modes = set(), set(), set(), Counter()
    primary_refs = set()
    for key, entries in db.items():
        source = sources[key]
        family, low, high, offset = BOOKS[key]
        uri = urlsplit(source['url'])
        require(entries and uri.scheme == 'https' and uri.hostname and not uri.fragment and
                re.fullmatch('[0-9a-f]{64}', source['sha256']) and source['label'], key)
        for n, c in enumerate(entries):
            ref = f'r824/{key}/{n}'
            printed, pdf = span(c['printed_pages']), span(c['pdf_pages'])
            require([p + offset for p in printed] == list(pdf), ref)
            pages.update((key, p) for p in pdf)
            require(c['topics'] and c['topics'] == list(c['reasons']) and
                    c['section'].strip() and c['outcome'].strip(), ref)
            qids = []
            for tid in c['topics']:
                r = matches[tid]
                a, b = r['登记基础题号'], r['登记迁移题号']
                # Only the weather task has two source clauses. The second is stored
                # separately from the stable primary index and must cite only its transfer.
                if ref == TRANSFER_REF:
                    require(tid == WEATHER and c['topics'] == [WEATHER] and a and b and
                            delta['review'][tid]['transfer'] ==
                            [ref, c['section'], c['outcome'], c['reasons'][tid],
                             c['printed_pages'], c['pdf_pages'], key], ref)
                    qids.append(b)
                    continue
                require(tid not in reviewed and tid.startswith(family + '.'), tid)
                reviewed.add(tid)
                primary_refs.add(ref)
                status, i = delta['evidence'][tid][:2]
                require(low <= int(r['主年级']) <= high and i >= 1208, tid)
                require(delta['clauses'][i] == [ref, c['section'], c['outcome']], tid)
                require(delta['notes'][tid] == [c['reasons'][tid], c['printed_pages'], c['pdf_pages'], key], tid)
                refs = ref + ' ' + TRANSFER_REF if tid == WEATHER else ref
                require(r[REF_COLUMN] == refs and r['条目'] == c['section'] and r['要求概述'] == c['outcome']
                        and r['印刷页'] == c['printed_pages'] and r['PDF页'] == c['pdf_pages'], tid)
                require(r['对应理由'].strip() == c['reasons'][tid] and r['原题登记情况'] == status and
                        r['课标原件'] == source['url'] + '#page=' + str(pdf.start), tid)
                modes[bool(a), bool(b)] += 1
                qids.extend(q for q in (a, b) if q and not (tid == WEATHER and q == b))
            require(qids == c['questions'] and not cited.intersection(qids) and len(set(qids)) == len(qids), ref)
            cited.update(qids)
    require(primary_refs == {c[0] for c in delta['clauses'][1208:]} and len(primary_refs) == 355, 'Clause index')
    require(reviewed == matches.keys() and len(cited) == 1044 and len(pages) == 147, 'Coverage')
    require(modes == {(True, True): 443, (True, False): 102, (False, True): 56, (False, False): 50}, modes)
    # Undo only the new references. Every existing index and all practice/graph content
    # must reconstruct the complete pre-update supplement, even outside a Git checkout.
    previous = {k: delta[k] for k in ('cards', 'linked', 'links', 'practice', 'evidence', 'clauses')}
    previous['clauses'] = previous['clauses'][:1208]
    for tid in reviewed:
        previous['evidence'][tid][:2] = ['条款表未直接登记该任务或题号', None]
    restored = json.dumps(previous, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()
    require(sha256(restored).hexdigest() == BASELINE, 'R823 content or index changed')
    with ZipFile(HERE / 'Knowhow-R824.zip') as z:
        require(z.testzip() is None and len(z.namelist()) == 13, 'Package')
        require((CONTENT / 'practice/concept-supplement.json').read_bytes() in z.read('index.html'), 'Reader')
        with TextIOWrapper(z.open('核验/条目.csv'), encoding='utf-8-sig') as stream:
            tasks = {r['原编号']: r for r in csv.DictReader(stream, strict=True)}
        for tid, row in matches.items():
            for field, original in [('登记基础题号', '基础题'), ('登记迁移题号', '迁移题')]:
                require(not row[field] or row[field] == tasks[tid][original], (tid, field))
    print('R824 through R827 verified 666 decisions, 651 tasks, 1044 questions, 15 deferrals, 16 PDFs, 147 pages')


if __name__ == '__main__':
    main()
