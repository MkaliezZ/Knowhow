"""Compare the R829 delivery with R828. Use --git to check the source files as well."""
import argparse
import csv
from hashlib import sha256
from io import BytesIO, TextIOWrapper
from itertools import zip_longest
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
BASE = 'e22b8cb14b485dc8ba3ff1e19dd923daf2953c8d'
R828 = ROOT / 'handoff/R828/Knowhow-R828.zip'
R829 = ROOT / 'handoff/R829/Knowhow-R829.zip'
R828_SHA256 = 'c50124cb4d2c96873bb450594ecd690a181dbb1c3990dfd9382b388cd9f056b0'
SHADOW = 'science.shadow-blocking-path-start'


def require(condition, message):
    if not condition:
        raise AssertionError(message)


def frozen_members(archive):
    names = archive.namelist()
    require(len(names) == len(set(names)), 'Duplicate ZIP entry')
    return {n for n in names if n.startswith('audio/') or
            (n.startswith('核验/英数') and n.endswith('.csv')) or
            n in {'核验/关联.csv', '核验/推荐关联.csv', '核验/自测.csv'}}


def rows(archive, name):
    with TextIOWrapper(archive.open(f'核验/{name}.csv'), encoding='utf-8-sig', newline='') as src:
        yield from csv.DictReader(src, strict=True)


def missing_originals(archive):
    # Compare the raw records, including CSV quoting and line endings. Other deferrals may change.
    lines = BytesIO(archive.read('核验/暂缓.csv')).readlines()
    reader = csv.reader((line.decode() for line in lines), strict=True)
    header = next(reader)
    start = reader.line_num
    missing = {}
    seen = set()
    for fields in reader:
        require(len(fields) == len(header), 'Malformed deferral record')
        row = dict(zip(header, fields))
        tid = row['原任务编号']
        require(tid not in seen, f'Duplicate deferral: {tid}')
        seen.add(tid)
        if row['类型'] == '缺课标原件':
            missing[tid] = b''.join(lines[start:reader.line_num])
        start = reader.line_num
    require(len(missing) == 9, f'Expected nine missing originals, got {len(missing)}')
    return missing


def check_tasks(old, new):
    # Keep the original pair even when the grade or the standards registration changes.
    allowed = {'主年级', '课标匹配', '登记文件/来源/从零起条号'}
    for before, after in zip_longest(rows(old, '条目'), rows(new, '条目')):
        require(before and after, 'Task count changed')
        if before == after:
            continue
        tid = before['原编号']
        require(tid == SHADOW and before.keys() == after.keys(), f'Changed task: {tid}')
        changed = {k for k in before if before[k] != after[k]}
        require(changed <= allowed, f'{tid} changed protected fields: {changed - allowed}')

    def reviewed_pairs(archive):
        return sorted((r['原任务编号'], r['题型'], r['核对题号']) for r in rows(archive, '逐题定位'))

    require(reviewed_pairs(old) == reviewed_pairs(new), 'Original review question IDs changed')


def check_archives(old, new):
    names = frozen_members(old)
    require(names == frozen_members(new), 'Changed set of protected tables or audio files')
    for name in sorted(names):
        require(old.read(name) == new.read(name), name)
    check_tasks(old, new)
    require(missing_originals(old) == missing_originals(new), 'Missing-original records changed')
    # Check the actual lesson payload in the reader independently of the exported CSVs.
    html = old.read('index.html').decode()
    start = html.index('{"moves":')
    _, end = json.JSONDecoder().raw_decode(html, start)
    require(new.read('index.html').count(html[start:end].encode()) == 1,
            'Embedded R828 English and maths lessons changed')
    print(f'R829 verified task pairs, nine deferrals, lessons and {len(names)} unchanged files')


def check_git():
    # Opt in only when comparing this checkout to R828. Later releases may edit the live catalog.
    paths = [
        'content/*/english*.json', 'content/*/math*.json', 'content/curriculum.json',
        'content/concepts.json', 'content/question-history.json', 'content/essentials/relations.json',
        'content/standards/core-nine*.json', 'content/practice/grade-*.json',
        'content/practice/*-question-sections.json', 'content/practice/volume-pairs.json',
        'content/practice/web-anchor-checks.json', 'content/textbooks/essential-links.json',
        'content/textbooks/five-four-*.json', 'content/textbooks/reference-notes.json',
    ]
    changed = subprocess.check_output(
        ['git', 'diff', '--name-only', '--no-renames', '-z', BASE, '--', *paths], cwd=ROOT)
    added = subprocess.check_output(
        ['git', 'ls-files', '--others', '--exclude-standard', '-z', '--', *paths], cwd=ROOT)
    files = (changed + added).decode().split('\0')[:-1]
    require(not files, f'Changed R828 catalog files: {files}')
    print(f'R829 English, maths and shared catalog files match {BASE[:8]}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--git', action='store_true', help='Also compare source files with R828 in Git')
    args = parser.parse_args()
    require(sha256(R828.read_bytes()).hexdigest() == R828_SHA256, 'R828 baseline ZIP changed')
    with ZipFile(R828) as prior, ZipFile(R829) as current:
        check_archives(prior, current)
    if args.git:
        check_git()
