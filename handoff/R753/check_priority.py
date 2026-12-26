"""Recheck source fingerprints for V109 and V224–V243 without touching either bank."""
import argparse
from hashlib import sha256
from http.client import HTTPException
import json
from pathlib import Path
from urllib.request import urlopen


HERE = Path(__file__).resolve().parent


def sources():
    primary, sample = json.loads((HERE / 'priority.json').read_bytes())['rechecked']
    previous = json.loads((HERE.parent.parent / primary['base']).read_bytes())
    refs = primary['sources'].copy()
    for key, source in refs.items():
        if any(previous['sources'][key][field] != source[field] for field in ('url', 'sha256')):
            raise ValueError('R749 source mismatch: ' + key)
    refs.update(zip(('cover', 'contents'), sample['sources'], strict=True))
    return refs


def retrieve(url):
    with urlopen(url, timeout=40) as response:
        return response.read()


def lower_books(records):
    """Only the primary English lower volume for grade six, grouped by editor."""
    target = {'zxxxd': '小学', 'zxxxk': '英语', 'zxxnj': '六年级', 'zxxcc': '下册'}
    for row in records:
        tags = {tag['tag_dimension_id']: tag['tag_name'] for tag in row['tag_list']}
        if all(tags.get(k) == v for k, v in target.items()):
            yield tags.get('zxxbb', ''), row['id'], row['title']


def compare(refs, fetch=retrieve):
    changed, unavailable, books = [], [], []
    shards = [ref['url'] for key, ref in refs.items() if key.startswith('C') and key != 'C0']
    for key, ref in refs.items():
        try:
            data = fetch(ref['url'])
            digest = sha256(data).hexdigest()
            if digest != ref['sha256']:
                changed.append(key)
                print(key, '内容已变，需复核', digest)
            if key == 'C0':
                manifest = json.loads(data)
                if manifest['module'] != 'tch_material' or manifest['urls'].split(',') != shards:
                    # Never substitute the old four parts for a new or incomplete catalog.
                    print('目录分片已变，请重新核对国家平台清单。')
                    return 2
            elif key.startswith('C'):
                books.extend(lower_books(json.loads(data)))
        except (OSError, HTTPException, ValueError, KeyError, TypeError) as error:
            unavailable.append(key)
            print(key, '本次未核实', error)
    if not any(key.startswith('C') for key in unavailable):
        print('小学英语六下目录条数', len(books))
        for edition, uid, title in books:
            if '人教版' in edition:
                print(edition, uid, title)
    print('与登记一致', len(refs) - len(set(changed + unavailable)),
          '需重看', changed, '未核实', unavailable)
    print('本次仅检查资料变化，不确认活动页码。')
    return 2 if unavailable else int(bool(changed))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--online', action='store_true', help='联网比对国家平台目录、数学原站及英语样本')
    args = parser.parse_args()
    refs = sources()
    if args.online:
        raise SystemExit(compare(refs))
    for name, ref in refs.items():
        print(name, ref['sha256'], ref['url'])
