"""Verify R711 classroom links, paired questions, source boundaries and grade routes."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PLACEMENT = ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')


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
    for name in ('README.md', 'verify.py', 'state.json', 'new.json', 'lessons.json',
                 'math.md', 'math-sources.json', 'standard-evidence.json', 'placement-check.json',
                 'english.md', 'english-sources.json', 'english-original.json', 'math-shared.json', 'politics.md', 'ratio.md',
                 'politics-original.json', 'politics-sources.json', 'others.json', 'deferred.json',
                 'pending.json', 'changes.json', 'review.json', 'audit.json', 'related.json',
                 'corrections.json'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    for r, p in zip(rows(z, 'teacher/原页与选练'), pages, strict=True):
        key = p['topic']
        grade = '–'.join(map(str, p['grade_range'])) if 'grade_range' in p else str(p['grade'])
        check(r[:5] == [key, p['title'], p['subject'], str(p['topic_grade']), grade], key)
        check(r[5:10] == [p['name'], p['volume'], p['unit'], p['chapter'], str(p['printed'] or '')], key)
        check(r[10:14] == [p['reference'], p['observation'], *p['questions']], key)
        kind = '课标题证'
        if p.get('standard_action', 'register') != 'register':
            kind = '跨年级选练，沿用原知识点的课标题证 ' + '、'.join(p['standard_questions'])
        check(r[18] == p.get('standard_check', '') and r[30:32] == [p.get('source_reference', ''), ''], key)
        check(r[32:] == [p.get('standard_file', ''), '、'.join(map(str, p.get('standard_pdf_pages', [])))], key)
        check(r[14:18] == [kind, p['section'], '、'.join(map(str, p['standard_pages'])),
                           p['standard_reference']], key)
        check(r[19] == p['subject'] != r[23] and r[21] == p['same'] and r[25] == p['cross'], key)
        check(r[28:30] == [p['material_kind'], p['grade_note']], key)
        check(all(r[19:27]) and r[27] == p.get('classroom_observation', ''), key)
    questions = {}
    for subject in {p['subject'] for p in pages}:
        wanted = [(p, q, mode) for p in pages if p['subject'] == subject
                  for q, mode in zip(p['questions'], ['基础', '迁移'], strict=True)]
        for q, answer, (p, qid, kind) in zip(rows(z, 'student/' + subject),
                                            rows(z, 'teacher/' + subject), wanted, strict=True):
            check(qid not in questions and q[:2] == answer[:2] == [qid, p['topic']], qid)
            questions[qid] = q, answer
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '思想政治' else '否'], qid)
            check(len(q) == 16 and len(answer) == 10 and q[6] and answer[4]
                  and not any(answer[5:8]) and all(answer[-2:]), qid)
            check(len(set(q[7:10])) == 3 and all(q[7:10]) and not any(q[10:]) and
                  answer[2] == p['title'], qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 232, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 103, 'activity count')
    student = rows(z, 'student/数英关联练习')
    teacher = rows(z, 'teacher/数英关联练习参考')
    result = {}
    for a, b, lesson in zip(student, teacher, read('lessons'), strict=True):
        code = lesson['id']
        p = index.pop(code)
        check(all(lesson.values()) and lesson['grade'] == p['grade'] and lesson['subject'] == p['subject'], code)
        check(a == [code, p['subject'], str(p['grade']), lesson['mode'], lesson['prompt'], ''], code)
        check(b[:5] == [code, p['topic'], p['title'], lesson['teacher'], lesson['model']], code)
        check(p['topic'] == lesson['topic'] and b[7] == lesson['peer'] == p['cross'], code)
        check(b[5] != p['subject'] and 1 <= int(b[6]) <= p['grade'], code)
        check(b[10:14] == [p['section'], *p['questions'], p['same']] and all(b), code)
        check(b[16:23] == [p['name'], p['volume'], str(p['printed']), p['reference'],
                         p['observation'], str(p['standard_start']), p['standard_reference']], code)
        check(b[23:] == [p['route_section'], *p['route_questions']], code)
        result[code] = (a, b)
    check(not index and len({a[4] for a, b in result.values()}) == 103, 'missing or repeated activities')
    return result


def route_index(path, total):
    with ZipFile(path) as z:
        check(z.namelist() == ['grade-routes.csv'], 'route archive')
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == total, 'grade index')
    for key, row in index.items():
        route = row[9].split(' → ')
        check(len(row) == 13 and route[0] == key and row[0] != row[10]
              and len(route) == len(set(route)) and all(route), key)
    return index


def check_routes(routes, previous, new, reviewed):
    index = route_index(routes, 9318)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2446, ('数学', 2): 1722, ('英语', 1): 4867, ('英语', 2): 283}, 'route lengths')
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '5', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '5', key, p['title']] and
              index[key][5] == p['section'], key)
        check(index[key][6:8] == p['questions'], key)
    if previous:
        old = route_index(previous, 9247)
        check(old.keys() <= index.keys() and index.keys() - old.keys() ==
              {p['topic'] for p in new}, 'new topics')
        new_ids = index.keys() - old.keys()
        shortened, rerouted, new_neighbours = set(), Counter(), Counter()
        for key, r in old.items():
            current = index[key]
            check(r[:8] == current[:8] and r[11:] == current[11:], key)
            if r[8] != current[8]:
                check(current[8] in new_ids and index[current[8]][0] == r[0], key)
                new_neighbours[r[0]] += 1
            if r[9].count(' → ') != current[9].count(' → '):
                check(r[9].count(' → ') == 2 and current[9].count(' → ') == 1, key)
                shortened.add(key)
            elif r[9] != current[9]:
                rerouted[r[0]] += 1
            else:
                check(r[10] == current[10], key)
        check(rerouted == {'英语': 1, '数学': 6} and new_neighbours == {'英语': 16, '数学': 5},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 16}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R710. A same-subject neighbour may change in R711.
            check(old[p['topic']][8:10] == [p['same'], p['route']], p['topic'])
    return index


def review(grades, index, pages, tasks, questions):
    question_topic, books = {}, set()
    teacher, student, paired, clauses, standards = {}, {}, {}, {}, {}
    with ZipFile(grades) as z:
        check(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())), 'worksheet archive')
        for grade in range(1, 10):
            for subject in ('英语', '数学'):
                prefix = f'grade-{grade}/{subject}/'
                for q, a in zip(rows(z, prefix + 'student/题目'), rows(z, prefix + 'teacher/答案'), strict=True):
                    check(q[:2] == a[:2] and q[0] not in question_topic and q[2] == str(grade), q[0])
                    check(index[q[1]][:2] == [subject, str(grade)], q[0])
                    question_topic[q[0]] = q[1]
                    if q[0] in questions:
                        check(grade == 5 and (q, a) == questions[q[0]], q[0])
                if grade == 5:
                    for r in rows(z, prefix + 'teacher/教材'):
                        books.add((*r[:2], *r[3:5], r[7]))
                for guide, p, c, s in zip(rows(z, prefix + 'teacher/选练'),
                                          rows(z, prefix + 'teacher/同页选练'),
                                          rows(z, prefix + 'teacher/同页课标'),
                                          rows(z, prefix + 'teacher/课标查阅'), strict=True):
                    key = p[0]
                    check(key == c[0] == s[0] == guide[2] and key not in paired, key)
                    check(guide[:13] == index[key] and guide[:2] == [subject, str(grade)], key)
                    check(p[2:4] == [str(grade)] * 2 and p[13:] == c[2:4], key)
                    check(s[2:4] == c[4:6] and s[7:9] == c[6:] and
                          all(question_topic[q] == key for q in p[13:] + c[6:] + guide[6:8] + guide[11:13]), key)
                    paired[key], clauses[key], standards[key] = p, c, s
                if subject == '英语' and grade <= 2:
                    continue
                for a, b in zip(rows(z, prefix + 'student/关联练习'),
                                rows(z, prefix + 'teacher/关联练习参考'), strict=True):
                    check(a[0] == b[0] and a[0] not in teacher and not a[-1], a[0])
                    check(index[b[1]][:2] == [subject, str(grade)] and b[10:] == index[b[1]][5:8], a[0])
                    student[a[0]], teacher[a[0]] = a, b
    all_ids = question_topic.keys()
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1515, '英语': 754},
          'subject task counts')
    check(len(all_ids) == 22797 and paired.keys() == index.keys() and len(teacher) == 2269, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 9236, '预备级课堂观察': 82}, 'worksheet evidence')
    check(not any(q.startswith('politics.') for q in all_ids), 'politics in core worksheets')
    check(set(questions) & all_ids == {q for p in read('new') for q in p['questions']},
          'new worksheet questions')
    for p in pages:
        key, code = p['topic'], p['activity']
        a, b = tasks[code]
        check(student[code] == [code, *a[3:]] and teacher[code][:10] == b[:10], code)
        check(teacher[code][10:] == index[key][5:8] == b[23:], code)
        check(paired[key][6:13] == [p[f] for f in PLACEMENT], key)
        check(paired[key][13:] == clauses[key][6:] == p['questions'], key)
        check(clauses[key][5] == p['section'] and standards[key][5:7] ==
              [str(p['standard_start']), p['standard_reference']], key)
    for p in read('audit'):
        key = p['topic']
        for q in p['questions']:
            check((q, key, p['name'], p['volume'], p['reference']) in books
                  and question_topic[q] == key, q)
    for entry in read('math-shared'):
        page = entry['edition']
        for q in page['diagnostic_questions']:
            check((q, entry['topic'], page['name'], page['volume'], entry['reference']) in books, q)


SOURCE_LISTS = {'math': 116, 'english': 61, 'politics': 22}
BOOKS = {
    '数学': ('北京版', '5514a06c-772f-4923-92f5-738c6ab01afb', 6),
    '英语': ('北京版小学英语（平台教材）', 'a6789af4-f728-4dab-85f2-1b50661ea8ea', 6),
}
# Digest of the sorted URL-to-SHA-256 map, independent of JSON/ZIP formatting.
SOURCE_MAP = '454aff802fd3e00df24a787f6937377f22a8a1ff3aa54426d5a78f2fb56cd76a'


def source_check(directory, new, reviewed, others):
    lists, by_url = {}, {}

    def register(url, key):
        check(url.startswith('https://') and len(key) == 64
              and all(c in '0123456789abcdef' for c in key), url)
        check(by_url.setdefault(url, key) == key, url)

    for label, count in SOURCE_LISTS.items():
        sources = read(label + '-sources')
        lists[label] = {p['url']: p['sha256'] for p in sources}
        check(len(sources) == len(lists[label]) == count, label)
        for p in sources:
            register(p['url'], p['sha256'])
    check(len(set(by_url.values())) == len(by_url) == 199, 'source lists')
    politics_sources(others)
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    audit = read('audit')
    for subject, (label, _) in subjects.items():
        prefix = label[0]
        entries = {p['filename']: p for p in read(label + '-sources')}
        matched = {p['leaf']: p for p in new + audit if p['subject'] == subject}
        leaves = (set(range(1, 119)) - {6, 114, 116} if subject == '数学'
                  else {1, 2, 3, 4, 5, 6, 109, *matched})
        check(len(entries) == SOURCE_LISTS[label] and
              set(entries) == {f'{prefix}{i}.jpg' for i in leaves} | {prefix + '.pdf'}, label)
        check(entries[prefix + '.pdf']['url'].endswith('.pdf'), label)
        for i in leaves:
            row = entries[f'{prefix}{i}.jpg']
            url = row['url']
            check('/assets/' + BOOKS[subject][1] + '.t/' in url and url.endswith(f'/{i}.jpg')
                  and row['purpose'] and (i not in (4, 5) or '目录' in row['purpose']), url)
            if i in matched:
                check(url == matched[i]['reference'], url)
            if label == 'math':
                check(row['leaf'] == i and row['printed'] == (i - 6 if 7 <= i <= 117 else None)
                      and row['activity'] == matched.get(i, {}).get('activity'), url)
        if label == 'math':
            pdf = entries['m.pdf']
            check(pdf['printed'] == [23, 24, 25, 32, 33, 39, 40]
                  and pdf['leaf'] == [p + 3 for p in pdf['printed']], label)
        if label == 'english':
            check('2024 年审定' in entries['e1.jpg']['purpose']
                  and '北京出版社' in entries['e2.jpg']['purpose']
                  and '2022 年版课标' in entries['e109.jpg']['purpose'], 'English edition')

    def check_clause(subject, section, printed):
        if subject == '数学':
            check(section.startswith('第三学段 · ') and
                  section.endswith('印刷第' + '–'.join(map(str, printed)) + '页'), section)
            return
        level, table, area, item = section.split()
        page = {'表6': {'人与自我': 15, '人与社会': 15, '人与自然': 16}.get(area),
                '表8': 18, '表9': 19, '表10': 20, '表11': 21, '表12': 22, '表13': 23,
                '表16': {'理解性技能': 26, '表达性技能': 27}.get(area), '表20': 32}.get(table)
        check(level == '二级' and item.isdigit() and page and printed == [page], section)

    for p in new + reviewed + read('placement-check'):
        subject = p.get('subject', '数学')
        label, standard = subjects[subject]
        printed = p['standard_pages']
        check_clause(subject, p['section'], printed)
        document, page = p['standard_reference'].split('#page=')
        check(p['standard'] == standard and ('edition' in p or p['standard_start'] == printed[0])
              and int(page) == printed[0] + 3, p['topic'])
        check(document.endswith('.pdf') and lists[label].get(document) == p['standard_sha256'], document)
    for p in new + audit:
        check(lists[subjects[p['subject']][0]].get(p['reference']) == p['sha256'], p['topic'])
    for p in audit:
        label, standard = subjects[p['subject']]
        evidence, = p['pair_evidence']
        document, page = evidence['reference'].split('#page=')
        check_clause(p['subject'], evidence['section'], evidence['printed_pages'])
        check(evidence['questions'] == p['questions'] and evidence['standard'] == standard
              and document in lists[label] and document.endswith('.pdf')
              and int(page) == evidence['printed_pages'][0] + 3, p['topic'])

    # One review uses a spread. Two other reviews use different tasks on one image.
    related = read('related')
    check(len(related) == 1, 'one additional source page')
    page, = related
    tasks = {p['activity']: p for p in reviewed}
    lead = tasks['EN5-G01']
    check(lead['printed'] == 36 and lead['leaf'] == 39 and page['printed'] == 37
          and page['leaf'] == 40 and page['reference'] == lead['reference'].rsplit('/', 1)[0] + '/40.jpg'
          and all(f'第{n}页' in lead['observation'].replace(' ', '') for n in (36, 37)), lead['topic'])
    left, right = tasks['EN5-G09'], tasks['EN5-G10']
    check(left['printed'] == 51 and left['leaf'] == 60 and
          all(left[k] == right[k] for k in ('name', 'volume', 'printed', 'leaf', 'reference', 'sha256'))
          and left['section'] == '二级 表16 理解性技能 5' and right['section'] == '二级 表6 人与社会 8'
          and set(left['questions']).isdisjoint(right['questions']), 'shared English page')
    check(len({p['reference'] for p in new + audit}) == 113 and
          len({p['reference'] for p in reviewed}) == 31, 'textbook image counts')
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == len(by_url) == 231, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '五年级下册'): 39, ('英语', '五年级下册'): 32}, 'Grade 5 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 103, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}5-{group}{n:02d}' for prefix, count in [('MA', 39), ('EN', 32)]
        for group, size in [('F', count), ('G', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        location = p['location'].replace(' ', '')
        if p['activity'] == 'EN5-G01':
            check('第36–37页' in location, p['topic'])
        else:
            check(f"第{p['printed']}页" in location, p['topic'])
            if '平台' in location:
                check(f"第{p['leaf']}图" in location, p['topic'])
        check(p['grade'] == p['topic_grade'] == 5 and p['band'] == '小学'
              and p['route_questions'] == p['questions'] and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA5-' if p['subject'] == '数学' else 'EN5-'), p['topic'])

    def check_asset(p, edition, book, offset):
        check(edition['grade'] == 5 and edition['band'] == '小学' and
              'contentId=' + book + '&' in edition['reader'] and edition['reference'] == p['reference']
              and '/assets/' + book + '.t/' in p['reference'] and p['leaf'] == p['printed'] + offset,
              p['topic'])

    def check_book(p, edition):
        name, book, offset = BOOKS[p['subject']]
        check_asset(p, edition, book, offset)
        location = edition['location'].replace(' ', '')
        check(edition['name'] == p['name'] == name and edition['volume'] == p['volume'] == '五年级下册'
              and location.startswith(f"印刷第{p['printed']}页")
              and f"国家平台第{p['leaf']}图" in location, p['topic'])
        if p['subject'] == '数学':
            starts = (1, 26, 28, 39, 41, 58, 81, 97, 99)
            units = ('长方体和正方体', '包装中的数学问题', '折线统计图与可能性', '家庭生活中的碳排放',
                     '因数和倍数', '分数的意义和基本性质', '分数的加法和减法', '数学百花园', '总复习')
            idx = sum(p['printed'] >= first for first in starts) - 1
            check(edition['unit'] == units[idx] and f"第{p['printed']}页" in edition['chapter'], p['topic'])

    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == len({row['section'] for row in evidence}) == 11 and
          len(clauses) == sum(len(p['activities']) for p in evidence) == 39, 'math evidence')
    math = sorted((p for p in new if p['subject'] == '数学'), key=lambda p: p['activity'])
    check([p['printed'] for p in math] == [2, 5, 6, 8, 11, 16, 17, 20, 22, 24, 26, 28, 29, 33, 35, 37,
          39, 43, 44, 45, 48, 50, 52, 54, 56, 59, 60, 61, 64, 72, 75, 79, 84, 85, 88, 90, 94, 95, 106], 'math pages')
    english = sorted((p for p in new if p['subject'] == '英语'), key=lambda p: p['activity'])
    check(len({p['section'] for p in english}) == 29, 'English clauses')
    check([p['printed'] for p in english] == [2, 7, 10, 13, 18, 19, 22, 28, 30, 34, 39, 42, 45,
          46, 51, 53, 57, 59, 62, 65, 67, 71, 74, 76, 78, 81, 85, 88, 90, 93, 94, 97], 'English pages')

    def check_unit(edition, page, label):
        units = ['Unit ' + n for n in 'One Two Three Four Five Six Seven Eight'.split()]
        units.append('Reading for Pleasure')
        unit = units[sum(page >= n for n in (1, 15, 29, 43, 49, 63, 77, 91, 97)) - 1]
        parts = edition['chapter'].split(' · ')
        check(edition['unit'] == unit and parts[:2] == [unit, label], page)
        if label == 'Letters and Sounds':
            sounds = {14: 'sp, st, sw', 28: 'st, ld', 42: 'nd, nk, nt', 62: 'au, aw, al',
                      76: 'oo', 90: 'ou, ea'}
            check(parts[2] == sounds[page], page)

    lessons = iter(n for n in range(1, 29) if n not in (8, 11))
    for p in english:
        page = p['printed']
        label = 'Letters and Sounds' if page in (28, 42, 62, 76, 90) else (
            'Travelling in Hong Kong and Macao' if page == 97 else f'Lesson {next(lessons)}')
        check_unit(p, page, label)
    for p in new:
        key = p['topic']
        check_book(p, p)
        check(p['activity'][3:5] == '-F' and p['observation'] and p['grade_note']
              and p['material_kind'] == '学生教材' and p['scope'] == '普通'
              and p['questions'] == [key + '.q1', key + '.q2'], key)
        if p['subject'] == '数学':
            row = clauses[p['activity']]
            check(row['section'] == p['section'] and row['excerpt']
                  and row['printed'] == p['standard_pages'] and row['reference'] == p['standard_reference']
                  and row['sha256'] == p['standard_sha256'], key)

    audit = read('audit')
    by_ref = {p['reference']: p for p in audit}
    check(len(audit) == len(by_ref) == len({p['sha256'] for p in audit}) ==
          len({p['topic'] for p in audit}) == 42, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '五年级下册'): 21, ('英语', '五年级下册'): 21}, 'edition review')
    check(len({k for p in new + audit + reviewed for k in p['questions']}) == 290,
          'distinct questions for new, original and review pages')
    cuboid = 'math.cuboid-edge-lengths-by-parallel-groups'
    lost = 'english.ask-about-a-found-item'
    for p in audit:
        key = p['topic']
        pair, = p['pair_evidence']
        suffixes = {cuboid: ('.q1', '.q3'), lost: ('.r665.basic', '.r665.transfer')}.get(key, ('.q1', '.q2'))
        check((p['subject'] == '数学' and p['printed'] == 3) == (key == cuboid), key)
        check(p['grade'] == 5 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['questions'] == [key + s for s in suffixes]
              and p['section'] == pair['section'], key)
    placements = sorted(read('placement-check'), key=lambda p: p['printed'])
    check([p['printed'] for p in placements] == [3, 4, 9, 19, 27, 31, 34, 36, 38, 40, 47,
          53, 55, 65, 69, 73, 83, 92, 97, 98, 104], 'original math pages')
    for p in placements:
        edition = p['edition']
        original = by_ref[edition['reference']]
        check_book(original, edition)
        pair, = original['pair_evidence']
        check(original['subject'] == '数学' and all(p[k] == original[k] for k in ('topic', 'printed', 'leaf', 'sha256'))
              and edition['diagnostic_questions'] == original['questions'] and p['excerpt']
              and p['section'] == pair['section'] and p['standard_reference'] == pair['reference']
              and p['standard_pages'] == pair['printed_pages'] and len(p['checks']) == 2
              and all(p['checks']) and p['decision'] and p['observation'], p['topic'])

    old = read('english-original')
    check(len(old) == 21 and {p['reference'] for p in old} ==
          {p['reference'] for p in audit if p['subject'] == '英语'}, 'original English pages')
    old_labels = {8: 3, 11: 4, 14: None, 16: 5, 23: 7, 26: 8, 33: 10, 36: 11, 44: 13,
                  47: 14, 50: 15, 54: 16, 56: 17, 64: 19, 70: 21, 73: 22, 84: 25, 87: 26, 92: 27, 95: 28}
    check({by_ref[p['reference']]['printed'] for p in old} == {4, *old_labels}, 'English editions')
    for edition in old:
        p = by_ref[edition['reference']]
        page, key = p['printed'], p['topic']
        check_book(p, edition)
        check(p['questions'] == edition['diagnostic_questions'] and (page == 4) == (key == lost), key)
        if page == 4:
            check(p['section'] == '二级 表16 表达性技能 1' and edition['unit'] == '询问遗失物品的名称和找到它的地点'
                  and edition['chapter'] == edition['unit'] + ' · 追问遗失物品和找回地点', key)
        else:
            check_unit(edition, page, 'Letters and Sounds' if page == 14 else f'Lesson {old_labels[page]}')

    for rows, math_count, english_count in ((new, 11, 29), (audit, 8, 12), (reviewed, 12, 14)):
        for subject, count in (('数学', math_count), ('英语', english_count)):
            clauses = {p['section'] for p in rows if p['subject'] == subject}
            check(len(clauses) == count, subject + ' distinct clauses')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == len(reviewed) == 32 and Counter((p['subject'], p['volume']) for p in reviewed)
          == {('数学', '五年级上册'): 8, ('数学', '五年级下册'): 8,
              ('英语', '五年级上册'): 11, ('英语', '五年级下册'): 5}, 'reviewed pairs')
    pep = '83339b94-2b33-4a9b-ba0e-026b4fdd4f0e'
    editions = {
        ('人教版（2011课标）', '五年级下册'): (pep, 5),
        ('人教版（旧版）', '五年级下册'): (pep, 5),
        ('人教版（2022课标）', '五年级上册'): ('d0d6252f-2233-4f66-9ac9-440638d56fec', 5),
        ('译林版小学英语（三年级起点，2014年第二版）', '五年级下册'): ('d3324da8-fe96-4a0d-9259-e60794e27491', 3),
        ('译林版小学英语（2024年审定）', '五年级上册'): ('06631d69-0865-4694-baf9-dccf22bff2fd', 1),
        ('外研版小学英语（三年级起点·新教材）', '五年级下册'): ('2e4a649a-af6f-0905-9693-5c5c93548622', 5),
        ('接力版小学英语（2022课标修订）', '五年级上册'): ('c195ff53-268c-492f-b10d-6b281cad112f', 9),
        ('接力版小学英语（三年级起点·2018年第一版）', '五年级下册'): ('3f675da4-c5c7-45dc-85d1-a181a411df52', 6),
        ('人教版 PEP（三年级起点·新教材）', '五年级上册'): ('9f1cda77-2dc7-442b-82f1-97243f7ec39d', 5),
        ('冀教版小学英语（2024年审定）', '五年级上册'): ('6851aa62-4e83-4008-a8ea-c9d2c61bef9f', 7),
    }
    pages = {'数学': [92, 50, 100, 86, 61, 65, 94, 25, 98, 66, 104, 57, 29, 35, 10, 70],
             '英语': [36, 68, 86, 8, 71, 63, 65, 33, 51, 51, 31, 58, 43, 73, 76, 19]}
    for key, p in index.items():
        other = index[p['cross']]
        check(p['activity'][3:5] == '-G' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
        check_asset(p, p, *editions[p['name'], p['volume']])
        number = int(p['activity'][-2:])
        if p['subject'] == '数学' and number in (3, 6, 9, 11, 15):
            check(p['questions'] == [key + '.q1', key + ('.q3' if number == 11 else '.q2')], key)
        else:
            basic, transfer = p['questions']
            check(basic.startswith(key + '.') and basic.endswith('-basic') and
                  transfer == basic.removesuffix('-basic') + '-transfer', key)
        if p['activity'] in ('EN5-G09', 'EN5-G10'):
            check(p['questions'][0] == key + '.jieli-five-upper-r289-p51-basic', key)
        if p['activity'] == 'EN5-G01':
            check(p['questions'][0] == key + '.yilin5-lower-u4-01-basic', key)

        check(p['printed'] == pages[p['subject']][number - 1], key)
        if p['subject'] == '数学' and p['volume'] == '五年级下册':
            check(p['name'] == ('人教版（旧版）' if number in (6, 15) else '人教版（2011课标）'), key)
    repairs = read('corrections')
    check(len(repairs) == 6 and {index[p['topic']]['activity'] for p in repairs} ==
          {f'EN5-G{n:02d}' for n in (2, 3, 4, 14, 15, 16)}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        check(after['location'] == f"印刷第 {p['printed']} 页（国家平台第 {p['leaf']} 图）。" + p['observation'],
              p['topic'])
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


# Printed page = PDF index + signed offset. The single-page guide has no printed number.
POLITICS_MATERIALS = {
    'l13': ('国家法律法规数据库（条文原文）', '中华人民共和国人民法院组织法', 734, '2018年修订'),
    'l14': ('国家法律法规数据库（条文原文）', '中华人民共和国人民调解法', 542, '2010年通过'),
    'l15': ('国家法律法规数据库（条文原文）', '中华人民共和国仲裁法', 581, '2025年修订，2026年3月1日起施行'),
    'l16': ('国家法律法规数据库（条文原文）', '中华人民共和国公司法', 3, '2023年修订'),
    'l17': ('国家法律法规数据库（条文原文）', '中华人民共和国刑事诉讼法', 692, '2018年修正'),
    'l18': ('国家法律法规数据库（条文原文）', '中华人民共和国劳动争议调解仲裁法', 17, '2007年通过'),
    'l19': ('国家法律法规数据库（条文原文）', '中华人民共和国劳动合同法', 45, '2012年修正'),
    'l20': ('国家法律法规数据库（条文原文）', '中华人民共和国律师法', 767, '2026年8月28日第四次修正'),
    'l21': ('国家法律法规数据库（条文原文）', '中华人民共和国民事诉讼法', 639, '2023年修正'),
    'l22': ('国家法律法规数据库（条文原文）', '中华人民共和国民法典', 1, '2020年通过'),
    'l23': ('国家法律法规数据库（条文原文）', '中华人民共和国法官法', 521, '2019年修订'),
    'l24': ('国家法律法规数据库（条文原文）', '中华人民共和国法律援助法', 1148, '2021年通过'),
    'l25': ('国家法律法规数据库（条文原文）', '中华人民共和国消费者权益保护法', 788, '2013年修正'),
    'l26': ('国家法律法规数据库（条文原文）', '中华人民共和国著作权法', 8, '2020年修正'),
    'l27': ('国家法律法规数据库（条文原文）', '中华人民共和国行政诉讼法', 535, '2017年修正'),
    'n1': ('人教版普通高中思想政治（必修支撑页）', '必修4 哲学与文化', -5, None),
    'n2': ('统编版普通高中思想政治', '必修2 经济与社会', -5, None),
    'n3': ('统编版普通高中思想政治', '必修3 政治与法治', -5, None),
    'n4': ('统编版普通高中思想政治', '选择性必修2 法律与生活', -5, None),
    'real': ('北京市政务服务部门（专题阅读）', '企业营业执照信息核验操作指南', None, None),
    'sheng': ('陆九渊《象山先生全集》（商务印书馆国学基本丛书本影印）', '象山先生全集', -25, None),
}

# Source, PDF page, additional PDF pages, curriculum clause and topic.
POLITICS_EVIDENCE = (
    ('l13', 2, (), 'J:1.3', 'judge-reasoning-hears-contested-evidence'),
    ('l13', 2, (), 'J:1.1', 'separate-judicial-appointment-from-court-organization'),
    ('l14', 3, (), 'L:4.1', 'identify-mediation-and-voluntary-agreement'),
    ('l15', 9, (1, 2), 'L:4.2', 'distinguish-labour-and-commercial-arbitration'),
    ('l16', 5, (), 'L:3.2', 'check-registration-and-actual-performance'),
    ('l17', 22, (), 'J:4.1', 'read-defense-submission-as-evidence-and-request'),
    ('l17', 22, (21,), 'J:2.2', 'separate-public-prosecution-defense-and-last-statement'),
    ('l18', 1, (), 'L:4.2', 'distinguish-labour-and-commercial-arbitration'),
    ('l18', 2, (), 'L:3.1', 'read-work-contract-and-pay-records'),
    ('l19', 4, (), 'L:3.1', 'read-work-contract-and-pay-records'),
    ('l20', 5, (), 'J:3.2', 'check-lawyer-conflict-and-client-confidentiality'),
    ('l20', 2, (), 'J:3.1', 'distinguish-lawyer-license-from-legal-qualification'),
    ('l20', 1, (), 'J:3.3', 'identify-lawyer-support-for-equal-participation'),
    ('l20', 4, (), 'J:4.2', 'read-civil-agency-submission-within-authority'),
    ('l20', 4, (), 'J:4.1', 'read-defense-submission-as-evidence-and-request'),
    ('l21', 15, (14,), 'J:2.1', 'distinguish-civil-court-investigation-and-debate'),
    ('l21', 8, (), 'J:1.3', 'judge-reasoning-hears-contested-evidence'),
    ('l21', 7, (), 'J:4.2', 'read-civil-agency-submission-within-authority'),
    ('l21', 8, (), 'L:1.4', 'trace-harm-conduct-and-causation'),
    ('l22', 27, (), 'L:3.2', 'check-registration-and-actual-performance'),
    ('l22', 7, (), 'L:1.1', 'distinguish-civil-and-administrative-relations'),
    ('l22', 150, (), 'L:2.1', 'distinguish-family-support-directions'),
    ('l22', 147, (), 'L:2.2', 'distinguish-marriage-registration-and-ceremony'),
    ('l22', 69, (), 'L:1.3', 'read-contract-offer-and-acceptance'),
    ('l22', 163, (), 'L:1.4', 'trace-harm-conduct-and-causation'),
    ('l23', 2, (5, 6), 'J:1.2', 'identify-judicial-recusal-and-improper-contact'),
    ('l23', 2, (), 'J:1.3', 'judge-reasoning-hears-contested-evidence'),
    ('l23', 2, (), 'J:1.1', 'separate-judicial-appointment-from-court-organization'),
    ('l24', 4, (5,), 'L:4.4', 'distinguish-legal-aid-and-case-outcome'),
    ('l24', 2, (), 'J:3.3', 'identify-lawyer-support-for-equal-participation'),
    ('l25', 2, (3,), 'L:3.2', 'check-registration-and-actual-performance'),
    ('l26', 4, (), 'L:1.2', 'separate-object-and-copyright'),
    ('l27', 4, (), 'L:4.3', 'classify-proceedings-and-evidence'),
    ('l27', 8, (), 'J:2.3', 'track-administrative-action-review-from-filing-to-judgment'),
    ('n1', 17, (), 'P:4.3', 'kant-hegel-feuerbach-questions-and-texts'),
    ('real', 1, (), 'F:4.2', 'distinguish-business-claim-and-credit-record'),
    ('n2', 41, (), 'F:2.2', 'compare-lifetime-cost-and-use'),
    ('n2', 29, (), 'F:2.1', 'inflation-price-basket'),
    ('n2', 57, (60,), 'F:4.3', 'measure-employment-training-outcomes'),
    ('n2', 29, (30,), 'F:2.3', 'read-public-revenue-and-expenditure'),
    ('n3', 110, (), 'J:1.1', 'separate-judicial-appointment-from-court-organization'),
    ('n4', 94, (), 'J:3.1', 'distinguish-lawyer-license-from-legal-qualification'),
    ('n4', 94, (), 'J:4.2', 'read-civil-agency-submission-within-authority'),
    ('n4', 103, (), 'J:1.1', 'separate-judicial-appointment-from-court-organization'),
    ('sheng', 169, (168,), 'P:2.2', 'lu-wang-heart-principle-and-knowing-acting'),
)

POLITICS_CLAUSES = {
    'F:2.1': ('选修1 财经与生活 · 内容要求 2.1', 33),
    'F:2.2': ('选修1 财经与生活 · 内容要求 2.2', 33),
    'F:2.3': ('选修1 财经与生活 · 内容要求 2.3', 33),
    'F:4.2': ('选修1 财经与生活 · 内容要求 4.2', 34),
    'F:4.3': ('选修1 财经与生活 · 内容要求 4.3', 34),
    'J:1.1': ('选修2 法官与律师 · 内容要求 1.1', 34),
    'J:1.2': ('选修2 法官与律师 · 内容要求 1.2', 34),
    'J:1.3': ('选修2 法官与律师 · 内容要求 1.3', 34),
    'J:2.1': ('选修2 法官与律师 · 内容要求 2.1', 34),
    'J:2.2': ('选修2 法官与律师 · 内容要求 2.2', 34),
    'J:2.3': ('选修2 法官与律师 · 内容要求 2.3', 34),
    'J:3.1': ('选修2 法官与律师 · 内容要求 3.1', 34),
    'J:3.2': ('选修2 法官与律师 · 内容要求 3.2', 34),
    'J:3.3': ('选修2 法官与律师 · 内容要求 3.3', 35),
    'J:4.1': ('选修2 法官与律师 · 内容要求 4.1', 35),
    'J:4.2': ('选修2 法官与律师 · 内容要求 4.2', 35),
    'L:1.1': ('选择性必修2 法律与生活 · 内容要求 1.1', 29),
    'L:1.2': ('选择性必修2 法律与生活 · 内容要求 1.2', 29),
    'L:1.3': ('选择性必修2 法律与生活 · 内容要求 1.3', 29),
    'L:1.4': ('选择性必修2 法律与生活 · 内容要求 1.4', 29),
    'L:2.1': ('选择性必修2 法律与生活 · 内容要求 2.1', 29),
    'L:2.2': ('选择性必修2 法律与生活 · 内容要求 2.2', 29),
    'L:3.1': ('选择性必修2 法律与生活 · 内容要求 3.1', 29),
    'L:3.2': ('选择性必修2 法律与生活 · 内容要求 3.2', 29),
    'L:4.1': ('选择性必修2 法律与生活 · 内容要求 4.1', 29),
    'L:4.2': ('选择性必修2 法律与生活 · 内容要求 4.2', 29),
    'L:4.3': ('选择性必修2 法律与生活 · 内容要求 4.3', 29),
    'L:4.4': ('选择性必修2 法律与生活 · 内容要求 4.4', 29),
    'P:2.2': ('选修3 历史上的哲学家 · 内容要求 2.2', 35),
    'P:4.3': ('选修3 历史上的哲学家 · 内容要求 4.3', 35),
}

# Earlier modules give a narrower task. Keep the existing elective registration
# separate from the printed clause that supports the student's grade.
POLITICS_BRIDGES = {
    ('n2', 41): (16, '必修2 第2.1项'),
    ('n2', 29): (15, '必修2 第1.3项'),
    ('n2', 57): (16, '必修2 第2.2项'),
    ('n3', 110): (20, '必修3 第3.2项'),
    ('n4', 94): (29, '选择性必修2 第4.4项'),
    ('n4', 103): (29, '选择性必修2 第4.3项'),
}


def politics_sources(others):
    manifest = read('politics-sources')
    docs = {d['file']: d for d in manifest}
    check(len(docs) == len(manifest) == 22 and
          docs.keys() == {'n0.pdf', *(key + '.pdf' for key in POLITICS_MATERIALS)},
          'politics source files')
    standard = docs['n0.pdf']
    check(standard['sha256'] == '5c5f3aee70d449e1ea12d77a602a102583ba3c8cc6c994fb3294b42ab755b07a'
          and '普通高中思想政治课程标准（2017年版2025年修订）' in standard['description'],
          'senior politics standard')
    for tag, (_, volume, offset, version) in POLITICS_MATERIALS.items():
        doc = docs[tag + '.pdf']
        description = doc['description']
        if version:
            check('《' + volume + '》' + version in description and
                  f'PDF序号加{offset}得到原件页码' in description and
                  doc['url'].startswith('https://flk.npc.gov.cn/law-search/download/mobile?format=pdf&bbbs=')
                  and doc['url'].endswith('&fileId='), volume)
        elif tag == 'real':
            check('企业营业执照信息核验（操作指南）' in description and '无印刷页号' in description, volume)
        else:
            check(volume in description and f'印刷页加{-offset}得到PDF序号' in description, volume)

    def check_page(row, tag, number):
        doc = docs[tag + '.pdf']
        offset = POLITICS_MATERIALS[tag][2]
        printed = None if offset is None else number + offset
        check(row['leaf'] == number and row['printed'] == printed and
              row['reference'] == doc['url'] + f'#page={number}' and
              row['sha256'] == doc['sha256'], f'{tag} page {number}')

    by_topic = {(p['topic'], p['volume']): p for p in others}
    check(len(others) == len(by_topic) == len(POLITICS_EVIDENCE), 'distinct politics evidence')
    for tag, number, supporting, clause, suffix in POLITICS_EVIDENCE:
        name, volume, _, _ = POLITICS_MATERIALS[tag]
        key = 'politics.' + suffix
        p = by_topic[key, volume]
        check_page(p, tag, number)
        check(p['name'] == name and p['format'] == 'PDF' and p['slide'] == number, key)
        doc = docs[tag + '.pdf']
        locator = ('PDF文件第1页（原件无印刷页号）' if tag == 'real' else
                   f"印刷第{p['printed']}页（PDF文件第{number}页）")
        check(p['location'].startswith(locator) and locator.split('（')[0] in p['chapter'], key)
        if tag.startswith('n'):
            resource = docs[tag + '.pdf']['url'].rsplit('/', 1)[1]
            check(p['book'] == resource and
                  p['reader'] == 'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document'
                  f'&contentId={resource}&catalogType=tchMaterial&subCatalog=dzjc', key)
        else:
            reader = doc['url']
            if tag.startswith('l'):
                reader = 'https://flk.npc.gov.cn/detail?id=' + reader.split('bbbs=')[1].split('&')[0]
            check(p['book'] == doc['file'] and p['reader'] == reader, key)
        extra_pages = p.get('supporting_pages', [])
        check(len(extra_pages) == len(supporting) and bool(p.get('supporting_note')) == bool(supporting), key)
        for extra, leaf in zip(extra_pages, supporting):
            check_page(extra, tag, leaf)
        section, page = POLITICS_CLAUSES[clause]
        topic_grade = 10 if clause == 'F:2.1' else 11 if clause.startswith('L:') else 12
        grade = {'n2': 10, 'n3': 10, 'n4': 11}.get(tag, topic_grade)
        check((p['topic_grade'], p['grade']) == (topic_grade, grade), key)
        if (tag, number) in POLITICS_BRIDGES:
            bridge, outcome = POLITICS_BRIDGES[tag, number]
            check(p['bridge_standard_pages'] == [bridge] and p['bridge_outcome'].startswith(outcome)
                  and f"第{bridge}页{p['bridge_outcome']}" in p['grade_note'], key)
        else:
            check('bridge_standard_pages' not in p and 'bridge_outcome' not in p, key)
        question_ids = [f'{key}.r711-{tag}-f{number}-{kind}' for kind in ('basic', 'transfer')]
        check(p['standard'] == 'moe-senior-politics-2025' and p['section'] == section
              and p['standard_pages'] == [page] and p['standard_pdf_pages'] == [page + 3]
              and p['standard_sha256'] == standard['sha256'] and p['standard_file'] == 'n0.pdf'
              and p['standard_reference'] == standard['url'] + f'#page={page + 3}'
              and p['standard_action'] == 'register' and p['questions'] == p['standard_questions']
              and p['questions'] == question_ids, key)


def check_shared(directory):
    key = 'math.cuboid-edge-lengths-by-parallel-groups'
    sha = '03cbce3b8c76a6896efbc654192952cb2e1713786a0a5080b93be6bcf76457f5'
    url = ('https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/'
           '83339b94-2b33-4a9b-ba0e-026b4fdd4f0e.t/zh-CN/1772437370495/transcode/image/24.jpg')
    beijing, = [p for p in read('audit') if p['topic'] == key]
    check(beijing['printed'] == 3 and beijing['questions'] == [key + '.q1', key + '.q3'], key)
    aliases = read('math-shared')
    check(len(aliases) == 2 and {e['edition']['name'] for e in aliases} ==
          {'人教版（旧版）', '人教版（2011课标）'}, key)
    for p in aliases:
        edition = p['edition']
        check(p['topic'] == key and p['sha256'] == sha and (p['printed'], p['leaf']) == (19, 24)
              and edition['reference'] == p['reference'] == url and edition['grade'] == 5
              and edition['volume'] == beijing['volume'] and '第19页' in edition['chapter']
              and edition['diagnostic_questions'] == beijing['questions'], key)
    if directory:
        check(hashlib.sha256((Path(directory) / sha).read_bytes()).hexdigest() == sha, key)
        print('Shared PEP page 19 OK')


def politics_check(pages, volumes):
    prior = read('politics-original')
    originals = {t['topic']: t for t in prior}
    check(len(prior) == len(originals) == 30 and originals.keys() == {p['topic'] for p in pages},
          'original politics topics')
    check(sum(len(p['editions']) for p in prior) == 147, 'original politics references')
    before = {q['id'] for p in prior for q in p['questions'] if q['topic'] == p['topic']}
    questions = {q for p in pages for q in p['questions']}
    check(len(before) == 86 and len(questions) == 90 and questions.isdisjoint(before),
          'old and new politics questions')
    check(len({p['section'] for p in pages}) == 30 and Counter(
        (p['grade'], p['topic_grade']) for p in pages) ==
        {(10, 10): 1, (10, 12): 4, (11, 11): 17, (11, 12): 3, (12, 12): 20}, 'politics teaching grades')
    links = set()
    for p, change in zip(pages, read('changes'), strict=True):
        key = p['topic']
        old = originals[key]
        check(p['pack'] == 'politics' and p['subject'] == '思想政治' and p['classroom_observation']
              and (p['title'], p['topic_grade']) == (old['title'], old['grade']), key)
        check(change['action'] == 'append' and change['previous'] in old['editions']
              and not change['previous'].get('diagnostic_questions') and change['current'] not in old['editions']
              and all(p[k] == change[k] for k in ('topic', 'section', 'standard_action', 'standard_questions')), key)
        current = change['current']
        check(all(change['previous'][k] == p[k] for k in ('name', 'volume', 'grade', 'unit'))
              and all(current[k] == p[k] for k in (*PLACEMENT, 'grade'))
              and current['diagnostic_questions'] == p['questions'], key)
        check(p['grade_note'] and p['standard_check'] == p['standard_status'] and
              p['new_same'] and p['new_cross'] and p['same'].startswith('politics.')
              and not p['cross'].startswith('politics.'), key)
        if p['grade'] < p['topic_grade']:
            check(p['bridge_standard_pages'] and p['bridge_outcome'] and '前置' in p['grade_note'], key)
        links.update((p[k], key) for k in ('same', 'cross'))
    check(len(links) == 90, 'distinct politics links')
    check(len(volumes) == 21 and {(p['name'], p['volume']) for p in pages} ==
          {(v['edition'], v['volume']) for v in volumes}, 'politics volumes')
    deferred = read('deferred')
    missing = {(v['edition'], v['volume'], k) for v in volumes for k in v['missing_practice_topic_ids']}
    check(len(deferred) == len(missing) == 9 and missing ==
          {(d['edition']['name'], d['edition']['volume'], d['topic']) for d in deferred}, 'deferred pages')
    check(sum(v['registered_topics'] for v in volumes) == 126 and
          sum(v['with_page_anchored_practice'] for v in volumes) == 117 and
          all(v['subject'] == '思想政治' and v['registered_topics'] - v['with_page_anchored_practice'] ==
              len(v['missing_practice_topic_ids']) for v in volumes), 'politics coverage')
    docs = {p['url']: p['sha256'] for p in read('politics-sources')}
    for d in deferred:
        page, = d['checked']
        ref = d['edition']['reference']
        check(d['reason'] and d['standard_status'] and not d['edition'].get('diagnostic_questions')
              and ref == page['reference'] and ref.endswith(f"#page={page['leaf']}")
              and page['sha256'] == docs[ref.split('#')[0]] and page['leaf'] == page['printed'] + 5, d['topic'])


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, politics = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == '5dd75ad5afe4c796ef48b205c4fc3d78294fd3eb'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9318, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 39, '英语': 32, '思想政治': 45}
          and state['new_review_tasks'] == 103 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 71 and state['new_questions'] == 142 and
          state['new_same_subject_links'] == 71 and state['new_cross_subject_links'] == 87
          and state['supplement'] == {'questions': 90, 'same_subject_links': 45,
                                      'cross_subject_links': 45}, 'new counts')
    check(state['grade_1_9_topics'] == 9318 and state['grade_1_9_questions'] == 22797
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 16}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [27151, 154794, 54782] and
          state['all_subjects'] == {'topics': 43224, 'questions': 191963, 'links': 80414}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 9236,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 7313, '2': 2005, '3': 0}
          and state['review_tasks'] == {'math': 1515, 'english': 754}, 'review inventory')
    textbook_check(new, reviewed)
    politics_check(politics, state['politics_volumes'])
    source_check(sources, new, reviewed, politics)
    check_shared(sources)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + politics)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R711 OK: 116 pairs, 232 questions, 103 activities, 45 politics pairs in 21 volumes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
