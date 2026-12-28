"""Rebuild the IT links only from checked folios and matching registration keys."""
import argparse
from collections import defaultdict
import csv
import json
from pathlib import Path
import re
from runpy import run_path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
SCIENCE = run_path(str(HERE.parent / 'R791/verify.py'))
IMAGE = re.compile(SCIENCE['IMAGE'].pattern.replace('assets/', '(?:assets|assets_document|thematic_course)/'))
BOOK = 'https://jks-ai.bdfz.net/pdf/'
GUIDE = 'https://s-file-1.ykt.cbern.com.cn/zxx/ndrs/special_edu/thematic_course/'
FILES = ('it-pages.json', 'it-contents.json')
table = SCIENCE['table']


def registry():
    books, scans, toc = {}, defaultdict(list), {}
    for stem in ('information-technology', 'information-technology-senior'):
        data = json.loads((CONTENT / 'subjects' / (stem + '.json')).read_bytes())
        for t in data['topics']:
            for i, entry in enumerate(t['editions']):
                ref = entry.get('reference', '')
                m = IMAGE.fullmatch(ref)
                if not m or '数学' in entry['name']:
                    continue
                uid = m[2]
                title = entry['name'], entry['volume'], entry['grade']
                if books.setdefault(uid, title) != title:
                    raise ValueError(f'同一册出现多种题名 {uid}')
                scans[ref].append(entry)
                if '目录' in entry['location'] and int(m[4]) <= 9:
                    if entry.get('diagnostic_questions'):
                        raise ValueError('目录不能选题')
                    toc[t['id'], str(i)] = entry
    return books, scans, toc


def digest_string(s):
    return re.fullmatch('[a-f0-9]{64}', s) is not None


def printed_pages(text):
    pattern = r'第\s*(\d+(?:\s*[–—、至-]\s*\d+)*)\s*页'
    match = re.search('印刷' + pattern, text) or re.search(pattern, text)
    if not match:
        raise ValueError(f'原登记没有页码 {text}')
    for span in match[1].split('、'):
        numbers = re.split('[–—至-]', span)
        yield from range(int(numbers[0]), int(numbers[-1]) + 1)


def indexes(books, folios, contents):
    titles, images, expected = registry()
    by_id = {r['教材编号']: r for r in books}
    if len(by_id) != len(books) or by_id.keys() != titles.keys():
        raise ValueError('册次不完整')
    distinct = defaultdict(set)
    for uid, b in by_id.items():
        source = b['原件']
        if (titles[uid] != (b['教材'], b['册次'], int(b['年级']))
                or int(b['原件页数']) < 1 or not digest_string(b['原件SHA-256'])
                or (bool(b['平台题名']) != (b['教材'] == '义务教育信息科技教学指南（国家平台）'))
                or (bool(b['平台题名']) != source.startswith(GUIDE))
                or (source != BOOK + uid and not re.fullmatch(
                    re.escape(GUIDE) + r'[0-9a-f-]{36}/resources/list.json', source))):
            raise ValueError(f'册次或原件有误 {uid}')
    pages, seen, aliases = {}, set(), {}
    catalogue = {e['reference'] for e in expected.values()}
    for line in folios:
        ref = line['平台原图']
        if ref in seen or ref not in images:
            raise ValueError('平台链接重复或未知')
        seen.add(ref)
        _, uid, stamp, n = IMAGE.fullmatch(ref).groups()
        distinct[uid].add(n)
        b, records = by_id[uid], images[ref]
        whole = b['原件'].startswith(BOOK)
        leaf = int(line['PDF页']) if line['PDF页'] else None
        printed = int(line['印刷页']) if line['印刷页'] else None
        score = float(line['整页相关系数'] or '0')
        if not whole:
            method = '目视 · 右下角圆形页码'
        elif printed is None:
            method = '目录图 · 正文另查'
        elif line['页码核查'] == '目视 · 见复核说明' and line['人工复核']:
            method = '目视 · 见复核说明'
        else:
            method = '文本 · 页边编号'
        if (line['教材编号'] != uid or line['平台图号'] != n or int(n) > int(b['原件页数'])
                or line['页码核查'] != method or not digest_string(line['原图SHA-256'])
                or (ref in catalogue) != (printed is None)
                or int(line['引用数']) != len(records)
                or int(line['有题入口数']) != sum(bool(r.get('diagnostic_questions')) for r in records)
                or (whole and (not leaf or not 1 <= leaf <= int(b['原件页数']) or not 0 < score <= 1
                               or (score < .93 and not line['人工复核'])))
                or (not whole and (leaf is not None or line['整页相关系数']))
                or line['整册对应页'] != (b['原件'] + f'#page={leaf}' if whole else '')):
            raise ValueError(f'原页核对失败 {ref}')
        identity = (printed, leaf, line['原图SHA-256'], line['页码核查'], score, line['人工复核'])
        if aliases.setdefault((uid, stamp, n), identity) != identity:
            raise ValueError(f'同图多地址不一致 {ref}')
        if printed is not None:
            for record in records:
                if printed < 1 or printed not in printed_pages(record['location']):
                    raise ValueError(f'书影页码与原登记范围不符 {ref}')
            pages[ref] = dict(printed=printed, pdf=leaf, url=line['整册对应页'] or None)
            if line['人工复核'] and (score < .83 or '未印页码' in line['人工复核'] or '留白' in line['人工复核']):
                pages[ref]['note'] = line['人工复核']
    if seen != images.keys() or any(int(b['核对图数']) != len(distinct[uid]) for uid, b in by_id.items()):
        raise ValueError('有书影未核对')
    matches = defaultdict(dict)
    for row in contents:
        topic, key, ref = row['知识点编号'], row['登记索引'], row['目录原图']
        record = expected.pop((topic, key), None)
        if not record or record['reference'] != ref:
            raise ValueError(f'目录登记重复或未知 {topic} {key}')
        _, uid, _, image_number = IMAGE.fullmatch(ref).groups()
        b = by_id[uid]
        printed, leaf = int(row['正文印刷页']), int(row['正文PDF页'])
        if (row['目录图号'] != image_number or row['原登记'] != record['location']
                or row['教材编号'] != uid or (row['教材'], row['册次']) != titles[uid][:2]
                or row['正文原件'] != BOOK + uid + f'#page={leaf}'
                or not 1 <= leaf <= int(b['原件页数']) or leaf <= int(image_number)
                or not 0 < printed <= leaf or not row['阅读提示'] or not row['正文定位词']):
            raise ValueError(f'目录和正文不匹配 {topic} {key}')
        matches[topic][key] = dict(reference=ref, printed=printed, pdf=leaf,
                                   url=row['正文原件'], note=row['阅读提示'])
    if expected:
        raise ValueError('目录登记有遗漏')
    return pages, matches


def require_digest(path, expected):
    if SCIENCE['digest'](path) != expected:
        raise ValueError(f'原件校验值不一致 {path}')


def check_guide(path, book, rows):
    data = json.loads(path.read_bytes())
    uid = book['教材编号']
    first = rows[0]['平台原图'].split('/transcode/')[0].split('/esp/')[1]
    record, = [r for r in data if any(first + '/transcode/image' in f.get('ti_storage', '') for f in r['ti_items'])]
    im, = [x for x in record['ti_items'] if x['ti_file_flag'] == 'image']
    pages, = [int(x['value']) for x in im['custom_properties']['requirements'] if x['name'] == 'pagesize']
    if (pages != int(book['原件页数']) or record['title'] != book['平台题名']
            or uid not in first or any(first + '/transcode/image' not in r['平台原图'] for r in rows)):
        raise ValueError(f'指南版本或页面总数不符 {uid}')


def photo(folder, ref):
    host, uid, stamp, n = IMAGE.fullmatch(ref).groups()
    specific = folder / f'{uid}-{n}-{host}-{stamp}.jpg'
    return specific if specific.exists() else folder / f'{uid}-{n}-{host}.jpg'


def check_pdf(folder, uid, book, rows, readings):
    import pypdfium2 as pdf
    from PIL import Image

    with pdf.PdfDocument(folder / (uid + '.pdf')) as doc:
        if len(doc) != int(book['原件页数']):
            raise ValueError(f'整册页数不符 {uid}')
        seen = set()
        for line in rows:
            ref = line['平台原图']
            identity = (line['原图SHA-256'], line['PDF页'], line['印刷页'])
            if identity in seen:
                continue
            seen.add(identity)
            page = doc[int(line['PDF页']) - 1]
            with Image.open(photo(folder, ref)) as image:
                score = SCIENCE['compare'](image, page)
            if abs(score - float(line['整页相关系数'])) > .01:
                raise ValueError(f'书影内容不一致 {ref}')
            if line['页码核查'].startswith('文本'):
                check_number(page, line['印刷页'], ref)
            page.close()
        for row in readings:
            page = doc[int(row['正文PDF页']) - 1]
            text = check_number(page, row['正文印刷页'], row['正文原件'])
            if row['正文定位词'] not in text:
                raise ValueError(f"正文内容不符 {row['知识点编号']}")
            page.close()


def footer_has_number(footer, printed):
    # Keep the whitespace that separates chapter titles, folios and print marks.
    for line in footer.replace('\ufeff', '').splitlines():
        words = line.split()
        if not words or '.indd' in line:
            continue
        if printed in (words[0], words[-1]):
            return True
        # Some PDFs fuse two text layers. Never split a valid two-digit folio.
        if len(printed) in (2, 3) and words == [printed * 2]:
            return True
    return False


def check_number(page, printed, url):
    w, h = page.get_size()
    text = page.get_textpage()
    try:
        # Some printed numbers lie just outside the nominal right edge.
        footer = text.get_text_bounded(-15, 0, w + 15, h * .115)
        if not footer_has_number(footer, printed):
            raise ValueError(f'未读到页边编号 {printed} {url}')
        return re.sub(r'\s+', '', text.get_text_bounded()).replace('\ufeff', '')
    finally:
        text.close()


def check_sources(folder, books, folios, readings):
    photos, links = defaultdict(list), defaultdict(list)
    for r in readings:
        links[r['教材编号']].append(r)
    for r in folios:
        uid = r['教材编号']
        require_digest(photo(folder, r['平台原图']), r['原图SHA-256'])
        photos[uid].append(r)
    for b in books:
        uid = b['教材编号']
        whole = b['原件'].startswith(BOOK)
        source = folder / (uid + ('.pdf' if whole else '.json'))
        require_digest(source, b['原件SHA-256'])
        if whole:
            check_pdf(folder, uid, b, photos[uid], links[uid])
        else:
            check_guide(source, b, photos[uid])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path)
    args = parser.parse_args()
    records = [table(HERE / (name + '.csv')) for name in ('books', 'folios', 'contents')]
    result = indexes(*records)
    if args.sources:
        check_sources(args.sources, *records)
    for filename, obj in zip(FILES, result, strict=True):
        path = CONTENT / 'textbooks' / filename
        data = (json.dumps(obj, ensure_ascii=False, indent=2, sort_keys=True) + '\n').encode()
        if args.write:
            path.write_bytes(data)
        if path.read_bytes() != data:
            raise ValueError(f'{filename} 与原页核查表不一致')
    print(f'R793 · {len(records[0])} 册，{len(records[1])} 张书影链接，{len(records[2])} 处目录与正文对照')


if __name__ == '__main__':
    main()
