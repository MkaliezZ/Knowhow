"""Check registered scans against their matching platform records and complete volumes."""
import argparse
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/social-pages.json'
SUBJECTS = ('历史', '道德与法治', '思想政治')
PACKS = ('curriculum.json', 'subjects/history.json', 'subjects/civics.json', 'subjects/politics.json')
BASE = 'https://s-file-2.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/'
common = run_path(str(HERE.parent / 'R805/verify.py'))
read, require, digest, scan_file, compare, verify_identifier, PDF = (
    common[k] for k in ('read', 'require', 'digest', 'scan_file', 'compare', 'verify_identifier', 'PDF')
)


def register():
    volumes = {}
    for pack in PACKS:
        for topic in read(CONTENT / pack)['topics']:
            sub = topic['subject']
            if sub not in SUBJECTS:
                continue
            for j, e in enumerate(topic.get('editions', [])):
                ref = e.get('reference', '')
                if '/transcode/image/' not in ref or not e['name'].startswith(('统编', '习近平新时代')):
                    continue
                match = re.fullmatch(r'https://r\d-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets(?:_document)?/'
                                     r'([a-f0-9-]{36})\.t/zh-CN/\d+/transcode/image/(\d+)\.jpg',ref)
                require(match, ref)
                uid, leaf = match.groups()
                m = re.search(r'第\s*(\d+)\s*页|单元首页序(\d+)', e['location'] + ' ' + e['chapter'])
                require(m, (ref, e['location']))
                page = int(m[1] or m[2])
                book = volumes.setdefault(uid, {'subject': sub, 'refs': {}})
                row = book['refs'].setdefault(ref, {'leaf': int(leaf), 'printed': page, 'entries': []})
                require(row['printed'] == page and sub == book['subject'], ref)
                row['entries'].append((topic['id'], topic['title'], topic['grade'], j, e))
    return volumes


def measure(root, uid, book):
    from PIL import Image
    import pypdfium2 as pdfium
    meta = root / 'metadata' / (uid + '.json')
    source = root / 'pdfs' / (uid + '.pdf')
    record = read(meta)
    items = {s['ti_file_flag']: s for s in record['ti_items']}
    original, images = items['source'], items['image']
    length = int(next(f['value'] for f in images['custom_properties']['requirements']
                      if f['name'] == 'pagesize'))
    require(record['id'] == uid and source.stat().st_size == int(original['ti_size']), uid)
    stamp = images['ti_storage'].split('}/')[-1]
    result = dict(title=record['title'], metadata=digest(meta), size=source.stat().st_size,
                  identifier=original['ti_md5'], check=verify_identifier(source, original['ti_md5']),
                  sha256=digest(source), length=length, stamp=stamp, pages={})
    with pdfium.PdfDocument(source) as doc:
        require(len(doc) == length, (uid, len(doc), length))
        for ref, row in sorted(book['refs'].items(), key=lambda x: (x[1]['leaf'], x[0])):
            leaf, printed = row['leaf'], row['printed']
            require(1 <= leaf <= length, ref)
            scan = scan_file(root, uid, ref)
            page = doc[leaf - 1]
            try:
                lines = [s.strip() for s in page.get_textpage().get_text_bounded().splitlines() if s.strip()]
                edge = bool(lines and str(printed) in (lines[0], lines[-1]))
                with Image.open(scan) as im:
                    score = round(compare(im, page), 5)
                result['pages'][ref] = [leaf, printed, digest(scan), edge, score]
            finally:
                page.close()
    return result


def page_index(books, notes):
    result = {}
    for uid, book in books.items():
        for ref, row in book['refs'].items():
            leaf = row['leaf']
            entry = dict(printed=row['printed'], pdf=leaf, url=PDF + uid + f'#page={leaf}')
            if ref in notes:
                require('未印页码' in notes[ref], ref)
                entry['note'] = notes[ref]
            result[ref] = entry
    require(notes.keys() <= result.keys(), '扉页说明未匹配')
    return dict(sorted(result.items()))



def audit(books, proof, index, reviews, amendments):
    require(set(proof) == set(books) and len(books) == 48, '教材编号不符')
    openers = {k: v['note'] for k, v in index.items() if 'note' in v}
    require(len(openers) == 88 and index == page_index(books, openers), '书页索引不符')
    sha = re.compile(r'[0-9a-f]{64}')
    distinct, exceptions, changed = set(), set(), set()
    for uid, book in books.items():
        rec = proof[uid]
        require(rec['pages'].keys() == book['refs'].keys(), uid)
        require(uid + '.t/zh-CN/' in rec['stamp'] and rec['stamp'].endswith('/transcode/image'), uid)
        require(rec['size'] > 0 and rec['length'] > 0 and rec['title']
                and all(sha.fullmatch(rec[k]) for k in ('metadata','sha256')), uid)
        require(re.fullmatch(r'[0-9a-f]{32}(?:-\d+)?', rec['identifier'])
                and rec['check'] in ('single','parts-8','parts-40','parts-50'), uid)
        for ref, (leaf, printed, checksum, edge, score) in rec['pages'].items():
            row = book['refs'][ref]
            require((leaf, printed) == (row['leaf'], row['printed']) and 0 < leaf <= rec['length']
                    and printed > 0 and sha.fullmatch(checksum) and type(edge) is bool
                    and 0 <= score <= 1, ref)
            distinct.add((uid, leaf))
            if rec['stamp'] not in ref:
                changed.add(ref)
                url, code = amendments[ref]
                require(url == '/'.join(ref.split('/')[:3]) + '/' + rec['stamp'] + f'/{leaf}.jpg'
                        and sha.fullmatch(code), ref)
            if score < .90 or ref in changed:
                exceptions.add(ref)
                require(reviews.get(ref, '').strip(), ref)
            for _, _, _, _, e in row['entries']:
                if '单元首页序' in e['location']:
                    require(ref in openers, ref)
    require(set(reviews) == exceptions and set(amendments) == changed and len(changed) == 7, '复核记录不符')
    require(len(distinct) == 2522 and len(index) == 2523, '文件页数或书影数不符')
    print(f'{len(books)} 册，{len(distinct)} 个文件页，{len(openers)} 处未印页码，'
          f'{len(exceptions)} 处另有图面或版本复核记录')


def replay(root, uid, book, rec, amendments):
    measured = measure(root, uid, book)
    for ref, row in measured['pages'].items():
        # Rendering differences between PDFium builds may affect the last decimal places.
        expected = rec['pages'][ref][-1]
        require(abs(row[-1] - expected) < .004, ref)
        row[-1] = expected
        if ref in amendments:
            url, checksum = amendments[ref]
            require(digest(scan_file(root, uid, url)) == checksum, url)
    require(measured == rec, uid)
    print('已复核', uid, rec['title'], flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path)
    parser.add_argument('--book', help='Full platform ID for single-book replay')
    args = parser.parse_args()
    proof = read(HERE/'proof.json')
    amendments = read(HERE/'versions.json')
    books = register()
    audit(books, proof, read(INDEX), read(HERE/'reviews.json'), amendments)
    if args.book and (not args.sources or args.book not in books):
        parser.error('--book 需同时提供 --sources 和清单中的教材编号')
    if args.sources:
        for uid in ([args.book] if args.book else books):
            replay(args.sources, uid, books[uid], proof[uid], amendments)


if __name__ == '__main__':
    main()
