"""Build a single self-contained printable overview and check practice targets."""
import argparse
from collections import defaultdict
from io import BytesIO
import json
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

from audit import HERE, ROOT, CONTENT, check, load, read, render

DATA = CONTENT / 'essentials'
UI = ROOT / 'ui'
SUBJECTS = {
    '数学':'math', '英语':'english', '科学':'science', '物理':'physics', '化学':'chemistry',
    '生物':'biology', '地理':'geography', '信息科技':'information-technology', '技术与工程':'technology-engineering',
}
LEVELS = ['小学','初中','高中']


def validate(books, links, topics, modes):
    cards, used, pairs = {}, set(), set()
    for subject, items in books.items():
        check(1 <= len({r['group'] for r in items}) <= 7, subject)
        for row in items:
            key = subject + '/' + row['title']
            check(key not in cards and row['band'] in LEVELS and row['group'], key)
            for k, limit in [('title',14), ('rule',88), ('trap',55), ('example',85)]:
                check(0 < len(row[k].strip()) <= limit, (key, k, len(row[k])))
            check(1 <= len(row['topics']) <= 3, key)
            for tid in row['topics']:
                t = topics[tid]
                check(tid not in used and modes.get(tid) == {True,False}, (key,tid))
                check(t['subject'] == subject and t['band'] == row['band'], (key,tid,t['band']))
                used.add(tid)
            cards[key] = row
    graph = defaultdict(list)
    for a,b,why in links:
        check(a != b and a in cards and b in cards and why.strip(), (a,b))
        check((a,b) not in pairs and (b,a) not in pairs, (a,b))
        check(LEVELS.index(cards[a]['band']) <= LEVELS.index(cards[b]['band']), (a,b))
        pairs.add((a,b))
        graph[a].append(b)
    seen = set()

    def visit(key, path):
        check(key not in path, key)
        if key not in seen:
            for next_key in graph[key]:
                visit(next_key, path | {key})
            seen.add(key)
    for key in cards:
        visit(key,set())
    print(len(cards),'concepts,',len(used),'practice targets,',len(pairs),'links,',
          sum(a.split('/')[0] != b.split('/')[0] for a,b in pairs),'cross-subject')
    return cards


def reader(books, links):
    style = (UI / 'style.css').read_text(encoding='utf-8')
    style = style.split('.filters {',1)[0] + style[style.index('/* Knowledge essentials */'):]
    js = (UI / 'essentials.js').read_text(encoding='utf-8')
    brief = {s:[{k:v for k,v in t.items() if k != 'topics'} for t in rows] for s,rows in books.items()}

    def data(values):
        return json.dumps(values,ensure_ascii=False,separators=(',',':')).replace('<', r'\u003c')
    return f"""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Knowhow · 九科知识提要</title><style>{style}</style></head>
<body><main><section id="essentials" aria-label="知识提要"></section>
<noscript>请使用支持 JavaScript 的浏览器打开此文件。</noscript>
</main><script>{js}
mountEssentials({data(brief)},{data(links)});
</script></body></html>
""".encode()


def package(html):
    output = BytesIO()
    with ZipFile(output,'w') as z:
        item = ZipInfo('index.html')
        item.create_system = 3
        item.external_attr = 0o100644 << 16
        z.writestr(item, html, compress_type=ZIP_DEFLATED, compresslevel=9)
    return output.getvalue()


def build():
    topics, _, _, modes = load()
    books = {s:read(DATA / (stem+'.json')) for s,stem in SUBJECTS.items()}
    # Preserve the published R810 ZIP and exercise roster after editorial changes.
    previous = read(HERE / 'previous-cards.json')
    books = {s:[previous.get(s + '/' + t['title'], t) for t in items] for s,items in books.items()}
    links = read(HERE / 'concept-links.json')
    cards = validate(books,links,topics,modes)
    rows = [['学科','学段','主题','概念','题库入口','主年级','学习任务']]
    for key,r in cards.items():
        for tid in r['topics']:
            t = topics[tid]
            rows.append([t['subject'],r['band'],r['group'],r['title'],tid,t['grade'],t['title']])
    return {'Knowhow-R810.zip':package(reader(books,links)), 'practice.csv':render(rows)}


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    args = parser.parse_args()
    for file, data in build().items():
        if args.write:
            (HERE/file).write_bytes(data)
        check((HERE/file).read_bytes() == data, file)
