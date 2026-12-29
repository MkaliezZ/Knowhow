"""Trace V224–V243 through local Git history. Pass --csv PATH for the 54 distinct records."""
import argparse
from collections import Counter
import csv
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[2]
REV = '77e313c4f5bd0117e479edec3eb8c4c21a2688c4'
FILES = ('content/curriculum.json', 'content/subjects/english-primary.json', 'content/subjects/english.json')
CATALOG = 'https://www.yeyulingfeng.com/a/1496274.html'
PILOT = 'https://www.pep.com.cn/xw/zt/hd/12/djtjc/202409/t20240913_1995521.html'
NEW = '人教版 PEP（三年级起点·新教材）'
OLD = '人教版 PEP（三年级起点·2013年审定教材）'


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def source(e):
    ref = e.get('reference')
    if e['name'] == OLD:
        check('1417c7bc-52d9-4c4d-92fd-796a92a6d275' in ref, ref)
        return '2013年审定本'
    check(e['name'] == NEW and ref in (CATALOG, PILOT, None), e)
    check(e.get('reader') == (PILOT if ref == PILOT else None), e)
    if not ref:
        check('原创拓展' in e['location'] and '未核实对应原页' in e['location'], e)
        return '原创拓展'
    return '目录' if ref == CATALOG else '试教'


def key(code, e):
    return code, json.dumps(e, sort_keys=True, ensure_ascii=False)


def historical(codes):
    log = git('log', '--reverse', '--raw', '--no-abbrev', '--format=@%H', REV, '--', *FILES)
    commits = snapshots = 0
    first = {}
    # Only decode the selected topic objects. Later arrays include large question banks.
    ids = re.compile(rb'"id": "(english\.[a-z0-9-]+)"')
    with subprocess.Popen(['git', 'cat-file', '--batch'], cwd=ROOT,
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE) as batch:
        for line in log.decode().splitlines():
            if line.startswith('@'):
                commit = line[1:]
                commits += 1
            if not line.startswith(':'):
                continue
            _, _, _, blob, status, path = line.split()
            if status == 'D':
                continue
            snapshots += 1
            batch.stdin.write(blob.encode() + b'\n')
            batch.stdin.flush()
            oid, kind, size = batch.stdout.readline().split()
            check(kind == b'blob' and oid.decode() == blob, blob)
            raw = batch.stdout.read(int(size) + 1)
            end = raw.index(b'\n  ]', raw.index(b'"topics": ['))
            for match in ids.finditer(raw, 0, end):
                tid = match[1].decode()
                if tid not in codes:
                    continue
                start = raw.rindex(b'\n    {', 0, match.start())
                stop = raw.index(b'\n    }', match.end()) + 6
                topic = json.loads(raw[start:stop])
                check(topic['id'] == tid, tid)
                for i, e in enumerate(topic.get('editions', [])):
                    if e.get('volume') != '六年级下册' or 'PEP' not in e['name']:
                        continue
                    k = key(codes[tid], e)
                    if k not in first:
                        lines = [m.start() for m in re.finditer(rb'"location": ', raw[start:stop])]
                        pos = start + lines[i]
                        check(e['location'].encode() in raw[pos:raw.index(b'\n', pos)], (commit, tid))
                        first[k] = (commit, path, raw.count(b'\n', 0, pos) + 1, tid, e)
        batch.stdin.close()
        check(batch.wait() == 0, 'git cat-file failed')
    check((commits, snapshots, len(first)) == (445, 481, 54), (commits, snapshots, len(first)))
    return first


def verify(out):
    rows = git('show', REV + ':handoff/R754/priority.csv').decode('utf-8-sig').splitlines()
    codes = {r['知识点编号']: r['组号'] for r in csv.DictReader(rows) if r['学科'] == '英语'}
    check(set(codes.values()) == {f'V{n}' for n in range(224, 244)}, codes)
    history = historical(codes)
    current = [key(codes[t['id']], e) for path in FILES[:2]
               for t in json.loads(git('show', REV + ':' + path))['topics'] if t['id'] in codes
               for e in t['editions'] if e.get('volume') == '六年级下册' and 'PEP' in e['name']]
    check(len(current) == len(set(current)) == 53 and set(current) < history.keys(), 'Snapshot mismatch')
    counts = Counter(source(history[k][-1]) for k in current)
    check(counts == {'目录': 14, '试教': 8, '原创拓展': 13, '2013年审定本': 18}, counts)
    check(Counter(v[0][:8] for v in history.values()) == {
        'a02ec4e9': 14, '90dfae5d': 18, '89e5c46b': 8, 'befa8633': 13, '424fc45f': 1}, 'Origin mismatch')
    removed, = history.keys() - set(current)
    old = history[removed][-1]
    now, = [history[k] for k in current if k[0] == 'V238' and source(history[k][-1]) == '目录']
    check(removed[0] == 'V238' and old['reference'] == now[-1]['reference'] == CATALOG
          and old['location'].endswith('p.26 · 主题应用') and now[0].startswith('424fc45f')
          and 'p.26 不作印刷页证据' in now[-1]['location'], 'V238')
    if out:
        with out.open('w', encoding='utf-8-sig', newline='') as stream:
            writer = csv.writer(stream)
            writer.writerow(['组号', '知识点编号', '首次提交', '文件', '定位行', '来源', '原定位', '网址', '题号', '保留至77e313c4'])
            for k in sorted(history, key=lambda k: k[0]):
                sha, path, line, tid, e = history[k]
                writer.writerow([k[0], tid, sha, path, line, source(e), e['location'], e.get('reference'),
                                 ' '.join(e.get('diagnostic_questions', [])), '是' if k in current else '否'])
    print('R821 · 445 次提交 · 481 份文件快照 · 54 种登记 · 77e313c4 保留 53 条')
    print('新版 35 条含目录 14、试教 8、原创 13。旧版 18 条。仅 V238 的目录登记被替换，链接未变。')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--csv', type=Path)
    verify(parser.parse_args().csv)
