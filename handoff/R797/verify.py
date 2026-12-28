"""Verify the R797 registrations and the independent, paginated readings."""
import argparse
import csv
import gzip
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from runpy import run_path
import unicodedata
from urllib.parse import urlsplit, urldefrag

HERE = Path(__file__).resolve().parent
H = HERE.parent
ROOT = H.parent
ALIGN = run_path(str(HERE / 'alignment.py'))
read = ALIGN['read']
STEMS = ALIGN['STEMS']
HEADINGS = {'V042': (5, 35), 'V052': (7, 31)}
COLUMNS = {
    'V020': '目录 · 项目十二、十三', 'V021': '目录 · 第三单元项目七',
    'V022': '目录 · 第三单元项目八', 'V023': '目录 · 第一单元项目三',
    'V024': '目录 · 第三单元项目九', 'V025': '目录 · 第三单元项目十',
    'V026': '目录 · 第二单元项目五', 'V027': '目录 · 安全风险与防控',
    'V028': '目录 · 移动应用与生活', 'V029': '目录 · 数据存取',
    'V065': '原站显示验证页，未取得正文。参读新华社通稿及报纸整版。',
    'V206': '鲗鱼涌站 · 记录 3292 · 香港时间 2023 年 6 月 1 日 08–20 时，13 个整点。',
}


def gaps():
    return {r['id']: r for r in read(H / 'R792/remaining.json') if r['subject'] in STEMS}


def registry():
    records = gaps()
    wanted = {r['topic'] for r in records.values()}
    topics, bank = {}, {}
    for subject, stem in STEMS.items():
        pack = read(ROOT / 'content/subjects' / (stem + '.json'))
        for t in pack['topics']:
            if t['id'] in wanted:
                if t['id'] in topics or subject != t['subject']:
                    raise ValueError('知识点重复或串科')
                topics[t['id']] = t
        for q in pack['questions']:
            if q['topic'] in wanted and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError('题号重复')
                bank[q['id']] = q
    if topics.keys() != wanted:
        raise ValueError('缺少待核知识点')
    return records, topics, bank


def position(code, e):
    ref = e['reference']
    if code == 'V086':
        if not ref.endswith('#page=14') or '大学章句' not in e['volume']:
            raise ValueError('广德馆校正本版心定位错误')
        return '第五叶背至第六叶正 · PDF 第 14 页（合看第 13、15 页版心）', None, 14
    p = int(re.match(r'印刷第\s*(\d+)\s*页', e['location'])[1])
    if code in HEADINGS:
        return f'印刷第 {p} 页 · 原书影第 {HEADINGS[code][1]} 图', p, None
    if ref.endswith('.jpg'):
        if code == 'V088' and '/page164-' in ref:
            return f'印刷第 {p} 页 · DjVu 第 164 图', p, None
        image = int(Path(ref).stem)
        return f'印刷第 {p} 页 · 国家平台第 {image} 图', p, None
    n = int(re.search(r'#page=(\d+)$', ref)[1])
    if re.search(r'PDF\s*(?:文件)?\s*第\s*(\d+)\s*页', e['location']):
        if int(re.search(r'PDF\s*(?:文件)?\s*第\s*(\d+)\s*页', e['location'])[1]) != n:
            raise ValueError('文件页不符 ' + code)
    return f'印刷第 {p} 页 · PDF 第 {n} 页', p, n


def primary(code, r, row, a, t):
    if code == 'V065':
        if row is not None or code in a or r['kind'] != 'index':
            raise ValueError('验证页不能充作正文')
        return None, COLUMNS[code], r['reference']
    e = t['editions'][row['index']]
    if (e['name'], e['volume']) != (r['edition'], r['volume']):
        raise ValueError('原书版本不符 ' + code)
    if r['kind'] == 'web':
        x = a[code]
        if (x['index'] != row['index'] or x['topic'] != t['id']
                or x['reference'] != e['reference'] or x['questions'] != e['diagnostic_questions']
                or x['counts_as_original_page'] or x['printed'] or x['pdf']):
            raise ValueError('网页配题或定位变动 ' + code)
        url, label, link = x['url'], x['locator'], x['reader']
        if code == 'V143':
            url = link = r['sources'][0]['url']
            label = '美国国家癌症研究所患者版词条 · 编号 556412（原站结构化正文）'
    else:
        url, label, link = r['reference'], COLUMNS[code], r['reference']
    if (row['url'] != url or not row['marks'] or not all(row['marks'])
            or (code == 'V076') != ('attachment' in row)
            or code == 'V076' and row['attachment']['url'] != e['reference']
            or code != 'V076' and e['reference'] != r['reference']):
        raise ValueError('原件或登记附件不符 ' + code)
    return e, label, link


def parallel(code, r, row, t):
    e = t['editions'][row['index']]
    url = e['reference']
    if (r['edition'], r['volume']) == (e['name'], e['volume']):
        raise ValueError('另册须有独立版本 ' + code)
    if code in HEADINGS:
        volume, image = HEADINGS[code]
        scans = read(H / 'R789/originals.json')
        book, = [b for b in scans if b['url'] == urldefrag(url)[0]]
        scan, = [f for f in book['folios'] if f['image'] == image]
        url = f'https://www.dljs.net/uploads/allimg/rjxx{volume}/{image}.jpg'
        match = re.match(r'印刷第\s*(\d+)\s*页（PDF第\s*(\d+)\s*页）', e['location'])
        if (not match or tuple(map(int, match.groups())) != (scan['printed'], scan['pdf'])
                or urlsplit(e['reference']).fragment != f"page={scan['pdf']}"
                or row['sha256'] != scan['sha256'] or url != scan['url']):
            raise ValueError('另册图号或文件变化 ' + code)
    if code == 'V044':
        water = read(H / 'R792/water.json')
        url = water['primary'].split('#')[0] + '#page=6'
        if row['sha256'] not in json.dumps(water) or not e['reference'].endswith('V044.md#page=6'):
            raise ValueError('公报原件不符')
    if code in ('V124', 'V130'):
        old, = [v for v in read(H / 'R757/alternates.json') if v['id'] == code]
        if (old['reference'] != url or old['sources'][0]['sha256'] != row['sha256']
                or urlsplit(row['url']).netloc != 'cdn.who.int'
                or urlsplit(row['url']).fragment != urlsplit(url).fragment):
            raise ValueError('世卫组织新旧文件不一致')
        url = row['url']
    if row['url'] != url or url == r['reference']:
        raise ValueError('另册链接不符 ' + code)
    return e, position(code, e)


def files(row):
    if row['registered']:
        yield row['registered']
        if 'attachment' in row['registered']:
            yield row['registered']['attachment']
    yield row['parallel']


def verified(rows):
    records, topics, bank = registry()
    anchors = {r['id']: r for r in read(H / 'R788/anchors.json')}
    if [p['id'] for p in rows] != list(records):
        raise ValueError('待核登记不完整或顺序有变')
    seen = {}
    for item in rows:
        code = item['id']
        r = records[code]
        t = topics[r['topic']]
        if t['subject'] != r['subject'] or not item['discussion'].endswith(('？', '。')):
            raise ValueError('对读资料与学科不符 ' + code)
        for entry in files(item):
            if (not re.fullmatch(r'data/V\d{3}(?:b|cdn)?\.(?:html|csv|pdf|jpg|json|xlsx)', entry['file'])
                    or not re.fullmatch('[0-9a-f]{64}', entry['sha256'])
                    or seen.setdefault(entry['file'], entry['sha256']) != entry['sha256']):
                raise ValueError('文件名或摘要错误 ' + code)
        first = primary(code, r, item['registered'], anchors, t)
        second = parallel(code, r, item['parallel'], t)
        for e in (first[0], second[0]):
            if e is None:
                continue
            ids = e['diagnostic_questions']
            if (any(bank[q]['topic'] != r['topic'] or bank[q]['type'] != 'choice' for q in ids)
                    or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
                raise ValueError('题对不符 ' + code)
        yield item, r, t, first, second, bank


class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.data, self.skip = [], False

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'noscript'):
            self.skip = True

    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'noscript'):
            self.skip = False

    def handle_data(self, text):
        if not self.skip:
            self.data.append(text)


def normalize(text):
    return re.sub(r'\s+', '', unicodedata.normalize('NFKC', text)).lower()


def replay(rows, folder):
    from PIL import Image
    import pypdfium2 as pdf
    checked = set()
    for item, r, t, first, second, bank in verified(rows):
        for record in files(item):
            f = folder / record['file']
            if f not in checked:
                with f.open('rb') as stream:
                    if hashlib.file_digest(stream, 'sha256').hexdigest() != record['sha256']:
                        raise ValueError('文件摘要变化 ' + f.name)
                checked.add(f)
            if 'marks' in record:
                raw = f.read_bytes()
                if raw.startswith(b'\x1f\x8b'):
                    raw = gzip.decompress(raw)
                try:
                    text = raw.decode()
                except UnicodeDecodeError:
                    text = raw.decode('gb18030', 'replace')
                if f.suffix == '.html':
                    body = Text()
                    body.feed(text)
                    text = ' '.join(body.data)
                if any(normalize(w) not in normalize(text) for w in record['marks']):
                    raise ValueError('正文定位失败 ' + item['id'])
            elif f.suffix == '.pdf':
                with pdf.PdfDocument(f) as doc:
                    page = doc[second[1][2] - 1]
                    bitmap = page.render(scale=180 / page.get_width())
                    bitmap.close()
                    page.close()
            elif f.suffix == '.jpg':
                with Image.open(f) as pic:
                    pic.verify()
    return len(checked)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path)
    args = parser.parse_args()
    rows = read(HERE / 'proof.json')
    count = sum(1 for _ in verified(rows))
    print('R797 ·', count, '处原登记与同知识点另册书页')
    if args.sources:
        print('原件复验', replay(rows, args.sources))
