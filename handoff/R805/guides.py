"""Check the nine IT guide manifests, exact-edition links and separate comparison links."""
import argparse
import csv
from hashlib import md5, sha256
import json
from pathlib import Path
import re
from runpy import run_path
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
PRIOR = HERE.parent / 'R793'
MIRROR = 'https://jks-ai.bdfz.net/pdf/'
PUBLIC = 'https://r1-ndr.ykt.cbern.com.cn'
KINDS = ('同版', '另版对读', '仅书影')


def read(path):
    return json.loads(path.read_bytes())


def table(name):
    with (PRIOR / name).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def require(ok, context):
    if not ok:
        raise ValueError(str(context))


def check_manifest(folder, book, urls):
    g = book['grade']
    path = folder / f'm{g}.json'
    require(sha256(path.read_bytes()).hexdigest() == book['metadata_sha256'], path)
    row, = [r for r in read(path) if r['title'] == book['title']]
    files = {f['ti_file_flag']: f for f in row['ti_items']}
    source, image = files['source'], files['image']
    leaves, = [int(t['value']) for t in image['custom_properties']['requirements']
               if t['name'] == 'pagesize']
    suffix = image['ti_storage'].split('}/', 1)[1] + '/'
    require(row['id'] == book['resource'] and leaves == book['images']
            and row['update_time'] == book['updated']
            and all(url.split('.cn/', 1)[1].startswith(suffix) for url in urls)
            and source['ti_format'] == 'pdf' and source['ti_size'] == book['listed_bytes']
            and source['ti_md5'] == book['listed_md5'], path)
    if book['kind'] == KINDS[0]:
        public = PUBLIC + quote(source['ti_storage'].split('}', 1)[1])
        require(public == book['url'], public)


def replay(folder, book, ordered, urls):
    """Use one copy of each R793 image, regardless of the number of CDN aliases."""
    from PIL import Image
    import pypdfium2 as pdf

    g = book['grade']
    check_manifest(folder, book, urls)
    if 'blank_last_scan' in book:
        last = folder / 'photos' / f"{g}-{book['images']}.jpg"
        require(sha256(last.read_bytes()).hexdigest() == book['blank_last_scan']['sha256'], last)
        with Image.open(last) as image:
            require(image.convert('L').getextrema() == (255, 255), last)
    photos = {}
    for n, row in ordered.items():
        photo = folder / 'photos' / f'{g}-{n}.jpg'
        require(sha256(photo.read_bytes()).hexdigest() == row['原图SHA-256'], photo)
        photos[n] = photo
    if not book['url']:
        return
    compare = run_path(str(HERE.parent / 'R791/verify.py'))['compare']
    path = folder / book['file']
    raw = path.read_bytes()
    require(len(raw) == book['bytes'] and sha256(raw).hexdigest() == book['sha256'], path)
    require((md5(raw).hexdigest() == book['listed_md5']) == (book['kind'] == KINDS[0]), path)
    with pdf.PdfDocument(path) as doc:
        require(len(doc) == book['pages'], path)
        for key, score in book['scores'].items():
            n = int(key)
            leaf = doc[n - 1]
            w, h = leaf.get_size()
            text = leaf.get_textpage()
            try:
                edge = text.get_text_bounded(left=w * .86, right=w, bottom=0, top=h * .145)
                require(ordered[n]['印刷页'] in re.findall(r'[0-9]+', edge), (path, n, edge))
                with Image.open(photos[n]) as photo:
                    require(abs(compare(photo, leaf) - score) < .012, photos[n])
            finally:
                text.close()
                leaf.close()


def verify(folder=None):
    catalog = read(HERE.parents[1] / 'content/textbooks/it-pages.json')
    pending = {k: v['printed'] for k, v in catalog.items()
               if v['pdf'] is None and v['url'] is None}
    require(len(pending) == 512, '既有书影登记数量')
    prior = {int(b['年级']): b for b in table('books.csv')
             if b['教材'] == '义务教育信息科技教学指南（国家平台）'}
    folios = table('folios.csv')
    books = read(HERE / 'guides.json')
    require([b['grade'] for b in books] == sorted(prior) == list(range(1, 10)), '指南册次')
    exact, parallel = {}, {}
    count = 0
    for b in books:
        g = b['grade']
        old = prior[g]
        kind = KINDS[0 if g <= 2 else 1 if g <= 8 else 2]
        require(b['kind'] == kind and b['uid'] == old['教材编号']
                and b['title'] == old['平台题名'] and b['metadata'] == old['原件']
                and b['metadata_sha256'] == old['原件SHA-256']
                and b['images'] == int(old['原件页数'])
                and re.fullmatch('[a-f0-9]{32}', b['listed_md5']), g)
        rows = [r for r in folios if r['教材编号'] == b['uid']]
        ordered = {}
        urls = []
        for row in rows:
            ref = row['平台原图']
            n = int(row['平台图号'])
            urls.append(ref)
            original = ordered.setdefault(n, row)
            require(pending.pop(ref, None) == int(row['印刷页'])
                    and ref.endswith(f'/image/{n}.jpg') and b['uid'] in ref
                    and not row['PDF页'] and not row['整册对应页']
                    and original['原图SHA-256'] == row['原图SHA-256']
                    and original['印刷页'] == row['印刷页'], ref)
        require(len(rows) == b['addresses'] and len(ordered) == int(old['核对图数']), g)
        count += len(ordered)
        require(('blank_last_scan' in b) == (g in (3, 4)), b['title'])
        if g in (3, 4):
            blank = b['blank_last_scan']
            require(blank['url'] == urls[0].rsplit('/', 1)[0] + f"/{b['images']}.jpg"
                    and re.fullmatch('[a-f0-9]{64}', blank['sha256'])
                    and b['pages'] + 1 == b['images'], b['title'])
        if kind == KINDS[2]:
            require(b['url'] is None and b['pages'] is None and not b['scores'], g)
        else:
            require(b['pages'] == (87, 81, 126, 123, 171, 131, 146, 155)[g-1]
                    and b['file'] == (f'o{g}.pdf' if g <= 2 else f'{g}.pdf')
                    and re.fullmatch('[a-f0-9]{64}', b['sha256'])
                    and set(b['scores']) == {str(n) for n in ordered if n <= b['pages']}
                    and all(-1 <= score <= 1 for score in b['scores'].values()), g)
            if kind == KINDS[0]:
                require(b['url'].startswith(PUBLIC + '/edu_product/esp/assets/' + b['resource'] + '.pkg/')
                        and b['url'].endswith('.pdf') and b['resource'] == b['uid']
                        and b['listed_bytes'] == b['bytes'] and b['pages'] == b['images']
                        and min(b['scores'].values()) >= .93 and not b['excluded'], g)
            else:
                require(b['url'] == MIRROR + b['resource'] and b['bytes'] != b['listed_bytes'], g)
            for k, score in b['scores'].items():
                require(score >= .90 or b['review'].get(k) or b['excluded'].get(k), (g, k))
            require(set(b['excluded']) <= set(b['scores']) and set(b['review']) <= set(b['scores']), g)
            links = exact if kind == KINDS[0] else parallel
            links[b['url']] = sorted([[r['平台原图'], int(r['印刷页']), int(r['平台图号'])]
                                      for r in rows if r['平台图号'] in b['scores']
                                      and r['平台图号'] not in b['excluded']], key=lambda x: x[2])
        if folder:
            replay(folder / 'guides', b, ordered, urls)
    require(not pending and count == 479 and sum(b['addresses'] for b in books) == 512, '遗漏原登记')
    require(read(HERE / 'guide-links.json') == exact
            and sum(map(len, exact.values())) == 26, '同版链接')
    require(read(HERE / 'parallel-guides.json') == parallel
            and sum(map(len, parallel.values())) == 390, '另版对读链接')
    return exact, parallel


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--sources', type=Path, help='含 guides 子目录的本地证据根目录')
    args = parser.parse_args()
    for kind, mapping in zip(KINDS, verify(args.sources)):
        print(kind, len(mapping), '册', sum(map(len, mapping.values())), '地址',
              sum(len({t[2] for t in rows}) for rows in mapping.values()), '页')
