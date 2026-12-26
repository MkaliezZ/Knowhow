"""Check the full Grades 1–9 unit workbook using the common offline validator."""
import argparse
from collections import Counter
from html import escape
import re
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
LAST = HERE.parent / 'R730'
base = runpy.run_path(str(LAST/'verify.py'))
check, digest, embedded, worksheet = (base[k] for k in ('check', 'digest', 'embedded', 'worksheet'))


def check_listening(z, staff, count):
    pages = []
    for name in ('student/英语听辨单.html', 'teacher/英语朗读稿.html'):
        text = z.read(name).decode()
        cards = re.findall(r'<section id="(N[JP][0-9]{4}[AB])" data-grade="([3-8])">(.*?)</section>', text, re.S)
        check(len(cards) == text.count('<section ') == count, name)
        pages.append({n: (int(g), card) for n, g, card in cards})
    student, teacher = pages
    lessons = {}
    for name in ('listening36', 'listening78'):
        data = json.loads((HERE/(name+'.json')).read_bytes())
        check(lessons.keys().isdisjoint(data), name)
        lessons.update(data)
    check(len(lessons) == count and lessons.keys() == student.keys() == teacher.keys(), 'Listening keys')
    grades = {n: r['grade'] for r in staff['rows'] if r['subject'] == '英语' for n in r['classroom']}
    for n, texts in lessons.items():
        prompt, script, note = (escape(v.strip()) for v in texts)
        g, blank = student[n]
        level, key = teacher[n]
        check(g == level == grades[n], n)
        check(prompt in blank and prompt in key and script not in blank, n)
        check(all(s in key for s in (script, note, escape(staff['solutions'][n]['answer']))), n)
        check(blank.count('class="line"') == 2 and 'class="script"' not in blank and '参考答案' not in blank, n)


def verify(directory=None):
    state = json.loads((HERE/'state.json').read_bytes())
    archive = HERE/'Knowhow-R731-handoff.zip'
    check(digest(archive) == state['sha256'], archive)
    with ZipFile(archive) as z:
        hashes = base['contents'](z, state, all_grades=True)
        staff = embedded(z, 'index.html')
        check_listening(z, staff, state['listening'])
        proof = worksheet(z, 'teacher/核对依据', 2233, (0, 1))
    groups = staff['rows']
    early = json.loads((HERE/'age.json').read_bytes())
    check(state['revision'] == 'R731' and state['added'] == 1094, 'Revision')
    check({r['id'] for r in groups if r['grade'] < r['main']} == early.keys(), 'Grade limits')
    check(Counter(r['kind'] for r in groups if r['grade'] < 9) == state['grade1to8']['placement'], 'Placements')
    check(Counter(str(r['grade']) for r in groups) == state['grades'], 'Grade distribution')
    files = {grade: json.loads((root/'sources.json').read_bytes()) for grade, root in [(9, LAST), (8, HERE)]}
    expected = {r['sha256'] for data in files.values() for r in data.values()}
    check(len(set(files[8]) | set(files[9])) == state['sources'] == 748, 'Source URLs')
    check(expected == hashes and len(hashes) == state['originals'] == 737, 'Source hashes')
    registries = {g: {v.get("url", url): v for url, v in data.items()} for g, data in files.items()}
    for r in groups:
        code = r['id']
        check(r['classroom'] == ['N'+code+'A', 'N'+code+'B'], code)
        if code in early:
            check(early[code] in r['advice'], code)
        resolved = registries[9 if r['grade'] == 9 else 8]
        labels = set()
        for label, title, url in r['evidence']:
            row = proof.pop((code, label))
            ref, _, fragment = url.partition('#')
            page = fragment.removeprefix('page=') if fragment.startswith('page=') else ''
            src = resolved[ref]
            check(row[4] == src['sha256'] and title.startswith(src['kind']), code)
            if page:
                check(f"印刷第 {src['pages'][page]} 页 · PDF 第 {page} 页" in title, code)
            if 'image' in src:
                check(title.endswith('图 '+str(src['image'])), code)
            if 'ordinal' in src:
                check('无页脚' in title and '第 ' not in title, code)
            labels.add(label)
        check({'原入口', '实际选题', '课标'} <= labels, code)
    check(not proof, 'Unused evidence')
    if directory:
        base['match_files'](directory, expected)
    print('Verified 741 groups, 1,482 classroom tasks, 1,421 bank items, 2,233 evidence rows, 86 recordings and 105 figures.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='directory with the R730 unit sources and R731 originals')
    verify(parser.parse_args().sources)
