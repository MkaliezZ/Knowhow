"""Check the science entries present in curriculum.json, outside the R791 inventory."""
import csv
import hashlib
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def records():
    with (HERE / 'primary.csv').open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def pages():
    """One page per verified reference, preserving separate editions in the CSV."""
    book = json.loads((ROOT / 'content/curriculum.json').read_bytes())
    source = {(t['id'], str(i)): (t, e) for t in book['topics'] if t['subject'] == '科学'
              for i, e in enumerate(t['editions'])}
    index = {}
    for row in records():
        key = row['知识点'], row['登记序号']
        t, e = source.pop(key)
        ref = row['原登记']
        if ((ref, row['教材'], row['册次'], row['课名'], int(row['主年级']), int(row['教材年级']))
                != (e['reference'], e['name'], e['volume'], e.get('chapter', ''), t['grade'], e['grade'])
                or [row['基础题'], row['迁移题']] != e.get('diagnostic_questions', ['', ''])):
            raise ValueError(f'科学登记不符 {key}')
        if not row['印刷页']:
            if (key != ('science.control-variables', '0') or row['基础题']
                    or not ref.endswith('#page=33') or row['整册对应页'] or row['PDF页']):
                raise ValueError(f'传课目录不是课本页 {key}')
            continue
        printed, leaf = int(row['印刷页']), int(row['PDF页'])
        url, scan = row['整册对应页'], row['平台原图']
        if (min(printed, leaf) <= 0 or not url.endswith(f'#page={leaf}')
                or not re.search(rf'印刷第\s*{printed}(?!\d)', e['location'])
                or not re.fullmatch('[a-f0-9]{64}', row['整册SHA-256'])
                or not row['说明']):
            raise ValueError(f'印刷页或文件页不符 {key}')
        page = dict(printed=printed, pdf=leaf, url=url, note=row['说明'])
        if scan:
            if not scan.endswith(f'/image/{leaf}.jpg') or not re.fullmatch('[a-f0-9]{64}', row['原图SHA-256']):
                raise ValueError(f'书影不符 {key}')
            if ref != scan:
                page['scan'] = scan
        if ref not in (scan, url) and not (ref.startswith('https://basic.smartedu.cn/')
                                           and ref.endswith(f'&page={leaf}') and scan):
            raise ValueError(f'原登记未指向同一页 {key}')
        if index.setdefault(ref, page) != page:
            raise ValueError(f'同一原页登记冲突 {key}')
    if source or len(index) != 8:
        raise ValueError('科学登记缺漏')
    return index


def verify(directory):
    files = {}
    for row in records():
        for kind in ('整册', '原图'):
            name, digest = row[kind + '文件'], row[kind + 'SHA-256']
            if name and (Path(name).name != name or files.setdefault(name, digest) != digest):
                raise ValueError(f'文件名或摘要不符 {name}')
    for name, digest in files.items():
        with (Path(directory) / 'primary' / name).open('rb') as stream:
            if hashlib.file_digest(stream, 'sha256').hexdigest() != digest:
                raise ValueError(f'原件内容不符 {name}')
    return len(files)


if __name__ == '__main__':
    print(f'科学教材核对通过，共 {len(pages())} 个可定位的原登记地址。')
