"""Check the five original scopes, historical attribution and offline package."""
import argparse
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

from check_r829 import KEYS, read
from check_r829_freeze import R829, ROOT, SHADOW, missing_originals, require, rows

HERE = ROOT / 'handoff/R830'
RU = 'ru.pep7a-review-follow-order-of-the-russian-alphabet'
PAGES = {
    'alphabet': {('ru-2011', 15), ('ru-2012', 86), ('ru-2012', 87), ('ru-2012', 267),
                 ('ru-junior', 28)},
    'gear': {('stm-science', 94), ('labs', 15), ('labs', 92), ('tech-2020', 42), ('tech-2025', 30)},
    'hello': {('es-2020', 28), ('es-2020', 32)},
    'objects': {('es-2020', 29), ('es-2020', 77)},
    'doors': {('es-2020', 29), ('es-2020', 77)},
}


def verify_sources(data, folder):
    sources = data['_sources']
    if folder is not None:
        hashes = {sha256(f.read_bytes()).hexdigest() for f in folder.rglob('*.pdf')}
        for key, source in sources.items():
            require(source['sha256'] in hashes, key + ' original missing or modified')
    used = set()
    for tid, item in data['review'].items():
        used.update(item['checks'])
        refs = [data['_checks'][k] for k in item['checks']]
        pages = {(key, pdf) for key, _, pdf, _ in refs}
        require(PAGES[item['slug']] <= pages, tid)
        if tid.startswith('es.'):
            require({('curriculum', 14), ('es-2017', 74), ('es-2020', 73)} <= pages, tid)
        for key, printed, pdf, reason in refs:
            require(printed and pdf > 0 and reason and sources[key]['url'].startswith('https://'), key)
    require(used == data['_checks'].keys(), 'Unused evidence')
    require({v[0] for v in data['_checks'].values()} == sources.keys(), 'Unused source')


def verify(folder):
    data = read('standards/r830')
    scope = set(KEYS) - {SHADOW}
    require(data['review'].keys() == scope, 'Unexpected scope')
    require({v['slug'] for v in data['review'].values()} == PAGES.keys(), 'Exercise links')
    historical = {k: v['historical'] for k, v in data['review'].items() if 'historical' in v}
    require(historical == {RU: 'r830/ru-2011/0'}, 'Historical reference')
    old, = data['ru-2011']
    require(old['topics'] == [RU] and old['grade'] == 7 and old['questions'] == []
            and '2012' in old['edition'] and (old['printed_pages'], old['pdf_pages']) == ('10', '15'),
            'Old edition or question scope changed')
    verify_sources(data, folder)
    archive = HERE / 'Knowhow-R830.zip'
    require((HERE / 'SHA256SUMS.txt').read_text().split() ==
            [sha256(archive.read_bytes()).hexdigest(), archive.name], 'Checksum')
    with ZipFile(R829) as before, ZipFile(archive) as after:
        tables = {'五项复核': 'review', '五项逐题': 'questions', '五项补充原页': 'sources',
                  '旧版目标对照': 'historical'}
        expected = set(before.namelist()) | {'review-r830.html'} | {f'核验/{k}.csv' for k in tables}
        require(set(after.namelist()) == expected and len(after.namelist()) == len(expected), 'ZIP members')
        for name in before.namelist():
            if name not in ('核验/暂缓.csv', 'index.html'):
                require(after.read(name) == before.read(name), name)
        # All three original reader datasets, including English and math, must be byte-identical.
        marker = b'\nmountReviewedConcepts('
        args = before.read('index.html').split(marker)[1].rpartition(b');')[0]
        core, audit = args.rsplit(b', {"_sources":', 1)
        require(after.read('index.html').count(marker + core + b', withRecheck({"_sources":' + audit) == 1,
                'Reader data changed')
        for name, file in {**tables, '暂缓': 'pending'}.items():
            require(after.read(f'核验/{name}.csv') == (HERE / (file+'.csv')).read_bytes(), file)
        require(after.read('review-r830.html') == (HERE / 'review-r830.html').read_bytes(), 'Chapter')
        require(missing_originals(before) == missing_originals(after), 'Nine missing originals')
        held = list(rows(after, '暂缓'))
        require(len(held) == 14 and {r['原任务编号'] for r in held if r['类型'] == '依据不足'} == scope,
                'Current-edition deferrals')
        old_row, = rows(after, '旧版目标对照')
        require(old_row['原任务编号'] == RU and old_row['原题登记数'] == '0', 'Historical CSV')
        decisions = list(rows(after, '五项复核'))
        require(len(decisions) == 5 and {r['原任务编号'] for r in decisions} == scope
                and all(not any(r[k] for k in ('登记编号', '登记基础题号', '登记迁移题号', '登记适用年级'))
                        for r in decisions), 'Unsubstantiated mapping')
        originals = {r['核对题号']: r for r in rows(before, '六项逐题') if r['原任务编号'] in scope}
        pairs = list(rows(after, '五项逐题'))
        require(len(pairs) == len(originals) == 10 and {r['核对题号'] for r in pairs} == originals.keys(),
                'Ten distinct original questions')
        for r in pairs:
            qid = r['核对题号']
            diff = {k for k, value in originals[qid].items() if r[k] != value}
            require(diff <= {'判断依据', '适用范围与限制'} and not r['直接登记编号'], qid)
            require(r['正确选项'] == KEYS[r['原任务编号']][int(r['题型'] == '迁移题')], qid)
        pages = list(rows(after, '五项补充原页'))
        require(Counter(r['原任务编号'] for r in pages) ==
                Counter({k: len(v['checks']) for k, v in data['review'].items()}), 'Evidence rows')
    print('R830 verified 5 tasks, 10 original questions, 1 historical objective,',
          len(pages), 'source rows and', len(before.namelist())-2, 'unchanged files')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--sources', type=Path, help='Optional folder of original PDFs for SHA-256 checks')
    verify(cli.parse_args().sources)
