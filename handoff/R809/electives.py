"""Link historical elective scans to their exact existing registration and page order."""
import argparse
from collections import Counter, defaultdict
import csv
from hashlib import file_digest
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R789'
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/geography-electives.json'


def read(path):
    return json.loads(path.read_bytes())


def require(test, detail):
    if not test:
        raise ValueError(detail)


def catalog():
    topics, bank = {}, {}
    for stem in ('geography','science'):
        doc = read(CONTENT/'subjects'/(stem+'.json'))
        for t in doc['topics']:
            topics[t['id']] = t
        for q in doc['questions']:
            if not q.get('preview'):
                bank[q['id']] = q
    return topics, bank


def source_pages(books):
    pages = {}
    for b in books:
        for f in b['folios']:
            k = b['book'], f['image']
            file = str(k[1]).zfill(2) if k[0]==7 else str(k[1])
            require(f['url'] == f'https://www.dljs.net/uploads/allimg/rjxx{k[0]}/{file}.jpg', k)
            require(k not in pages and re.fullmatch('[0-9a-f]{64}',f['sha256']), k)
            if f['pdf'] is not None:
                require(1 <= f['pdf'] <= b['leaves'] and f['printed'] and not f['contents_page'], k)
            elif k == (5,63):
                require(f['printed'] == 63 and not f['contents_page'],k)
            else:
                require(k in ((3,66),(3,76)) and f['printed'] is None and f['contents_page']==k[1],k)
            pages[k] = {field:f[field] for field in ('image','url','printed','pdf','contents_page')}
    require(len(pages)==258 and sum(bool(p['pdf']) for p in pages.values())==255,'书影不齐')
    return pages


def verify_sources(root):
    """Recheck the saved scans and attachment pages without needing the full PDFs."""
    books = read(PREVIOUS / 'originals.json')
    require({b['book'] for b in books} == set(range(1, 8)) and len(books) == 7, '册次不齐')
    pages = source_pages(books)
    for book in books:
        catalog_file = root / book['catalog_file']
        with catalog_file.open('rb') as source:
            require(file_digest(source, 'sha256').hexdigest() == book['catalog_sha256'], catalog_file)
        attachment = book['url'].split('&wbfileid=', 1)[1]
        require(('wbfileid=' + attachment).encode() in catalog_file.read_bytes(), book['catalog'])
        for scan in book['folios']:
            path = root / scan['file']
            with path.open('rb') as source:
                require(file_digest(source, 'sha256').hexdigest() == scan['sha256'], path)
    print(f'已核对 {len(books)} 个学校附件页和 {len(pages)} 张书影的 SHA-256。')


def register(topics, bank):
    books = read(PREVIOUS/'originals.json')
    by_book = {b['book']:b for b in books}
    pages = source_pages(books)
    updates = {(r['topic'],r['index']):r for r in read(PREVIOUS/'changes.json')}
    with (PREVIOUS/'readings.csv').open(encoding='utf-8-sig',newline='') as f:
        rows = [r for r in csv.DictReader(f) if r['原书影']]
    index = defaultdict(dict)
    codes, used, counts = {}, set(), Counter()
    for r in rows:
        tid,j = r['知识点编号'],int(r['登记索引'])
        t = topics[tid]
        e = t['editions'][j]
        k,n = int(r['选修册']),int(r['书影编号'])
        book = by_book[k]
        update = updates.pop((tid,j),None)
        if update:
            require(update['current']==e and update['book']==k and update['image']==n,tid)
            prior = update['previous']
        else:
            require((k,n) in ((3,76),(5,63)),tid)
            prior = e
        require(e['grade']==12 and t['grade']==int(r['知识点主年级']) and t['subject']==r['学科']
                and t['title']==r['知识点'] and str(j) not in index[tid],(tid,j))
        if t['subject']=='科学':
            require(r['题组']=='V205' and (k,n)==(1,59),tid)
            scans = [59]
        else:
            require(t['subject']=='地理',tid)
            label = re.search(r'电子书影第([\d、]+)页',prior['location'])
            require(label,prior)
            scans = [int(s) for s in label[1].split('、')]
        require(scans[0]==n and len(set(scans))==len(scans),tid)
        batch = [pages[k,image] for image in scans]
        first = batch[0]
        require(first['url']==r['原书影'] and str(first['printed'] or '')==r['印刷页']
                and str(first['pdf'] or '')==r['PDF 页'], (tid,j))
        url = book['url']+'#page='+str(first['pdf']) if first['pdf'] else first['url']
        require(url==e['reference']==r['配题或阅读原件'] and e['location']==r['定位说明'],(tid,j))
        if update:
            cited = re.findall(r'第(\d+)页（PDF第(\d+)页）',e['location'])
            require(cited==[(str(p['printed']),str(p['pdf'])) for p in batch if p['pdf']], (tid,cited,batch))
            require([int(x) for x in re.findall(r'书影(\d+)（印刷页待核）',e['location'])]
                    == [p['image'] for p in batch if p['contents_page']],tid)
        ids = e.get('diagnostic_questions',[])
        require(len(ids)==(2 if r['题组'] else 0),tid)
        for pos,qid in enumerate(ids):
            q = bank[qid]
            require(q['topic']==tid and bool(q.get('transfer'))==bool(pos),qid)
        used.update((k,image) for image in scans)
        counts[t['subject'],bool(ids)]+=1
        codes[tid,j]=r['题组']
        index[tid][str(j)] = dict(subject=t['subject'],previous=e,book=k,catalog=book['catalog'],pages=batch)
    require(not updates and used==pages.keys() and len(index)==191 and len(rows)==336,
            (len(index),len(rows),pages.keys()-used))
    require(counts=={('地理',True):204,('地理',False):131,('科学',True):1},counts)
    return dict(index), codes


def render(index):
    return '{\n'+',\n'.join('  '+json.dumps(k)+': '+json.dumps(v,ensure_ascii=False,separators=(',',':'))
                            for k,v in sorted(index.items()))+'\n}\n'


def check(write=False):
    topics,bank = catalog()
    index,codes = register(topics,bank)
    result = render(index)
    if write:
        INDEX.write_text(result,encoding='utf-8')
    require(INDEX.read_text(encoding='utf-8')==result,'选修书影索引不符')
    return topics,bank,index,codes


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--sources', type=Path, help='包含 R789 清单所列 geo/ 目录的本地路径')
    args = parser.parse_args()
    if args.sources:
        verify_sources(args.sources)
    _,_,index,codes = check(args.write)
    print(f'核对 {len(index)} 个知识点、{len(codes)} 条登记，含 {sum(map(bool,codes.values()))} 个题组。')
