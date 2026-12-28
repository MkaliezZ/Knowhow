"""Supplement R794 with junior physics in the core curriculum, retaining its web links."""
import csv
import hashlib
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DIGEST = re.compile('[a-f0-9]{64}').fullmatch
FIELDS = {'教材': 'name', '册次': 'volume', '单元': 'unit', '课名': 'chapter',
          '原定位': 'location', '原登记': 'reference', '阅读入口': 'reader'}
# Supporting contents and adjacent page for the unnumbered opening of the BNU volume.
SUPPORT = {
    '63886adb-3.jpg': '4cc418ec71f3cf19f840d5fc18636d67b5279171f9ecc3c9421eef1e62da7818',
    '63886adb-6.jpg': '6b36c4ed32d5ef48172ac98f8e75b96170e2f3110a42f990cbd820f05006eda9',
}


def records(path=HERE / 'physics.csv'):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def pages():
    data = json.loads((ROOT / 'content/curriculum.json').read_bytes())
    source = {(t['id'], str(i)): (t, e) for t in data['topics'] if t['subject'] == '物理'
              for i, e in enumerate(t['editions']) if e.get('grade', t['grade']) in (8, 9)}
    books = {b['教材编号']: b for b in records(HERE.parent / 'R794/books.csv')}
    result, groups = {}, {}
    for r in records():
        key = r['知识点'], r['登记序号']
        t, e = source.pop(key)
        ref, uid = r['原登记'], r['教材编号']
        b = books[uid]
        pair = tuple(e.get('diagnostic_questions', ('', '')))
        group = groups.setdefault(pair, r['题组']) if pair[0] else ''
        if (any(r[k] != e.get(v, '') for k, v in FIELDS.items())
                or any(r[k] != b[k] for k in ('教材', '册次'))
                or not int(r['主年级']) == t['grade'] == 8
                or not int(r['教材年级']) == e.get('grade', t['grade']) == int(b['年级'])
                or r['题名'] != t['title'] or (r['基础题'], r['迁移题']) != pair or group != r['题组']):
            raise ValueError(f'教材登记或配题不符 {key}')
        if not r['书中页']:
            if (group or r['页码核查'] != '网页阅读' or not ref.startswith(
                    ('https://basic.smartedu.cn/', 'https://www.pep.com.cn/'))
                    or any(r[k] for k in ('文件页或图号', '整册对应页', '平台原图', '原图SHA-256', '整册SHA-256'))):
                raise ValueError(f'未分页的阅读入口异常 {key}')
            continue
        printed, leaf = int(r['书中页']), int(r['文件页或图号'])
        scan, url = r['平台原图'], r['整册对应页']
        expected = re.sub('/resolve/[a-f0-9]{40}/', '/resolve/main/', b['整册地址'])
        expected = expected + f'#page={leaf}' if expected else ''
        if (not 1 <= printed <= leaf <= int(b['文件页数']) or ref not in (scan, url)
                or not re.search(rf'第\s*{printed}\s*(?:页|–)', e['location'])
                or url != expected or r['整册SHA-256'] != b['整册SHA-256']
                or bool(scan) != bool(b['平台记录'])
                or bool(scan) != bool(r['原图SHA-256']) or scan and not (
                    DIGEST(r['原图SHA-256']) and re.fullmatch(
                        r'https://r[1-3]-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets/'
                        + re.escape(uid) + rf'\.t/zh-CN/\d+/transcode/image/{leaf}\.jpg', scan))):
            raise ValueError(f'文件与书中页不一致 {key}')
        page = dict(printed=printed, pdf=leaf if url else None, url=url or None)
        if scan and ref != scan:
            page['scan'] = scan
        if r['说明']:
            page['note'] = r['说明']
        if result.setdefault(ref, page) != page:
            raise ValueError(f'同一原页的登记有冲突 {ref}')
    if (source or len(result) != 34 or len(groups) != 23
            or set(groups.values()) != {f'P{i}' for i in range(1642, 1665)}):
        raise ValueError('核心物理登记或配题缺漏')
    return result


def verify(directory):
    """Replay local downloads named with the first eight characters of the book ID."""
    folder = Path(directory) / 'physics'
    files = dict(SUPPORT)
    books = {b['教材编号']: b for b in records(HERE.parent / 'R794/books.csv')}
    for r in records():
        b = books[r['教材编号']]
        key = r['教材编号'][:8]
        for name, digest in ((key + '.json', b['记录SHA-256']), (key + '.pdf', r['整册SHA-256']),
                             (f"{key}-{r['文件页或图号']}.jpg", r['原图SHA-256'])):
            if digest and files.setdefault(name, digest) != digest:
                raise ValueError(f'同一文件出现不同摘要 {name}')
    for name, digest in files.items():
        with (folder / name).open('rb') as stream:
            if hashlib.file_digest(stream, 'sha256').hexdigest() != digest:
                raise ValueError(f'原件摘要变化 {name}')
    return len(files)


if __name__ == '__main__':
    print(f'物理 {len(records())} 条登记，{len(pages())} 个原页地址。')
