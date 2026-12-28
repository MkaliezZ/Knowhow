"""Check the science reading links against R792, optionally replaying saved responses."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.parse import urldefrag

HERE = Path(__file__).resolve().parent
PENDING = HERE.parent / 'R792/remaining.json'
SUBJECTS = {'化学', '地理', '生物', '科学', '信息科技'}
ARCHIVES = {'V043', 'V054', 'V056', 'V057', 'V058', 'V059', 'V060'}
SPECIAL = {'V016': ('课程源稿', 'rst'), 'V143': ('词条接口', 'json'), 'V206': ('观测数据', 'csv')}


def check(folder=None):
    scope = [x for x in json.loads(PENDING.read_text(encoding='utf-8')) if x['subject'] in SUBJECTS]
    with (HERE / 'recheck.csv').open(encoding='utf-8-sig', newline='') as f:
        entries = list(csv.DictReader(f))
    if len(entries) != 55 or [x['id'] for x in scope] != [r['登记号'] for r in entries]:
        raise ValueError('理科待核范围或顺序变化')
    unique = {}
    for old, row in zip(scope, entries, strict=True):
        key = old['id']
        original = old['reference']
        evidence = old['sources'][0]
        status = '404' if key == 'V057' else '403' if key in ARCHIVES or key == 'V016' else '200'
        alternate = key in ARCHIVES or key in ('V016', 'V143')
        source = evidence['url'] if alternate else original
        default = '出版社目录' if old['kind'] == 'index' else '网页存档' if key in ARCHIVES else '原网页'
        kind, suffix = SPECIAL.get(key, (default, 'html'))
        locator = evidence['locator']
        if key in ('V041', 'V042'):
            locator = '国家防灾减灾救灾委员会办公室 应急管理部发布2025年' + locator.removesuffix('（摘要按原始 gzip 响应）')
        expected = (old['subject'], old['topic'], old['status'], original, status, kind, source, locator)
        if tuple(row[c] for c in ('学科', '知识点编号', '原登记状态', '原登记地址', '本次原址HTTP',
                                  '核对材料', '实读地址', '定位提示')) != expected:
            raise ValueError('原登记、材料或定位变化 ' + key)
        url = urldefrag(source).url
        size, digest = int(row['字节数']), row['实读SHA-256']
        filename = unique.setdefault(url, (f'{key}.{suffix}', size, digest))[0]
        if (unique[url] != (row['复验文件'], size, digest) or size < 1
                or not re.fullmatch('[0-9a-f]{64}', digest) or not all(row['核对标记'].split('|'))):
            raise ValueError('同址文件名、字节数、摘要或标记异常 ' + key)
        if key in ('V016', 'V043', 'V057', 'V143', 'V206') and digest != evidence['sha256']:
            raise ValueError('固定版本与前次存档不符 ' + key)
        if key == 'V025' and '四皇后问题' not in row['核对标记'].split('|'):
            raise ValueError('需区分项目十与项目十一至十三')
        if folder:
            raw = (folder / filename).read_bytes()
            if len(raw) != size or sha256(raw).hexdigest() != digest:
                raise ValueError('实读文件发生变化 ' + key)
            text = raw.decode('utf-8').casefold()
            if not all(marker.casefold() in text for marker in row['核对标记'].split('|')):
                raise ValueError('缺少定位标记 ' + key)
            if key == 'V143':
                term = json.loads(raw)
                if term['termId'] != 556412 or term['termName'] != 'cell culture' or not term['definition']['text']:
                    raise ValueError('词条不符')
            if key == 'V206' and len(raw.splitlines()[2:]) != 13:
                raise ValueError('观测记录数不符')
    kinds = Counter(r['核对材料'] for r in entries)
    if len(unique) != 42 or kinds != {'原网页': 35, '出版社目录': 10, '网页存档': 7, '课程源稿': 1,
                                     '词条接口': 1, '观测数据': 1}:
        raise ValueError('材料范围变化')
    if folder:
        import pypdfium2 as pdf

        paper = folder / 'V039.paper.pdf'
        if sha256(paper.read_bytes()).hexdigest() != '475ae52df0b4ba6252016c75ee6db83db26a03baa6b2d5bae793ff22addf6fd8':
            raise ValueError('报纸对读文件变化')
        with pdf.PdfDocument(paper) as doc:
            page = doc[0]
            body = re.sub(r'\s+', '', page.get_textpage().get_text_range())
            fields = ('文化12', '2020年3月27日', '常钦', '李刚', '我国海域可燃冰第二次试采成功',
                      '1个月', '60天', '86.14万立方米', '2.87万立方米')
            if len(doc) != 1 or any(s not in body for s in fields):
                raise ValueError('试采对读报道、版次或数据有变')
        latest = (folder / 'V057.current.html').read_bytes()
        if (sha256(latest).hexdigest() != '8d1b90114dcbbb16c9580c74633170dc87f5d7ba4c6c6beccd76e01440de3b12'
                or latest.count(b'class="accordion-item"') != 25 or b'c729281' in latest
                or b'what harm do locusts do' in latest.lower()):
            raise ValueError('粮农组织现行问答版本变化，请复核标题及旧锚点')
    return len(entries), len(unique)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='按复验文件列存放解压 HTTP 响应体的目录')
    count, files = check(parser.parse_args().sources)
    print(f'R800 · {count} 处待核理科登记，{files} 份核对材料，保留原分页状态')
