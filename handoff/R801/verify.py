"""Reconcile Grade 10–12 biology registrations with matched volumes and page images."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = CONTENT / 'textbooks/biology-senior-pages.json'
BASE = run_path(str(HERE.parent / 'R799/verify.py'))
IMAGE, PDF, VALID, table, read, scan_path = (BASE[k] for k in ('IMAGE', 'PDF', 'VALID', 'table', 'read', 'scan_path'))
FILE = re.compile(re.escape(PDF) + r'([0-9a-f-]{36})#page=(\d+)')
# The text layer under a chapter illustration may carry a folio hidden in the artwork.
# These lists use one-based file pages throughout, not printed page numbers.
OPENERS = {
    '245453': (6, 25, 64, 103), '825baa': (10, 30, 56, 90), '9d5225': (10, 24, 48, 70, 84, 118),
    'ec6ab1': (10, 24, 52, 74, 98), 'f89f03': (10, 26, 50, 72, 88, 108),
    '2c09fb': (9, 25, 51, 77, 103), '3a133c': (6,), '72db80': (6,), '4c47b8': (9,),
}
SUPPORT = {
    '245453': (4, 5), '2c09fb': (7, 8), '3a133c': (4, 7, 8), '72db80': (4, 7, 8), '4c47b8': (7, 10, 11),
    **{k: (4, 5, 6) for k in ('825baa', '9d5225', 'ec6ab1', 'f89f03')},
}
# Non-searchable ringed folios and volumes with a single registration were read visually.
TEXT = {'2c09fb', '825baa', '9d5225', 'd12ff6', 'e1c32e', 'ec6ab1', 'f89f03'}


def mode(uid, leaf):
    prefix = uid[:6]
    if (leaf in OPENERS.get(prefix, ()) or
            prefix == '2c09fb' and leaf - 1 in OPENERS[prefix]):
        return '目录与邻页'
    return 'PDF页边' if prefix in TEXT else '整册目视'


def folios(location):
    m = re.search(r'第\s*(\d+(?:–\d+)?(?:、\d+(?:–\d+)?)*)\s*页', location)
    if not m:
        raise ValueError('未说明教材页序 ' + location)
    result = []
    for part in m[1].split('、'):
        ends = list(map(int, part.split('–')))
        lo, hi = ends[0], ends[-1]
        if not 1 <= lo <= hi <= 200 or result and lo <= result[-1]:
            raise ValueError('书中范围重叠或倒置 ' + m[1])
        result.extend(range(lo, hi + 1))
    return result


def address(ref):
    if m := IMAGE.fullmatch(ref):
        return m[2], int(m[4])
    if m := FILE.fullmatch(ref):
        return m[1], int(m[2])
    raise ValueError('未识别的平台原页 ' + ref)


def registry():
    refs, names, years, volumes = (defaultdict(list), defaultdict(set), defaultdict(set), {})
    for path in ('curriculum.json', 'subjects/biology.json'):
        for t in read(CONTENT / path)['topics']:
            if t['subject'] != '生物':
                continue
            for i, e in enumerate(t.get('editions', [])):
                grade = e.get('grade', t['grade'])
                ref = e.get('reference') or ''
                if (grade < 10 or '数学' in e['name'] or '年级' in e['volume']
                        or not ('.ykt.cbern.com.cn/' in ref or '.bdfz.net/' in ref)):
                    continue
                uid, n = address(ref)
                if grade > 12 or volumes.setdefault(uid, e['volume']) != e['volume']:
                    raise ValueError('用书年级或册名不符 ' + uid)
                names[uid].add(e['name'])
                years[uid].add(grade)
                pp = folios(e['location'])
                if mode(uid, n) == '目录与邻页' and re.match(r'(?:教材)?印刷第', e['location']):
                    raise ValueError('章首不能登记为实印 ' + ref)
                refs[ref].append((t['id'], i, pp, bool(e.get('diagnostic_questions'))))
    if (len(names), len(refs), sum(map(len, refs.values()))) != (30, 889, 1192):
        raise ValueError('高中生物书目或教材登记数量变化')
    return {uid: ('、'.join(sorted(names[uid])), volumes[uid], '、'.join(map(str, sorted(years[uid]))))
            for uid in names}, refs


def index(books, rows):
    names, refs = registry()
    by_id = {b['教材编号']: b for b in books}
    if by_id.keys() != names.keys() or len(by_id) != len(books) or len({u[:6] for u in names}) != 30:
        raise ValueError('教材编号不完整或重复')
    for uid, b in by_id.items():
        if (names[uid] != (b['教材'], b['册次'], b['年级']) or b['整册地址'] != PDF + uid
                or not VALID(b['记录SHA-256']) or not VALID(b['整册SHA-256']) or int(b['平台PDF字节']) <= 0
                or not re.fullmatch(r'[0-9a-f]{32}(?:-\d+)?', b['平台文件标识'])
                or not re.fullmatch(r'https://s-file-[123]\.ykt\.cbern\.com\.cn/zxx/ndrv2/resources/'
                                    r'tch_material/details/' + re.escape(uid) + r'\.json', b['平台记录'])):
            raise ValueError('教材版本、年级或整册地址不符 ' + uid)
    pages, leaves, offsets, scans = {}, defaultdict(dict), {}, {}
    for r in rows:
        ref = r['原登记']
        if ref in pages or ref not in refs:
            raise ValueError('未登记或重复地址 ' + ref)
        uid, n = address(ref)
        p, entries = int(r['书中页']), refs[ref]
        if (r['教材编号'] != uid or int(r['文件页或图号']) != n or not 1 <= p < n <= int(by_id[uid]['文件页数'])
                or any(a[2][0] != p for a in entries) or offsets.setdefault(uid, n-p) != n-p
                or int(r['引用数']) != len(entries) or int(r['有题入口数']) != sum(e[-1] for e in entries)):
            raise ValueError('册次、书页或配题登记不符 ' + ref)
        pdf, image = r['整册对应页'], r['补充书影']
        direct = bool(IMAGE.fullmatch(ref))
        s1, s2 = r['原图SHA-256'], r['补图SHA-256']
        if (pdf != PDF + uid + f'#page={n}' or not direct and pdf != ref or bool(image) == direct
                or bool(s1) != direct or bool(s2) != bool(image) or not VALID(s1 or s2)):
            raise ValueError('整册和书影对应不符 ' + ref)
        scan_path(uid, n, image or ref)
        score, note = float(r['整页相关系数']), r['复核说明']
        if (not 0 <= score <= 1 or score < .8 and not note
                or scans.setdefault(image or ref, (s1 or s2, score)) != (s1 or s2, score)):
            raise ValueError('书影摘要或整页比对不符 ' + ref)
        method = mode(uid, n)
        if (r['页码核查'] != method or (method == '目录与邻页') != ('未印页码' in note)
                or method == '目录与邻页' and '目录' not in note
                or leaves[uid].setdefault(n, (p, method, note)) != (p, method, note)):
            raise ValueError('页码核查依据冲突 ' + ref)
        entry = dict(printed=p, pdf=n, url=pdf)
        if image:
            entry['scan'] = image
        if note:
            entry['note'] = note
        pages[ref] = entry
    if (len(scans) != 775 or pages.keys() != refs.keys()
            or pages.keys() & read(CONTENT / 'textbooks/biology-pages.json').keys()):
        raise ValueError('缺少原页或混入初中教材')
    for uid, numbered in leaves.items():
        if len(numbered) != int(by_id[uid]['核对页数']):
            raise ValueError('单册页数不符 ' + uid)
        for n, (p, method, _) in numbered.items():
            if method != '目录与邻页' or len(numbered) == 1:
                continue
            step = 2 if uid.startswith('2c09fb') and n in OPENERS['2c09fb'] else 1
            sibling = numbered.get(n+step)
            if not sibling or sibling[0] != p+step or sibling[1] == '目录与邻页':
                raise ValueError('缺少与章首页相邻的可见页码 ' + uid)
    total = Counter(method for group in leaves.values() for _, method, _ in group.values())
    if total != {'PDF页边': 592, '整册目视': 144, '目录与邻页': 38}:
        raise ValueError(f'核页依据数量变化 {total}')
    counts = Counter()
    for ref, entries in refs.items():
        uid, n = address(ref)
        for _, _, pp, paired in entries:
            if len(pp) == 1:
                continue
            if paired or any(leaves[uid].get(n+p-pp[0], (None,))[0] != p for p in pp):
                raise ValueError('跨页阅读未逐页核对 ' + ref)
            counts['all'] += 1
            counts['jump'] += int(pp[-1]-pp[0]+1 != len(pp))
    if counts != {'all': 196, 'jump': 9}:
        raise ValueError('跨页与跳页登记数变化')
    return pages


def support(books, rows):
    items = read(HERE / 'support.json')
    ids = {b['教材编号'][:6]: b['教材编号'] for b in books}
    required = {(ids[key], n) for key, nums in SUPPORT.items() for n in nums}
    used = {(r['教材编号'], int(r['文件页或图号'])) for r in rows}
    if len(items) != len(required) or required & used:
        raise ValueError('目录、邻页材料数量有误')
    for item in items:
        uid, n = item['book'], item['leaf']
        scan_path(uid, n, item['url'])
        if ((uid, n) not in required or not VALID(item['sha256']) or not .75 <= item['similarity'] <= 1):
            raise ValueError('目录或邻页记录有误')
        required.remove((uid, n))
    return items


def replay(folder, b, rows, extras):
    """Re-read matched files. The Jiangsu Education Press volume was uploaded in 50 MiB chunks."""
    from hashlib import md5, sha256

    import pypdfium2 as pdf
    from PIL import Image

    uid = b['教材编号']
    source = folder / 'sources' / (uid + '.pdf')
    special = uid == 'f772c954-440d-4a1f-b134-5718c02abc86'
    prev = BASE['PREV']
    prefix = prev['check_metadata'](folder, b, None if special else source)
    if special:
        for size, expected in ((50, b['平台文件标识']), (10, '3771689ae46f83714d3dbba6fc4c6c62-13')):
            marker, count = md5(), 0
            with source.open('rb') as stream:
                while block := stream.read(size * 1024**2):
                    marker.update(md5(block).digest())
                    count += 1
            if f'{marker.hexdigest()}-{count}' != expected:
                raise ValueError('苏教版必修 1 分块标识不符')
    if source.stat().st_size != int(b['平台PDF字节']) or BASE['digest'](source) != b['整册SHA-256']:
        raise ValueError('整册字节或摘要不符 ' + uid)
    images = {}
    for row in rows:
        url = row['补充书影'] or row['原登记']
        images[url] = (int(row['文件页或图号']), row['补图SHA-256'] or row['原图SHA-256'],
                       float(row['整页相关系数']), int(row['书中页']) if row['页码核查'] == 'PDF页边' else None)
    for item in extras:
        images[item['url']] = item['leaf'], item['sha256'], item['similarity'], None
    with pdf.PdfDocument(source) as doc:
        if len(doc) != int(b['文件页数']):
            raise ValueError('整册页数变化 ' + uid)
        for url, (n, digest, score, folio) in images.items():
            file = folder / 'sources' / scan_path(uid, n, url)
            if (not url.endswith('/edu_product/' + prefix + f'/{n}.jpg')
                    or sha256(file.read_bytes()).hexdigest() != digest):
                raise ValueError('书影版本或摘要变化 ' + url)
            page = doc[n-1]
            try:
                if folio and not BASE['stamped'](page, folio):
                    raise ValueError('无法复读 PDF 页边数字 ' + url)
                with Image.open(file) as im:
                    im.load()
                    if im.format != 'JPEG' or min(im.size) < 300:
                        raise ValueError('平台图文件不符 ' + url)
                    if abs(prev['SCIENCE']['compare'](im, page) - score) > .003:
                        raise ValueError('整页比较结果变化 ' + url)
            finally:
                page.close()
    return len(images)


def check_files(folder, books, rows, extras, jobs):
    # PDFium calls must not overlap within one process.
    from concurrent.futures import ProcessPoolExecutor

    def groups():
        for book in sorted(books, key=lambda b: -int(b['核对页数'])):
            uid = book['教材编号']
            yield (folder, book, [r for r in rows if r['教材编号'] == uid], [x for x in extras if x['book'] == uid])

    if jobs > 1:
        with ProcessPoolExecutor(jobs) as workers:
            pending = [workers.submit(replay, *args) for args in groups()]
            total = sum(item.result() for item in pending)
    else:
        total = sum(replay(*args) for args in groups())
    if total != 800:
        raise ValueError('书影与补充定位材料不完整')
    print(f'已复核 {len(books)} 份平台记录与整册、{total} 张书影')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='核对原件目录，包含 metadata 和 sources')
    parser.add_argument('--jobs', type=int, default=1, choices=range(1, 9))
    args = parser.parse_args()
    books, rows = table(HERE / 'books.csv'), table(HERE / 'folios.csv')
    data = (json.dumps(index(books, rows), ensure_ascii=False, sort_keys=True, indent=2) + '\n').encode()
    items = support(books, rows)
    if args.sources:
        check_files(args.sources, books, rows, items, args.jobs)
    if args.write:
        INDEX.write_bytes(data)
    if INDEX.read_bytes() != data:
        raise ValueError('高中生物原页索引变化')
    print('R801 生物 · 30 册、774 个书页、889 个原登记地址、1192 处教材登记')


if __name__ == '__main__':
    main()
