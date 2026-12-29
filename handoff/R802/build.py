"""Build live source comparisons without assigning alternate pagination to the registration."""
import argparse
from collections import defaultdict
import csv
import io
import json
from pathlib import Path
from runpy import run_path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
INDEX = ROOT / 'content/textbooks/source-pairs.json'
BASE = HERE.parent / 'R797'
V = run_path(str(BASE / 'verify.py'))
read = V['read']


def sources():
    # Original and parallel are independently bound to exact catalog entries.
    supplements = run_path(str(HERE.parent / 'R812/verify.py'))['supplements']()
    fieldwork = run_path(str(HERE.parent / 'R813/observations.py'))['supplements']()
    if supplements.keys() & fieldwork.keys():
        raise ValueError('重复的补充资料登记')
    supplements.update(fieldwork)
    supplements = run_path(str(HERE.parent / 'R815/supplements.py'))['add_to'](supplements)
    items = read(BASE / 'proof.json')
    registry = defaultdict(list)
    for p, gap, t, first, second, _ in V['verified'](items):
        code = p['id']
        orig, hint, link = first
        if orig is None:
            orig, = (e for e in t['editions'] if e.get('reference') == gap['reference'])
            if code != 'V065' or orig.get('diagnostic_questions'):
                raise ValueError('原站仅有验证页，不能分配题目')
        alt, (position, printed, pdf) = second
        if not (printed or code == 'V086' and pdf == 14) or orig == alt:
            raise ValueError('另册缺少独立页码或叶面 ' + code)
        if code == 'V065':
            hint = '原站未取得正文。参读新华社通稿，练习取自《人民日报海外版》。'
        def source(edition, url, locator):
            if not locator or urlsplit(url).scheme not in ("https", "http") or not urlsplit(url).hostname:
                raise ValueError('缺少入口或定位 ' + code)
            return dict(index=t['editions'].index(edition), url=url, locator=locator, previous=edition)

        record = dict(id=code, status=gap['status'], discussion=p['discussion'],
                      registered=source(orig, link, hint),
                      parallel=source(alt, p['parallel']['url'], position))
        if code == 'V065':
            record['extra'] = dict(label='新华社通稿', url=read(BASE / 'chronicle.json')['wire']['url'])
        elif code == 'V076':
            record['extra'] = dict(label='下载原表（XLSX）', url=p['registered']['attachment']['url'])
        elif code == 'V016':
            record['extra'] = dict(label='课程源稿第 92–106 行',
                                   url='https://github.com/MobileCSP/MobileCSP/blob/'
                                       'a2a17347b9619df8728594b17bb83af2a78a7d1e/'
                                       '_sources/Unit1-Getting-Started/App-Inventor-Setup.rst#L92-L106')
        if code in supplements:
            record['supplement'] = supplements.pop(code)
        registry[t['id']].append(record)
    if supplements:
        raise ValueError('Unknown source codes: ' + str(sorted(supplements)))
    return registry


def artifacts():
    pairs = sources()
    rows = []
    questions, groups, locations = set(), set(), set()
    for tid, items in pairs.items():
        for x in items:
            a, b = x['registered'], x['parallel']
            for side in (a, b):
                ids = side['previous'].get('diagnostic_questions')
                if ids:
                    questions.update(ids)
                    groups.add(tuple(ids))
                    locations.add((tid, side['index']))
            rows.append([x['id'], tid, a['index'], a['url'], a['locator'], x['status'],
                         b['index'], b['url'], b['locator'], x['discussion']])
    counts = (len(rows), len(pairs), len(locations), len(groups), len(questions))
    if counts != (76, 70, 145, 144, 288):
        raise ValueError(counts)
    out = io.StringIO(newline='')
    writer = csv.writer(out, lineterminator='\n')
    writer.writerow(['登记号', '知识点编号', '原登记索引', '原件阅读入口', '原件位置', '原版页码状态',
                     '另册索引', '另册入口', '仅适用另册的位置', '对读追问'])
    writer.writerows(sorted(rows))
    return {INDEX: (json.dumps(pairs, ensure_ascii=False, indent=2) + '\n').encode(),
            HERE / 'sources.csv': out.getvalue().encode('utf-8-sig')}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    for path, expected in artifacts().items():
        if args.write:
            path.write_bytes(expected)
        if path.read_bytes() != expected:
            raise ValueError('索引与教材登记不符 ' + path.name)
    print('R802 · 76 处对读，70 个知识点，145 处独立配题登记，144 组题，288 道已有题目')
