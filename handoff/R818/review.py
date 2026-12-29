"""Verify the second set of teaching decisions and build references for all 486 tasks."""
import argparse
from hashlib import sha256
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
PRIOR = run_path(str(HERE.parent / 'R816/review.py'))
check, read, rows = (PRIOR[key] for key in ('check', 'read', 'rows'))


def books():
    extra = read(HERE / 'standards.json')
    known = PRIOR['books']()
    check(len(extra) == 5 and not extra.keys() & known.keys(), extra.keys())
    for key, b in extra.items():
        check(b['url'].startswith('https://') and '#' not in b['url']
              and b['offset'] == 3 and len(b['sha256']) == 64 and b['leaves'] > 0, key)
    return {**known, **extra}


def apply_review(tasks):
    previous = PRIOR['apply_review'](tasks)
    pending = {k for k, v in tasks.items() if 'refs' not in v}
    check(len(tasks) == 486 and len(pending) == 272, len(pending))
    subjects = {**PRIOR['SUBJECTS'], '化学': 'chemistry', '技术与工程': 'technology-engineering'}
    sources = books()
    counts, used = PRIOR['review_entries'](tasks, pending, sources, HERE / 'review.csv', subjects)
    check(counts == {'同条': 215, '分条': 41, '仅基础': 5, '仅迁移': 5, '不认定': 6}, counts)
    check(len(used) == 109 and len(previous | used) == 175, used)
    check({s for s, _ in previous | used} == sources.keys(), sources.keys())
    for key, task in tasks.items():
        check(task['refs'] and task['status'].startswith('复核 · '), key)
    print('R818', counts, len(used), 'standard pages,', len(previous | used), 'overall')


def originals(directory):
    files = {name + '.pdf': b['sha256'] for name, b in books().items()}
    for page in rows(HERE.parent / 'R811/pages.csv'):
        digest = page['SHA-256']
        suffix = '.jpg' if page['核对文件'] == 'scan' else '.pdf'
        name = digest[:16] + suffix
        check(files.setdefault(name, digest) == digest, name)
    check(len(files) == 304, len(files))
    for name, digest in files.items():
        check(sha256((directory / name).read_bytes()).hexdigest() == digest, name)
    print('287 textbook or teacher-guide files and 17 standards verified')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--originals', type=Path, required=True)
    originals(parser.parse_args().originals)
