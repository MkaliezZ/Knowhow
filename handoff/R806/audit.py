"""Replay the national IT guide pages and the corresponding school courseware.

Use the saved page receipts by default. Local file checks never access the network.
"""
import argparse
import csv
from hashlib import md5, sha256
import json
from pathlib import Path
import posixpath
import re
import unicodedata
from urllib.parse import quote, urlsplit
import xml.etree.ElementTree as ET
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
N = (18,20,30,30,30,34,30,30,30)
CDN = 'https://cdncs.ykt.cbern.com.cn/v0.1/static/edu_product/esp/'
OFFICIAL = 'https://r{}-ndr.ykt.cbern.com.cn/'
RECEIPTS = HERE / 'guides.json'


def read(path):
    return json.loads(path.read_bytes())


def check(ok, key):
    if not ok:
        raise ValueError(str(key))


def checksum(x):
    return bool(re.fullmatch(r'[a-f0-9]{64}', x))


def folios():
    with (HERE.parent / 'R793/folios.csv').open(encoding='utf-8-sig', newline='') as f:
        return {r['平台原图']:r for r in csv.DictReader(f)}


def number(s):
    m = re.match(r'(?:活动|第)\s*([0-9]+)', s)
    if m:
        return int(m[1])
    check(s.startswith('术语'), s)
    return 0


def file(entry, kind):
    result, = [f for f in entry['ti_items'] if f['ti_file_flag'] == kind]
    return result


def manifest(path, b):
    check(sha256(path.read_bytes()).hexdigest() == b['metadata_sha256'], path)
    items = read(path)
    guide, = [r for r in items if r['id'] == b['resource']]
    image = file(guide, 'image')
    prefix = image['ti_storage'].split('}/', 1)[1]
    check(guide['title'] == b['title'] and file(guide,'source')['ti_md5'] == b['listed_md5'], path)
    decks = {}
    for r in items:
        if not any(f['ti_file_flag'] == 'source' and f['ti_format'] == 'pptx' for f in r['ti_items']):
            continue
        i = number(r['title'])
        check(i not in decks, (path,i))
        decks[i] = r
    check(sorted(decks) == list(range(1,N[b['grade']-1]+1)), path)
    return prefix, decks


def normalized(s):
    return ''.join(unicodedata.normalize('NFKC',s).split())


def slide_count(path, heading):
    # Use presentation order. ZIP entries can include slides outside the active show.
    with ZipFile(path) as z:
        check(z.testzip() is None, path)
        base = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
        rels = {r.attrib['Id']:r.attrib['Target']
                for r in ET.fromstring(z.read('ppt/_rels/presentation.xml.rels'))
                if r.attrib['Type'] == base+'/slide'}
        seq = ET.fromstring(z.read('ppt/presentation.xml')).find('{*}sldIdLst')
        slides = [posixpath.normpath(posixpath.join('ppt', rels[s.attrib['{'+base+'}id']])).lstrip('/')
                  for s in seq]
        check(slides and len(set(slides)) == len(slides)
              and all(p.startswith('ppt/slides/') and p in z.namelist() for p in slides), path)
        first = ET.fromstring(z.read(slides[0]))
        text = ''.join(t.text or '' for t in first.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}t'))
        check(normalized(heading) in normalized(text), (path,heading,text[:48]))
        return len(slides)


def verify_deck(folder, key, item, heading):
    src = file(item,'source')
    raw = folder / 'slides' / (key+'.pptx')
    doc = dict(id=item['id'], name=item['title'], identifier=src['ti_md5'], size=src['ti_size'])
    url = quote(src['ti_storages'][0],safe=':/')
    check(url.startswith(CDN) and url.endswith('.pptx') and not urlsplit(url).query, key)
    if raw.is_file():
        data = raw.read_bytes()
        if len(data) == src['ti_size'] and (src['ti_md5'].startswith('-')
                                           or md5(data).hexdigest() == src['ti_md5']):
            listed, = [int(x['value']) for x in file(item,'image')['custom_properties']['requirements']
                       if x['name'] == 'pagesize']
            check(slide_count(raw, heading) == listed, key)
            doc.update(ppt=url, slides=listed, sha256=sha256(data).hexdigest())
    alt = folder / 'slides' / (key+'.pdf')
    if alt.is_file():
        f = file(item,'pdf')
        data = alt.read_bytes()
        if len(data) == f['ti_size'] and md5(data).hexdigest() == f['ti_md5']:
            import pypdfium2 as pdfium
            with pdfium.PdfDocument(data) as pdf:
                n = len(pdf)
                for i in (0, n-1):
                    page = pdf[i]
                    page.render(scale=.12).close()
                    page.close()
            check(n > 0 and ('slides' not in doc or doc['slides'] == n), (key,n))
            address = f['ti_storage'].split('/edu_product/esp/',1)[1]
            doc.update(pdf=CDN+quote(address), pdf_sha256=sha256(data).hexdigest(), slides=n)
    return doc


def title(info,i):
    start = f'活动{i}' if info['grade'] < 3 else f'第{i}课'
    return start+info['headings'][i-1]


def replay(root, book, info):
    n = book['grade']
    base, decks = manifest(root / f'm{n}.json', book)
    check(info['prefix'].endswith('/'+base+'/'), n)
    for j, h in enumerate(info['images'],1):
        p = root/'imgs'/f'{n}-{j:03}.jpg'
        data = p.read_bytes()
        check(data.startswith(b'\xff\xd8') and sha256(data).hexdigest() == h, p)
    for i, d in enumerate(info['decks'],1):
        check(verify_deck(root,f'{n}-{i:02}',decks[i], title(info,i)) == d,(n,i))


def validate(book, info, prior):
    n = book['grade']
    key = info['prefix']
    check(info['grade'] == n and len(info['images']) == book['images']
          and all(checksum(h) for h in info['images']), n)
    check(any(key.startswith(OFFICIAL.format(j)+'edu_product/esp/') for j in (1,2,3))
          and key.endswith('/transcode/image/'),key)
    count = N[n-1]
    check(len(info['starts']) == len(info['headings']) == len(info['decks']) == count
          and all(info['headings']) and info['starts'] == sorted(set(info['starts'])),n)
    check(info['toc'] and info['toc'] == sorted(set(info['toc']))
          and all(1 <= x < len(info['images']) for x in info['toc']),n)
    pages = info['printed']
    check(len(pages) == len(info['images']) and pages[0] is None, n)
    check(info['extra'] == ({'术语':176} if n==9 else {}),n)
    check({i for i,p in enumerate(pages,1) if p is None}
          == {1: {1}, 2: {1,2}, 3: {1,127}, 4: {1,124}}.get(n,{1}),n)
    if n == 6:
        check(pages[6:8] == [6,6] and 7 not in pages, '六年级目录下页重号')
    for j, p in enumerate(pages, 1):
        if p is None or p != j - (2 if n == 2 else 1):
            check(info['exceptions'].get(str(j)) and (p is None or (n,j,p) == (6,8,6)), (n,j,p))
        if p is not None:
            check(isinstance(p,int) and p>0, (n,j,p))
    for i, (start,deck) in enumerate(zip(info['starts'],info['decks'],strict=True),1):
        check(pages.count(start) == 1 and number(deck['name']) == i
              and pages.index(start)+1 > max(info['toc']),(n,i,start))
        check('ppt' in deck and deck['size'] > 0, (n,i))
        check(deck['ppt'].startswith(CDN) and deck['ppt'].endswith('.pptx')
              and checksum(deck['sha256']) and deck['slides'] > 0,(n,i))
        if 'pdf' in deck:
            check(deck['pdf'].startswith(CDN) and deck['pdf'].endswith('.pdf')
                  and checksum(deck['pdf_sha256']) and deck['slides'] > 0,(n,i))
    old = [r for r in prior.values() if r['教材编号'] == book['uid']]
    check(len(old) == book['addresses'], n)
    for r in old:
        j = int(r['平台图号'])
        check(r['平台原图'].split('.cn/')[1] == key.split('.cn/')[1]+str(j)+'.jpg'
              and info['images'][j-1] == r['原图SHA-256']
              and pages[j-1] == int(r['印刷页']), r['平台原图'])


def confirm(folder=None):
    guides = read(RECEIPTS)
    original = read(HERE.parent/'R805/guides.json')
    prior = folios()
    check([info['grade'] for info in guides] == list(range(1,10)), '教材顺序')
    for info,b in zip(guides,original,strict=True):
        validate(b,info,prior)
        if folder:
            replay(folder,b,info)
    return guides


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources',type=Path,help='原始文件所在目录')
    guides = confirm(parser.parse_args().sources)
    decks = [d for g in guides for d in g['decks']]
    print('书影',sum(len(g['printed']) for g in guides),
          '有页码',sum(p is not None for g in guides for p in g['printed']),
          '目录课次',len(decks),'课件',sum('ppt' in d for d in decks),
          '课件 PDF',sum('pdf' in d for d in decks))
