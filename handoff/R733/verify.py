"""Check a downloaded R733 pack and, optionally, a local set of original source files."""
import argparse
from collections import Counter
from hashlib import sha256
import io
import json
from pathlib import Path
import runpy
import wave
from xml.etree import ElementTree
from urllib.parse import urlsplit
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
base = runpy.run_path(str(HERE.parent/'R730/verify.py'))
check, digest, embedded, worksheet, value = (base[k] for k in ('check', 'digest', 'embedded', 'worksheet', 'value'))
PUBLIC = set('id pick alias aliases grade subject title edition volume unit chapter classroom bank printed ordinal image pdf place kind'.split())


def page_identity(url):
    parts = urlsplit(url)
    check(parts.scheme == 'https', url)
    if parts.fragment:
        check(parts.fragment.startswith('page='), url)
        return parts.path.rsplit('/', 1)[1], int(parts.fragment[5:])
    return parts.path.split('/assets/')[1].split('.t/')[0], int(parts.path.rsplit('/', 1)[1][:-4])


def span(url, pages, sources):
    first, *rest = map(int, pages.split('–'))
    end = rest[0] if rest else first
    check(0 < first <= end and len(rest) <= 1, pages)
    for printed in range(first, end+1):
        if '#page=' in url:
            base, n = url.split('#page=')
            page = str(int(n)+printed-first)
            check(sources[base]['pages'][page] == printed, (base, page))
            yield base+'#page='+page
        else:
            base, n = url.rsplit('/', 1)
            image = int(n[:-4])+printed-first
            target = f'{base}/{image}.jpg'
            check(sources[target]['image'] == image and sources[target]['printed'] == printed, target)
            yield target


def contents(z, sources, *, classroom_count=790):
    changes = json.loads((HERE/'changes.json').read_bytes())
    check(set(changes) == {'M8-0230', 'M8-0263'}, 'Chapter corrections')
    manifest = json.loads(z.read('sha256.json'))
    check(len(z.namelist()) == len(manifest)+1 and set(z.namelist()) == set(manifest) | {'sha256.json'}, 'Files')
    for name, expected in manifest.items():
        check(sha256(z.read(name)).hexdigest() == expected, name)
    teacher, student = embedded(z, 'index.html'), embedded(z, 'student/练习.html')
    check(set(student) == {'rows', 'questions'} and teacher['questions'] == student['questions'], 'Student data')
    questions, answers = student['questions'], teacher['solutions']
    check(questions.keys() == answers.keys() and len(questions) == 2298 + classroom_count, 'Missing solutions')
    check(len(teacher['rows']) == len(student['rows']) == 1154, 'Group totals')
    check(len({r['id'] for r in teacher['rows']}) == 1154, 'Duplicate ID')
    tasks = worksheet(z, 'student/课堂题', classroom_count, (1,))
    keys = worksheet(z, 'teacher/课堂答案', classroom_count, (1,))
    bank = worksheet(z, 'student/题库练习', 2298)
    solutions = worksheet(z, 'teacher/题库答案', 2298)
    recordings = worksheet(z, 'teacher/听力原文', 34)
    evidence = worksheet(z, 'teacher/核对依据', 2867, (0, 3))
    registrations = worksheet(z, 'teacher/逐题登记', 2367, (0, 1))
    standards = worksheet(z, 'teacher/课标', 1154)
    guide = worksheet(z, 'teacher/选练对照', 1154)
    routes = worksheet(z, 'teacher/关联', 2308, (0, 1))
    historical = worksheet(z, 'teacher/旧号对照', 1161)
    used, urls, files = set(), set(), set()
    for row, card in zip(teacher['rows'], student['rows'], strict=True):
        k = row['id']
        check(set(card) == PUBLIC and all(row[field] == card[field] for field in PUBLIC), k)
        check(row['alias'] == row['aliases'][0] and row['aliases'] == [r[0] for r in row['origins']], k)
        check(guide[k,][13] == '、'.join(row['aliases']), k)
        edit = changes.get(k)
        if edit:
            required = set(edit['evidence'])
            n = edit['ordinal']
            check(not row['printed'] and row['ordinal'] == str(n) and row['image'] == str(n+7), k)
            check(all(row[f] == v for f, v in edit['after'].items()), k)
            directory, before, opener, after = edit['evidence']
            check(sources[directory]['role'] == '目录' and opener == row['reference'], k)
            check(sources[opener]['ordinal'] == n and 'printed' not in sources[opener], k)
            check(sources[before]['printed'] == n-1 and sources[after]['printed'] == n+1, k)
        else:
            check(not row['ordinal'], k)
            required = set(span(row['reference'], row['printed'], sources))
        required.add(row['standardUrl'])
        for alias, chapter, location, url in row['origins']:
            ref = historical.pop((alias,))
            check(ref[1:3] == [k, row['topic']] and ref[4:6] == [chapter, location] and ref[7] == url, alias)
            check(ref[8:12] == [row['chapter'], row['location'], row['printed'] or '章首页序 '+row['ordinal'], row['reference']], alias)
            check(ref[6].split('–')[0] == ref[10].split('–')[0], alias)
            check(ref[13:] == [sources[u.partition('#')[0]]['sha256'] for u in (url, ref[11])], alias)
            if edit:
                check(url == row['reference'] and alias == edit['alias'], k)
            else:
                required.update(span(url, ref[6], sources))
            if url == ref[11]:
                check(ref[12] == '同一链接', alias)
            elif ref[13] == ref[14]:
                check(ref[12] == '同一原件', alias)
            else:
                check(ref[12] == '不同文件' and page_identity(url) == page_identity(ref[11]), alias)
        check(required == {u for _, _, u in row['evidence']}, (k, 'Missing reference or continuation'))
        check(guide[k,][10:13] == [row['place'], row['location'], row['reference']], k)
        check(standards[k,][2:6] == [row['section'], value(row['outcome']), str(row['number']), row['standardUrl']], k)
        check({p['label'] for p in row['paths']} == {'同科', '跨科'}, k)
        for path in row['paths']:
            link = routes[k, path['label']]
            check(link[4] == path['key'] and link[-2:] == path['pair'], k)
        for role, title, url in row['evidence']:
            root = url.partition('#')[0]
            urls.add(root)
            item = sources[root]
            if 'pages' in item:
                page = url.partition('#page=')[2]
                expected = f"{item['kind']} · 印刷第 {item['pages'][page]} 页 · PDF 第 {page} 页"
            elif 'ordinal' in item:
                expected = f"国家平台 · 章首页序 {item['ordinal']}（无印刷页码） · 图 {item['image']}"
            elif 'role' in item:
                expected = f"国家平台 · 目录 · 图 {item['image']}"
            else:
                expected = f"国家平台 · 印刷第 {item['printed']} 页 · 图 {item['image']}"
            check(title == expected, (k, url))
            check(evidence.pop((k, url)) == [k, role, title, url, sources[root]['sha256']], url)
        for ref in row['classroom']:
            q, a = questions[ref], answers[ref]
            check(tasks[ref,] == [k, ref, row['subject'], str(row['grade']), row['title'], q['mode'],
                                   value(q['prompt']), ''], ref)
            check(keys[ref,] == [k, ref, value(a['answer']), value(a['feedback']), value(row['focus'])], ref)
            check(set(a) == {'answer', 'feedback'} and ref not in used, ref)
            used.add(ref)
        check({questions[n]['mode'] for n in row['bank']} == {'基础', '迁移'}, k)
        for ref in row['bank']:
            q, a = questions[ref], answers[ref]
            uid = a['bankId']
            check(bank[ref,][1] == solutions[ref,][1] == uid and row['section'] in a['sections'], ref)
            check(registrations[k, ref][2:] == [uid, q['mode'], '、'.join(a['sections'])], ref)
            used.add(ref)
    check(not evidence and not historical and urls == sources.keys() and used == questions.keys(), 'Coverage')
    for ref, q in questions.items():
        if q['figure']:
            name = 'student/'+q['figure']
            check(ElementTree.fromstring(z.read(name)).tag.endswith('svg'), name)
            files.add(name)
        if q['audio']:
            name = 'student/'+q['audio']
            raw = z.read(name)
            files.add(name)
            a = answers[ref]
            check(recordings.pop((ref,)) == [ref, a['bankId'], '../'+name, value(a['transcript']),
                                              sha256(raw).hexdigest()], name)
            with wave.open(io.BytesIO(raw)) as audio:
                check(audio.getnframes() > 0 and audio.getframerate() > 0, name)
    check(len(files) == 225 and not recordings, 'Media')
    check({n for n in manifest if n.startswith('student/')} ==
          files | {'student/练习.html', 'student/课堂题.csv', 'student/题库练习.csv'}, 'Unexpected student files')
    check(Counter(r['token'][0] for r in teacher['rows']) == {'page': 1154}, 'Placement types')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('archive', nargs='?', type=Path, default=HERE/'Knowhow-R733-handoff.zip')
    parser.add_argument('--originals', type=Path, help='Directory of private copies named by SHA-256')
    args = parser.parse_args()
    sources = json.loads((HERE/'sources.json').read_bytes())
    state = json.loads((HERE/'state.json').read_bytes())
    check(digest(args.archive) == state['sha256'], 'ZIP digest')
    check(len(sources) == 936 and len({v['sha256'] for v in sources.values()}) == 835, 'Source count')
    check(digest(HERE/'sources.json') == 'c618d0c9c9b68b2bb5008b6a46ed9a4e4b7ad7ed5dbc4d062364f4f819593549', 'Source register')
    with ZipFile(args.archive) as z:
        contents(z, sources)
    if args.originals:
        hashes = {item['sha256'] for item in sources.values()}
        for expected in hashes:
            check(digest(args.originals/expected) == expected, expected)
        print(f'Matched {len(hashes)} distinct original files.')
    print('Verified 1154 groups, 790 tasks, 2298 bank questions, 2867 references, 33 recordings and 192 figures.')


if __name__ == '__main__':
    main()
