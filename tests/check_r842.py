"""Audit the full register against the frozen R833 question pairs and R841 decisions."""

import csv
import json
import re
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R842'
LAST = HERE.parent / 'R841'
BUNDLE = HERE / 'Knowhow-R842.zip'


def rows(file, directory=HERE):
    with (directory / (file + '.csv')).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f, strict=True))


def index(file, field, directory=HERE):
    records = rows(file, directory)
    result = {row[field]: row for row in records}
    assert len(result) == len(records)
    return result


def audit(archive):
    script = archive.read('study/science.js')
    tasks = json.loads(script[script.index(b'{') : script.rindex(b'}') + 1])['tasks']
    known = {
        q['id']: {ref for ref, role in t['refs'] if role in ('两题', label)}
        for t in tasks.values()
        for q, label in zip(t['pair'], ('基础题', '迁移题'), strict=True)
    }
    previous = index('questions', '原题号', LAST)
    for qid, row in previous.items():
        assert not known[qid]
        if row['直引条款编号']:
            known[qid].add(row['直引条款编号'])
    old = index('pending', '原题编号', LAST)
    assert len(known) == 1422 and len(old) == 100
    assert {k for k, v in known.items() if not v} == old.keys()
    seat = {r['id'] for r in tasks['science.locate-and-check-a-seat-by-row-and-number']['pair']}
    data = json.loads((ROOT / 'content/standards/r842.json').read_bytes())
    reviews = index('review', '原题编号')
    assert reviews.keys() == data['review'].keys() == old.keys() - seat
    added = {k for k, r in reviews.items() if r['复核结果'] == '新增直引'}
    assert len(added) == 33 and len(previous.keys() & added) == 5
    assert Counter(reviews[k]['题型'] for k in added) == {'基础题': 14, '迁移题': 19}
    for k, r in reviews.items():
        item = data['review'][k]
        assert old[k]['原任务编号'] == r['原任务编号'] == item['topic']
        assert r['题干'] == old[k]['题干'] and r['核验说明'] == item['reason']
        assert r['直引条款编号'] == item['ref'] and bool(item['ref']) == (k in added)
        src = data['sources'][item['source']]
        assert int(r['印刷页']) == item['page']
        assert int(r['PDF页']) == item['page'] + (7 if src['year'] == 2022 else 3)
        assert r['核对原页（含未采纳）'] == src['url'] + '#page=' + r['PDF页']
        if k in added:
            known[k].add(item['ref'])
    pending = index('pending', '原题编号')
    assert pending.keys() == old.keys() - added and len(pending) == 67
    assert all(pending[k] == old[k] for k in seat)
    questions = index('questions', '原题号')
    lessons = index('tasks', '原任务编号')
    assert questions.keys() == known.keys() and lessons.keys() == tasks.keys()
    tally = Counter()
    for key, t in tasks.items():
        first, second = (known[q['id']] for q in t['pair'])
        kind = (
            '同条直引两题'
            if first & second
            else '分条直引'
            if first and second
            else '仅基础题'
            if first
            else '仅迁移题'
            if second
            else '仅任务目标'
            if lessons[key]['任务已有条款']
            else '暂缓'
        )
        assert lessons[key]['任务结论'] == kind
        for q, label in zip(t['pair'], ('基础题', '迁移题'), strict=True):
            k = q['id']
            r = questions[k]
            assert r['原任务编号'] == key and r['题干'] == q['prompt'] and r['类型'] == label
            assert set(r['直引条款编号'].split()) == known[k] == set(lessons[key][label + '登记'].split())
            assert (r['课标直接登记'] == '是') == bool(known[k]) == (k not in pending)
            if k in reviews:
                assert q['answer'] == reviews[k]['正确选项']
            tally[t['grade'], bool(known[k])] += 1
    grades = rows('grades')
    assert len(grades) == 9 and sum(int(r['累计直引']) for r in grades) == 1355
    for row in grades:
        grade = int(row['主年级'])
        assert int(row['累计直引']) == tally[grade, True]
        assert int(row['未直引']) == tally[grade, False]
    # A related transfer question cannot upgrade its sibling by association.
    for tid in ['science.solar-terms-and-seasonal-cycle', 'science.motor-structure-and-speed']:
        a, b = tasks[tid]['pair']
        assert a['id'] in pending and b['id'] in added


def check():
    assert (HERE / 'SHA256SUMS.txt').read_text().split() == [
        sha256(BUNDLE.read_bytes()).hexdigest(),
        BUNDLE.name,
    ]
    with ZipFile(LAST / 'Knowhow-R841.zip') as base, ZipFile(BUNDLE) as archive:
        assert len(archive.namelist()) == len(set(archive.namelist())) == len(base.namelist()) + 6
        for name in base.namelist():
            if name != 'index.html':
                assert archive.read(name) == base.read(name), name
        old, page = base.read('index.html'), archive.read('index.html')
        for path in [HERE / 'register.js', ROOT / 'content/standards/r842.json']:
            assert page.count(path.read_bytes()) == 1
            assert str(path.relative_to(ROOT)) in (ROOT / 'src/api.rs').read_text()
        assert len(page) > len(old)
        assert Counter(f.read_bytes() for f in HERE.glob('*.csv')) == Counter(
            archive.read(m) for m in archive.namelist() if m.startswith('核验/R842')
        )
        audit(archive)
    for path in [ROOT / 'CHANGELOG.md', ROOT / 'CHANGELOG.en.md', HERE / 'README.md']:
        text = path.read_text()
        if path.parent == HERE:
            assert 'handoff/R842/Knowhow-R842.zip' in text[:2200]
        else:
            assert 'handoff/R842/README.md' in text
        for href in re.findall(r'\]\(([^)]+)\)', text):
            if '://' not in href and ('R842' in href or path.parent == HERE):
                assert (path.parent / href.split('#')[0]).is_file(), href
    print('R842 verified. 98 reviewed, 33 new citations, 1355/1422 direct, 67 deferred including 2 frozen.')


if __name__ == '__main__':
    check()
