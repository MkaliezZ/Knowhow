"""Verify R690 classroom links, paired questions, source boundaries and grade routes."""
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


def supplement(z, pages, web):
    check(z.testzip() is None, 'damaged ZIP')
    for name in ('README.md', 'verify.py', 'pages.json', 'web.json', 'routes.json',
                 'state.json', 'source-review.json'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    questions = set()
    for group, label in ((pages, '原页'), (web, '网页')):
        for r, p in zip(rows(z, f'teacher/{label}与选练'), group, strict=True):
            key = p['topic']
            span = p.get('grade_range')
            grade = '–'.join(map(str, span)) if span else str(p['grade'])
            check(r[:5] == [key, p['title'], p['subject'], str(p['topic_grade']), grade], key)
            check(r[5:9] == [p['name'], p['volume'], p['unit'], p['chapter']], key)
            check(r[9] == (p['subsection'] if group is web else str(p['printed'])), key)
            check(r[10:14] == [p['reference'], p['observation'], *p['questions']], key)
            check(r[14:18] == ['课标题证', p['section'], '、'.join(map(str, p['standard_pages'])),
                               p['standard_reference']], key)
            check(r[19] == p['subject'] != r[23] and r[21] == p['same'] and r[25] == p['cross'], key)
            check(r[22] and r[26] and r[28:30] == [p['material_kind'], p['grade_note']], key)
            if p['subject'] in ('体育与健康', '艺术'):
                check(r[27] and r[27] == p['classroom_observation'], key)
            if group is web:
                check('printed' not in p and p['format'] == 'HTML' and r[18] == p['source_status']
                      and r[30:] == [p['source_reference'], p['source_lines']], key)
            elif p['subject'] == '艺术':
                check(r[30] == p['standard_transcription'] and not p.get('standard_sha256'), key)
        for subject in {p['subject'] for p in group}:
            name = subject + ('-网页拓展' if group is web else '')
            wanted = [(p, q, kind) for p in group if p['subject'] == subject
                      for q, kind in zip(p['questions'], ['基础', '迁移'], strict=True)]
            for q, answer, (p, qid, kind) in zip(rows(z, 'student/' + name),
                                                rows(z, 'teacher/' + name), wanted, strict=True):
                check(qid not in questions and q[:2] == answer[:2] == [qid, p['topic']], qid)
                questions.add(qid)
                check(q[2:6] == [str(p['topic_grade']), '单选', kind, '否' if group is web else '是'], qid)
                check(q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
                check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 194, '188 new questions and 6 reused questions')


def grade_index(path):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == 8472, 'Grades 1–9')
    return index


def review(routes, grades, previous, tasks):
    index = grade_index(routes)
    counts = Counter((r[0], r[9].count(' → ')) for r in index.values())
    check(counts == {('数学', 1): 1554, ('数学', 2): 1339, ('数学', 3): 824,
                     ('英语', 1): 4165, ('英语', 2): 590}, 'grade paths')
    selected = {t['topic']: t for t in tasks}
    check(len(selected) == len(tasks) == len({t['id'] for t in tasks}) == 87, 'tasks')
    for key, t in selected.items():
        row = index[key]
        check(row[0:4] == [t['subject'], str(t['grade']), key, t['title']], key)
        chain = row[9].split(' → ')
        check(t['path'] == chain and chain[1] == t['peer'] and len(chain) <= 3, key)
        check(t['peer_grade'] <= t['grade'] and t['reason'].strip() and t['model'].strip(), key)
        check({key, t['peer']} == {t['prerequisite'], t['unlocks']}, key)
    for subject, doc in read('source-review')['standards'].items():
        pages = [t['textbook'] for t in tasks if t['subject'] == subject]
        check(len(pages) == doc['tasks'] and len({p['section'] for p in pages}) == doc['entries'],
              subject)
        check(sorted({p['standard_start'] for p in pages}) == doc['printed_starts'], subject)
        for p in pages:
            leaf = p['standard_start'] + doc['pdf_offset']
            check(p['standard_reference'] == f"{doc['reference']}#page={leaf}", p['section'])
    if previous:
        before = grade_index(previous)
        check(before.keys() == index.keys(), 'topic inventory')
        check(set(selected) == {k for k, r in before.items()
                                if r[9].count(' → ') == 3 and (r[0] == '英语' or r[1] == '1')},
              'previous three-step routes')
        shortened = 0
        for k, r in before.items():
            new = index[k]
            check(new[:8] == r[:8] and new[11:] == r[11:], k)
            delta = r[9].count(' → ') - new[9].count(' → ')
            check(delta >= 0, k)
            shortened += delta > 0
        check(shortened == 89, 'shortened paths')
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
    pages, web, tasks = read('pages'), read('web'), read('routes')
    check(len({p['topic'] for p in pages + web}) == len(pages) + len(web) == 97, 'distinct topics')
    check(Counter(p['subject'] for p in pages) == read('state')['page_pairs'], 'subject totals')
    check(len(web) == 3 and all(p['subject'] == '信息科技' for p in web), 'web supplement')
    with ZipFile(bundle) as z:
        supplement(z, pages, web)
    check(routes or not (grades or previous), 'expected --routes')
    if routes:
        review(routes, grades, previous, tasks)
    if sources:
        for digest in set(digests([pages, web, tasks, read('source-review')])):
            check(len(digest) == 64 and all(c in '0123456789abcdef' for c in digest), 'SHA-256')
            with (Path(sources) / digest).open('rb') as f:
                check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, digest)
    print(f'R690 OK: {len(pages)} page pairs, {len(web)} web pairs, {len(tasks)} review tasks')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
