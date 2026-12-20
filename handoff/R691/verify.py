"""Verify R691 classroom links, paired questions, source boundaries and grade routes."""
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
        check(r[28:30] == [p['material_kind'], p['grade_note']], key)
        if p['pack'] == 'arts-senior':
            check(p['standard'] == 'moe-senior-arts-2020' and '2025' in r[18], key)
            check(p['standard_pdf_pages'] == [n + 8 for n in p['standard_pages']], key)
            check(r[32:] == [p['standard_file'], '、'.join(map(str, p['standard_pdf_pages']))], key)
        else:
            check(r[32:] == ['', ''], key)
        if p['pack'] == 'arts':
            check(r[30] == p['standard_transcription'] and not p.get('standard_sha256'), key)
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
    check(len(questions) == 408, 'new questions')


def preparatory(z, english):
    selected = {r['topic']: r for r in english}
    check(len(selected) == len(english) == 82, 'English activities')
    seen = set()
    for grade in (1, 2):
        prefix = f'grade-{grade}/英语/teacher/'
        textbook = {r[0]: r for r in rows(z, prefix + '同页选练')}
        standards = {r[0]: r for r in rows(z, prefix + '课标查阅')}
        for r in rows(z, prefix + '预备级观察记录'):
            k = r[0]
            t = selected[k]
            check(k not in seen and t['cue'] and t['first_look'], k)
            seen.add(k)
            check(r[2:] == [t['section'], t['action'], t['cue'], t['first_look'], '',
                             t['recheck'], t['observable'], '', '', t['basic'], t['transfer']], k)
            check(standards[k][3] == t['section'] and standards[k][5:7] == ['35', t['standard']], k)
            check(textbook[k][6:8] == [t['book'], t['volume']], k)
            check(textbook[k][10:12] == [t['location'], t['reference']], k)
            check(t['leaf'] == t['page_number'] + (5 if '上册' in t['volume'] else 4), k)
            check(t['reference'].endswith('#page=' + str(t['leaf'])), k)
    check(seen == selected.keys(), 'missing observation')


def grade_index(path):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == 8472, 'Grades 1–9')
    return index


def review(routes, grades, previous, tasks):
    index = grade_index(routes)
    counts = Counter((r[0], r[9].count(' → ')) for r in index.values())
    check(counts == {('数学', 1): 1561, ('数学', 2): 1430, ('数学', 3): 726,
                     ('英语', 1): 4165, ('英语', 2): 590}, 'grade paths')
    selected = {t['topic']: t for t in tasks}
    check(len(selected) == len(tasks) == len({t['id'] for t in tasks}) == 97, 'tasks')
    for key, t in selected.items():
        row = index[key]
        check(row[0:4] == [t['subject'], str(t['grade']), key, t['title']], key)
        chain = row[9].split(' → ')
        check(t['path'] == chain and chain[1] == t['peer'] and len(chain) <= 3, key)
        check(t['peer_grade'] <= t['grade'] and t['reason'].strip() and t['model'].strip(), key)
        check({key, t['peer']} == {t['prerequisite'], t['unlocks']}, key)
    for subject, doc in read('standards').items():
        pages = [t['textbook'] for t in tasks if t['subject'] == subject]
        if subject == '英语':
            pages = [dict(section=r['section'], standard_start=int(r['printed']),
                          standard_reference=r['standard']) for r in read('english')]
        check(len({p['section'] for p in pages}) == doc['entries'], subject)
        check(sorted({p['standard_start'] for p in pages}) == doc['printed_starts'], subject)
        for p in pages:
            leaf = p['standard_start'] + doc['offset']
            check(p['standard_reference'] == f"{doc['reference']}#page={leaf}", p['section'])
    if previous:
        before = grade_index(previous)
        check(before.keys() == index.keys(), 'topic inventory')
        check(set(selected) == {k for k, r in before.items()
                                if r[9].count(' → ') == 3 and r[0] == '数学' and r[1] in ('2', '3')},
              'previous three-step routes')
        shortened = 0
        for k, r in before.items():
            new = index[k]
            check(new[:8] == r[:8] and new[11:] == r[11:], k)
            delta = r[9].count(' → ') - new[9].count(' → ')
            check(delta >= 0, k)
            shortened += delta > 0
        check(shortened == 98, 'shortened paths')
    if grades:
        with ZipFile(grades) as z:
            check(z.testzip() is None, 'worksheet CRC')
            preparatory(z, read('english'))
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
    check(len({p['topic'] for p in pages}) == len(pages) == 204, 'distinct topics')
    check(Counter(p['subject'] for p in pages) == read('state')['page_pairs'], 'subject totals')
    check(Counter(r['pack'] for r in pages) == {'arts': 87, 'arts-senior': 63, 'physical-education': 54}, 'groups')
    pending = read('pending')
    check(len({p['topic'] for p in pending}) == len(pending) == 140, 'remaining page pairs')
    check(Counter(p['subject'] for p in pending) == read('state')['pending_page_pairs'], 'pending by subject')
    check(Counter(p['status'] for p in pending) ==
          {'原页已定位': 4, '已有册次': 7, '待查教材': 126, '网页小节': 3}, 'pending by source')
    check({p['topic'] for p in pending}.isdisjoint(p['topic'] for p in pages), 'overlap')
    with ZipFile(bundle) as z:
        supplement(z, pages)
    check(routes or not (grades or previous), 'expected --routes')
    if routes:
        review(routes, grades, previous, tasks)
    if sources:
        for digest in set(digests([pages, read('english'), tasks, read('standards')])):
            check(len(digest) == 64 and all(c in '0123456789abcdef' for c in digest), 'SHA-256')
            with (Path(sources) / digest).open('rb') as f:
                check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, digest)
    print(f'R691 OK: {len(pages)} page pairs, 82 English observations, {len(tasks)} review tasks')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
