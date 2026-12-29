"""Check the nine R827 decisions, the evidence shown to readers, and the frozen R826 data."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile

from check_r824 import CONTENT, ROOT, require
from check_r825 import digest
from check_r826 import WUSHU, rows

HERE = ROOT / 'handoff/R827'
FOOD = 'science.food-nutrients-and-balanced-meals'
ECLIPSE = 'science.eclipse-sun-earth-moon-alignment'
# Computed from 769b994a after excluding just the nine reviews and their pending reasons.
BASE = 'e108b4a3d86232314853e0afa3f51b22d7479faff6e01d614ae224a1fea71f1f'
NEW = {
    WUSHU: ('B', 'r824/moe-pe-health-2025/2', '73–74', '76–77'),
    ECLIPSE: ('K', 'r824/stm-science/44', '39', '42'),
    FOOD: ('K', 'r824/science-2022/0', '183', '190'),
}


def verify(folder):
    patch = json.loads((CONTENT / 'practice/concept-supplement.json').read_bytes())
    db = json.loads((CONTENT / 'standards/r824.json').read_bytes())
    selected = {t: r for t, r in patch['review'].items() if r.get('last_review') == 827}
    require(len(selected) == 9 and Counter(r['scope'] for r in selected.values()) ==
            {'B': 1, 'K': 2, 'P': 6}, 'Scope')
    with ZipFile(HERE / 'Knowhow-R827.zip') as z:
        html = z.read('index.html')
        require(len(z.namelist()) == 20 and z.testzip() is None and 'R827 · 离线版'.encode() in html
                and (CONTENT / 'practice/concept-supplement.json').read_bytes() in html, 'Reader')
        for name, label in [('review', '九项复核'), ('sources', '补充原页')]:
            require((HERE / (name + '.csv')).read_bytes() == z.read('核验/' + label + '.csv'), label)
        decisions = list(rows(z, '九项复核'))
        pages = list(rows(z, '补充原页'))
        questions = [q for q in rows(z, '逐题定位') if q['原任务编号'] in selected]
        tasks = {t['原编号']: t for t in rows(z, '条目') if t['原编号'] in selected}
    require(len(decisions) == 9 and {r['原任务编号'] for r in decisions} == tasks.keys() == selected.keys(), 'Tasks')
    require(len(questions) == 18 and sum(bool(q['直接登记编号']) for q in questions) == 1, 'Question coverage')
    require(len(pages) == 37 and {r['原任务编号'] for r in pages} == selected.keys(), 'Extra sources')
    hashes = set()
    for row in decisions:
        tid = row['原任务编号']
        task = tasks[tid]
        item = selected[tid]
        require(row['学科'] == task['学科'] and row['学科'] in ('科学', '体育与健康', '俄语', '西班牙语')
                and row['主年级'] == task['主年级'], tid)
        pair = [q for q in questions if q['原任务编号'] == tid]
        require([q['核对题号'] for q in pair] == [task['基础题'], task['迁移题']] and
                [q['判断依据'] for q in pair] == item['judgements'] == [row['基础题核对'], row['迁移题核对']], tid)
        require(not row['登记迁移题号'] and row['登记基础题号'] == (task['基础题'] if tid == WUSHU else ''), tid)
        if tid in NEW:
            require((item['scope'], row['登记编号'], row['印刷页'], row['PDF页']) == NEW[tid], tid)
            _, key, n = row['登记编号'].split('/')
            c = db[key][int(n)]
            require(c['topics'] == [tid] and c['questions'] == ([task['基础题']] if tid == WUSHU else [])
                    and c['reasons'][tid] == row['适用范围与限制'], tid)
            del patch['notes'][tid]
            patch['evidence'][tid][:2] = ['条款表未直接登记该任务或题号', None]
        else:
            require(not row['登记编号'] and patch['pending'].pop(tid) ==
                    dict(category='依据不足', reason=row['适用范围与限制']), tid)
            key = item['comparison'][0]
        src = db['_sources'][key]
        require(row['课标原页'] == src['url'] + '#page=' + row['PDF页'].split('–')[0], tid)
        hashes.add(src['sha256'])
        if 'book' in item:
            hashes.add(item['book'][2])
        checks = [[r['补充原页'], r['原页链接'], r['SHA-256'], r['核对结果']]
                  for r in pages if r['原任务编号'] == tid]
        require(checks == item['checks'] and len({c[1] for c in checks}) == len(checks), tid)
        for name, link, checksum, note in checks:
            require(name and note and urlsplit(link).scheme == 'https' and len(checksum) == 64, link)
            hashes.add(checksum)
        del patch['review'][tid]
    require(any(c[2] == 'e14969abc1bb181dece26a63d2cee7e9493d127cfac6eed4fbbaa2e4c0e62c22'
                and c[1].endswith('/4.jpg') for c in selected[WUSHU]['checks']), 'Teacher edition')
    require(any(c[1].endswith('#page=187') and c[2] == db['_sources']['stm-science']['sha256']
                for c in selected[FOOD]['checks']), 'Revised science grade')
    require(len(patch['clauses']) == 1563 and len(hashes) == 16, 'Inventory')
    patch['clauses'] = patch['clauses'][:1560]
    require(patch['originals'].pop('science-2022')['sha256'] ==
            '630b2fb082aed2f0b6aaff1cd30cdea530c41459ee0ffd5847e3e07b7324546f', '2022 science original')
    require(digest(patch) == BASE, 'R826 baseline or missing-original records changed')
    if folder:
        for path in folder.rglob('*'):
            if path.is_file() and path.suffix.lower() in {'.pdf', '.jpg', '.jpeg', '.png'}:
                hashes.discard(sha256(path.read_bytes()).hexdigest())
        require(not hashes, ('Missing originals', hashes))
        print('Verified all 16 original files')
    print('R827 verified 9 entries, 18 questions, 1 direct question, 2 partial goals and 6 deferrals')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Folder with standards, textbooks and supporting originals')
    verify(parser.parse_args().sources)
