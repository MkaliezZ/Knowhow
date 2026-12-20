"""Verify R692 classroom links, paired questions, source boundaries and grade routes."""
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


def supplement(z, pages):
    check(z.testzip() is None, 'damaged ZIP')
    for name in ('README.md', 'verify.py', 'pages.json', 'english.json', 'routes.json',
                 'state.json', 'standards.json', 'pending.json'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    for r, p in zip(rows(z, 'teacher/原页与选练'), pages, strict=True):
        key = p['topic']
        span = p.get('grade_range')
        grade = '–'.join(map(str, span)) if span else str(p['grade'])
        check(r[:5] == [key, p['title'], p['subject'], str(p['topic_grade']), grade], key)
        check(r[5:10] == [p['name'], p['volume'], p['unit'], p['chapter'], str(p['printed'])], key)
        check(r[10:14] == [p['reference'], p['observation'], *p['questions']], key)
        check(r[14:18] == ['课标题证', p['section'], '、'.join(map(str, p['standard_pages'])),
                           p['standard_reference']], key)
        check(r[19] == p['subject'] != r[23] and r[21] == p['same'] and r[25] == p['cross'], key)
        check(r[22] and r[26] and r[27] == p['classroom_observation'] and r[27], key)
    questions = set()
    for subject in {p['subject'] for p in pages}:
        wanted = [(p, q, mode) for p in pages if p['subject'] == subject
                  for q, mode in zip(p['questions'], ['基础', '迁移'], strict=True)]
        for q, answer, (p, qid, kind) in zip(rows(z, 'student/' + subject),
                                            rows(z, 'teacher/' + subject), wanted, strict=True):
            check(qid not in questions and q[:2] == answer[:2] == [qid, p['topic']], qid)
            questions.add(qid)
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是'], qid)
            check(q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 28, 'new questions')


def english_unit(z, unit):
    pages, tasks = unit['pages'], unit['activities']
    check(len({a['topic'] for a in tasks}) == len({a['id'] for a in tasks}) == len(tasks) == 14, 'activities')
    check(len(pages) == 22 and {p['printed'] for p in pages} == set(range(2, 8)), 'book pages')
    check({p['activity'] for p in pages} == {a['id'] for a in tasks}, 'activity coverage')
    check(sum(p['topic_grade'] < 6 for p in pages) == 6, 'review pairs')
    for a, s, t in zip(tasks, rows(z, 'student/英语六下活动'), rows(z, 'teacher/英语六下活动参考'), strict=True):
        check(a['cross_subject'] != '英语' and 1 <= a['cross_grade'] <= a['topic_grade'] <= 6, a['id'])
        check(s == [a['id'], a['prompt'], ''] and all(t), a['id'])
        check(t == [str(a[k]) for k in ('id', 'topic', 'title', 'teacher', 'model', 'same_title', 'same',
                                        'same_reason', 'cross_title', 'cross', 'cross_subject',
                                        'cross_grade', 'cross_reason')], a['id'])
    wanted = []
    for p, r in zip(pages, rows(z, 'teacher/英语六下原页与课标'), strict=True):
        key = p['topic']
        check(p['grade'] == 6 and p['volume'] == '六年级下册', key)
        check(r == [p['name'], p['volume'], '6', p['unit'], str(p['printed']), p['chapter'],
                    key, p['title'], str(p['topic_grade']), '复习' if p['topic_grade'] < 6 else '同年级',
                    p['location'], p['reference'], *p['questions'], p['section'], p['outcome'],
                    str(p['standard_start']), p['standard_reference'], p['activity']], key)
        for qid, mode, audio in zip(p['questions'], ('基础', '迁移'), p['audio'], strict=True):
            wanted.append((p, qid, mode, audio))
    sounds = set()
    check(len({r[1] for r in wanted}) == 44, 'unique English questions')
    for (p, qid, mode, audio), q, a in zip(wanted, rows(z, 'student/英语六下'),
                                           rows(z, 'teacher/英语六下'), strict=True):
        check(q[:2] == a[:2] == [qid, p['topic']] and q[2:5] == [str(p['topic_grade']), '单选', mode], qid)
        check(q[6] and not q[-1] and a[4] and all(a[-2:]) and bool(q[14]) == bool(audio), qid)
        check(dict(zip('ABCD', q[7:11], strict=True)).get(a[3]) == a[4], qid)
        if audio:
            sound = z.read('student/' + q[14])
            check(sound[:4] == b'RIFF' and sound[8:12] == b'WAVE', qid)
            sounds.add(q[14])
    check(len(sounds) == 14, 'offline recordings')


def grade_index(path):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == 8472, 'Grades 1–9')
    return index


def review(routes, grades, previous, tasks):
    index = grade_index(routes)
    counts = Counter((r[0], r[9].count(' → ')) for r in index.values())
    check(counts == {('数学', 1): 1660, ('数学', 2): 1624, ('数学', 3): 433,
                     ('英语', 1): 4168, ('英语', 2): 587}, 'grade paths')
    selected = {t['topic']: t for t in tasks}
    check(len(selected) == len(tasks) == len({t['id'] for t in tasks}) == 288, 'tasks')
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
        if subject == '英语':
            pages = read('english')['pages']
        check(len({p['section'] for p in pages}) == doc['entries'], subject)
        check(sorted({p['standard_start'] for p in pages}) == doc['printed_starts'], subject)
        for p in pages:
            leaf = p['standard_start'] + doc['offset']
            check(p['standard_reference'] == f"{doc['reference']}#page={leaf}", p['section'])
    if previous:
        before = grade_index(previous)
        check(before.keys() == index.keys(), 'topic inventory')
        check(set(selected) == {k for k, r in before.items()
                                if r[9].count(' → ') == 3 and r[0] == '数学' and r[1] in ('4', '5', '6')},
              'previous three-step routes')
        shortened = 0
        for k, r in before.items():
            new = index[k]
            check(new[:8] == r[:8] and new[11:] == r[11:], k)
            delta = r[9].count(' → ') - new[9].count(' → ')
            check(delta >= 0, k)
            shortened += delta > 0
        check(shortened == 296, 'shortened paths')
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
    pages, tasks = read('pages'), read('routes')
    check(len({p['topic'] for p in pages}) == len(pages) == 14, 'distinct topics')
    check(Counter(p['subject'] for p in pages) == read('state')['page_pairs'], 'subject totals')
    check(Counter(r['pack'] for r in pages) == {'physical-education-senior': 14}, 'groups')
    pending = read('pending')
    check(len({p['topic'] for p in pending}) == len(pending) == 126, 'remaining page pairs')
    check(Counter(p['subject'] for p in pending) == read('state')['pending_page_pairs'], 'pending by subject')
    check(Counter(p['status'] for p in pending) ==
          {'原页已定位': 4, '待查教材': 119, '网页小节': 3}, 'pending by source')
    check({p['topic'] for p in pending}.isdisjoint(p['topic'] for p in pages), 'overlap')
    with ZipFile(bundle) as z:
        supplement(z, pages)
        english_unit(z, read('english'))
    check(routes or not (grades or previous), 'expected --routes')
    if routes:
        review(routes, grades, previous, tasks)
    if sources:
        for digest in set(digests([pages, read('english'), tasks, read('standards')])):
            check(len(digest) == 64 and all(c in '0123456789abcdef' for c in digest), 'SHA-256')
            with (Path(sources) / digest).open('rb') as f:
                check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, digest)
    print(f'R692 OK: {len(pages)} page pairs, 22 English pairs, {len(tasks)} review tasks')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
