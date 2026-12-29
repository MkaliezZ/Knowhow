"""Resolve each original document, page and active question against its registration."""
from collections import Counter, defaultdict
from pathlib import Path
import argparse
import csv
import hashlib
import json
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
BOOKS = CONTENT / 'textbooks'


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_bytes())


def rows(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))


def collect(originals=None):
    docs = read(HERE / 'documents.json')
    urls = {d['url'] for d in docs.values()}
    require(len(docs) == len(urls) == len({d['sha256'] for d in docs.values()}) == 38, '文件版本')
    for code, doc in docs.items():
        require(doc['url'].startswith('https://') and '#' not in doc['url']
                and re.fullmatch('[0-9a-f]{64}', doc['sha256']), code)
        if originals:
            with (originals / (code+'.pdf')).open('rb') as source:
                require(hashlib.file_digest(source, 'sha256').hexdigest() == doc['sha256'], code)
    leaves = {}
    for r in rows('pages.csv'):
        key, n = r['文件'], int(r['PDF页'])
        p = int(r['印刷页']) if r['印刷页'] else None
        require(1 <= n <= docs[key]['length'] and (p is None or p > 0) and (key,n) not in leaves
                and r['标签'].strip() and r['核对依据'].strip(), (key,n))
        leaves[key,n] = p, r['标签']
    require(len(leaves) == 76 and sum(p is not None for p,_ in leaves.values()) == 48, '印刷页与文件页')
    topics, questions, linked = {}, {}, set()
    for stem in ('geography', 'biology', 'science'):
        pack = read(CONTENT / 'subjects' / (stem+'.json'))
        for t in pack['topics']:
            for i,e in enumerate(t['editions']):
                if e.get('reference','').partition('#')[0] in urls:
                    topics[t['id']] = t
                    linked.add((t['id'], i))
        questions.update((q['id'],q) for q in pack['questions'] if not q.get('preview'))
    old = [read(BOOKS / name) for name in ('book-spans.json','open-readings.json','geography-electives.json')]
    index = defaultdict(dict)
    cited, pairs, totals = set(), set(), Counter()
    for row in rows('entries.csv'):
        tid, i, key = row['知识点编号'], int(row['登记索引']), row['文件']
        require((tid,i) in linked and all(str(i) not in other.get(tid,{}) for other in old), (tid,i))
        linked.remove((tid,i))
        topic = topics[tid]
        entry = topic['editions'][i]
        url = docs[key]['url']
        seq = [int(s) for s in row['文件页序'].split()]
        require(len(seq) == len(set(seq)) and entry['reference'] in {url+'#page='+str(n) for n in seq}, row)
        cited.update((key,n) for n in seq)
        span = dict(subject=topic['subject'], previous=entry, base=url,
                    pages=[[leaves[key,n][0], n] for n in seq], labels=[leaves[key,n][1] for n in seq])
        if row['说明']:
            span['note'] = row['说明']
        index[tid][str(i)] = span
        ids = entry.get('diagnostic_questions', [])
        totals[topic['subject'], bool(ids)] += 1
        if ids:
            require(entry['unit'] and entry['chapter'] and
                    [(questions[q]['topic'],bool(questions[q].get('transfer'))) for q in ids]
                    == [(tid,False), (tid,True)], row)
            pairs.add(tuple(ids))
    require(not linked and cited == leaves.keys(), (linked, cited ^ leaves.keys()))
    require(totals == {('地理',True):54, ('地理',False):23, ('生物',True):31,
                       ('生物',False):14, ('科学',True):2, ('科学',False):2}, totals)
    require(len(index) == 50 and len(pairs) == 60 and len(set().union(*pairs)) == 119, '题号去重')
    return index


def validate(originals=None, write=False):
    index = collect(originals)
    dest = BOOKS/'field-readings.json'
    blob = (json.dumps(index, ensure_ascii=False, indent=2)+'\n').encode()
    if write:
        dest.write_bytes(blob)
    require(dest.read_bytes() == blob, dest)
    return index


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals',type=Path)
    parser.add_argument('--write',action='store_true')
    args = parser.parse_args()
    validate(args.originals,args.write)
    print('38 份文件，48 个实印页和 28 个未印码页。126 处登记，87 处有题，60 组共 119 个不同题号。')
