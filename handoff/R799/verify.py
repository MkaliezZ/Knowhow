"""Reconstruct the senior physics page index. Optionally replay the platform image and PDF audit."""
import argparse
from collections import Counter, defaultdict
from contextlib import nullcontext
import hashlib
import json
from pathlib import Path
import re
from runpy import run_path
import unicodedata

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/physics-senior-pages.json'
PREV = run_path(str(HERE.parent / 'R794/verify.py'))
IMAGE, PDF, VALID, table, digest = (PREV[k] for k in ('IMAGE', 'PDF', 'VALID', 'table', 'digest'))
INTRO = 'b10989ae-52a4-4b32-ad3f-0e8867744635'
LEGACY_PATH = '660e00ae-3219-4460-b505-b436f1bde772'
LU = 'bae7ac26-099a-40bd-a28f-df55e0a79d88'
HARDWARE = 'a7c6605b-4247-4562-9506-7e30022b488e'
RANGES = {('2de54e', 114): 109, ('2109c2', 132): 127, ('2ee7d7', 103): 98, ('427544', 56): 47}


def read(path):
    return json.loads(path.read_bytes())


def catalog():
    topics, bank, questions = {}, {}, []
    for name in ('subjects/physics.json', 'curriculum.json'):
        data = read(CONTENT / name)
        chosen = {t['id']: t for t in data['topics'] if t['subject'] == '物理'}
        if topics.keys() & chosen.keys():
            raise ValueError('物理知识点重复')
        topics.update(chosen)
        questions.extend(data['questions'])
    # A shared curriculum topic can have exercises in the subject file.
    for q in questions:
        if q['topic'] in topics and not q.get('preview'):
            if q['id'] in bank:
                raise ValueError('物理题号重复')
            bank[q['id']] = q
    return topics, bank


def senior(topics):
    for t in topics.values():
        for i, e in enumerate(t.get('editions', [])):
            g = e.get('grade', t['grade'])
            if g not in (10, 11, 12):
                continue
            ref = e['reference']
            if IMAGE.fullmatch(ref) or ref.startswith(PDF):
                yield t, i, e, g
            elif '.ykt.cbern.com.cn/' in ref or '.bdfz.net/' in ref:
                raise ValueError('平台地址不完整 ' + ref)


def coordinates(e):
    ref = e['reference']
    if m := IMAGE.fullmatch(ref):
        uid, n = m[2], int(m[4])
        if uid == 'assets_document':
            if f'contentId={LEGACY_PATH}&' not in e.get('reader', '') or n != 10:
                raise ValueError('缺少旧路径对应的教材编号')
            uid = LEGACY_PATH
    elif m := re.fullmatch(re.escape(PDF) + r'([0-9a-f-]{36})#page=(\d+)', ref):
        uid, n = m[1], int(m[2])
    else:
        raise ValueError('无法识别 ' + ref)
    label = re.search(r'第\s*(\d+)\s*(?:[–至—-]\s*(\d+)\s*)?页', e['location'])
    if not label:
        raise ValueError('无印页或书中页序 ' + ref)
    # A page range can open at either end. Use the linked leaf, never a blanket first-page rule.
    p = int(label[1])
    if label[2]:
        p = RANGES.get((uid[:6], n), p)
        if not int(label[1]) <= p <= int(label[2]):
            raise ValueError('链接在登记范围之外 ' + ref)
    return uid, n, p


def registry():
    names, refs = {}, defaultdict(list)
    topics, _ = catalog()
    for t, i, e, grade in senior(topics):
        uid, n, p = coordinates(e)
        name = e['name'], e['volume'], grade
        if names.setdefault(uid, name) != name or e.get('grade_range'):
            raise ValueError('教材、册次或年级不符 ' + uid)
        refs[e['reference']].append((uid, n, p, bool(e.get('diagnostic_questions'))))
    if len(names) != 41 or len(refs) != 1838 or sum(map(len, refs.values())) != 2423:
        raise ValueError('高中物理教材登记总数不符')
    return names, refs


def scan_path(uid, n, url):
    m = IMAGE.fullmatch(url)
    if not m or int(m[4]) != n or not (m[2] == uid or uid == LEGACY_PATH and m[2] == 'assets_document'):
        raise ValueError('书影与教材或图号不符 ' + url)
    return f'{uid}-{n}-{m[1]}-{m[3]}.jpg'


def index(books, folios):
    names, refs = registry()
    catalog = {b['教材编号']: b for b in books}
    if names.keys() != catalog.keys() or len(books) != len(catalog):
        raise ValueError('书目缺失或重复')
    for uid, b in catalog.items():
        addr = b['整册地址']
        if (names[uid] != (b['教材'], b['册次'], int(b['年级']))
                or not VALID(b['记录SHA-256']) or int(b['平台PDF字节']) <= 0
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/tch_material/details/'
                                    + re.escape(uid) + r'\.json', b['平台记录'])
                or not re.fullmatch(r'-?[0-9a-f]{32}(?:-\d+)?', b['平台文件标识'])
                or bool(addr) != bool(b['整册SHA-256'])
                or addr and (addr != PDF + uid or not VALID(b['整册SHA-256']))
                or addr and b['平台文件标识'].startswith('-') and uid != LU):
            raise ValueError('教材版本或文件标识有误 ' + uid)
    pages, leaves, offsets = {}, defaultdict(dict), {}
    for r in folios:
        ref, uid = r['原登记'], r['教材编号']
        if ref in pages or ref not in refs or uid not in names:
            raise ValueError('重号或未登记的引用 ' + ref)
        n, p = int(r['文件页或图号']), int(r['书中页'])
        b, rows = catalog[uid], refs[ref]
        intro = uid == INTRO and n <= 9
        if (not 0 < p < n <= int(b['文件页数']) or any(a[:3] != (uid, n, p) for a in rows)
                or int(r['引用数']) != len(rows) or int(r['有题入口数']) != sum(a[3] for a in rows)
                or offsets.setdefault((uid, intro), n - p) != n - p):
            raise ValueError('文件页、页序或配题数不符 ' + ref)
        pdf, scan = r['整册对应页'], r['补充书影']
        direct = bool(IMAGE.fullmatch(ref))
        first, second = r['原图SHA-256'], r['补图SHA-256']
        expected = b['整册地址'] + f'#page={n}' if b['整册地址'] else ''
        revised = (uid, n) == (HARDWARE, 11)
        if (pdf != expected or not direct and pdf != ref or bool(scan) != (not direct or revised)
                or bool(first) != direct or bool(second) != bool(scan)
                or direct and not VALID(first) or scan and not VALID(second)
                or revised and (not direct or first == second or '/1688378216553/' not in ref
                                or '/1772437672806/' not in scan or '图 1-3' not in r['复核说明'])):
            raise ValueError('书影或整册定位不符 ' + ref)
        scan_path(uid, n, scan or ref)
        score, mode, note = r['整页相关系数'], r['页码核查'], r['复核说明']
        inferred = '未印页码' in note or '图面上不可辨' in note
        if (bool(score) != bool(pdf) or score and (not 0 <= float(score) <= 1 or float(score) < .75 and not note)
                or mode not in ('PDF页边', '书影目视', '目录与邻页', '相邻页', '目录与重号')
                or mode == 'PDF页边' and not pdf or (mode in ('目录与邻页', '相邻页', '目录与重号')) != inferred
                or intro != note.startswith('绪论单独编页')
                or (uid == INTRO and n == 14) != (mode == '目录与重号')
                or mode == '目录与重号' and not (p == 1 and note.startswith('目录列第 1 页，页脚实印 3'))):
            raise ValueError('核对方式与原件不符 ' + ref)
        facts = (p, mode, note)
        if leaves[uid].setdefault(n, facts) != facts:
            raise ValueError('同页不同链接的页序或说明不一致 ' + ref)
        page = dict(printed=p, pdf=n if pdf else None, url=pdf or None)
        if scan:
            page['scan'] = scan
        if note:
            page['note'] = note
        pages[ref] = page
    if pages.keys() != refs.keys() or pages.keys() & read(CONTENT / 'textbooks/physics-pages.json').keys():
        raise ValueError('登记遗漏或与初中同址')
    total = Counter()
    for uid, b in catalog.items():
        entries = leaves[uid]
        if len(entries) != int(b['核对页数']):
            raise ValueError('册内页数不符 ' + uid)
        total[bool(b['整册地址'])] += len(entries)
        for n, (_, mode, _) in entries.items():
            if mode.startswith(('相邻', '目录')) and not ({n - 1, n + 1} & entries.keys()):
                raise ValueError(f'缺少相邻页 {uid} / {n}')
    if total != {True: 1513, False: 28}:
        raise ValueError('高中物理核对页数不符')
    return pages


def stamped(page, printed):
    if PREV['stamped'](page, str(printed)):
        return True
    # Some Guangdong books have dotted folios set in full-width digits.
    w, h = page.get_size()
    text = page.get_textpage()
    try:
        footer = unicodedata.normalize('NFKC', text.get_text_bounded(-15, 0, w + 15, h * .102))
        return bool(re.search(r'(?m)^\s*[.·]\s*' + str(printed) + r'\s*[.·]\s*$', footer))
    finally:
        text.close()


def extra_pages(books, folios):
    extra = read(HERE / 'support.json')
    books_by_id = {b['教材编号']: b for b in books}
    covered = {(r['教材编号'], int(r['文件页或图号'])) for r in folios}
    evidence = set()
    for item in extra:
        uid, n = item['book'], item['leaf']
        scan_path(uid, n, item['url'])
        if (not books_by_id[uid]['整册地址'] or not VALID(item['sha256'])
                or not 1 <= n <= int(books_by_id[uid]['文件页数'])
                or (uid, n) in covered or (uid, n) in evidence or not 0 <= item['similarity'] <= 1):
            raise ValueError('目录或对照书影有误 ' + uid)
        evidence.add((uid, n))
    if (len(evidence) != 18 or (INTRO, 12) not in evidence or (INTRO, 13) not in evidence
            or {n for u, n in evidence | covered if u == LU} != set(range(1, 190))):
        raise ValueError('目录或鲁科版书影不全')
    return extra


def check_book(folder, b, records, extra):
    import pypdfium2 as pdf
    from PIL import Image

    files = folder / 'sources'
    uid = b['教材编号']
    path = files / (uid + '.pdf') if b['整册地址'] else None
    if path and digest(path) != b['整册SHA-256']:
        raise ValueError('整册摘要不同 ' + uid)
    # The platform's leading-hyphen token is opaque. Check it as metadata only,
    # then check this mirror's own multipart ETag and all 189 pages independently.
    current = PREV['check_metadata'](folder, b, path if uid != LU else None)
    if uid == LU:
        if (b['平台文件标识'] != '-43a263d925203f73d5f87e5ceed2ef6c'
                or not path or path.stat().st_size != int(b['平台PDF字节'])):
            raise ValueError('鲁科版文件信息不符')
        combined, count = hashlib.md5(), 0
        with path.open('rb') as file:
            while chunk := file.read(10 * 1024**2):
                combined.update(hashlib.md5(chunk).digest())
                count += 1
        if f'{combined.hexdigest()}-{count}' != 'feb0b83f5a6f210863710f8096de50c4-9':
            raise ValueError('鲁科版整册文件分块不符')
    images = {}
    for r in records:
        n = int(r['文件页或图号'])
        for url, key in ((r['原登记'], '原图SHA-256'), (r['补充书影'], '补图SHA-256')):
            if r[key]:
                value = (r[key], r['整页相关系数'],
                         int(r['书中页']) if r['页码核查'] == 'PDF页边' else None)
                if images.setdefault((n, url), value) != value:
                    raise ValueError('同图结果冲突 ' + url)
    for item in extra:
        images[item['leaf'], item['url']] = (item['sha256'], item['similarity'], None)
    with pdf.PdfDocument(path) if path else nullcontext() as doc:
        if doc and len(doc) != int(b['文件页数']):
            raise ValueError('整册文件页数不符 ' + uid)
        for (n, url), (checksum, score, folio) in sorted(images.items()):
            file = files / scan_path(uid, n, url)
            revision = current
            if uid == HARDWARE and n == 11 and '/1688378216553/' in url:
                revision = current.replace('/1772437672806/', '/1688378216553/')
            if not url.endswith('/edu_product/' + revision + f'/{n}.jpg') or digest(file) != checksum:
                raise ValueError('书影版本不符 ' + url)
            page = doc[n - 1] if doc else None
            try:
                if folio and not stamped(page, folio):
                    raise ValueError('无法复读页边数字 ' + url)
                with Image.open(file) as scan:
                    scan.load()
                    if scan.format != 'JPEG' or min(scan.size) < 300:
                        raise ValueError('书影格式或尺寸异常 ' + url)
                    if page and abs(PREV['SCIENCE']['compare'](scan, page) - float(score)) > .003:
                        raise ValueError('书影与整册图像比对结果有变化 ' + url)
            finally:
                if page:
                    page.close()
    print(f'{uid[:8]} · {b["教材"]} {b["册次"]} · {len(images)} 张书影', flush=True)


def check_files(folder, books, folios, extra):
    for b in books:
        uid = b['教材编号']
        check_book(folder, b, [r for r in folios if r['教材编号'] == uid],
                   [item for item in extra if item['book'] == uid])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='核对原件目录内的 metadata 和 sources')
    args = parser.parse_args()
    books, folios = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    result = index(books, folios)
    extra = extra_pages(books, folios)
    if args.sources:
        check_files(args.sources, books, folios, extra)
    data = (json.dumps(result, ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()
    if args.write:
        INDEX.write_bytes(data)
    if INDEX.read_bytes() != data:
        raise ValueError('高中物理原页索引变化')
    print('R799 · 41 册、1541 个书页、1838 个登记地址、2423 处教材登记')


if __name__ == '__main__':
    main()
