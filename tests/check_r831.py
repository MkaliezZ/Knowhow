"""Check the R831 cards, complete three-subject index, original sources and frozen data."""
from argparse import ArgumentParser
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZipFile
from check_r829_freeze import ROOT, require, rows

HERE = ROOT / 'handoff/R831'
SUBJECTS = {'physics':'物理', 'chemistry':'化学', 'biology':'生物'}


def read(name):
    return json.loads((ROOT / 'content' / (name + '.json')).read_bytes())


def table(name):
    with (HERE / (name + '.csv')).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f, strict=True))


def verify(sources):
    standards = json.loads((HERE/'standards.json').read_bytes())
    extra = json.loads((HERE/'cards.json').read_bytes())
    topics, questions, clauses = {}, {}, {}
    main = read('curriculum')
    for key, subject in SUBJECTS.items():
        for db in (main, read('subjects/'+key)):
            topics.update({t['id']:t for t in db['topics'] if t['subject'] == subject})
            questions.update({q['id']:q for q in db['questions'] if q['topic'] in topics and not q.get('preview')})
        for code, group in read('standards/'+key).items():
            clauses.update({f'{key}/{code}/{n}':v for n,v in enumerate(group)})
    require(len(topics) == 6216 and standards['tasks'] == {k:[t['grade'], t['title']] for k,t in topics.items()},
            'Missing or mislabelled original task')
    entries = standards['entries']
    require(len(entries) == 983 and {e['ref'] for e in entries} == clauses.keys(), 'Coverage')
    used = set()

    def pair(tid, ids, ref):
        c = clauses[ref]
        require(tid in c['topics'] and len(ids) == 2 and set(ids) <= set(c['questions']), ref)
        for i, key in enumerate(ids):
            q = questions[key]
            require(q['topic'] == tid and bool(q.get('transfer')) == bool(i), key)

    for item in entries:
        ref = item['ref']
        c = clauses[ref]
        require(item['section'] == c['section'] and item['outcome'] == c['outcome']
                and item['tasks'] == c['topics'], ref)
        used.update(c['topics'])
        ids = [q['id'] for q in item['pair']]
        pair(item['task'], ids, ref)
        for q in item['pair']:
            actual = questions[q['id']]
            require(q['prompt'] == actual['prompt'] and q['feedback'] == actual['feedback']
                    and q.get('options') == actual.get('options'), q['id'])
            if actual['type'] == 'choice':
                require(q['answer'].split(' · ',1)[1] == q['options'][actual['correct']], q['id'])
        docs = [e for e in topics[item['task']]['editions'] if e.get('reference') == item['book'][1]]
        require(docs and any((set(ids) <= set(e.get('diagnostic_questions',[]))) ==
                             (item['book'][3] == '原资料登记含两题') for e in docs), ref)
        require([int(url.split('#page=')[1]) for url in item['urls']] == [n+3 for n in item['pages']], ref)
    require(used == topics.keys(), 'Unindexed tasks')
    require(sum(e['book'][3] == '原资料登记含两题' for e in entries) == 941, 'Evidence scope')

    selected = table('cards')
    ids = set(extra['lessons'])
    require(len(ids) == 78 and ids == {r['原任务编号'] for r in selected}, 'Card inventory')
    require(Counter(r['学科'] for r in selected) == {s:26 for s in SUBJECTS.values()}, 'Subject totals')
    require(len({q['id'] for l in extra['lessons'].values() for q in l['pair']}) == 156, 'Duplicate questions')
    for row in selected:
        tid = row['原任务编号']
        t = topics[tid]
        qids = [row['基础题'], row['迁移题']]
        pair(tid, qids, row['登记文件/来源/从零起条号'])
        require(any(e.get('reference') == row['教材原页'] and e.get('grade', t['grade']) == t['grade']
                    and set(qids) <= set(e.get('diagnostic_questions', [])) for e in t['editions']), tid)
        require([q['id'] for q in extra['lessons'][tid]['pair']] == qids, tid)
    require(len(extra['links']) == 78, 'Recommended links')
    books, originals, review = table('books'), table('originals'), table('recheck')
    require(len(books) == 80 and len(originals) == 6 and
            {r['任务编号'] for r in books if r['用途'] == '原题依据'} == ids, 'Evidence inventory')
    if sources:
        hashes = {sha256(f.read_bytes()).hexdigest() for f in sources.rglob('*')
                  if f.suffix.lower() in {'.pdf', '.jpg', '.jpeg'} and f.is_file()}
        for r in books + originals + review:
            require(r['SHA-256'] in hashes, r['SHA-256'])
    archive = HERE / 'Knowhow-R831.zip'
    require((HERE/'SHA256SUMS.txt').read_text().split() ==
            [sha256(archive.read_bytes()).hexdigest(), archive.name], 'Checksum')
    with ZipFile(HERE.parent/'R830/Knowhow-R830.zip') as old, ZipFile(archive) as new:
        for name in old.namelist():
            if name not in ['index.html', '核验/分科.csv', '核验/条目.csv', '核验/关联.csv', '核验/推荐关联.csv']:
                require(old.read(name) == new.read(name), name)
        args = old.read('index.html').split(b'\nmountReviewedConcepts(')[1]
        require(new.read('index.html').endswith(args), 'Changed existing reader datasets')
        pending = {r['原任务编号'] for r in rows(old,'暂缓') if r['类型'] == '依据不足'}
        require(len(pending) == 5 and pending == {r['原任务编号'] for r in review}, 'Review scope')
        for name in ['条目','关联','分科']:
            for a,b in zip(rows(old,name),rows(new,name),strict=True):
                if a == b:
                    continue
                if name == '分科':
                    require(a['学科'] in SUBJECTS.values(), 'Protected subject')
                elif name == '条目':
                    require(a['原编号'] in ids and a['原编号'] == b['原编号'], a['原编号'])
                else:
                    x,y = a['起点'],a['终点']
                    require((x in ids or y in ids) and not any(k.startswith(('english.', 'math.')) for k in (x,y))
                            and [x,y,a['原强度']] == [b['起点'],b['终点'],b['原强度']], (x,y))
        before, after = list(rows(old,'推荐关联')), list(rows(new,'推荐关联'))
        require(after[:len(before)] == before and len(after) == len(before)+78, 'Existing links')
        require(max(Counter(x[k] for x in after for k in ('起点','终点')).values()) <= 4, 'Too many links')
    print('R831 verified 78 cards, 156 questions, 983 entries, 6216 tasks and protected material')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Folder containing the original PDFs and page images')
    verify(parser.parse_args().sources)
