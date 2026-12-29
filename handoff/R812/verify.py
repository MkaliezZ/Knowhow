"""Reproduce supplemental locators and check their separation from the question bank."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
import re
from runpy import run_path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
FILES = {
    'lecture.mp4': ('https://learncheme.com', 135),
    'ecology.pdf': ('https://www.mee.gov.cn', 147),
    'water.pdf': ('http://www.mwr.gov.cn', 42),
}
# Observations from the individual frames and printed footers, never an inferred offset.
POSITIONS = {
    'V031': ('lecture.mp4', [(None, 92), (None, 117)]),
    'V032': ('lecture.mp4', [(None, 32), (None, 92), (None, 117)]),
    'V041': ('ecology.pdf', [(123, 127)]),
    'V042': ('ecology.pdf', [(123, 127)]),
    'V044': ('water.pdf', [(11, 16), (22, 27), (29, 34)]),
    'V048': ('ecology.pdf', [(46, 50), (48, 52), (55, 59), (56, 60)]),
    'V049': ('ecology.pdf', [(7, 11), (8, 12), (11, 15), (20, 24), (22, 26)]),
}


def evidence():
    return json.loads((HERE / 'evidence.json').read_text(encoding='utf-8'))


def supplements():
    data = evidence()
    if data['assets'].keys() != FILES.keys() or data['readings'].keys() != POSITIONS.keys():
        raise ValueError('资料或登记条数不符')
    for name, (origin, length) in FILES.items():
        asset = data['assets'][name]
        url = urlsplit(asset['url'])
        if (f'{url.scheme}://{url.netloc}' != origin or url.query or url.fragment
                or not url.path.endswith(Path(name).suffix) or asset['length'] != length
                or not re.fullmatch('[0-9a-f]{64}', asset['sha256'])):
            raise ValueError('资料来源或长度有误 ' + name)
    result = {}
    for code, (name, expected) in POSITIONS.items():
        item = data['readings'][code]
        asset = data['assets'][name]
        observed = [(loc['printed'], loc['file']) for loc in item['locations']]
        if item['asset'] != name or observed != expected or not item['note'].strip():
            raise ValueError('核对定位 ' + code)
        links = []
        for loc in item['locations']:
            label, pos, page = loc['label'], loc['file'], loc['printed']
            if not label.strip() or not 0 < pos <= asset['length']:
                raise ValueError('定位越界 ' + code)
            if page is None:
                text = f'{pos // 60:02d}:{pos % 60:02d} · {label}'
                anchor = f'#t={pos}'
            else:
                text = f'{label} · 印刷第 {page} 页 / PDF 第 {pos} 页'
                anchor = f'#page={pos}'
            links.append(dict(label=text, url=asset['url'] + anchor))
        title = ('看视频 · ' if name.endswith('.mp4') else '另查公报 · ') + asset['name']
        result[code] = dict(title=title, note=item['note'], links=links)
    return result


def table():
    index = json.loads((ROOT / 'content/textbooks/source-pairs.json').read_text(encoding='utf-8'))
    details = supplements()
    fieldwork = run_path(str(HERE.parent / 'R813/observations.py'))['supplements']()
    if details.keys() & fieldwork.keys():
        raise ValueError('补充资料编号重叠')
    expected = run_path(str(HERE.parent / 'R815/supplements.py'))['add_to']({**details, **fieldwork})
    data = evidence()
    out = io.StringIO()
    rows = csv.writer(out, lineterminator='\n')
    rows.writerow(('编号', '知识点编号', '原登记状态', '原登记入口', '基础题', '迁移题', '补充资料',
                   '查阅内容', '印刷页', 'PDF页', '视频秒数', '补充链接'))
    questions = set()
    for topic, group in index.items():
        for pair in group:
            code = pair['id']
            if pair.get('supplement') != expected.pop(code, None):
                raise ValueError('补充资料与索引不符 ' + code)
            extra = details.pop(code, None)
            if not extra:
                continue
            orig = pair['registered']
            prev = orig['previous']
            if pair['status'] != '网页未见分页' or '#page=' in orig['url'] or '印刷第' in orig['locator']:
                raise ValueError('原登记误用补充页码 ' + code)
            basic, transfer = prev['diagnostic_questions']
            for q, kind in [(basic, '-basic'), (transfer, '-transfer')]:
                if not q.startswith(topic + '.') or not q.endswith(kind) or q in questions:
                    raise ValueError('原登记配题错位 ' + code)
                questions.add(q)
            item = data['readings'][code]
            for loc, link in zip(item['locations'], extra['links'], strict=True):
                page = loc['printed']
                rows.writerow((code, topic, pair['status'], orig['url'], basic, transfer,
                               data['assets'][item['asset']]['name'], loc['label'], page,
                               loc['file'] if page else '', '' if page else loc['file'], link['url']))
    if details or expected or len(questions) != 14:
        raise ValueError('原登记或配题遗漏')
    return out.getvalue().encode('utf-8-sig')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path, help='folder with lecture.mp4, water.pdf and ecology.pdf')
    args = parser.parse_args()
    if args.originals:
        for name, asset in evidence()['assets'].items():
            with (args.originals / name).open('rb') as stream:
                digest = hashlib.file_digest(stream, 'sha256').hexdigest()
            if digest != asset['sha256']:
                raise ValueError('原文件不同 ' + name)
            print(name, digest)
    dest = HERE / 'locators.csv'
    expected = table()
    if args.write:
        dest.write_bytes(expected)
    if dest.read_bytes() != expected:
        raise ValueError('定位表与原始记录不符')
    print('7 registrations, 14 questions, 13 distinct printed pages, 3 distinct timestamps')
