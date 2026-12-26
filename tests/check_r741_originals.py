"""Check cached original files against the four R741 manifests without network access."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import sys


MANIFESTS = {'sources': 110, 'standards': 20, 'alternate-sources': 23, 'oral-sources': 61}


def digest(path):
    result = sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            result.update(chunk)
    return result.hexdigest()


def check(directories):
    batch = next((p / 'handoff/R741' for p in Path(__file__).resolve().parents
                  if (p / 'handoff/R741').is_dir()), None)
    if batch is None:
        raise ValueError('未找到仓库中的 handoff/R741')
    manifests = {}
    expected = set()
    for name, count in MANIFESTS.items():
        records = json.loads((batch / (name + '.json')).read_bytes())
        if len(records) != count:
            raise ValueError(f'{name}.json 应有 {count} 条记录')
        manifests[name] = records
        expected.update(row['sha256'] for row in records.values())
    if len(expected) != 159:
        raise ValueError('四份清单应对应 159 份不同的原件')

    # The digest belongs to the whole PDF, even when several pages are listed.
    missing = expected.copy()
    for path in (p for directory in directories for p in directory.rglob('*')):
        if path.is_file() and not path.is_symlink():
            missing.discard(digest(path))
            if not missing:
                break

    total = 0
    for name, records in manifests.items():
        matched = 0
        for url, row in records.items():
            if row['sha256'] in missing:
                codes = '、'.join(row['codes'])
                print(f"未匹配 {codes}　{row['book']} 印刷第 {row['printed']} 页　{url}", file=sys.stderr)
            else:
                matched += 1
        print(f'{name}.json　{matched}/{len(records)}')
        total += matched
    print(f'清单 {total}/{sum(MANIFESTS.values())}，原件 SHA-256 匹配 {len(expected) - len(missing)}/{len(expected)}')
    return int(bool(missing))


def main():
    parser = argparse.ArgumentParser(description='递归核对 R741 教材、课标和异版教材的原件 SHA-256。'
                                     '文件名不限，PDF 请提供整份原件。')
    parser.add_argument('directories', type=Path, nargs='+', metavar='目录', help='本地原件目录，可指定多个')
    args = parser.parse_args()
    for directory in args.directories:
        if not directory.is_dir():
            parser.error(f'目录不存在或不是目录　{directory}')
    try:
        return check(args.directories)
    except (OSError, ValueError, KeyError) as exc:
        parser.error(str(exc))


if __name__ == '__main__':
    sys.exit(main())
