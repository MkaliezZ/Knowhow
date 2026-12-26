"""Check a downloaded R732 pack and, optionally, a local set of original source files."""
import argparse
from collections import Counter
from hashlib import sha256
import io
import json
from pathlib import Path
import runpy
import wave
from xml.etree import ElementTree
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
base = runpy.run_path(str(HERE.parent/'R730/verify.py'))
check, digest, embedded, worksheet, value = (base[k] for k in ('check', 'digest', 'embedded', 'worksheet', 'value'))
PUBLIC = set('id pick alias grade subject title edition volume unit chapter classroom bank printed image pdf place kind'.split())


def contents(z, sources):
    manifest = json.loads(z.read('sha256.json'))
    check(len(z.namelist()) == len(manifest)+1 and set(z.namelist()) == set(manifest) | {'sha256.json'}, 'Files')
    for name, expected in manifest.items():
        check(sha256(z.read(name)).hexdigest() == expected, name)
    teacher, student = embedded(z, 'index.html'), embedded(z, 'student/练习.html')
    check(set(student) == {'rows', 'questions'} and teacher['questions'] == student['questions'], 'Student data')
    questions, answers = student['questions'], teacher['solutions']
    check(questions.keys() == answers.keys() and len(questions) == 760, 'Missing solutions')
    check(len(teacher['rows']) == len(student['rows']) == 196, 'Group totals')
    check(len({r['id'] for r in teacher['rows']}) == 196, 'Duplicate ID')
    tasks = worksheet(z, 'student/课堂题', 392, (1,))
    keys = worksheet(z, 'teacher/课堂答案', 392, (1,))
    bank = worksheet(z, 'student/题库练习', 368)
    solutions = worksheet(z, 'teacher/题库答案', 368)
    recordings = worksheet(z, 'teacher/听力原文', 44)
    evidence = worksheet(z, 'teacher/核对依据', 508, (0, 3))
    registrations = worksheet(z, 'teacher/逐题登记', 392, (0, 1))
    standards = worksheet(z, 'teacher/课标', 196)
    guide = worksheet(z, 'teacher/选练对照', 196)
    routes = worksheet(z, 'teacher/关联', 392, (0, 1))
    used, urls, files = set(), set(), set()
    for row, card in zip(teacher['rows'], student['rows'], strict=True):
        k = row['id']
        check(set(card) == PUBLIC and all(row[field] == card[field] for field in PUBLIC), k)
        check(guide[k,][10:13] == [row['place'], row['location'], row['reference']], k)
        check(standards[k,][2:6] == [row['section'], value(row['outcome']), str(row['number']), row['standardUrl']], k)
        check({p['label'] for p in row['paths']} == {'同科', '跨科'}, k)
        for path in row['paths']:
            link = routes[k, path['label']]
            check(link[4] == path['key'] and link[-2:] == path['pair'], k)
        for role, title, url in row['evidence']:
            root = url.partition('#')[0]
            urls.add(root)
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
    check(not evidence and urls == sources.keys() and used == questions.keys(), 'Coverage')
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
    check(len(files) == 45 and not recordings, 'Media')
    check({n for n in manifest if n.startswith('student/')} ==
          files | {'student/练习.html', 'student/课堂题.csv', 'student/题库练习.csv'}, 'Unexpected student files')
    check(Counter(r['token'][0] for r in teacher['rows']) == {'page': 194, 'section': 2}, 'Placement types')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('archive', nargs='?', type=Path, default=HERE/'Knowhow-R732-handoff.zip')
    parser.add_argument('--originals', type=Path, help='Directory of private copies named by SHA-256')
    args = parser.parse_args()
    sources = json.loads((HERE/'sources.json').read_bytes())
    state = json.loads((HERE/'state.json').read_bytes())
    check(digest(args.archive) == state['sha256'], 'ZIP digest')
    with ZipFile(args.archive) as z:
        contents(z, sources)
    if args.originals:
        hashes = {item['sha256'] for item in sources.values()}
        for expected in hashes:
            check(digest(args.originals/expected) == expected, expected)
        print(f'Matched {len(hashes)} distinct original files.')
    print('Verified 196 groups, 392 tasks, 368 bank questions, 508 references, 44 recordings and 1 figure.')


if __name__ == '__main__':
    main()
