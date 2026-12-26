"""Verify the complete R734 workbook with the R733 page and R730 CSV validators."""
import argparse
from collections import Counter
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PRIOR = HERE.parent/'R733'
OLD = runpy.run_path(str(PRIOR/'verify.py'))
check, digest, embedded, worksheet, value = (OLD[k] for k in ('check', 'digest', 'embedded', 'worksheet', 'value'))
SOURCE = '1b32c312c9ceb6bf1b92b78353e4d3deaaa2b968f9235acb4addacd1bd3169ea'
EXPECTED = {'M1': 17, 'M2': 25, 'M3': 22, 'M4': 8, 'M5': 35, 'M6': 34, 'M7': 194, 'M8': 424}


def read(path):
    return json.loads(path.read_bytes())


def compare(z, before):
    # Inherited pages, official question pools, curricular evidence and media stay byte-identical.
    changed = {'sha256.json', 'index.html', 'student/练习.html', 'student/课堂题.csv', 'teacher/课堂答案.csv', '使用说明.txt'}
    check(set(z.namelist()) == set(before.namelist()) | {'teacher/备课索引.csv'}, 'Unexpected files')
    for name in set(before.namelist()) - changed:
        check(z.read(name) == before.read(name), name)
    original = embedded(before, 'index.html')
    teacher = embedded(z, 'index.html')
    for field in ('questions', 'solutions'):
        for n, record in original[field].items():
            check(teacher[field][n] == record, n)
    plan = worksheet(z, 'teacher/备课索引', 1154)
    new = {}
    for grade in ('1','2','3','4','5','6','7','8a','8b'):
        batch = read(HERE/f'math{grade}.json')
        check(new.keys().isdisjoint(batch) and all(k.startswith('M'+grade[0]+'-') for k in batch), grade)
        check(len(batch) == (212 if grade.startswith('8') else EXPECTED['M'+grade]), grade)
        new.update(batch)
    check(Counter(k[:2] for k in new) == EXPECTED, 'New grade totals')
    check(new.keys() == {r['id'] for r in original['rows'] if not r['classroom']}, 'Unfilled page')
    added = set()
    for row, old in zip(teacher['rows'], original['rows'], strict=True):
        k, g, main = row['id'], row['grade'], row['main']
        check(row['classroom'] == ['N'+k+'A', 'N'+k+'B'] and row['focus'].strip(), k)
        if k in new:
            lesson = new[k]
            check(row == dict(old, classroom=row['classroom'], focus=lesson['focus']), k)
            for n, mode, label in zip(row['classroom'], ('basic', 'transfer'), ('基础', '迁移'), strict=True):
                q, a = teacher['questions'][n], teacher['solutions'][n]
                check(n not in original['questions'] and n not in added, n)
                check(q['type'] == '短答' and q['mode'] == label, n)
                check([q['prompt'], a['answer'], a['feedback']] == lesson[mode], n)
                added.add(n)
        else:
            check(row == old, k)
        action = '同年级' if g == main else '复习' if g > main else '提前选练'
        related = {p['label']: p['key'] for p in row['paths']}
        fields = [k, 'R734' if k in new else 'R733', g, main, action, row['volume'], row['unit'], row['topic'],
                  row['title'], row['place'], *row['classroom'], row['focus'], row['section'],
                  related['同科'], related['跨科'], row['advice']]
        check(plan.pop((k,)) == list(map(value, fields)), k)
    check(not plan and len(added) == 1518 and
          teacher['questions'].keys() == original['questions'].keys() | added, 'New question count')


def verify(archive, originals=None):
    state = read(HERE/'state.json')
    previous = PRIOR/'Knowhow-R733-handoff.zip'
    check(state['revision'] == 'R734' and state['sha256'] == digest(archive), 'R734 checksum')
    check(digest(previous) == SOURCE == state['source_sha256'], 'Original workbook')
    check(state['added'] == 1518 and state['added_by_grade'] == EXPECTED and state['classroom_groups'] == 1154
          and state['classroom'] == 2308 and state['bank_only'] == 0, 'Classroom totals')
    original_state = read(PRIOR/'state.json')
    for key in original_state.keys() - {'revision', 'baseline', 'sha256', 'classroom_groups', 'classroom', 'bank_only'}:
        check(original_state[key] == state[key], key)
    check(digest(PRIOR/'sources.json') == 'c618d0c9c9b68b2bb5008b6a46ed9a4e4b7ad7ed5dbc4d062364f4f819593549', 'Sources')
    sources = read(PRIOR/'sources.json')
    with ZipFile(archive) as z, ZipFile(previous) as before:
        OLD['contents'](z, sources, classroom_count=2308)
        compare(z, before)
    if originals:
        hashes = {v['sha256'] for v in sources.values()}
        for expected in hashes:
            check(digest(originals/expected) == expected, expected)
        print(f'Matched {len(hashes)} distinct originals.')
    print('R734 OK · 1154 classroom pairs · 1518 new tasks · 2298 diagnostic questions · 2867 references')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', nargs='?', type=Path, default=HERE/'Knowhow-R734-handoff.zip')
    parser.add_argument('--originals', type=Path, help='Local files named by SHA-256')
    args = parser.parse_args()
    verify(args.archive, args.originals)
