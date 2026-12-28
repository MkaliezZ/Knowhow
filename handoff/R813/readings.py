"""Bind checked pages to specific geography and chemistry registrations."""
from collections import Counter, defaultdict
from pathlib import Path
import argparse
import csv
import hashlib
import json
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/open-readings.json'


def read(path):
    return json.loads(path.read_bytes())


def require(test, detail):
    if not test:
        raise ValueError(detail)


def records(name):
    with (HERE / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


# Keys and values below are PDF leaves, explicitly checked against pages.csv.
# Non-contiguous references stay non-contiguous. The original anchor is retained.
READ = {
    'astro': {205:[205,206], 234:[234,235], 135:[135,136,138], 514:[514,515,517],
              527:[527,529,530,531], 573:[573,575,576], 677:[674,677,678],
              748:[747,748,749], 855:[855,857], 873:[873,874,875,876,877],
              908:[907,908], 1022:[1021,1022]},
    'ocean': {329:[329,330], 62:[62,63], 80:[80,81,82], 85:[85], 90:[90,91],
              335:[335,336,337,338], 232:[232,233], 23:[23,24,25], 260:[260,261]},
    'env': {11:[11,16,18,20]}, 'dry': {None:[6,8]}, 'harvey': {726:[726,727]},
    'weather': {1:[1]},
}
PRACTICE = {
    'astro': {206:[205,206], 678:[674,678], 749:[747,748,749], 908:[907,908],
              1022:[1021,1022]},
    'ocean': {330:[329,330], 338:[337,338]}, 'dry': {6:[6,8]},
    'harvey': {727:[726,727]},
}
WEB = {
    '5.02%3A_Calibrating_the_Signal': [4],
    '5.03%3A_Determining_the_Sensitivity': [5,7,8,9],
}


def load():
    topics, pool = {}, {}
    for subject in ('geography','chemistry'):
        d = read(CONTENT / 'subjects' / (subject+'.json'))
        topics.update((t['id'],t) for t in d['topics'])
        pool.update((q['id'],q) for q in d['questions'] if not q.get('preview'))
    return topics, pool


def register(topics, pool, originals=None):
    docs = read(HERE / 'documents.json')
    bases = {b['url']:k for k,b in docs.items()}
    require(len(bases) == len(docs) == 8, 'document count')
    for key, doc in docs.items():
        require(doc['url'].startswith('https://') and '#' not in doc['url']
                and re.fullmatch('[0-9a-f]{64}', doc['sha256']), key)
        if originals:
            with (originals / (key+'.pdf')).open('rb') as stream:
                require(hashlib.file_digest(stream,'sha256').hexdigest() == doc['sha256'], key)
    evidence = {}
    for row in records('pages.csv'):
        k, leaf = row['文件'], int(row['PDF页'])
        p = int(row['印刷页']) if row['印刷页'] else None
        require(0 < leaf <= docs[k]['length'] and row['标签'] and row['适用范围'], row)
        require((k,leaf) not in evidence and ((k=='weather') == (p is None)), row)
        evidence[k,leaf] = (p, row['标签'])
    require(len(evidence) == 76, 'folio coverage')
    sections = {r['链接'] for r in records('sections.csv')}
    existing = read(CONTENT / 'textbooks/book-spans.json')
    spans = defaultdict(dict)
    cited, pairs, counts = set(), set(), Counter()
    for tid, t in topics.items():
        for i, entry in enumerate(t['editions']):
            link = entry.get('reference','')
            base, _, anchor = link.partition('#')
            kind = bases.get(base)
            questions = entry.get('diagnostic_questions', [])
            note = ''
            if kind:
                leaf = int(anchor.removeprefix('page=')) if anchor else None
                if questions:
                    leaves = PRACTICE.get(kind, {}).get(leaf, [leaf])
                else:
                    leaves = READ[kind][leaf]
                    if kind == 'astro' and leaf == 234 and tid.startswith('geography.solar-system-bodies-'):
                        leaves = [234,239,243,244]
                require(leaf in leaves or kind == 'dry' and not anchor, (tid,i))
                if kind == 'astro' and not questions:
                    require(entry['reader'] in sections, (tid,i))
                if kind == 'weather':
                    note = '会议摘要只有一个文件页，原件未印页码。'
            elif (base.startswith('https://chem.libretexts.org/') and
                  entry['volume'] == 'Analytical Chemistry 2.1' and base.split('/')[-1] in WEB):
                require(not questions, (tid,i))
                kind, leaves = 'ch5', WEB[base.split('/')[-1]]
                note = '同作者分章 PDF 对读。以下页码属于 PDF，网页原文的章节和图号另编。'
            else:
                continue
            require(str(i) not in existing.get(tid, {}) and len(set(leaves)) == len(leaves), (tid,i))
            row = dict(subject=t['subject'], previous=entry, base=docs[kind]['url'],
                       pages=[[evidence[kind,n][0],n] for n in leaves],
                       labels=[evidence[kind,n][1] for n in leaves])
            if note:
                row['note'] = note
            spans[tid][str(i)] = row
            cited.update((kind,n) for n in leaves)
            if questions:
                require(len(questions) == 2 and entry.get('grade',t['grade']) == 12 and
                        entry.get('unit') and entry.get('chapter'), (tid,i))
                for pos, qid in enumerate(questions):
                    q = pool[qid]
                    require(q['topic'] == tid and bool(q.get('transfer')) == bool(pos), qid)
                pairs.add(tuple(questions))
            counts[t['subject'],bool(questions)] += 1
    require(cited == evidence.keys(), set(evidence) - cited)
    require(counts == {('地理',True):52, ('地理',False):24, ('化学',True):8, ('化学',False):4}, counts)
    require(len(spans)==26 and len(pairs)==31 and len(set().union(*pairs))==62, 'task counts')
    return spans


def check_index(data, write=False):
    raw = (json.dumps(data, ensure_ascii=False, indent=2)+'\n').encode()
    if write:
        INDEX.write_bytes(raw)
    require(INDEX.read_bytes()==raw, 'open-readings.json')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    args = parser.parse_args()
    result = register(*load(), args.originals)
    check_index(result, args.write)
    print('8 files, 75 numbered pages + 1 unnumbered abstract, 26 topics, 60 paired + 28 reading entries')
