"""Verify R693 classroom links, paired questions, source boundaries and grade routes."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent


def read(name):
    return json.loads((HERE / f'{name}.json').read_bytes())


def check(ok, message):
    if not ok:
        raise ValueError(message)


def rows(z, name):
    with io.TextIOWrapper(z.open(name + '.csv'), encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        next(reader)
        yield from reader


def english_unit(z, unit):
    pages, tasks = unit['pages'], unit['activities']
    check(len({a['topic'] for a in tasks}) == len({a['id'] for a in tasks}) == len(tasks) == 43, 'activities')
    check(len(pages) == 87 and len({p['printed'] for p in pages}) == 49, 'book pages')
    check({p['activity'] for p in pages} == {a['id'] for a in tasks}, 'activity coverage')
    check(Counter(p['topic_grade'] for p in pages) ==
          {5: 2, 6: 8, 7: 4, 8: 8, 9: 62, 10: 1, 11: 2}, 'main grades')
    check(Counter(p['unit'].split()[1] for p in pages) ==
          {'1': 17, '2': 17, '3': 15, '4': 16, '5': 22}, 'units')
    for a, s, t in zip(tasks, rows(z, 'student/英语九下活动'), rows(z, 'teacher/英语九下活动参考'), strict=True):
        check(a['cross_subject'] != '英语' and 1 <= a['cross_grade'] <= min(a['topic_grade'], 9), a['id'])
        check(s == [a['id'], a['prompt'], ''] and all(t), a['id'])
        check(t == [str(a[k]) for k in ('id', 'topic', 'title', 'teacher', 'model', 'same_title', 'same',
                                        'same_reason', 'cross_title', 'cross', 'cross_subject',
                                        'cross_grade', 'cross_reason')], a['id'])
    wanted = []
    for p, r in zip(pages, rows(z, 'teacher/英语九下原页与课标'), strict=True):
        key = p['topic']
        check(p['grade'] == 9 and p['volume'] == '九年级下册', key)
        extension = p['topic_grade'] > 9
        check(p['standard'] == ('en-senior-2025' if extension else 'en-comp-2025'), key)
        use = '拓展（高中条目，给出提示后选做）' if extension else '复习' if p['topic_grade'] < 9 else '同年级'
        check(r == [p['name'], p['volume'], '9', p['unit'], str(p['printed']), p['chapter'],
                    key, p['title'], str(p['topic_grade']), use,
                    p['location'], p['reference'], *p['questions'], p['section'], p['outcome'],
                    str(p['standard_start']), p['standard_reference'], p['activity']], key)
        for qid, mode, audio in zip(p['questions'], ('基础', '迁移'), p['audio'], strict=True):
            wanted.append((p, qid, mode, audio))
    sounds, short = set(), []
    check(len({r[1] for r in wanted}) == 174, 'unique English questions')
    for (p, qid, mode, audio), q, a in zip(wanted, rows(z, 'student/英语九下'),
                                           rows(z, 'teacher/英语九下'), strict=True):
        check(q[:2] == a[:2] == [qid, p['topic']] and q[2] == str(p['topic_grade']) and q[4] == mode, qid)
        check(q[6] and not q[-1] and a[4] and all(a[-2:]) and bool(q[14]) == bool(audio), qid)
        if q[3] == '单选':
            check(dict(zip('ABCD', q[7:11], strict=True)).get(a[3]) == a[4], qid)
        else:
            check(q[3] == '短答' and not a[3] and not any(q[7:11]), qid)
            short.append(json.loads(a[4]))
        if audio:
            sound = z.read('student/' + q[14])
            check(sound[:4] == b'RIFF' and sound[8:12] == b'WAVE', qid)
            sounds.add(q[14])
    check(short == [['so'], ['might have'], ['were rehearsing'], ['took']], 'short answers')
    check(len(sounds) == 30, 'offline recordings')
    also = unit['also_in']
    primary = {tuple(p['questions']): p for p in pages}
    check(len(also) == 27 and len({(p['topic'], p['chapter']) for p in pages + also}) == 114,
          'alternate headings')
    check({p['printed'] for p in pages + also} == set(range(1, 58)) | {59}, 'page coverage')
    extra = [p for p in also if 'practice' in p]
    check([p['printed'] for p in extra] == [4, 12, 14, 32, 34, 44, 51, 53, 56], 'additional practice')
    for p, r in zip(also, rows(z, 'teacher/英语复用题组'), strict=True):
        pair = primary[tuple(p['questions'])]
        check((p['topic'], p['source_page'], p['activity']) ==
              (pair['topic'], pair['printed'], pair['activity']), p['chapter'])
        check(r == [str(p['printed']), p['unit'], p['chapter'], p['reference'], p['topic'],
                    str(p['source_page']), *p['questions'], p['activity'],
                    p.get('practice', {}).get('id', '')], p['chapter'])
    for p, q, a in zip(extra, rows(z, 'student/英语按页补练'),
                       rows(z, 'teacher/英语按页补练参考'), strict=True):
        task = p['practice']
        code = f"P9B-P{p['printed']:02}"
        check(task['id'] == code and all(task.values()), code)
        check(q == [code, str(p['printed']), task['basic'], '', task['transfer'], ''], code)
        check(a == [code, str(p['printed']), task['basis'], task['basic_answer'],
                    task['transfer_answer'], p['activity']], code)


def grade_index(path):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == 8472, 'Grades 1–9')
    return index


def review(routes, grades, previous, tasks):
    index = grade_index(routes)
    counts = Counter((r[0], r[9].count(' → ')) for r in index.values())
    check(counts == {('数学', 1): 1754, ('数学', 2): 1963,
                     ('英语', 1): 4176, ('英语', 2): 579}, 'grade paths')
    selected = {t['topic']: t for t in tasks}
    check(len(selected) == len(tasks) == len({t['id'] for t in tasks}) == 433, 'tasks')
    for key, t in selected.items():
        row = index[key]
        check(row[0:4] == [t['subject'], str(t['grade']), key, t['title']], key)
        chain = row[9].split(' → ')
        check(t['path'] == chain and 2 <= len(chain) <= 3, key)
        if t['peer_subject'] == '数学':
            peer = index[t['peer']]
            check(len(chain) == 3 and peer[9].count(' → ') == 1, key)
            check(peer[:2] == ['数学', str(t['peer_grade'])], key)
        else:
            check(chain == [key, t['peer']] and row[10] == t['peer_subject'], key)
        check(t['peer_grade'] <= t['grade'] and t['reason'].strip() and t['model'].strip(), key)
        check({key, t['peer']} == {t['prerequisite'], t['unlocks']}, key)
    for subject, doc in read('standards').items():
        pages = [t['textbook'] for t in tasks if t['subject'] == subject]
        if subject in ('英语', '高中英语'):
            source = 'en-comp-2025' if subject == '英语' else 'en-senior-2025'
            pages = [p for p in read('english')['pages'] if p['standard'] == source]
        check(len({p['section'] for p in pages}) == doc['entries'], subject)
        check(sorted({p['standard_start'] for p in pages}) == doc['printed_starts'], subject)
        for p in pages:
            leaf = p['standard_start'] + doc['offset']
            check(p['standard_reference'] == f"{doc['reference']}#page={leaf}", p['section'])
    if previous:
        before = grade_index(previous)
        check(before.keys() == index.keys(), 'topic inventory')
        check(set(selected) == {k for k, r in before.items()
                                if r[9].count(' → ') == 3 and r[0] == '数学' and r[1] in ('7', '8', '9')},
              'previous three-step routes')
        shortened = 0
        for k, r in before.items():
            new = index[k]
            check(new[:8] == r[:8] and new[11:] == r[11:], k)
            delta = r[9].count(' → ') - new[9].count(' → ')
            check(delta >= 0, k)
            shortened += delta > 0
        check(shortened == 441, 'shortened paths')
    if grades:
        with ZipFile(grades) as z:
            check(z.testzip() is None, 'worksheet CRC')
            found = set()
            for subject, grade in {(t['subject'], t['grade']) for t in tasks}:
                prefix = f'grade-{grade}/{subject}/'
                textbook = {r[0]: r for r in rows(z, prefix + 'teacher/同页选练')}
                standards = {r[0]: r for r in rows(z, prefix + 'teacher/课标查阅')}
                for student, teacher in zip(rows(z, prefix + 'student/关联练习'),
                                            rows(z, prefix + 'teacher/关联练习参考'), strict=True):
                    k = teacher[1]
                    t = selected[k]
                    check(k not in found and (t['subject'], t['grade']) == (subject, grade), k)
                    found.add(k)
                    check(student == [t['id'], t['mode'], t['prompt'], ''], k)
                    check(teacher == [t['id'], k, t['title'], t['teacher'], t['model'],
                                      t['peer_subject'], str(t['peer_grade']), t['peer'], t['peer_title'],
                                      t['reason'], *index[k][5:8]], k)
                    p = t['textbook']
                    check(textbook[k][6:12] == [p[f] for f in
                          ('name', 'volume', 'unit', 'chapter', 'location', 'reference')], k)
                    check(textbook[k][13:15] == standards[k][7:9] == p['questions'], k)
                    check(standards[k][3] == p['section'] and standards[k][5:7] ==
                          [str(p['standard_start']), p['standard_reference']], k)
            check(found == selected.keys(), 'worksheet tasks')


def digests(data):
    if isinstance(data, list):
        for value in data:
            yield from digests(value)
    elif isinstance(data, dict):
        for name, value in data.items():
            if name.endswith('sha256') and value:
                yield value
            else:
                yield from digests(value)


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    tasks = read('routes')
    pending = read('pending')
    check(len({p['topic'] for p in pending}) == len(pending) == 126, 'remaining page pairs')
    check(Counter(p['subject'] for p in pending) == read('state')['pending_page_pairs'], 'pending by subject')
    check(Counter(p['status'] for p in pending) ==
          {'原页已定位': 4, '待查教材': 119, '网页小节': 3}, 'pending by source')
    with ZipFile(bundle) as z:
        check(z.testzip() is None, 'damaged ZIP')
        for name in ('README.md', 'verify.py', 'english.json', 'routes.json', 'standards.json',
                     'state.json', 'pending.json', 'corrections.json'):
            check(z.read(name) == (HERE / name).read_bytes(), name)
        english_unit(z, read('english'))
    check(routes or not (grades or previous), 'expected --routes')
    if routes:
        review(routes, grades, previous, tasks)
    if sources:
        sources_used = set(digests([read('english'), tasks, read('standards')]))
        check(len(sources_used) == 397, 'source inventory')
        for digest in sources_used:
            check(len(digest) == 64 and all(c in '0123456789abcdef' for c in digest), 'SHA-256')
            with (Path(sources) / digest).open('rb') as f:
                check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, digest)
    print(f'R693 OK: 87 English pairs, 27 alternate placements, 9 page activities, {len(tasks)} math tasks')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
