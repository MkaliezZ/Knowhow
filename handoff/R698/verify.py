"""Verify R698 classroom links, paired questions, source boundaries and grade routes."""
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
    check(len(z.namelist()) == len(set(z.namelist())), 'duplicate path')
    for name in ('README.md', 'verify.py', 'new.json', 'others.json', 'lessons.json',
                 'state.json', 'pending.json', 'math.md', 'english.md', 'review.json',
                 'science.md', 'science-sources.json', 'corrections.json', 'changes.json', 'deferred.json',
                 'related.json'):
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
        check(r[28:30] == [p['material_kind'], p['grade_note']], key)
        check(r[22] and r[26] and r[27] == p.get('classroom_observation', ''), key)
    questions = set()
    for subject in {p['subject'] for p in pages}:
        wanted = [(p, q, mode) for p in pages if p['subject'] == subject
                  for q, mode in zip(p['questions'], ['基础', '迁移'], strict=True)]
        for q, answer, (p, qid, kind) in zip(rows(z, 'student/' + subject),
                                            rows(z, 'teacher/' + subject), wanted, strict=True):
            check(qid not in questions and q[:2] == answer[:2] == [qid, p['topic']], qid)
            questions.add(qid)
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '科学' else '否'], qid)
            check(q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 74, 'new questions')


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 52, 'activity count')
    student = rows(z, 'student/数英关联练习')
    teacher = rows(z, 'teacher/数英关联练习参考')
    result = {}
    for a, b, lesson in zip(student, teacher, read('lessons'), strict=True):
        code = lesson['id']
        p = index.pop(code)
        check(a == [code, p['subject'], str(p['grade']), lesson['mode'], lesson['prompt'], ''], code)
        check(b[:5] == [code, p['topic'], p['title'], lesson['teacher'], lesson['model']], code)
        check(p['topic'] == lesson['topic'] and b[7] == lesson['peer'] == p['cross'], code)
        check(b[5] != p['subject'] and 1 <= int(b[6]) <= p['grade'], code)
        check(b[10:14] == [p['section'], *p['questions'], p['same']] and all(b), code)
        check(b[16:23] == [p['name'], p['volume'], str(p['printed']), p['reference'],
                         p['observation'], str(p['standard_start']), p['standard_reference']], code)
        check(b[23:] == [p['route_section'], *p['route_questions']], code)
        result[code] = (a, b)
    check(not index, 'missing activities')
    return result


def route_index(path, total):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == total, 'grade index')
    return index


def review(routes, grades, previous, pages, tasks):
    index = route_index(routes, 8544)
    counts = Counter(r[9].count(' → ') for r in index.values())
    check(counts == {1: 6144, 2: 2400}, counts)
    if previous:
        old = route_index(previous, 8516)
        check(old.keys() <= index.keys() and index.keys() - old.keys() ==
              {p['topic'] for p in read('new')}, 'new topics')
        shortened = set()
        for key, r in old.items():
            current = index[key]
            check(r[:8] == current[:8] and r[11:] == current[11:], key)
            if r[9].count(' → ') != current[9].count(' → '):
                check(r[9].count(' → ') == 2 and current[9].count(' → ') == 1, key)
                shortened.add(key)
        check(Counter(index[k][0] for k in shortened) == {'数学': 12, '英语': 12}, 'shorter paths')
        for p in read('review'):
            check(p['previous_route'] == old[p['topic']][9] and p['route'] == index[p['topic']][9], p['topic'])
    with ZipFile(grades) as z:
        check(z.testzip() is None, 'worksheet CRC')
        all_ids = set()
        teacher, student, paired, clauses = {}, {}, {}, {}
        for grade in range(1, 10):
            for subject in ('英语', '数学'):
                prefix = f'grade-{grade}/{subject}/'
                for q, a in zip(rows(z, prefix + 'student/题目'), rows(z, prefix + 'teacher/答案'), strict=True):
                    check(q[:2] == a[:2] and q[0] not in all_ids and q[2] == str(grade), q[0])
                    all_ids.add(q[0])
                for p, c in zip(rows(z, prefix + 'teacher/同页选练'),
                                rows(z, prefix + 'teacher/同页课标'), strict=True):
                    check(p[0] == c[0] and p[0] not in paired and p[2:4] == [str(grade)] * 2, p[0])
                    paired[p[0]], clauses[p[0]] = p, c
                if subject == '英语' and grade <= 2:
                    continue
                for a, b in zip(rows(z, prefix + 'student/关联练习'),
                                rows(z, prefix + 'teacher/关联练习参考'), strict=True):
                    check(a[0] == b[0] and a[0] not in teacher and not a[-1], a[0])
                    student[a[0]], teacher[a[0]] = a, b
        check(len(all_ids) == 21249 and paired.keys() == index.keys() and len(teacher) == 1105, 'worksheets')
        for p in pages:
            key, code = p['topic'], p['activity']
            a, b = tasks[code]
            check(student[code] == [code, *a[3:]] and teacher[code][:10] == b[:10], code)
            r = index[key]
            check(r[8] == p['same'] and r[9] == key + ' → ' + p['cross'], key)
            check(teacher[code][10:] == r[5:8] == b[23:], code)
            check(paired[key][6:12] == [p[f] for f in
                  ('name', 'volume', 'unit', 'chapter', 'location', 'reference')], key)
            check(paired[key][13:] == clauses[key][2:4] == clauses[key][6:] == p['questions'], key)
            check(clauses[key][5] == p['section'] and set(p['questions']) <= all_ids, key)


def source_check(directory, records):
    keys = {v for p in records for k, v in p.items() if k.endswith('sha256')}
    science = read('science-sources')
    check(len(keys) == 63, 'source count')
    keys.update(science[k]['sha256'] for k in ('directory', 'notice', 'old_standard', 'book'))
    keys.update(p['sha256'] for p in science['current_standard'])
    check(len(keys) == 67, 'source count with science checks')
    for key in keys:
        check(len(key) == 64 and all(c in '0123456789abcdef' for c in key), key)
        if directory:
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
    if directory:
        print('67 source files OK')


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, science = read('new'), read('review'), read('others')
    check(Counter((p['subject'], p['grade']) for p in new) ==
          {('数学', 7): 14, ('英语', 7): 14}, 'Grade 7 pairs')
    check(len(science) == 9 and all(p['grade'] == 3 and p['subject'] == '科学'
                                    for p in science), 'Grade 3 science')
    check({p['topic'] for p in science} == {p['topic'] for p in read('changes')}, 'science changes')
    check([p['topic'] for p in read('deferred')] == ['science.side-push-redirects-moving-cart'],
          'deferred page')
    volume = read('state')['science_volume']
    check(volume['registered_topics'] == 40 and volume['with_page_anchored_practice'] == 39
          and volume['missing_practice_topic_ids'] == [p['topic'] for p in read('deferred')],
          'science volume')
    check(all((p['name'], p['volume']) == (volume['name'], volume['volume'])
              and p['topic'] not in volume['missing_practice_topic_ids'] for p in science),
          'science pages')
    check(all(p['material_kind'] == '学生教材' for p in new + science), 'student books')
    index = {p['topic']: p for p in reviewed}
    check(len(reviewed) == len(index) == 24, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(p['grade'] == 7 and other['cross'] == key and other['subject'] != p['subject'], key)
        check(p['activity'][2:] == other['activity'][2:], key)
    for change in read('corrections'):
        before, after = change['previous'], change['current']
        check(dict(before, location=after['location']) == after, change['topic'])
        check(index[change['topic']]['location'] == after['location'], change['topic'])
    check(all(p['route_questions'] == p['questions'] and p['route_section'] == p['section']
              for p in new + reviewed), 'curriculum mapping')
    source_check(sources, new + reviewed + science + read('related'))
    with ZipFile(bundle) as z:
        supplement(z, new + science)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        review(routes, grades, previous, reviewed + new, tasks)
    print('R698 OK: 37 pairs, 74 questions, 52 activities')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
