"""Check the twenty pending PEP placements offline, keeping example pages separate."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
HANDOFF = HERE.parent
CONTENT = HANDOFF.parent / 'content'
CATALOG = 'https://www.yeyulingfeng.com/a/1496274.html'
PROJECT = CONTENT / 'textbooks/english-primary-pep-grade6-lower-project.json'
BLOB = 'https://github.com/MkaliezZ/Knowhow/blob/'
ROOT = BLOB + 'a02ec4e9ce1da43a1dbf265fe5a45151ddada789/content/'
PILOT = BLOB + '89e5c46b00d57b5395dfde7b173b50d084398b69/content/textbooks/' + PROJECT.name
# Printed examples only. The two questions are existing teacher exercises, not transcriptions.
EXAMPLES = {
    'V226': ([4, 5, 6], 'pep6-lower-happy-together-project-profile-listen'),
    'V227': ([5], 'supplement-386-03'),
    'V235': ([6], 'pep6-lower-happy-together-project-poster-talk'),
    'V238': ([4], 'supplement-386-12'),
}


def require(ok, detail):
    if not ok:
        raise ValueError('R814 英语核对失败 · ' + detail)


def table(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def read(path):
    return json.loads(path.read_bytes())


def check_sources(sources, folder):
    for page in range(2, 8):
        key = f'B{page}'
        record = sources[key]
        require(record['printed'] == page and re.fullmatch('[0-9a-f]{64}', record['sha256']), key)
        if folder is not None:
            require(sha256((folder / f'{key}.webp').read_bytes()).hexdigest() == record['sha256'], key)


def check_example(row, sources, pairs):
    code = row['组号']
    pages, stem = EXAMPLES.get(code, ([], ''))
    require(row['对读页'] == '、'.join(map(str, pages)), code + ' 对读页')
    require(row['对读书影'].split() == [sources[f'B{p}']['url'] for p in pages], code + ' 书影')
    require(bool(row['可示范的步骤'].strip()) == bool(pages) and row['证据限度'].strip(), code + ' 限度')
    pair = [row['对读基础题'], row['对读迁移题']]
    if not pages:
        require(pair == ['', ''], code + ' 无对读题')
        return
    expected = [row['知识点编号'] + '.' + stem + '-' + kind for kind in ('basic', 'transfer')]
    require(pair == expected and tuple(pair) in pairs, code + ' 对读题')


def check(folder=None):
    rows = table(HERE / 'english.csv')
    original = [r for r in table(HANDOFF / 'R754/priority.csv') if r['学科'] == '英语']
    review = read(HANDOFF / 'R710/pep-review.json')
    sample = read(HANDOFF / 'R749/priority.json')
    snapshot = [r for r in sample['items'] if r['subject'] == '英语']
    cards = read(CONTENT / 'practice/english-six-lower-activities.json')
    require(all(len(records) == 20 for records in (rows, original, review, snapshot, cards)), '清单数量')
    require(len({r['知识点编号'] for r in rows}) == 20, '重复知识点')
    check_sources(sample['sources'], folder)
    project = read(PROJECT)
    require(project['reference_type'] == 'publisher_pilot', '试教来源')
    books = [read(CONTENT / path) for path in ('curriculum.json', 'subjects/english-primary.json')]
    topics = {t['id']: t for book in books for t in book['topics']}
    bank = {q['id']: q for book in books for q in book['questions'] if not q.get('preview')}
    used = set()
    for n, (row, old, audit, snap, card) in enumerate(zip(rows, original, review, snapshot, cards), 1):
        key, code, task = row['知识点编号'], f'V{223+n}', f'EN6B-{n:02d}'
        require(row['组号'] == old['组号'] == snap['id'] == code, code)
        require(key == old['知识点编号'] == snap['topic'] == audit['topic'] == card['topic'], code + ' 知识点')
        require(row['原创卡'] == old['活动'] == audit['id'] == snap['activity'] == task, code + ' 原创卡')
        require(all(card[k].strip() for k in ('material', 'prompt', 'model', 'rubric')), task)
        require(old['原登记'] == sample['sources']['S0']['url'] and audit['activity_grade'] == 6, task)
        require(row['整项状态'] == '待核' and row['整项印刷页'] == old['已核印刷页'] == ''
                and audit['book_printed'] is None and snap['printed'] is None, code + ' 整项原页')
        topic = topics[key]
        require(row['知识点'] == topic['title'] == audit['title'] and topic['subject'] == '英语', code)
        require(int(row['主年级']) == topic['grade'] == snap['topic_grade'], code + ' 主年级')
        require(old['版本'] == project['edition'] and old['册次'] == project['volume'], code + ' 版本')
        entries = [e for e in topic['editions'] if e['name'] == old['版本'] and e['volume'] == old['册次']]
        require(len(entries) == audit['existing_registrations'] and all(e['grade'] == 6 for e in entries), code)
        catalog = [e for e in entries if e.get('reference') == CATALOG]
        pilot = [e for e in entries if e.get('reference') == project['reference']]
        lessons = [lesson for lesson in project['lessons'] if lesson['topic'] == key]
        require([e['diagnostic_questions'] for e in pilot] == [l['questions'] for l in lessons], code + ' 试教题')
        links = row['试教项目登记'].split()
        require(len(links) == len(pilot) and all(url.startswith(PILOT+'#L') for url in links), code + ' 试教记录')
        origin = row['初始目录登记']
        if catalog:
            entry = catalog[0]
            loc = entry['location']
            if code == 'V238':
                require('p.26 不作印刷页证据' in loc, code + ' 目录起页')
                loc = entry['unit'] + ' · p.26 · 主题应用'
            require(len(catalog) == 1 and row['初始目录定位'] == loc, code + ' 目录')
            path = 'curriculum.json' if code == 'V238' else 'subjects/english.json'
            require(origin.startswith(ROOT+path+'#L'), code + ' 初始登记')
        else:
            require(not origin and not row['初始目录定位'] and pilot, code + ' 仅试教')
        group = ('目录与试教' if pilot and catalog else '试教配套' if pilot else
                 '开篇可见' if catalog[0]['unit'] == 'Unit 1 Happy together' else '仅目录')
        require(row['原依据'] == group, code + ' 分组')

        # V238 uses the same pair twice. V226 has separate reading and listening pairs.
        pairs = {tuple(e['diagnostic_questions']) for e in entries if e.get('diagnostic_questions')}
        require(pairs == set(map(tuple, audit['existing_pairs'])) and tuple(snap['questions']) in pairs, code + ' 题组')
        for pair in pairs:
            require(len(pair) == 2, code)
            for i, qid in enumerate(pair):
                q = bank[qid]
                require(q['topic'] == key and bool(q.get('transfer')) == bool(i) and qid not in used, qid)
                used.add(qid)
        check_example(row, sample['sources'], pairs)
    require(len(used) == 42, '去重题数')
    require(Counter(r['原依据'] for r in rows) == {'仅目录': 11, '试教配套': 6, '目录与试教': 1, '开篇可见': 2}, '分组数量')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='本地 B2.webp 至 B7.webp 所在目录')
    args = parser.parse_args()
    check(args.originals)
    print('英语 20 项、20 张原创卡、21 组 42 题核对通过。4 项可作分步示例，20 项整项原页均待核。')
    if args.originals is not None:
        print('第 2–7 页六张书影的 SHA-256 与 R749 相符。')
