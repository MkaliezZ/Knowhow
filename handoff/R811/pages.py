"""Rebuild the guide, verify page evidence and export representative exercise pairs."""
import argparse
from collections import Counter, defaultdict
import csv
import hashlib
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R810'
sys.path.insert(0, str(PREVIOUS))
from audit import CORE, CONTENT, check, load, read, render
from build import DATA, UI, SUBJECTS, package, reader, validate

BOOKS = CONTENT / 'textbooks'


def registers():
    pages = {}
    for stem in ('physics', 'chemistry', 'biology', 'geography', 'science', 'it', 'engineering'):
        for suffix in ('', '-senior'):
            path = BOOKS / (stem + suffix + '-pages.json')
            if path.exists():
                pages.update(read(path))
    for block in read(BOOKS / 'core-pages.json').values():
        pages.update(block)
    engineering = {r['reference']:r for r in read(HERE.parent / 'R804/books.json')['pages']}
    return pages, read(BOOKS / 'book-spans.json'), read(BOOKS / 'geography-electives.json'), engineering


def canonical(url):
    if not url:
        return None
    return re.sub(r'^https://cdn\.jsdelivr\.net/gh/TapXWorld/ChinaTextbook@([0-9a-f]{40})/',
                  r'https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/\1/', url)


def check_page(r, topic, registers):
    tid, index = r['topic'], r['index']
    check(0 <= index < len(topic['editions']), tid)
    e = topic['editions'][index]
    check((r['grade'], r['title']) == (topic['grade'], topic['title']), tid)
    check(r['edition'] == e['name'] + ' · ' + e['volume'], tid)
    check(r['kind'] == ('教学指南' if '教学指南' in e['name'] else '学生用书'), tid)
    check(r['book_grade'] == e.get('grade',topic['grade']), tid)
    check(e.get('band',topic['band']) == topic['band'], tid)
    pages, spans, electives, engineering = registers
    ref = e['reference']
    context = engineering.get(ref, {}).get('context', [])
    page = pages.get(ref)
    if page and page.get('printed'):
        scan = page.get('scan') or (ref if '/image/' in ref else None)
        document = canonical(page.get('url'))
        if not scan and r['scan']:
            # A newer platform scan supports the same volume, not the unavailable old PDF.
            check(ref in engineering and '印次' in r['note'], tid)
            uid = document.split('#')[0].split('/')[-1]
            check('/' + uid + '.t/' in r['scan'] and
                  r['scan'].endswith('/image/' + str(page['pdf']) + '.jpg'), tid)
            scan = r['scan']
        check(not r['scan'] or r['scan'] == scan, tid)
        loc = page['printed'], page.get('pdf'), document
    elif str(index) in spans.get(tid, {}):
        record = spans[tid][str(index)]
        printed, pdf = record['pages'][0]
        check(not r['scan'], tid)
        loc = printed, pdf, record['base'] + '#page=' + str(pdf)
    else:
        p = electives[tid][str(index)]['pages'][0]
        check(p['url'] == r['scan'] and r['basis'] == '整页旧证' and r['note'], tid)
        loc = p['printed'], p['pdf'], ref
    check((r['page'], r['pdf'], r['document']) == loc, (tid, loc))
    check(len(context) == len(r.get('context', [])), tid)
    for extra, old in zip(r.get('context', []), context):
        check((extra['page'], extra['pdf']) == (old['printed'], old['pdf']), tid)
        check(extra['scan'] == r['scan'].rsplit('/',1)[0] + '/' + str(extra['pdf']) + '.jpg', tid)
        check(extra['document'] == r['document'].split('#')[0] + '#page=' + str(extra['pdf']), tid)
    return e['diagnostic_questions']


def verify_asset(row, directory, files):
    digest = row['sha256']
    asset = row.get('asset', 'scan')
    check(asset in ('scan','document') and row[asset] and re.fullmatch('[0-9a-f]{64}',digest), row)
    url = row[asset].split('#')[0]
    check(files.setdefault(digest, url) == url, url)
    check(row['page'] > 0, row)
    for link in [row['document'], row['scan']]:
        if link:
            check(link.startswith('https://') and urlsplit(link).hostname, link)
    if row['document']:
        check(row['pdf'] > 0 and urlsplit(row['document']).fragment == 'page=' + str(row['pdf']), row)
    else:
        check(row['pdf'] is None, row)
    if directory:
        with (directory / digest).open('rb') as f:
            check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, url)


def check_cross_links(active, topics, edges):
    expected = {}
    for edge in edges:
        a, b = edge['prerequisite'], edge['unlocks']
        if a in active and b in active and topics[a]['subject'] != topics[b]['subject']:
            check((a,b) not in expected, (a,b))
            expected[a,b] = edge['strength'], edge['reason']
    counts = Counter()
    with (HERE / 'cross-practice.csv').open(encoding='utf-8-sig', newline='') as f:
        for row in csv.DictReader(f):
            key = row['起点'], row['终点']
            check(expected.pop(key, None) == (row['题库强度'],row['现题库说明']), key)
            check(row['复核依据'].endswith('。') and row['原题库说明'].endswith('。'), key)
            check((row['用途']=='必要先修') == (row['题库强度']=='required'), key)
            counts[row['用途']] += 1
    check(not expected, list(expected))
    check(counts == {'必要先修':4, '方法迁移':24, '情境拓展':6}, counts)


def outputs(directory):
    topics, questions, edges, modes = load()
    books = {s:read(DATA / (stem + '.json')) for s,stem in SUBJECTS.items()}
    links = read(DATA / 'relations.json')
    cards = validate(books, links, topics, modes)
    sources = read(BOOKS / 'essential-sources.json')
    expected = {k for k in cards if k.split('/')[0] not in CORE}
    check(sources.keys() == expected, sources.keys() ^ expected)
    old = read(PREVIOUS / 'concept-links.json')
    check([a[:2] for a in old] == [b[:2] for b in links], 'changed endpoints')
    review = [['起点','终点','范围','R810 说明','复核后说明','处理']]
    for (a,b,why), (_,_,before) in zip(links, old):
        check(why.endswith(('。','.')), (a,b,why))
        scope = '同科' if a.split('/')[0] == b.split('/')[0] else '跨科'
        review.append([a,b,scope,before,why,'修订' if before != why else '保留'])

    tables, files, counts = registers(), {}, Counter()
    chosen = defaultdict(dict)
    for qid,(tid,transfer) in questions.items():
        chosen[tid].setdefault(transfer, qid)
    practice = [['学科','学段','概念','题库入口','主年级','学习任务','基础题','迁移题']]
    pages = [['学科','概念','题库入口','教材下标','主年级','教材年级','用途','版本及册次',
              '定位','印刷页','PDF页','书影','整册','页码依据','核对文件','SHA-256','说明']]
    for key, card in cards.items():
        subject, name = key.split('/',1)
        records = sources.get(key, [])
        if subject not in CORE:
            check([r['topic'] for r in records] == card['topics'], key)
        for index, tid in enumerate(card['topics']):
            t = topics[tid]
            if records:
                r = records[index]
                pair = check_page(r,t,tables)
                counts[r['kind']] += 1
                counts[r['basis']] += 1
                counts['异年级'] += int(r['grade'] != r['book_grade'])
                for p in [*r.get('context', []), r]:
                    verify_asset(p,directory,files)
                    pages.append([subject,name,tid,r['index'],r['grade'],r['book_grade'],
                                  r['kind'],r['edition'],p.get('label','登记页'),p['page'],p['pdf'],
                                  p['scan'],p['document'],r['basis'],p.get('asset','scan'),
                                  p['sha256'],r['note']])
            else:
                pair = list(chosen[tid].values())
            check(len(pair) == 2 and {questions[q] for q in pair} == {(tid,True),(tid,False)},tid)
            basic, transfer = sorted(pair, key=lambda q:questions[q][1])
            practice.append([subject,t['band'],name,tid,t['grade'],t['title'],basic,transfer])
    check_cross_links({row[3] for row in practice[1:]},topics,edges)
    check(len({qid for row in practice[1:] for qid in row[-2:]}) == 972,'exercise pairs')
    check((len(cards),len(practice)-1,len(review)-1,len(sources),len(pages)-1) ==
          (215,486,78,140,324), counts)
    print(len(files),'distinct files,',dict(counts))
    print(sum(r[-1]=='修订' for r in review),'revised links')
    html = reader(books,links)
    marker = b'</script></body>'
    check(html.count(marker)==1,'reader template')
    script = (UI / 'essential-pages.js').read_bytes()
    data = json.dumps(sources,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    app = html.replace(marker,script + b'\nmountPageSources(' + data.encode() + b');\n' + marker)
    return {'Knowhow-R811.zip':package(app),'practice.csv':render(practice),
            'pages.csv':render(pages),'relations.csv':render(review)}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources',type=Path,help='directory of originals named by SHA-256')
    args = parser.parse_args()
    for filename,raw in outputs(args.sources).items():
        path = HERE / filename
        if args.write:
            path.write_bytes(raw)
        check(path.read_bytes()==raw,filename)
