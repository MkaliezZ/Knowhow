"""Verify R703 classroom links, paired questions, source boundaries and grade routes."""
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
                 'pe.md', 'pe-sources.json', 'pe-alternate.json', 'pep-catalog.json',
                 'pep-check/SOURCE.md', 'pep-check/excluded.json', 'corrections.json', 'placement-check.json',
                 'audit.json', 'changes.json', 'deferred.json',
                 'related.json', 'math-standards.json'):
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
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '体育与健康' else '否'], qid)
            check(q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 150, 'new questions')


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 86, 'activity count')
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
    index = route_index(routes, 8779)
    counts = Counter(r[9].count(' → ') for r in index.values())
    check(counts == {1: 6515, 2: 2264}, counts)
    if previous:
        old = route_index(previous, 8725)
        check(old.keys() <= index.keys() and index.keys() - old.keys() ==
              {p['topic'] for p in read('new')}, 'new topics')
        shortened = set()
        for key, r in old.items():
            current = index[key]
            check(r[:8] == current[:8] and r[11:] == current[11:], key)
            if r[9].count(' → ') != current[9].count(' → '):
                check(r[9].count(' → ') == 2 and current[9].count(' → ') == 1, key)
                shortened.add(key)
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 16}, 'shorter paths')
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
        check(len(all_ids) == 21719 and paired.keys() == index.keys() and len(teacher) == 1474, 'worksheets')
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


def source_check(directory, records, pe):
    keys = {v for p in records for k, v in p.items() if k.endswith('sha256')}
    pep = read('pep-check/excluded')
    catalog = read('pep-catalog')
    check(len(pep['verified_target']) == 3 and len(pep['excluded']) == 33, 'edition checks')
    check(pep['approval'] == 2024 and pep['remaining'] == 20 and not pep['new_topics'], 'PEP grade 6')
    check(catalog['lower_title_count'] == 25 and catalog['lower_four_tag_count'] == 17, 'catalog scopes')
    keys.update(p['sha256'] for p in pep['verified_target'] + pep['excluded'])
    keys.update(p['sha256'] for p in catalog['cached_parts'] + [catalog['metadata']])
    check(len(keys) == 152, 'math, English and catalog sources')
    sources = {p['url']: p['sha256'] for p in read('pe-sources')}
    check(len(sources) == 41, 'PE source index')
    deferred, = read('deferred')
    for p in pe + deferred['checked']:
        check(sources.get(p['reference']) == p['sha256'], p['reference'])
    for p in pe:
        check(sources.get(p['standard_reference'].split('#')[0]) == p['standard_sha256'], p['topic'])
    keys.update(sources.values())
    check(len(keys) == 193, 'main sources')
    alternate = read('pe-alternate')
    check(len(alternate) == 17 and sum(p['identical'] for p in alternate) == 14, 'alternate PE pages')
    primary = {(p['grade'], p['printed']): p['sha256'] for p in pe}
    check(len(primary) == len(pe), 'distinct PE pages')
    for p in alternate:
        check((p['sha256'] == primary[p['grade'], p['printed']]) == p['identical'], p['url'])
    check({(p['grade'], p['printed']) for p in alternate if not p['identical']}
          == {(6, 12), (6, 33), (6, 38)}, 'different page images')
    keys.update(p['sha256'] for p in alternate)
    check(len(keys) == 196, 'all verified sources')
    for key in keys:
        check(len(key) == 64 and all(c in '0123456789abcdef' for c in key), key)
        if directory:
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
    if directory:
        print(f'{len(keys)} source files OK')


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, pe = read('new'), read('review'), read('others')
    check(Counter((p['subject'], p['grade']) for p in new) ==
          {('数学', 8): 30, ('英语', 8): 24}, 'Grade 8 pairs')
    check(Counter(p['grade'] for p in pe) == {6: 10, 7: 7, 8: 4}, 'PE grades')
    check(all(p['material_kind'] == '学生用书' and p['subject'] == '体育与健康'
              and p['standard_sha256'] and p['classroom_observation'] for p in pe), 'PE textbook')
    changes = read('changes')
    check(all(p['action'] == 'append' for p in changes), 'retained chapters')
    check(Counter((p['topic'], p['current']['reference']) for p in changes)
          == Counter((p['topic'], p['reference']) for p in pe), 'PE additions')
    deferred, = read('deferred')
    check(deferred['grade'] == 6 and len(deferred['checked']) == 11, 'deferred pages')
    volumes = read('state')['pe_volumes']
    check(len(volumes) == 3, 'PE volumes')
    for grade, total in [(6, 12), (7, 9), (8, 14)]:
        name, volume = next((p['name'], p['volume']) for p in pe if p['grade'] == grade)
        row, = [r for r in volumes if r['volume'] == volume and r['edition'] == name]
        pending = [deferred['topic']] if grade == 6 else []
        check(row['registered_topics'] == total and row['with_page_anchored_practice'] == total - len(pending)
              and row['missing_practice_topic_ids'] == pending, volume)
    clauses = {code: row['section'] for row in read('math-standards') for code in row['activities']}
    check(len(clauses) == 30 and clauses == {
        p['activity']: p['section'] for p in new if p['subject'] == '数学'}, 'math evidence')
    audit = read('audit')
    check(len(audit) == len({(p['topic'], p['reference']) for p in audit}) == 18, 'edition count')
    check(Counter(p['subject'] for p in audit) == {'英语': 9, '数学': 9}, 'Grade 8 first term review')
    check(all(p['previous_reference'] == p['reference'] for p in audit), 'revised references')
    check(all(p['material_kind'] == '学生教材' for p in new), 'student books')
    check(len(read('corrections')) == 10, 'corrected locations')
    index = {p['topic']: p for p in reviewed}
    check(len(reviewed) == len(index) == 32, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(p['grade'] == 8 and other['cross'] == key and other['subject'] != p['subject'], key)
        check(p['activity'][2:] == other['activity'][2:], key)
    for change in read('corrections'):
        before, after = change['previous'], change['current']
        check(dict(before, location=after['location']) == after, change['topic'])
        check(index[change['topic']]['location'] == after['location'], change['topic'])
    check(all(p['route_questions'] == p['questions'] and p['route_section'] == p['section']
              for p in new + reviewed), 'curriculum mapping')
    source_check(sources, new + reviewed + read('related') + read('audit'), pe)
    with ZipFile(bundle) as z:
        supplement(z, new + pe)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        review(routes, grades, previous, reviewed + new, tasks)
    print('R703 OK: 75 pairs, 150 questions, 86 activities')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
