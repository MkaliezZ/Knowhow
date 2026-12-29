"""Reference-level register of science pages and the other pages named in a lesson."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
from runpy import run_path
from urllib.parse import urlparse

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
COMMON = run_path(str(HERE.parent / 'R805/verify.py'))
read, require, digest, verify_identifier, BASE = (
    COMMON[k] for k in ('read', 'require', 'digest', 'verify_identifier', 'PDF'))
HOSTS = {'jks-ai.bdfz.net','raw.githubusercontent.com','cdn.jsdelivr.net','huggingface.co'}


def code(url):
    return url.rsplit('/',1)[1] if url.startswith(BASE) else sha256(url.encode()).hexdigest()[:16]


def record_url(uid):
    return 'https://s-file-2.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/' + uid + '.json'


def span(location):
    # Only the locator names the assigned pages. Page mentions in teaching notes
    # may describe a different example or a previous lesson.
    label = re.search(r'(印刷|书中页序)第\s*([\d\s、–\-]+)页(?:，另读印刷第([\d\s、–\-]+)页)?', location)
    require(label, location)
    pages = []
    for part in filter(None, label.group(2, 3)):
        for segment in part.split('、'):
            bounds = [int(n) for n in re.split('[-–]', segment)]
            require(len(bounds) == 1 or len(bounds) == 2 and bounds[0] < bounds[1], location)
            pages.extend(range(bounds[0], bounds[-1] + 1))
    require(pages == sorted(set(pages)), location)
    return pages


def register():
    books = {}
    for path in (CONTENT/'curriculum.json', CONTENT/'subjects/science.json'):
        for t in read(path)['topics']:
            if t['subject'] != '科学':
                continue
            for j,e in enumerate(t.get('editions', [])):
                ref = e.get('reference','')
                url, mark, anchor = ref.partition('#page=')
                if not mark or urlparse(url).hostname not in HOSTS or e['name'].startswith(('人教版数学','人教版物理')):
                    continue
                require(anchor.isdigit(), ref)
                uid = code(url)
                book = books.setdefault(uid, dict(url=url, rows=[]))
                require(book['url'] == url, ref)
                pages = span(e['location'])
                book['rows'].append(dict(topic=t['id'], title=t['title'], topic_grade=t['grade'], index=j,
                                         entry=e, leaf=int(anchor), pages=pages))
    for uid, book in books.items():
        # A reference can open in the middle of a list of non-adjacent pages.
        # Start with the registered anchors and validate the folios on the rendered pages.
        candidates = [{r['leaf']-p for p in r['pages']} for r in book['rows']]
        offsets = set.intersection(*candidates)
        if len(offsets) == 1:
            offset = next(iter(offsets))
        else:
            first = {r['leaf']-r['pages'][0] for r in book['rows']}
            require(len(first) == 1, (uid, offsets, first))
            offset = first.pop()
        book['leaves'] = {p+offset:p for p in sorted({p for r in book['rows'] for p in r['pages']})}
        for row in book['rows']:
            require(row['leaf'] in book['leaves'] and book['leaves'][row['leaf']] in row['pages'], row)
    return books


def measure(folder, uid, book, images=None):
    import pypdfium2 as pdfium
    path = folder/'books'/(uid + '.pdf')
    result = dict(url=book['url'], size=path.stat().st_size, sha256=digest(path))
    if len(uid) == 36:
        meta = folder/'records'/(uid+'.json')
        catalog = read(meta)
        files = {item['ti_file_flag']:item for item in catalog['ti_items']}
        source = files['source']
        count = next(t['value'] for t in files['image']['custom_properties']['requirements']
                     if t['name']=='pagesize')
        require(catalog['id'] == uid and result['size'] == int(source['ti_size']), uid)
        result.update(record=record_url(uid), record_sha256=digest(meta), title=catalog['title'],
                      identifier=source['ti_md5'], check=verify_identifier(path,source['ti_md5']))
    else:
        e = book['rows'][0]['entry']
        result.update(title=e['name']+' · '+e['volume'])
    with pdfium.PdfDocument(path) as doc:
        result['length'] = len(doc)
        if len(uid) == 36:
            require(len(doc)==int(count), uid)
        result['pages'] = {}
        for n,p in book['leaves'].items():
            require(1 <= n <= len(doc), (uid,n,p))
            page = doc[n-1]
            try:
                im = page.render(scale=760/page.get_width(), grayscale=True).to_pil().copy()
                if images:
                    images(n,p,im)
                result['pages'][str(n)] = [p,sha256(im.tobytes()).hexdigest()]
            finally:
                page.close()
    return result



def audit(books, proof):
    """Validate every claimed position, including leaves not used as the URL anchor."""
    require(books.keys() == proof.keys() and len(books) == 78, '科学书目与证据不符')
    require(sum(len(b['rows']) for b in books.values()) == 1864, '科学登记数不符')
    notes = read(HERE/'openers.json')
    require(notes.keys() <= books.keys(), '章首页缺少对应教材')
    totals = Counter()
    leaves = {}
    for uid,book in books.items():
        doc = proof[uid]
        require(doc['url'] == book['url'] and uid == code(doc['url']) and doc['title'].strip()
                and doc['size'] > 0 and re.fullmatch('[0-9a-f]{64}', doc['sha256']), uid)
        if len(uid) == 36:
            require(doc['record'] == record_url(uid)
                    and re.fullmatch('[0-9a-f]{64}', doc['record_sha256']), uid)
            mode = doc['check']
            if mode == 'single':
                require(re.fullmatch('[0-9a-f]{32}', doc['identifier']), uid)
            else:
                require(mode in ('parts-8','parts-40','parts-50'), uid)
                size = int(mode.split('-')[1]) * 1024**2
                count = (doc['size'] + size - 1) // size
                require(re.fullmatch(f'[0-9a-f]{{32}}-{count}',doc['identifier']), uid)
            totals[mode] += 1
        else:
            require('record' not in doc and 'identifier' not in doc, uid)
        require(set(doc['pages']) == {str(n) for n in book['leaves']},uid)
        for n,p in book['leaves'].items():
            page, signature = doc['pages'][str(n)]
            require(1 <= n <= doc['length'] and p == page
                    and re.fullmatch('[0-9a-f]{64}', signature), (uid,n))
            key = doc['sha256'], n
            require(leaves.setdefault(key, (p,signature)) == (p,signature), (uid,n))
        for n,note in notes.get(uid,{}).items():
            require(n in doc['pages'] and '未印页码' in note
                    and f'第 {doc["pages"][n][0]} 页' in note, (uid,n))
            for row in book['rows']:
                if doc['pages'][n][0] in row['pages']:
                    require('书中页序第' in row['entry']['location'] and '未印页码' in row['entry']['location'],
                            (uid, n, row['topic']))
    require(sum(totals.values()) == 64 and sum(len(b['leaves']) for b in books.values()) == 1541,
            '平台册数或页数不符')
    require(len({doc['sha256'] for doc in proof.values()}) == 76 and len(leaves) == 1525,
            '同一整册或页的去重结果改变')
    return totals


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources',type=Path,help='包含 books 和 records 的原件目录')
    parser.add_argument('--book',help='仅重放指定文件的原件核验，使用 proof.json 中的完整键名')
    args = parser.parse_args()
    books = register()
    proof = read(HERE/'proof.json')
    totals = audit(books,proof)
    if args.book and (not args.sources or args.book not in books):
        parser.error('--book 要求提供 --sources 和有效的教材编号')
    if args.sources:
        for uid in ([args.book] if args.book else books):
            require(measure(args.sources,uid,books[uid]) == proof[uid],uid)
        print('原件和逐页渲染摘要一致。')
    print(f'科学 78 个地址，去重 76 份 1,525 页。平台文件标识核对 {dict(totals)}')


if __name__ == '__main__':
    main()
