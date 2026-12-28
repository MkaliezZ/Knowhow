"""Verify senior geography textbooks and atlases, then reproduce the runtime page index."""
import argparse
from collections import Counter, defaultdict
from contextlib import nullcontext
import hashlib
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/geography-senior-pages.json'
PREV = run_path(str(HERE.parent / 'R799/verify.py'))
IMAGE, PDF, VALID, table, digest, read = (
    PREV[k] for k in ('IMAGE', 'PDF', 'VALID', 'table', 'digest', 'read'))
PLATFORM_PDF = re.compile(
    r'https://r1-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets/'
    r'([0-9a-f-]{36})\.pkg/pdf\.pdf#page=(\d+)')
MIRROR = re.compile(re.escape(PDF) + r'([0-9a-f-]{36})#page=(\d+)')
LABEL = re.compile(r'第\s*([0-9]+)[\d\s、,，至–—-]*页|章首页序(\d+)')
LEGACY_ATLAS = {'56a3b3', '0a8cc8', '9bea07', '380936', 'a5b1f2'}


def catalog():
    topics, questions = {}, []
    for name in ('subjects/geography.json', 'curriculum.json'):
        data = read(CONTENT / name)
        for t in data['topics']:
            if t['subject'] == '地理':
                if t['id'] in topics:
                    raise ValueError('知识点重复 ' + t['id'])
                topics[t['id']] = t
        questions.extend(data['questions'])
    bank = {}
    for q in questions:
        if q['topic'] in topics and not q.get('preview'):
            if q['id'] in bank:
                raise ValueError('题号重复 ' + q['id'])
            bank[q['id']] = q
    return topics, bank


def senior(topics):
    for t in topics.values():
        for i, e in enumerate(t.get('editions', [])):
            grade = e.get('grade', t['grade'])
            if grade not in (10, 11, 12) or '跨学科' in e['name'] or '高中化学' in e['name']:
                continue
            ref = e['reference']
            if IMAGE.fullmatch(ref) or MIRROR.fullmatch(ref) or PLATFORM_PDF.fullmatch(ref):
                yield t, i, e, grade
            elif '.ykt.cbern.com.cn/' in ref or '.bdfz.net/' in ref:
                raise ValueError('平台地址不完整 ' + ref)


def coordinates(e):
    ref, reader = e['reference'], e.get('reader', '')
    if m := IMAGE.fullmatch(ref):
        uid, n = m[2], int(m[4])
        if uid == 'assets_document':
            # Five atlases use one generic directory and independent revisions.
            linked = re.search(r'[?&]contentId=([a-f0-9-]{36})&', reader)
            if not linked or linked[1][:6] not in LEGACY_ATLAS or n != 10:
                raise ValueError('旧图册缺平台编号 ' + ref)
            uid = linked[1]
    elif m := MIRROR.fullmatch(ref) or PLATFORM_PDF.fullmatch(ref):
        uid, n = m[1], int(m[2])
    else:
        raise ValueError('无法识别 ' + ref)
    if (reader and reader != f'{PDF}{uid}#page={n}'
            and not re.search(r'[?&]contentId=' + re.escape(uid) + r'(?:&|$)', reader)):
        raise ValueError('平台入口与书影不符 ' + ref)
    # In this set, a reference to two successive pages opens at the first.
    label = LABEL.search(e['location'])
    if not label:
        raise ValueError('缺少书中页序 ' + ref)
    return uid, n, int(label[1] or label[2])


def registry():
    books, refs = defaultdict(set), defaultdict(list)
    topics, _ = catalog()
    for t, i, e, grade in senior(topics):
        uid, n, p = coordinates(e)
        books[uid].add((e['name'], e['volume'], grade))
        refs[e['reference']].append((uid, n, p, bool(e.get('diagnostic_questions'))))
    if (len(books), len(refs), sum(map(len, refs.values()))) != (50, 925, 1127):
        raise ValueError('高中地理教材登记总数不符')
    return books, refs


def labels(entries):
    return tuple('｜'.join(map(str, sorted(set(parts)))) for parts in zip(*entries))


def scan_path(uid, n, url):
    match = IMAGE.fullmatch(url)
    folder = 'assets_document' if uid[:6] in LEGACY_ATLAS else uid
    if not match or match[2] != folder or int(match[4]) != n:
        raise ValueError('平台书影、册次或图号不符 ' + url)
    return f'{uid}-{n}-{match[1]}-{match[3]}.jpg'


# Chapter dividers can have an invisible number in the text layer. Inspect the rendered
# page, not just its extractable digits. These are file positions, not printed numbers.
OPENINGS = {
    'e2c5fb': {6, 32, 50, 70, 86, 104},
    '8452d2': {6, 28, 58, 84, 100},
    '373d48': {6, 22, 46, 68, 84},
    'db7e6c': {6, 22, 44, 64},
    'f07377': {6, 26, 62, 98},
    '283ad3': {9, 34, 92},
}
COVERED = {
    ('e2c5fb', 11), ('e2c5fb', 12), ('db7e6c', 60),
    ('e720c3', 105), ('e720c3', 109),
    *(('283ad3', n) for n in (26, 44, 46, 52, 69, 104)),
}


def validate_books(books, names, refs):
    catalog = {b['教材编号']: b for b in books}
    if names.keys() != catalog.keys() or len(books) != len(catalog):
        raise ValueError('书目缺失或重复')
    full = {a[0] for r, entries in refs.items() if not IMAGE.fullmatch(r) for a in entries}
    for uid, b in catalog.items():
        addr = b['整册地址']
        titles = {('普通高中教科书·地理' + ('图册' if '图册' in name else '')
                   + vol.removeprefix('普通高中教科书·地理')).replace(' ', '')
                  for name, vol, _ in names[uid]}
        if (labels(names[uid]) != (b['教材'], b['册次'], b['年级'])
                or titles != {b['平台题名'].replace(' ', '')}
                or not VALID(b['记录SHA-256']) or int(b['平台PDF字节']) <= 0
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/tch_material/details/'
                                    + re.escape(uid) + r'\.json', b['平台记录'])
                or not re.fullmatch(r'-?[0-9a-f]{32}(?:-\d+)?', b['平台文件标识'])
                or (uid in full) != bool(addr) or bool(addr) != bool(b['整册SHA-256'])
                or addr and (addr != PDF + uid or not VALID(b['整册SHA-256']))
                or not re.fullmatch(r'\d{13}', b['书影版本'])):
            raise ValueError('教材版本或文件标识有误 ' + uid)
    return catalog


def index(books, folios):
    names, refs = registry()
    catalog = validate_books(books, names, refs)
    pages, leaves, offsets = {}, defaultdict(dict), {}
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref in pages or ref not in refs or uid not in catalog:
            raise ValueError('重复或未登记的引用 ' + ref)
        n, p = int(r['文件页或图号']), int(r['书中页'])
        b, rows = catalog[uid], refs[ref]
        if (not 0 < p < n <= int(b['文件页数']) or any(a[:3] != (uid, n, p) for a in rows)
                or int(r['引用数']) != len(rows) or int(r['有题入口数']) != sum(a[3] for a in rows)
                or offsets.setdefault(uid, n - p) != n - p):
            raise ValueError('文件页、页序或配题数不符 ' + ref)
        pdf, scan = r['整册对应页'], r['补充书影']
        direct = bool(IMAGE.fullmatch(ref))
        first, second = r['原图SHA-256'], r['补图SHA-256']
        expected = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
        if (pdf != expected or ref.startswith(PDF) and pdf != ref
                or bool(scan) == direct or bool(first) != direct or bool(second) != bool(scan)
                or not VALID(first or second)):
            raise ValueError('书影或整册定位不符 ' + ref)
        scan_path(uid, n, scan or ref)
        if IMAGE.fullmatch(scan or ref)[3] != b['书影版本']:
            raise ValueError('书影版本不符 ' + ref)
        score, mode, note = r['整页相关系数'], r['页码核查'], r['复核说明']
        inferred = n in OPENINGS.get(uid[:6], ()) or (uid[:6], n) in COVERED
        if (bool(score) != bool(pdf) or score and not -1 <= float(score) <= 1
                or score and float(score) < .75 and '书影' not in note
                or mode not in ('PDF页边', '书影目视', '双版目视', '目录与邻页', '相邻页')
                or (mode == '书影目视') != (not pdf)
                or (mode in ('目录与邻页', '相邻页')) != inferred
                or ('未印页码' in note or '图面上不可辨' in note) != inferred
                or (uid[:6], n) in COVERED and '图面上不可辨' not in note
                or bool(PLATFORM_PDF.fullmatch(ref)) != ('403' in note)):
            raise ValueError('核对方式与原件不符 ' + ref)
        facts = (p, mode, note, first or second, score)
        if leaves[uid].setdefault(n, facts) != facts:
            raise ValueError('同页异址的图像、页序或说明有差异 ' + ref)
        page = dict(printed=p, pdf=n if pdf else None, url=pdf or None)
        if scan:
            page['scan'] = scan
        if note:
            page['note'] = note
        pages[ref] = page
    if pages.keys() != refs.keys() or pages.keys() & read(CONTENT / 'textbooks/geography-pages.json').keys():
        raise ValueError('登记遗漏或与初中同址')
    counts = Counter()
    for uid, b in catalog.items():
        entries = leaves[uid]
        if len(entries) != int(b['核对页数']):
            raise ValueError('册内页数不符 ' + uid)
        counts[bool(b['整册地址'])] += len(entries)
        for n, (_, mode, *_) in entries.items():
            if mode in ('相邻页', '目录与邻页') and not any(
                    adj in entries and entries[adj][1] not in ('相邻页', '目录与邻页') for adj in (n - 1, n + 1)):
                raise ValueError(f'缺少相邻页 {uid} / {n}')
    if counts != {True: 701, False: 40}:
        raise ValueError('高中地理核对页数不符')
    return pages


def check_book(folder, b, records):
    """Replay the edition, scanned image and whole-book checks on local copies."""
    import pypdfium2 as pdf
    from PIL import Image

    uid, files = b['教材编号'], folder / 'sources'
    path = files / (uid + '.pdf') if b['整册地址'] else None
    if path and (digest(path) != b['整册SHA-256'] or path.stat().st_size != int(b['平台PDF字节'])):
        raise ValueError('整册与记录不符 ' + uid)
    # The two Hunan PDFs use 50 MiB multipart identifiers instead of 40 MiB.
    large = uid[:6] in ('283ad3', '31bcd4')
    revision = PREV['PREV']['check_metadata'](folder, b, None if large else path)
    if large:
        combined, count = hashlib.md5(), 0
        with path.open('rb') as source:
            while part := source.read(50 * 1024**2):
                combined.update(hashlib.md5(part).digest())
                count += 1
        if f'{combined.hexdigest()}-{count}' != b['平台文件标识']:
            raise ValueError('整册与平台文件标识不同 ' + uid)
    seen = set()
    with pdf.PdfDocument(path) if path else nullcontext() as doc:
        if doc and len(doc) != int(b['文件页数']):
            raise ValueError('整册文件页数不符 ' + uid)
        for r in records:
            n = int(r['文件页或图号'])
            link = r['补充书影'] or r['原登记']
            if link in seen:
                continue
            seen.add(link)
            file = files / scan_path(uid, n, link)
            if (not link.endswith(f'/edu_product/{revision}/{n}.jpg')
                    or digest(file) != (r['补图SHA-256'] or r['原图SHA-256'])):
                raise ValueError('书影版本不同 ' + link)
            with Image.open(file) as scan:
                scan.load()
                if scan.format != 'JPEG' or min(scan.size) < 300:
                    raise ValueError('书影格式或尺寸异常 ' + link)
                if doc:
                    page = doc[n - 1]
                    try:
                        if r['页码核查'] == 'PDF页边' and not PREV['stamped'](page, int(r['书中页'])):
                            raise ValueError('未读到登记的页边数字 ' + link)
                        score = PREV['PREV']['SCIENCE']['compare'](scan, page)
                        if abs(score - float(r['整页相关系数'])) > .003:
                            raise ValueError('书影与整册对比结果有变化 ' + link)
                    finally:
                        page.close()
    print(f'{uid[:8]} · {b["教材"]} {b["册次"]} · {len(seen)} 张书影', flush=True)


def check_files(folder, books, folios):
    for b in books:
        check_book(folder, b, [r for r in folios if r['教材编号'] == b['教材编号']])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='复核原件目录下的 metadata 和 sources')
    args = parser.parse_args()
    books, folios = table(HERE / 'geo-books.csv'), table(HERE / 'geo-folios.csv')
    result = index(books, folios)
    if args.sources:
        check_files(args.sources, books, folios)
    data = (json.dumps(result, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()
    if args.write:
        INDEX.write_bytes(data)
    if INDEX.read_bytes() != data:
        raise ValueError('高中地理页码索引变化')
    print('R800 · 高中地理 50 册、741 个书页、925 个登记地址、1127 处教材登记')


if __name__ == '__main__':
    main()
