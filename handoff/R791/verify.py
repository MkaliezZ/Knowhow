"""Verify the scan register and optionally repeat the comparison with the original files."""
import argparse
from collections import defaultdict
import csv
import hashlib
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/science-pages.json'
IMAGE = re.compile(
    r'https://(r[1-3])-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets/'
    r'([a-f0-9-]{36})\.t/zh-CN/(\d+)/transcode/image/(\d+)\.jpg'
)


def table(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def registry():
    books, scans = {}, defaultdict(list)
    data = json.loads((CONTENT / 'subjects/science.json').read_bytes())
    for topic in data['topics']:
        for record in topic['editions']:
            ref = record.get('reference', '')
            match = IMAGE.fullmatch(ref)
            if not match:
                continue
            book = match[2]
            edition = (record['name'], record['volume'], record['grade'])
            books.setdefault(book, set()).add(edition)
            printed = re.search(r'印刷第\s*(\d+)\s*页', record['location'])
            if not printed:
                raise ValueError(f'教材未列印刷页 {ref}')
            scans[ref].append((topic['id'], int(printed[1]), bool(record.get('diagnostic_questions'))))
    return books, scans


def index(books, folios):
    names, records = registry()
    by_id = {b['教材编号']: b for b in books}
    if len(by_id) != len(books) or by_id.keys() != names.keys():
        raise ValueError('教材有重复或遗漏')
    valid = re.compile(r'[0-9a-f]{64}').fullmatch
    for key, book in by_id.items():
        titles = sorted(f'{name} · {volume}' for name, volume, grade in names[key])
        if (book['教材与册次'].split('｜') != titles
                or {int(book['年级'])} != {g for _, _, g in names[key]}
                or book['整册原件'] != 'https://jks-ai.bdfz.net/pdf/' + key
                or not valid(book['整册SHA-256'])):
            raise ValueError(f'版本或校验值不符 {key}')
    pages, seen, unique = {}, {}, defaultdict(set)
    for r in folios:
        ref = r['平台原图']
        if ref in pages or ref not in records:
            raise ValueError(f'原图重复或不在题库中 {ref}')
        _, key, _, image = IMAGE.fullmatch(ref).groups()
        book = by_id[key]
        printed, leaf = int(r['印刷页']), int(r['PDF页'])
        url = book['整册原件'] + f'#page={leaf}'
        score = float(r['整页相关系数'])
        if (key != r['教材编号'] or image != r['平台图号']
                or printed <= 0 or not 1 <= leaf <= int(book['文件页数'])
                or {p for _, p, _ in records[ref]} != {printed}
                or not valid(r['原图SHA-256']) or not r['页码核查']
                or not 0 < score <= 1 or score < .93 and not r['人工复核']
                or url != r['整册对应页'] or int(r['引用数']) != len(records[ref])
                or int(r['有题入口数']) != sum(pair for _, _, pair in records[ref])):
            raise ValueError(f'版本、页码或证据不符 {ref}')
        identity = (r['原图SHA-256'], printed, leaf, score, r['人工复核'], r['页码核查'])
        if seen.setdefault((key, image), identity) != identity:
            raise ValueError(f'同一图号的不同地址内容不一致 {ref}')
        unique[key].add(leaf)
        pages[ref] = dict(printed=printed, pdf=leaf, url=url)
    if pages.keys() != records.keys() or any(len(unique[k]) != int(b['核对页数']) for k, b in by_id.items()):
        raise ValueError('书影或文件页登记不完整')
    return pages


def digest(path):
    with path.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def compare(scan, page):
    """Correlate complete grayscale images. Missing illustration layers need visual review."""
    import numpy as np
    from PIL import Image

    def centered(im):
        gray = im.convert('L').resize((176, 248), Image.Resampling.LANCZOS)
        x = np.asarray(gray, dtype='float32').ravel()
        return x - x.mean()

    render = page.render(scale=630 / page.get_height(), grayscale=True)
    left, right = centered(scan), centered(render.to_pil())
    return float((left * right).mean() / max(float(left.std() * right.std()), .01))


def check_files(folder, books, folios):
    import pypdfium2 as pdf
    from PIL import Image

    sources = defaultdict(list)
    for row in folios:
        sources[row['教材编号']].append(row)
    for book in books:
        uid = book['教材编号']
        source = folder / f'{uid}.pdf'
        if digest(source) != book['整册SHA-256']:
            raise ValueError(f'整册文件不同 {source}')
        with pdf.PdfDocument(source) as doc:
            if len(doc) != int(book['文件页数']):
                raise ValueError(f'页数不同 {source}')
            verified = set()
            for r in sources[uid]:
                host, _, _, n = IMAGE.fullmatch(r['平台原图']).groups()
                photo = folder / f'{uid}-{n}-{host}.jpg'
                if digest(photo) != r['原图SHA-256']:
                    raise ValueError(f'平台书影不同 {photo}')
                if n in verified:
                    continue
                page = doc[int(r['PDF页']) - 1]
                with Image.open(photo) as im:
                    score = compare(im, page)
                if abs(score - float(r['整页相关系数'])) > .01:
                    raise ValueError(f'请检查渲染或页码 {photo}')
                if r['页码核查'].startswith('文本'):
                    w, h = page.get_size()
                    lo, hi = (0, .079) if '下' in r['页码核查'] else (.93, 1)
                    area = page.get_textpage().get_text_bounded(0, h*lo, w, h*hi)
                    if not re.search(r"(?<!\d)" + r['印刷页'] + r"(?!\d)", re.sub(r'\s+', '', area)):
                        raise ValueError(f'无法复核页边印刷页码 {photo}')
                page.close()
                verified.add(n)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='本地授权原件目录，逐文件复查 SHA-256、页码与图文对应')
    parser.add_argument('--write', action='store_true', help='从已核实的清单重新生成应用索引')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    pages = index(books, folios)
    if args.sources:
        check_files(args.sources, books, folios)
    data = (json.dumps(pages, ensure_ascii=False, indent=2, sort_keys=True) + '\n').encode()
    if args.write:
        INDEX.write_bytes(data)
    if INDEX.read_bytes() != data:
        raise ValueError('程序内的科学页码与整册对照表不符')
    print(f"R791 · {len(books)} 册，{sum(int(b['核对页数']) for b in books)} 页，{len(pages)} 个原图链接")


if __name__ == '__main__':
    main()
