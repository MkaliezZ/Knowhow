"""Verify R694 classroom links, paired questions, source boundaries and grade routes."""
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
    for name in ('README.md', 'verify.py', 'pages.json', 'lessons.json', 'state.json',
                 'pending.json', 'pe.md', 'it.md', 'it-support.json', 'pep-check/teacher.csv',
                 'pep-check/SOURCE.md', 'pep-check/review.json', 'pep-check/sources.json',
                 'pep-check/excluded.json'):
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
        check(r[22] and r[26] and r[27] == p.get('classroom_observation', ''), key)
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
    check(len(questions) == 160, 'new questions')


def grade_index(path):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == 8472, 'Grades 1–9')
    return index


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


def review(routes, grades, previous, tasks):
    index = grade_index(routes)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) ==
          {('数学', 1): 1784, ('数学', 2): 1933, ('英语', 1): 4177, ('英语', 2): 578}, 'paths')
    if previous:
        old = grade_index(previous)
        check(old.keys() == index.keys(), 'topic inventory')
        shorter = Counter()
        for key, new in index.items():
            before = old[key]
            check(before[:8] == new[:8] and before[11:] == new[11:], key)
            change = before[9].count(' → ') - new[9].count(' → ')
            check(change >= 0, key)
            if change:
                shorter[new[0]] += 1
        check(shorter == {'数学': 30, '英语': 1}, 'shorter paths')
    if grades:
        with ZipFile(grades) as z:
            check(z.testzip() is None, 'worksheet CRC')
            prefix = 'grade-9/数学/'
            student = {r[0]: r for r in rows(z, prefix + 'student/关联练习')}
            teacher = {r[0]: r for r in rows(z, prefix + 'teacher/关联练习参考')}
            for t in tasks:
                code, k = t['id'], t['topic']
                check(student[code] == [code, t['mode'], t['prompt'], ''], code)
                check(teacher[code] == [code, k, t['title'], t['teacher'], t['model'],
                                        t['peer_subject'], str(t['peer_grade']), t['peer'],
                                        t['peer_title'], t['reason'], *index[k][5:8]], code)
            qids = [r[0] for name in z.namelist() if name.endswith('/student/题目.csv')
                    for r in rows(z, name[:-4])]
            check(len(set(qids)) == len(qids) == 21105, 'grade worksheets')


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    pages = read('pages')
    math = [p for p in pages if p['subject'] == '数学']
    check(Counter(p['subject'] for p in pages) == read('state')['page_pairs'] ==
          {'数学': 46, '体育与健康': 31, '信息科技': 3}, 'subjects')
    check(len({p['topic'] for p in pages}) == 74, 'distinct topics')
    check(len({p['sha256'] for p in math}) == 46 and len({p['topic'] for p in math}) == 40
          and len({p['section'] for p in math}) == 24, 'math sources')
    for p in math:
        check(p['grade'] == p['topic_grade'] == 9 and p['standard'] == 'moe-math-2025'
              and p['standard_reference'].endswith(f"#page={p['standard_pages'][0]+3}"), p['chapter'])
    lessons = read('lessons')
    check(len({t['textbook']['name'] for t in lessons}) == len(lessons) == 10, 'textbooks')
    tasks = []
    for i, lesson in enumerate(lessons, 1):
        related = lesson['related']
        page, = [p for p in math if p['questions'] == related['questions']]
        check(page['name'] == lesson['textbook']['name'] and page['volume'] == lesson['textbook']['volume']
              and page['same'] == related['peer'] == lesson['topic'] and page['topic'] == related['topic'],
              lesson['id'])
        for t, letter, subject in ((lesson, 'L', '英语'), (related, 'M', '数学')):
            check(t['id'] == f'MA9-{letter}{i:02d}' and t['peer_subject'] == subject
                  and 1 <= t['peer_grade'] <= t['grade'] == 9, t['id'])
            tasks.append(t)
    pending = read('pending')
    check(len({p['topic'] for p in pending}) == len(pending) == 92 and
          all(p['subject'] == '体育与健康' and p['status'] == '待查教材' for p in pending), 'pending')
    check({p['topic'] for p in pending}.isdisjoint(p['topic'] for p in pages), 'overlap')
    with ZipFile(bundle) as z:
        supplement(z, pages)
        for s, a, t in zip(rows(z, 'student/九下数学关联练习'),
                           rows(z, 'teacher/九下数学关联练习参考'), tasks, strict=True):
            check(s[0] == a[0] == t['id'] and s[3:] == [t['mode'], t['prompt'], ''], t['id'])
            check(a[1:8] == [t['topic'], t['teacher'], t['model'], t['peer_subject'],
                              str(t['peer_grade']), t['peer_title'], t['reason']], t['topic'])
        check(len(list(rows(z, 'pep-check/teacher'))) == 20, 'PEP teacher guide')
    check(routes or not (grades or previous), 'expected --routes')
    if routes:
        review(routes, grades, previous, tasks)
    if sources:
        for digest in set(digests([pages, lessons, read('it-support')])):
            check(len(digest) == 64 and all(c in '0123456789abcdef' for c in digest), 'SHA-256')
            with (Path(sources) / digest).open('rb') as f:
                check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, digest)
    print('R694 OK: 80 page pairs, 160 questions, 20 math tasks, 20 PEP activity guides')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
