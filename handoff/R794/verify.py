"""Validate junior physics sources, rebuild the reader index and optionally replay originals."""
import argparse
from collections import defaultdict
import hashlib
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/physics-pages.json'
SCIENCE = run_path(str(HERE.parent / 'R791/verify.py'))
table, digest = SCIENCE['table'], SCIENCE['digest']
IMAGE = re.compile(
    r'https://(r[1-3])-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets/'
    r'([a-f0-9-]{36}|assets_document)\.t/zh-CN/(\d+)/transcode/image/(\d+)\.jpg'
)
PDF = 'https://jks-ai.bdfz.net/pdf/'
HISTORY = 'https://huggingface.co/datasets/RainPPR/china-textbook/resolve/'
VALID = re.compile(r'[0-9a-f]{64}').fullmatch
ADJACENT = ('相邻页', '目录与邻页')


def registry():
    books, refs = {}, defaultdict(list)
    data = json.loads((CONTENT / 'subjects/physics.json').read_bytes())
    for topic in data['topics']:
        for e in topic.get('editions', []):
            grade = e.get('grade', topic['grade'])
            if grade not in (8, 9):
                continue
            ref = e['reference']
            if m := IMAGE.fullmatch(ref):
                uid, leaf = m[2], int(m[4])
                if uid == 'assets_document':
                    uid = re.search(r'[?&]contentId=([a-f0-9-]{36})', e['reader'])[1]
            else:
                url, leaf = ref.rsplit('#page=', 1)
                leaf = int(leaf)
                if url.startswith(HISTORY):
                    uid = 'old' + str(('八年级上册', '八年级下册', '九年级全一册').index(e['volume']))
                elif url.startswith(PDF):
                    uid = url.removeprefix(PDF)
                else:
                    raise ValueError(f'未知来源 {ref}')
            edition = (e['name'], e['volume'], grade)
            printed = re.search(r'第\s*(\d+)\s*(?:[-—–至、][0-9 ]+)?页', e['location'])
            if not printed or books.setdefault(uid, edition) != edition:
                raise ValueError(f'册次或页码不符 {ref}')
            refs[ref].append((uid, leaf, int(printed[1]), bool(e.get('diagnostic_questions'))))
    return books, refs


def scan_path(uid, leaf, ref):
    match = IMAGE.fullmatch(ref)
    if (not match or int(match[4]) != leaf or
            match[2] != uid and not (match[2] == 'assets_document' and uid == '1d56e86c-4bb1-49a2-9df8-a8ac934f0ba5')):
        raise ValueError(f'书影与教材或图号不符 {ref}')
    return f'{uid}-{leaf}-{match[1]}-{match[3]}.jpg'


def index(books, folios):
    names, refs = registry()
    catalog = {b['教材编号']: b for b in books}
    if len(books) != len(catalog) or catalog.keys() != names.keys():
        raise ValueError('教材重复或遗漏')
    for uid, b in catalog.items():
        url = b['整册地址']
        if (names[uid] != (b['教材'], b['册次'], int(b['年级']))
                or bool(url) != bool(b['整册SHA-256']) or url and not VALID(b['整册SHA-256'])):
            raise ValueError(f'册次或整册摘要不符 {uid}')
        if uid.startswith('old'):
            if not url.startswith(HISTORY) or any(b[k] for k in ('平台记录', '记录SHA-256', '平台文件标识', '平台PDF字节', '平台题名')):
                raise ValueError(f'旧版来源不符 {uid}')
        elif ((url and url != PDF + uid) or not b['平台题名'] or int(b['平台PDF字节']) <= 0
                or not VALID(b['记录SHA-256']) or not re.fullmatch(r'[a-f0-9]{32}(-\d+)?', b['平台文件标识'])
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/tch_material/details/'
                                    + re.escape(uid) + r'\.json', b['平台记录'])):
            raise ValueError(f'平台记录不符 {uid}')
    pages, seen = {}, defaultdict(dict)
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref in pages or ref not in refs or uid not in catalog:
            raise ValueError(f'原页重复或不在登记内 {ref}')
        b, original = catalog[uid], bool(IMAGE.fullmatch(ref))
        leaf, printed = int(r['文件页或图号']), int(r['书中页'])
        if (not 1 <= leaf <= int(b['文件页数']) or printed <= 0
                or any(t[:3] != (uid, leaf, printed) for t in refs[ref])
                or int(r['引用数']) != len(refs[ref]) or int(r['有题入口数']) != sum(t[3] for t in refs[ref])):
            raise ValueError(f'登记页或引用数不符 {ref}')
        url, scan, note = r['整册对应页'], r['补充书影'], r['复核说明']
        expected = b['整册地址'] + f'#page={leaf}' if b['整册地址'] else ''
        if uid.startswith('old'):
            choices = {expected, re.sub('/resolve/[a-f0-9]{40}/', '/resolve/main/', expected)}
            if ref not in choices or url != ref or scan:
                raise ValueError(f'旧版整册地址不符 {ref}')
        elif url != expected or (not original and (url != ref or not scan)):
            raise ValueError(f'整册定位或配图不符 {ref}')
        if original and scan != (ref.replace('1754905654175', '1787020597290')
                                 if uid.startswith('7d279671-') and leaf == 39 else ''):
            raise ValueError(f'更新书影不符 {ref}')
        for addr, key in ((ref if original else '', '原图SHA-256'), (scan, '补图SHA-256')):
            if bool(addr) != bool(r[key]) or (addr and not VALID(r[key])):
                raise ValueError(f'书影摘要不符 {ref}')
            if addr:
                scan_path(uid, leaf, addr)
        mode, score = r['页码核查'], r['整页相关系数']
        inferred = '未印页码' in note or '图面上不可辨' in note
        if (mode not in (*ADJACENT, 'PDF目视', 'PDF页边', '书影目视')
                or inferred != (mode in ADJACENT) or inferred and ('目录' in note) != (mode == '目录与邻页')
                or mode.startswith('PDF') and not url or mode == '书影目视' and not (original or scan)
                or bool(score) != bool(url and (original or scan))
                or score and (not 0 < float(score) <= 1 or float(score) < .8 and not note)):
            raise ValueError(f'需要核对页码或插图 {ref}')
        identity = (printed, mode, note, r['原图SHA-256'] or r['补图SHA-256'], score)
        if seen[uid].setdefault(leaf, identity) != identity:
            raise ValueError(f'同一页证据有冲突 {ref}')
        pages[ref] = dict(printed=printed, pdf=leaf if url else None, url=url or None)
        if scan:
            pages[ref]['scan'] = scan
        if note:
            pages[ref]['note'] = note
    if pages.keys() != refs.keys() or any(len(seen[k]) != int(b['核对页数']) for k, b in catalog.items()):
        raise ValueError('有原页未覆盖')
    return pages


def check_metadata(folder, b, source):
    uid = b['教材编号']
    path = folder / 'metadata' / (uid + '.json')
    data = json.loads(path.read_bytes())
    items = {t['ti_file_flag']: t for t in data['ti_items']}
    original, image = items['source'], items['image']
    size = next(field['value'] for field in image['custom_properties']['requirements']
                if field['name'] == 'pagesize')
    if (digest(path) != b['记录SHA-256'] or data['id'] != uid or data['title'] != b['平台题名']
            or str(original['ti_size']) != b['平台PDF字节'] or original['ti_md5'] != b['平台文件标识']
            or int(size) != int(b['文件页数'])):
        raise ValueError(f'平台版本有变动 {uid}')
    if source:
        # Compare the platform's original file identifier, including multipart uploads.
        identifier = b['平台文件标识']
        with source.open('rb') as f:
            if '-' not in identifier:
                key = hashlib.file_digest(f, 'md5').hexdigest()
            else:
                chunks, count = hashlib.md5(), 0
                block = (8 if original['ti_size'] < 40 * 1024**2 else 40) * 1024**2
                while part := f.read(block):
                    chunks.update(hashlib.md5(part).digest())
                    count += 1
                key = f'{chunks.hexdigest()}-{count}'
        if source.stat().st_size != original['ti_size'] or key != identifier:
            raise ValueError(f'整册与平台文件不同 {uid}')
    return image['ti_storage'].split('/edu_product/')[-1]


def stamped(page, printed):
    w, h = page.get_size()
    txt = page.get_textpage()
    try:
        edges = (txt.get_text_bounded(-15, 0, w + 15, h * .102),
                 txt.get_text_bounded(-15, h * .924, w + 15, h + 15))
        return any((words := line.split()) and (printed in (words[0], words[-1])
                   or len(printed) > 1 and line.strip() == printed * 2)
                   for area in edges for line in area.splitlines() if '.indd' not in line)
    finally:
        txt.close()


def check_files(folder, books, folios):
    from contextlib import nullcontext
    import pypdfium2 as pdf
    from PIL import Image

    files = folder / 'sources'
    sources = defaultdict(list)
    for r in folios:
        sources[r['教材编号']].append(r)
    for b in books:
        uid = b['教材编号']
        path = files / (uid + '.pdf') if b['整册地址'] else None
        if path and digest(path) != b['整册SHA-256']:
            raise ValueError(f'整册摘要不符 {uid}')
        if not uid.startswith('old'):
            current = check_metadata(folder, b, path)
        elif uid in ('old0', 'old2') and digest(files / (uid + '-main.pdf')) != b['整册SHA-256']:
            raise ValueError(f'旧版不同地址的文件不一致 {uid}')
        with pdf.PdfDocument(path) if path else nullcontext() as doc:
            if doc and len(doc) != int(b['文件页数']):
                raise ValueError(f'整册页数不符 {uid}')
            for r in sources[uid]:
                n, ref = int(r['文件页或图号']), r['原登记']
                page = doc[n - 1] if doc else None
                try:
                    if r['页码核查'] == 'PDF页边' and not stamped(page, r['书中页']):
                        raise ValueError(f'页边数字不符 {ref}')
                    for addr, key in ((ref if IMAGE.fullmatch(ref) else '', '原图SHA-256'), (r['补充书影'], '补图SHA-256')):
                        if not addr:
                            continue
                        pic = files / scan_path(uid, n, addr)
                        if (digest(pic) != r[key] or ('/edu_product/' + current + f'/{n}.jpg' not in addr
                                and not (addr == ref and uid.startswith('7d279671-') and n == 39 and r['补充书影']))):
                            raise ValueError(f'书影版本不符 {addr}')
                        with Image.open(pic) as scan:
                            scan.load()
                            if scan.format != 'JPEG' or min(scan.size) < 300:
                                raise ValueError(f'书影格式或尺寸异常 {addr}')
                            if page and abs(SCIENCE['compare'](scan, page) - float(r['整页相关系数'])) > .003:
                                raise ValueError(f'原图与 PDF 的比对结果有变化 {addr}')
                finally:
                    if page:
                        page.close()
        print(f"{uid[:8]} · {b['教材']} {b['册次']} · {b['核对页数']} 页", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='包含 sources 与 metadata 子目录的原件根目录')
    parser.add_argument('--write', action='store_true', help='更新初中物理原页索引')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    pages = index(books, folios)
    if args.sources:
        check_files(args.sources, books, folios)
    data = (json.dumps(pages, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()
    if args.write:
        INDEX.write_bytes(data)
    if INDEX.read_bytes() != data:
        raise ValueError('运行时物理页索引与原件表不符')
    print(f"R794 · {len(books)} 册，{sum(int(b['核对页数']) for b in books)} 个不同书页，{len(pages)} 个登记地址")


if __name__ == '__main__':
    main()
