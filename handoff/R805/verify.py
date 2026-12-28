"""Verify the scan and volume register independently of the server.
The default checks use only the repository. --sources replays locally held originals.
"""
import argparse
import csv
from hashlib import file_digest, md5, sha256
import io
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content' / 'textbooks'
LINKS = CONTENT / 'volume-links.json'
BATCHES = {
    'physics': 'R794/', 'geography': 'R796/', 'biology': 'R798/', 'chemistry': 'R795/',
    'physics-senior': 'R799/', 'geography-senior': 'R800/geo-', 'chemistry-senior': 'R800/',
}
BLOCK = 1024 ** 2
PDF = 'https://jks-ai.bdfz.net/pdf/'
compare = run_path(str(HERE.parent / 'R791/verify.py'))['compare']


def require(ok, message):
    if not ok:
        raise ValueError(str(message))


def read(path):
    return json.loads(path.read_bytes())


def table(name):
    with (HERE.parent / name).open(encoding='utf-8-sig', newline='') as src:
        return list(csv.DictReader(src))


def register():
    """Join by the exact URL, including the version stamp. Some old assets share a path prefix."""
    result = {}
    for subject, prefix in BATCHES.items():
        catalog = {r['教材编号']: r for r in table(prefix + 'books.csv')}
        folios = {r['原登记']: r for r in table(prefix + 'folios.csv')}
        for ref, entry in read(CONTENT / (subject + '-pages.json')).items():
            if entry['pdf'] is not None:
                continue
            row = folios[ref]
            uid = row['教材编号']
            book = catalog[uid]
            leaf = int(row['文件页或图号'])
            require(entry['url'] is None and not book['整册地址'] and not row['整册对应页']
                    and entry['printed'] == int(row['书中页'])
                    and 1 <= leaf <= int(book['文件页数']) and ref.endswith(f'/image/{leaf}.jpg'), ref)
            block = result.setdefault(uid, {'subject': subject, 'book': book, 'pages': []})
            require(block['subject'] == subject, uid)
            block['pages'].append(row)
    return result


def scan_file(folder, uid, url):
    return folder / 'scans' / uid / (sha256(url.encode()).hexdigest()[:16] + '.jpg')


def digest(path):
    with path.open('rb') as f:
        return file_digest(f, 'sha256').hexdigest()


def check_book(folder, book):
    uid = book['教材编号']
    path = folder / 'metadata' / (uid + '.json')
    require(digest(path) == book['记录SHA-256'], path)
    data = read(path)
    items = {item['ti_file_flag']: item for item in data['ti_items']}
    source = items['source']
    count = next(field['value'] for field in items['image']['custom_properties']['requirements']
                 if field['name'] == 'pagesize')
    require(data['id'] == uid and data['title'] == book['平台题名']
            and str(source['ti_size']) == book['平台PDF字节']
            and source['ti_md5'] == book['平台文件标识'] and str(count) == book['文件页数'], uid)


def verify_identifier(path, recorded):
    """The publisher stores either a file digest or the identifier of a multipart upload."""
    if recorded.startswith('-'):
        # A leading minus is part of the identifier; do not silently strip it.
        return 'recorded'
    if '-' not in recorded:
        with path.open('rb') as src:
            require(file_digest(src, 'md5').hexdigest() == recorded, path)
        return 'single'
    for mb in (8, 40, 50):
        size = mb * BLOCK
        count = (path.stat().st_size + size - 1) // size
        if count != int(recorded.rsplit('-', 1)[1]):
            continue
        parts = md5()
        with path.open('rb') as src:
            while part := src.read(size):
                parts.update(md5(part).digest())
        if f'{parts.hexdigest()}-{count}' == recorded:
            return f'parts-{mb}'
    raise ValueError(f'整册与平台文件标识不符 {path}')


class SelectedBytes(io.RawIOBase):
    """Replay only the byte ranges used by PDFium. Never substitute zeros for missing data."""
    def __init__(self, folder, uid, length, numbers):
        self.length = length
        path = folder / 'pdfs' / (uid + '.pdf')
        self.blocks = {}
        self.position = 0
        self.missing = set()
        for n in numbers:
            require(0 <= n * BLOCK < length, (uid, n))
            if path.exists():
                require(path.stat().st_size == length, path)
                with path.open('rb') as src:
                    src.seek(n * BLOCK)
                    data = src.read(BLOCK)
            else:
                data = (folder / 'ranges' / uid / str(n)).read_bytes()
            require(len(data) == min(BLOCK, length - n * BLOCK), (uid, n))
            self.blocks[n] = data

    def seek(self, offset, whence=0):
        self.position = (0, self.position, self.length)[whence] + offset
        return self.position

    def tell(self):
        return self.position

    def readinto(self, buf):
        out = memoryview(buf).cast('B')
        done = 0
        while done < len(out):
            n, skip = divmod(self.position, BLOCK)
            # Exceptions crossing a PDFium callback are discarded. Check missing after rendering.
            if n not in self.blocks or self.position >= self.length:
                self.missing.add(n)
                break
            data = self.blocks[n]
            amount = min(len(data) - skip, len(out) - done)
            out[done:done+amount] = data[skip:skip+amount]
            done += amount
            self.position += amount
        return done


def open_source(folder, book, blocks=None):
    uid = book['教材编号']
    size = int(book['平台PDF字节'])
    path = folder / 'pdfs' / (uid + '.pdf')
    if blocks is None:
        require(path.stat().st_size == size, path)
        return path, {'sha256': digest(path), 'identifier': verify_identifier(path, book['平台文件标识'])}
    subset = SelectedBytes(folder, uid, size, blocks)
    return subset, {'blocks': [[n, sha256(data).hexdigest()] for n, data in subset.blocks.items()]}


def measure(folder, item, blocks=None):
    from PIL import Image
    import pypdfium2 as pdfium
    book = item['book']
    uid = book['教材编号']
    check_book(folder, book)
    source, result = open_source(folder, book, blocks)
    observations = []
    with pdfium.PdfDocument(source) as doc:
        require(len(doc) == int(book['文件页数']), uid)
        for row in item['pages']:
            number, printed = int(row['文件页或图号']), int(row['书中页'])
            page = doc[number-1]
            try:
                text = page.get_textpage().get_text_bounded()
                last = [s.strip() for s in text.splitlines() if s.strip()]
                edge = bool(last and str(printed) in (last[0], last[-1]))
                scores = []
                for ref, dig in [('原登记', '原图SHA-256'), ('补充书影', '补图SHA-256')]:
                    if not row[ref]:
                        continue
                    path = scan_file(folder, uid, row[ref])
                    require(digest(path) == row[dig], path)
                    with Image.open(path) as scan:
                        scores.append(round(compare(scan, page), 5))
                observations.append([number, printed, edge, *scores])
            finally:
                page.close()
    if blocks is not None:
        require(not source.missing, (uid, source.missing))
    result['pages'] = observations
    return result


def volume_links(items):
    result = {
        PDF + uid: [[row['原登记'], int(row['书中页']), int(row['文件页或图号'])] for row in item['pages']]
        for uid, item in items.items()
    }
    guides = read(HERE / 'guide-links.json')
    require(not result.keys() & guides.keys(), '信息科技教学指南版本重复')
    result.update(guides)
    return result


def compact(data):
    rows = []
    for url, pointers in sorted(data.items()):
        body = ',\n'.join('    ' + json.dumps(v, ensure_ascii=False) for v in sorted(pointers, key=lambda v: (v[2], v[0])))
        rows.append(f'  "{url}": [\n{body}\n  ]')
    return '{\n' + ',\n'.join(rows) + '\n}\n'


def validate(item, proof):
    book = item['book']
    uid = book['教材编号']
    if 'blocks' in proof:
        blocks = proof['blocks']
        nums = [n for n, key in blocks]
        require(set(proof) == {'blocks', 'pages'} and nums == sorted(set(nums))
                and nums and nums[0] == 0 and nums[-1] == (int(book['平台PDF字节']) - 1) // BLOCK
                and all(re.fullmatch('[a-f0-9]{64}', key) for n, key in blocks), uid)
    else:
        require(set(proof) == {'sha256', 'pages', 'identifier'}
                and re.fullmatch('[a-f0-9]{64}', proof['sha256'])
                and proof['identifier'] in ('recorded', 'single', 'parts-8', 'parts-40', 'parts-50')
                and (proof['identifier'] == 'recorded') == book['平台文件标识'].startswith('-'), uid)
    for r, (number, printed, edge, *scores) in zip(item['pages'], proof['pages'], strict=True):
        require(number == int(r['文件页或图号']) and printed == int(r['书中页']) and isinstance(edge, bool)
                and len(scores) == 1 + bool(r['补充书影']) and all(-1 <= s <= 1 for s in scores),
                (uid, number))


def replay(folder, item, expected):
    blocks = [n for n, key in expected['blocks']] if 'blocks' in expected else None
    result = measure(folder, item, blocks)
    pairs = zip(expected['pages'], result.pop('pages'), strict=True)
    require(result == {k:v for k,v in expected.items() if k != 'pages'}, item['book']['教材编号'])
    for before, current in pairs:
        require(before[:3] == current[:3] and all(abs(a-b) < .003 for a,b in
                zip(before[3:], current[3:], strict=True)), (item['book']['教材编号'], before, current))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='核对本地保存的整册、平台记录、文件区间和书影')
    parser.add_argument('--write', action='store_true', help='从已核书影及指南表重建整册入口')
    parser.add_argument('--book', help='仅复验指定教材编号的本地文件')
    args = parser.parse_args()
    items = register()
    proof = read(HERE / 'proof.json')
    require(set(proof) == set(items), '版本清单不符')
    if args.book:
        require(args.sources and args.book in items, '请同时指定本地文件目录和有效教材编号')
    for uid, item in items.items():
        validate(item, proof[uid])
        if args.sources and (not args.book or args.book == uid):
            replay(args.sources, item, proof[uid])
    links = volume_links(items)
    require(len({row[0] for rows in links.values() for row in rows}) == sum(map(len, links.values())),
            '同一书影存在多个整册入口')
    expected = compact(links)
    if args.write:
        LINKS.write_text(expected, encoding='utf-8', newline='\n')
    require(LINKS.read_text(encoding='utf-8') == expected, '整册索引与来源页不符')
    full = sum('sha256' in entry for entry in proof.values())
    print(f'整册链接 {len(links)} 册，{sum(map(len, links.values()))} 个原图地址。'
          f'四科来源含 {full} 份整册文件与 {len(proof)-full} 份按页读取的记录。')
    if args.sources:
        print('本地原件与书影复验通过', args.book or '全部四科')


if __name__ == '__main__':
    main()
