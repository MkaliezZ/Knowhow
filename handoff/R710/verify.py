"""Verify R710 classroom links, paired questions, source boundaries and grade routes."""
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
                 'english.md', 'english-sources.json', 'english-original.json', 'math-shared.json', 'arts.md',
                 'arts-original.json', 'age-boundary.json',
                 'arts-sources.json', 'arts-alternate.json', 'others.json', 'deferred.json',
                 'pending.json', 'changes.json', 'review.json', 'audit.json', 'related.json',
                 'pep.md', 'pep-sources.json', 'pep-review.json', 'corrections.json'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    for r, p in zip(rows(z, 'teacher/原页与选练'), pages, strict=True):
        key = p['topic']
        grade = '–'.join(map(str, p['grade_range'])) if 'grade_range' in p else str(p['grade'])
        check(r[:5] == [key, p['title'], p['subject'], str(p['topic_grade']), grade], key)
        check(r[5:10] == [p['name'], p['volume'], p['unit'], p['chapter'], str(p['printed'])], key)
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
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '艺术' else '否'], qid)
            check(len(q) == 16 and len(answer) == 10 and q[6] and answer[4]
                  and not any(answer[5:8]) and all(answer[-2:]), qid)
            check(len(set(q[7:10])) == 3 and all(q[7:10]) and not any(q[10:]) and
                  answer[2] == p['title'], qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 260, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 98, 'activity count')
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
    check(not index and len({a[4] for a, b in result.values()}) == 98, 'missing or repeated activities')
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
    index = route_index(routes, 9247)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2391, ('数学', 2): 1738, ('英语', 1): 4819, ('英语', 2): 299}, 'route lengths')
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '4', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '4', key, p['title']] and
              index[key][5] == p['section'], key)
        check(index[key][6:8] == p['questions'], key)
    if previous:
        old = route_index(previous, 9181)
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
        check(rerouted == {'英语': 1, '数学': 7} and new_neighbours == {'英语': 14, '数学': 4},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 16}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R709. A same-subject neighbour may change in R710.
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
                        check(grade == 4 and (q, a) == questions[q[0]], q[0])
                if grade == 4:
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1460, '英语': 706},
          'subject task counts')
    check(len(all_ids) == 22655 and paired.keys() == index.keys() and len(teacher) == 2166, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 9165, '预备级课堂观察': 82}, 'worksheet evidence')
    check(not any(q.startswith('arts.') for q in all_ids), 'arts in core worksheets')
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


SOURCE_LISTS = {'math': 100, 'english': 55, 'arts': 13}
BOOKS = {
    '数学': ('北京版', 'b033e40e-3e39-4ea6-91e0-b5b267fa6e25', 6),
    '英语': ('北京版小学英语（平台教材）', 'd81a9920-1ce0-4e99-9217-e68b1f9de9ec', 6),
}
# Digest of the sorted URL-to-SHA-256 map, independent of JSON/ZIP formatting.
SOURCE_MAP = '8c7e0b90f91a1573d80ea13e1f23ab3696697d50aa78726be7dcc6e2f984907d'


def source_check(directory, new, reviewed, arts):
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
    check(len(set(by_url.values())) == len(by_url) == 168, 'source lists')
    arts_sources(arts)
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    audit = read('audit')
    for subject, (label, _) in subjects.items():
        prefix = label[0]
        entries = {p['filename']: p for p in read(label + '-sources')}
        matched = {p['leaf']: p for p in new + audit if p['subject'] == subject}
        leaves = (set(range(1, 101)) - {6} if subject == '数学'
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
                check(row['leaf'] == i and row['printed'] == (i - 6 if 7 <= i <= 99 else None)
                      and row['activity'] == matched.get(i, {}).get('activity'), url)
        if label == 'english':
            check('2024 年审定' in entries['e1.jpg']['purpose']
                  and '北京出版社' in entries['e2.jpg']['purpose']
                  and '2022 年版课标' in entries['e109.jpg']['purpose'], 'English edition')

    def check_clause(subject, section, printed):
        if subject == '数学':
            check(section.startswith('第二学段 · ') and
                  section.endswith('印刷第' + '–'.join(map(str, printed)) + '页'), section)
            return
        if section == '一级 表4 合作与探究':
            check(printed == [11], section)
            return
        level, table, area, item = section.split()
        page = {'表5': {'人与自我': 14, '人与社会': 14 if int(item) <= 5 else 15,
                       '人与自然': 15}.get(area), '表8': 18, '表9': 19, '表10': 20,
                '表11': 21, '表12': 22, '表13': 23, '表14': 24,
                '表15': 26 if area == '表达性技能' and int(item) >= 8 else 25,
                '表20': 32}.get(table)
        check(level == '一级' and page and printed == [page], section)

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

    # Three English review tasks cite adjacent material. Both PEP catalogue
    # labels for the shared decimal pair resolve to a single additional image.
    related = read('related')
    extra = {p['reference']: p for p in related}
    check(len(related) == len(extra) == 4, 'additional reference pages')
    tasks = {p['activity']: p for p in reviewed}
    for code, printed in [('EN4-F07', 66), ('EN4-F13', 31), ('EN4-F15', 6)]:
        p = tasks[code]
        leaf = printed + p['leaf'] - p['printed']
        url = p['reference'].rsplit('/', 1)[0] + f'/{leaf}.jpg'
        check(extra[url]['printed'] == printed and extra[url]['leaf'] == leaf and
              f'第{printed}页' in p['observation'].replace(' ', ''), code)
    for shared in read('math-shared'):
        page = extra[shared['reference']]
        check(all(shared[k] == page[k] for k in ('printed', 'leaf', 'sha256')), shared['topic'])
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == len(by_url) == 204, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        archive_hash, = [f['sha256'] for f in read('arts-sources') if f['file'] == 'moe.zip']
        with ZipFile(Path(directory) / archive_hash) as archive:
            member, = [f for f in archive.namelist() if f.rsplit('/', 1)[-1].startswith('13.')
                       and f.lower().endswith('.pdf')]
            with archive.open(member) as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == ARTS_DIGEST, member)
        print(f'{len(keys)} source files OK')


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '四年级下册'): 36, ('英语', '四年级下册'): 30}, 'Grade 4 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 98, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}4-{group}{n:02d}' for prefix, count in [('MA', 36), ('EN', 30)]
        for group, size in [('D', count), ('F', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        location = p['location'].replace(' ', '')
        if p['activity'] in ('MA4-F02', 'MA4-F03'):
            check(location == f"印刷第{p['printed']}页·" + p['observation'].replace(' ', '')
                  and p['reference'].endswith(f"/{p['leaf']}.jpg") and p['leaf'] == p['printed'] + 5, p['topic'])
        else:
            check(f"第{p['printed']}页" in location and f"第{p['leaf']}图" in location, p['topic'])
        check(p['grade'] == p['topic_grade'] == 4 and p['band'] == '小学'
              and p['route_questions'] == p['questions'] and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA4-' if p['subject'] == '数学' else 'EN4-'), p['topic'])

    def check_asset(p, edition, book, offset):
        check(edition['grade'] == 4 and edition['band'] == '小学' and
              'contentId=' + book + '&' in edition['reader'] and edition['reference'] == p['reference']
              and '/assets/' + book + '.t/' in p['reference'] and p['leaf'] == p['printed'] + offset,
              p['topic'])

    def check_book(p, edition):
        name, book, offset = BOOKS[p['subject']]
        check_asset(p, edition, book, offset)
        location = edition['location'].replace(' ', '')
        check(edition['name'] == p['name'] == name and edition['volume'] == p['volume'] == '四年级下册'
              and location.startswith(f"印刷第{p['printed']}页")
              and f"国家平台第{p['leaf']}图" in location, p['topic'])
        if p['subject'] == '数学':
            check(f"第{p['printed']}页" in edition['chapter'], p['topic'])

    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == len({row['section'] for row in evidence}) == 14 and
          len(clauses) == sum(len(p['activities']) for p in evidence) == 36, 'math evidence')
    math = sorted((p for p in new if p['subject'] == '数学'), key=lambda p: p['activity'])
    check([p['unit'] for p in math] == ['小数'] * 9 + ['小数加、减法'] * 6 + ['平行与相交'] * 3 +
          ['图形变换'] * 7 + ['解决问题'] * 4 + ['“周末一日游”旅游计划'] + ['统计表'] * 3 +
          ['数学百花园', '总复习', '总复习'], 'math units and activities')
    check([p['printed'] for p in math] == [2, 5, 6, 8, 9, 10, 13, 18, 21, 23, 24, 25, 26, 28,
          32, 35, 37, 38, 39, 42, 48, 52, 55, 56, 58, 61, 64, 66, 68, 71, 80, 81, 82, 83, 90, 93],
          'math pages')
    english = sorted((p for p in new if p['subject'] == '英语'), key=lambda p: p['activity'])
    check(len({p['section'] for p in english}) == 26, 'English clauses')
    check([p['printed'] for p in english] == [2, 5, 8, 16, 19, 27, 28, 33, 37, 39, 42, 45, 46,
          50, 53, 56, 61, 62, 64, 67, 70, 73, 76, 78, 82, 84, 87, 90, 94, 97], 'English pages')

    def check_unit(edition, page, label):
        units = ['Unit ' + n for n in 'One Two Three Four Five Six Seven Eight'.split()]
        units.append('Reading for Pleasure')
        unit = units[sum(page >= n for n in (1, 15, 29, 43, 49, 63, 77, 91, 97)) - 1]
        check(edition['unit'] == unit and edition['chapter'].split(' · ')[:2] == [unit, label], page)

    lessons = iter(n for n in range(1, 29) if n not in (4, 7, 9, 27))
    for p in english:
        page = p['printed']
        label = 'Letters and Sounds' if page in (28, 42, 62, 76, 90) else (
            'How to Make Zongzi' if page == 97 else f'Lesson {next(lessons)}')
        check_unit(p, page, label)
    for p in new:
        key = p['topic']
        check_book(p, p)
        check(p['activity'][3:5] == '-D' and p['observation'] and p['grade_note']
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
          len({p['topic'] for p in audit}) == 34, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '四年级下册'): 17, ('英语', '四年级下册'): 17}, 'edition review')
    digits = 'math.pep4b-digits'
    hobby = 'english.retell-a-hobby-with-the-right-person'
    for p in audit:
        key = p['topic']
        pair, = p['pair_evidence']
        suffixes = {digits: ('.pep-four-lower-chapter-review-p36-basic',
                             '.pep-four-lower-chapter-review-p36-transfer'),
                    hobby: ('.r662.basic', '.r662.transfer')}.get(key, ('.q1', '.q2'))
        check(p['grade'] == 4 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['questions'] == [key + s for s in suffixes]
              and p['section'] == pair['section'], key)
    placements = sorted(read('placement-check'), key=lambda p: p['printed'])
    check([p['printed'] for p in placements] == [4, 7, 16, 27, 30, 34, 36, 41, 50, 54, 60,
          62, 65, 70, 79, 84, 92], 'original math pages')
    check([p['edition']['unit'] for p in placements] == ['小数'] * 3 + ['小数加、减法'] * 2 +
          ['平行与相交'] * 2 + ['图形变换'] * 3 + ['设计和装饰《数学小报》', '解决问题',
          '解决问题', '“周末一日游”旅游计划', '统计表', '数学百花园', '总复习'], 'original math units')
    for p in placements:
        edition = p['edition']
        original = by_ref[edition['reference']]
        check_book(original, edition)
        pair, = original['pair_evidence']
        check(original['subject'] == '数学' and all(p[k] == original[k] for k in ('topic', 'printed', 'leaf', 'sha256'))
              and (p['printed'] == 4) == (p['topic'] == digits)
              and edition['diagnostic_questions'] == original['questions'] and p['excerpt']
              and p['section'] == pair['section'] and p['standard_reference'] == pair['reference']
              and p['standard_pages'] == pair['printed_pages'] and len(p['checks']) == 2
              and all(p['checks']) and p['decision'] and p['observation'], p['topic'])
    check(placements[0]['section'] == '第二学段 · 数与代数 · 内容要求 1. 数与运算（2） · 印刷第21页',
          digits)
    first, second = read('math-shared')
    pep = 'aa00ab9d-b343-4542-b16d-9c3900b3444b'
    check({first['edition']['name'], second['edition']['name']} == {'人教版（2011课标）', '人教版（旧版）'}
          and dict(first['edition'], name=second['edition']['name']) == second['edition'], digits)
    for p in (first, second):
        edition = p['edition']
        check_asset(p, edition, pep, 5)
        check(p['topic'] == digits and p['printed'] == 36 and p['leaf'] == 41 and
              edition['volume'] == '四年级下册' and '第36页' in edition['chapter']
              and '第36页（国家平台第41图）' in edition['location'].replace(' ', '')
              and edition['diagnostic_questions'] == placements[0]['edition']['diagnostic_questions'], digits)

    old = read('english-original')
    check(len(old) == 17 and {p['reference'] for p in old} ==
          {p['reference'] for p in audit if p['subject'] == '英语'}, 'original English pages')
    old_labels = {11: 4, 14: None, 22: 7, 25: 8, 30: 9, 36: 11, 44: 13, 47: 14, 52: 15,
                  59: 18, 66: 19, 72: 21, 81: 24, 88: 26, 92: 27, 95: 28}
    check({by_ref[p['reference']]['printed'] for p in old} == {4, *old_labels}, 'English editions')
    for edition in old:
        p = by_ref[edition['reference']]
        page, key = p['printed'], p['topic']
        check_book(p, edition)
        check(p['questions'] == edition['diagnostic_questions'] and (page == 4) == (key == hobby), key)
        if page == 4:
            check(p['section'] == '一级 表11 语法知识 3' and edition['unit'] == '问答爱好并制作个人爱好卡'
                  and edition['chapter'] == edition['unit'] + ' · 从本人说爱好换成同伴介绍爱好', key)
        else:
            check_unit(edition, page, 'Letters and Sounds' if page == 14 else f'Lesson {old_labels[page]}')

    index = {p['topic']: p for p in reviewed}
    check(len(index) == len(reviewed) == 32 and Counter((p['subject'], p['volume']) for p in reviewed)
          == {('数学', '四年级上册'): 11, ('数学', '四年级下册'): 5,
              ('英语', '四年级上册'): 2, ('英语', '四年级下册'): 14}, 'reviewed pairs')
    editions = {
        ('接力版小学英语（2022课标修订）', '四年级下册'): ('6a850434-e0b2-405b-9abe-6d9f7b2503dc', 9),
        ('沪教版（五四学制，2022课标）', '四年级上册'): ('2c153557-85de-492e-37b1-e2298d37cd1e', 7),
        ('人教版（旧版）', '四年级下册'): (pep, 5),
        ('人教版（2011课标）', '四年级下册'): (pep, 5),
        ('人教版（2022课标）', '四年级上册'): ('654e3d1e-c995-4340-81c5-abd7881d835b', 5),
        ('苏教版（2022课标）', '四年级上册'): ('07c75bda-7fff-4c4b-a271-9be638af37de', 8),
        ('外研版小学英语（三年级起点·新教材）', '四年级上册'): ('6cead28f-ad08-dcec-eda1-6cbc71f157b9', 5),
        ('人教版 PEP（三年级起点·新教材）', '四年级上册'): ('be6e00c8-0068-8453-927f-646f6f753a5a', 5),
        ('人教版 PEP（三年级起点·新教材）', '四年级下册'): ('18b54350-f833-4b5c-a1b9-ebbf02cf4545', 5),
        ('外研版小学英语（三年级起点·新教材）', '四年级下册'): ('e7cf1b69-fa7b-19c5-6201-623f10c364b8', 5),
    }
    pages = {'数学': [108, 98, 16, 24, 96, 82, 67, 86, 91, 57, 119, 111, 31, 82, 39, 25],
             '英语': [35, 44, 52, 65, 62, 60, 69, 37, 42, 25, 33, 23, 30, 22, 7, 73]}
    for key, p in index.items():
        other = index[p['cross']]
        check(p['activity'][3:5] == '-F' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
        check_asset(p, p, *editions[p['name'], p['volume']])
        number = int(p['activity'][-2:])
        check(p['printed'] == pages[p['subject']][number - 1], key)
        if p['subject'] == '数学' and p['volume'] == '四年级下册':
            check(p['name'] == ('人教版（旧版）' if number in (2, 3) else '人教版（2011课标）'), key)
    repairs = read('corrections')
    check(len(repairs) == 13 and {index[p['topic']]['activity'] for p in repairs} ==
          {f'MA4-F{n:02d}' for n in (2, 3, 4, 7, 10, 11, 12, 16)} |
          {f'EN4-F{n:02d}' for n in (10, 13, 14, 15, 16)}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        names = {'人教版（2011课标）', '人教版（旧版）'}
        if before['name'] in names:
            other, = names - {before['name']}
            check(change['mirror'] == {'previous': dict(before, name=other),
                                       'current': dict(after, name=other)}, 'paired catalog names')
        else:
            check('mirror' not in change, 'unexpected alias')
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


# Publisher, volume, reader identifier, original topic count, page offset, PDF digest.
ARTS_BOOKS = {
    3: ('沪教版高中艺术', '选择性必修2 音乐情境表演', 'dd51171f-057e-4b08-a64f-31f8baf05e39', 16, 5, 'cc4de3c0292dfff7afbc709f78fb1aed5127e533c0b9f38b0ec844e927025551'),
    6: ('沪教版高中艺术', '选择性必修5 影视与数字媒体艺术实践', 'f6f87bd3-d3d7-45cd-bbad-6eb54a9aee21', 25, 5, 'd601d8a9e4d203e3531da07ecb7dcf2130821b840bb9bb41f0d7b1d778287318'),
    9: ('粤教版高中艺术', '必修3 艺术与科学', 'b9.pdf', 19, 9, 'e21253e44f0f1c42efd1e3b9714e4f97ec7e29fdddd2bf4aa88faae05d38340f'),
    10: ('粤教版高中艺术', '选择性必修3 舞蹈创编与表演', 'b10.pdf', 10, 9, 'd7868c97382f81af8a00bf19bfcf2df5da4381c8bb22a9fb35ae20c75829f5bc'),
    11: ('粤教版高中艺术', '选择性必修4 戏剧创编与表演', 'b11.pdf', 25, 9, '8e9376efe3ca3b4ad9e6b2653491442225f5b3d648a9bcf06b1b64086262b52f'),
    12: ('粤教版高中艺术', '选择性必修5 影视与数字媒体艺术实践', 'b12.pdf', 18, 9, '48eae0af53ce87ada94524b0733c8c76c7fa896a5349cf30d19258c252c754d8'),
    13: ('人教版高中艺术', '必修1 艺术与生活', '2600a906-afca-43bc-9070-5d962b92c85c', 20, 7, '6925822ce4f40c0bf81449246eb6928bf64d2dde8212b1b99f58d14342349f58'),
    14: ('人教版高中艺术', '选择性必修1 美术创意实践', 'dce0829e-3b87-4e6f-98f8-c4d024764ff2', 34, 7, '12b79fa9d2174aefe7ed252eebee7401a02aff0e9eca86d4a425a96e64d83132'),
    15: ('人教版高中艺术', '选择性必修2 音乐情境表演', '47cca428-80f3-4a7f-a0b1-bccacf0b1744', 25, 7, 'f034b9ad1ea3b7f84999256d707d639facbf73b65131ba2851735f8eb2a59afc'),
    16: ('人教版高中艺术', '选择性必修5 影视与数字媒体艺术实践', '3e205fb5-2ce6-4224-8803-e20e13a1aa6b', 25, 7, 'd5d30cef42488ae197bdf39332e37528b719a27a3662b6f23d6d9e2ac1a149c5'),
    17: ('粤教版高中艺术', '必修1 艺术与生活', 'b17.pdf', 20, 9, '0486927280a660a3489d72875bd7432a3d9525de2e46828ee9820d34c1664748'),
    18: ('粤教版高中艺术', '必修2 艺术与文化（上册）', 'b18.pdf', 25, 9, '755d9d9157af780a3b46228dddde101d7d12590a20df7d1171b777f35107e039'),
}
# Grade, initial lesson page, exercise page, curriculum clause and topic for each book.
ARTS_ROWS = [
    (3, 11, 38, 41, '5.5', 'bound-a-reconstructed-instrument-sound-by-its-evidence'),
    (3, 11, 96, 99, '5.3', 'change-a-returning-stage-motif-as-the-character-changes'),
    (3, 11, 102, 104, '5.2', 'choose-sung-or-spoken-entrance-in-music-theatre'),
    (3, 11, 56, 57, '5.5', 'compare-a-new-playing-interface-with-its-musical-constraints'),
    (3, 11, 76, 80, '5.4', 'compare-local-opera-versions-along-the-same-performance-dimensions'),
    (3, 11, 44, 47, '5.5', 'hear-a-shared-melody-with-unmatched-ornamentation'),
    (3, 11, 64, 68, '5.4', 'infer-an-opera-role-from-converging-stage-cues'),
    (3, 11, 70, 74, '5.4', 'keep-a-syllable-intelligible-through-a-long-melodic-extension'),
    (3, 11, 16, 20, '5.5', 'retain-local-pronunciation-without-losing-the-sung-phrase'),
    (3, 11, 22, 26, '5.2', 'set-a-sung-text-turn-with-articulation'),
    (3, 11, 108, 110, '5.2', 'test-how-a-real-location-changes-the-staged-listening-experience'),
    (3, 11, 28, 30, '5.2', 'trace-an-era-theme-through-vocal-role-changes'),
    (6, 11, 76, 77, '8.3', 'control-apparent-speed-using-spacing-between-animation-frames'),
    (6, 11, 102, 103, '8.3', 'maintain-or-reestablish-the-screen-direction-axis'),
    (6, 11, 108, 109, '8.2', 'preserve-ambient-continuity-across-picture-edits'),
    (9, 11, 16, 17, '3.2', 'distinguish-reflection-from-perceived-visual-balance'),
    (9, 11, 63, 65, '3.4', 'keep-composited-effects-consistent-with-film-space'),
    (10, 11, 83, 90, '6.4', 'assign-stage-handoffs-with-an-observable-done-condition'),
    (10, 11, 34, 34, '6.3', 'carry-a-theatrical-gesture-into-continuous-classical-dance'),
    (10, 11, 19, 22, '6.1', 'check-a-local-dance-step-against-rhythm-and-source'),
    (10, 11, 44, 47, '6.3', 'compare-tradition-in-a-ballets-music-gesture-and-stage-image'),
    (10, 11, 56, 64, '6.4', 'maintain-a-fixed-entry-delay-in-a-movement-canon'),
    (10, 11, 44, 46, '6.1', 'read-ballet-solo-and-ensemble-counterpoint'),
    (11, 11, 51, 54, '7.2', 'compare-local-opera-versions-along-the-same-performance-dimensions'),
    (11, 11, 88, 90, '7.2', 'distinguish-an-opera-school-lineage-from-a-shared-role-type'),
    (11, 11, 37, 39, '7.1', 'infer-a-play-theme-from-recurring-actions-and-the-ending'),
    (11, 11, 68, 73, '7.3', 'infer-an-opera-role-from-converging-stage-cues'),
    (11, 11, 3, 5, '7.2', 'read-early-theatre-evidence-for-the-emergence-of-roles'),
    (11, 11, 81, 83, '7.3', 'shape-xiqu-spoken-phrases-with-stage-purpose'),
    (11, 11, 31, 33, '6.4', 'use-stillness-as-an-expressive-part-of-modern-dance'),
    (12, 11, 96, 98, '8.3', 'maintain-or-reestablish-the-screen-direction-axis'),
    (12, 11, 42, 45, '8.3', 'show-a-realistic-choice-through-everyday-material-details'),
    (13, 11, 86, 88, '1.3', 'check-a-local-dance-step-against-rhythm-and-source'),
    (13, 10, 80, 80, '1.3', 'distinguish-visual-rebus-from-other-symbolic-clues'),
    (13, 11, 20, 20, '1.1', 'labour-song-response-and-shared-motion'),
    (13, 11, 54, 58, '1.2', 'observe-and-paint-time-specific-light'),
    (13, 10, 80, 84, '1.3', 'predict-the-bridges-in-a-folded-paper-cut'),
    (13, 11, 72, 76, '7.1', 'show-a-value-through-stage-choice-and-cost'),
    (13, 10, 60, 62, '1.2', 'support-a-flower-paintings-moral-reading-with-form-and-inscription'),
    (13, 10, 66, 67, '1.2', 'test-how-landscape-selection-expresses-a-view'),
    (14, 10, 24, 24, '4.3', 'match-art-form-to-how-a-work-is-encountered'),
    (14, 10, 78, 81, '4.3', 'revise-installation-at-a-shared-site'),
    (14, 11, 73, 77, '4.3', 'test-fit-and-relief-in-a-printed-art-object'),
    (14, 11, 68, 68, '4.3', 'test-whether-a-visual-metaphor-communicates-a-product-claim'),
    (15, 11, 17, 20, '5.2', 'trace-an-era-theme-through-vocal-role-changes'),
    (16, 11, 7, 10, '8.3', 'stabilize-registration-and-lighting-for-stop-motion'),
    (17, 10, 2, 2, '1.1', 'art-origin-observation-and-use'),
    (17, 11, 8, 13, '1.1', 'build-a-photo-series-with-a-returning-visual-reference'),
    (17, 10, 37, 38, '1.3', 'distinguish-visual-rebus-from-other-symbolic-clues'),
    (17, 10, 72, 72, '1.5', 'make-graphic-hierarchy-survive-a-change-of-viewing-distance'),
    (17, 10, 56, 58, '1.5', 'match-art-form-to-how-a-work-is-encountered'),
    (17, 11, 72, 74, '1.5', 'prototype-simplification-with-use-tests'),
    (17, 10, 62, 62, '1.5', 'revise-installation-at-a-shared-site'),
    (17, 10, 20, 23, '1.1', 'shape-emotional-pace-without-changing-every-variable'),
    (17, 11, 15, 18, '1.1', 'test-classical-dance-expression-through-gaze-and-weight'),
    (18, 11, 80, 83, '8.3', 'build-a-photo-series-with-a-returning-visual-reference'),
    (18, 11, 42, 44, '2.2', 'change-a-returning-stage-motif-as-the-character-changes'),
    (18, 11, 60, 62, '2.2', 'check-a-local-dance-step-against-rhythm-and-source'),
    (18, 10, 42, 45, '2.5', 'compare-a-folk-song-with-its-instrumental-theme'),
    (18, 10, 73, 76, '5.3', 'distinguish-recitative-and-aria-by-stage-time-and-word-setting'),
    (18, 11, 64, 66, '2.6', 'infer-an-opera-role-from-converging-stage-cues'),
    (18, 11, 46, 49, '2.5', 'reinterpret-an-opera-derived-song-with-motif-evidence'),
    (18, 11, 46, 48, '2.6', 'trace-an-era-theme-through-vocal-role-changes'),
    (18, 11, 54, 57, '6.4', 'vary-one-dance-constraint-to-compare-modern-phrases'),
]
ARTS_DEFERRED = [(13, 11, 8, [8, 9, 10, 11, 12], 'test-alternative-motion-paths-from-one-painted-pose')]
ARTS_MODULES = {
    1: '必修模块 1 艺术与生活',
    2: '必修模块 2 艺术与文化',
    3: '必修模块 3 艺术与科学',
    4: '选择性必修模块 4 美术创意实践',
    5: '选择性必修模块 5 音乐情境表演',
    6: '选择性必修模块 6 舞蹈创编与表演',
    7: '选择性必修模块 7 戏剧创编与表演',
    8: '选择性必修模块 8 影视与数字媒体艺术实践',
}
ARTS_PAGES = {
    '1.1': [11],
    '1.2': [11, 12],
    '1.3': [12],
    '1.5': [12],
    '2.2': [14],
    '2.5': [14],
    '2.6': [14],
    '3.2': [17],
    '3.4': [17],
    '4.3': [20],
    '5.2': [22],
    '5.3': [22],
    '5.4': [22],
    '5.5': [22],
    '6.1': [24],
    '6.3': [25],
    '6.4': [25],
    '7.1': [27],
    '7.2': [27],
    '7.3': [27],
    '8.2': [29],
    '8.3': [29, 30],
}
ARTS_MISSING = {
    13: ['arts.senior-test-alternative-motion-paths-from-one-painted-pose'],
    14: ['arts.compare-compositions-by-path-weight-and-focal-changes', 'arts.compare-line-outline-and-freehand-brush-methods', 'arts.curate-an-evidence-based-visual-exhibition-and-improve-it', 'arts.organize-essential-information-in-a-school-event-design', 'arts.test-join-and-support-in-a-built-sculpture', 'arts.turn-observed-environment-evidence-into-a-visual-proposal'],
    18: ['arts.hear-transposition-and-theme-return', 'arts.judge-an-orchestral-arrangement-from-part-roles'],
}
ARTS_MEMBER = '13.普通高中艺术课程标准（2017年版2020年修订）.pdf'
ARTS_DIGEST = 'fbdaf07e7ca27e87f5bb7465a31df014c1f4fb811131cd142793ba1fa0b05c23'


def arts_sources(arts):
    sources = read('arts-sources')
    files = {s['file']: s for s in sources}
    check(len(files) == len(sources) == 13 and not read('arts-alternate'), 'arts source list')
    archive = files['moe.zip']
    check(archive['url'] == 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip'
          and archive['sha256'] == '30204dfd2357c6d6f3bd66e55538f1fbb62a952459aff9c0293e3e2d608d004f'
          and archive['archive_member'] == ARTS_MEMBER and archive['member_sha256'] == ARTS_DIGEST,
          'senior arts curriculum archive')

    def page_check(row, book, page):
        doc = files[f'b{book}.pdf']
        check((row['printed'], row['leaf']) == (page, page + ARTS_BOOKS[book][4])
              and row['reference'] == doc['url'] + f'#page={page + ARTS_BOOKS[book][4]}'
              and row['sha256'] == doc['sha256'], f'arts book {book} page {page}')

    def start_check(e, book, first, key):
        edition, volume, resource, _, offset, digest = ARTS_BOOKS[book]
        doc = files[f'b{book}.pdf']
        check(e['name'] == edition and doc['sha256'] == digest and e['volume'] == volume
              and e['name'] + volume in doc['description'] and e['band'] == '高中'
              and e['grade_range'] == [10, 12] and not e.get('grade') and not e.get('diagnostic_questions')
              and e['unit'] and e['chapter'] and f'印刷第{first}页起' in e['location'].replace(' ', '')
              and e['reference'] == doc['url'] + f'#page={first + offset}'
              and (e.get('reader') is None if resource == doc['file'] else
                   e['reader'] == 'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document'
              f'&contentId={resource}&catalogType=tchMaterial&subCatalog=dzjc'), key)

    for p, change, spec in zip(arts, read('changes'), ARTS_ROWS, strict=True):
        book, _, first, page, clause, suffix = spec
        key = 'arts.senior-' + suffix
        start_check(change['previous'], book, first, key)
        page_check(p, book, page)
        check(p['topic'] == key and p['slide'] == p['leaf'] and p['book'] == ARTS_BOOKS[book][2]
              and p['reader'] == change['previous'].get('reader', files[f'b{book}.pdf']['url']), key)
        support = [73] if book == 18 and page == 76 else []
        check(bool(support) == bool(p.get('supporting_note')), key)
        for row, number in zip(p.get('supporting_pages', []), support, strict=True):
            page_check(row, book, number)
        printed = ARTS_PAGES[clause]
        chapter = ARTS_MODULES[int(clause[0])]
        check(p['standard'] == 'moe-senior-arts-2020' and p['standard_reference'] == archive['url']
              and p['standard_archive_sha256'] == archive['sha256']
              and p['standard_sha256'] == ARTS_DIGEST and p['standard_file'] == ARTS_MEMBER
              and p['standard_pages'] == printed and p['standard_pdf_pages'] == [n + 8 for n in printed]
              and p['section'] == f"{chapter} · 内容要求 {clause} · 印刷第{'–'.join(map(str, printed))}页",
              key)
    used = {p['topic'] for p in arts}
    for p, (book, grade, first, printed, suffix) in zip(read('deferred'), ARTS_DEFERRED, strict=True):
        key = 'arts.senior-' + suffix
        start_check(p['edition'], book, first, key)
        check(key not in used and key == p['topic'] and p['grade'] == p['topic_grade'] == grade
              and p['grade_range'] == [10, 12] and p['reason'] and p['standard_status']
              and not p.get('questions') and not p.get('standard_questions'), key)
        used.add(key)
        for row, number in zip(p['checked'], printed, strict=True):
            page_check(row, book, number)


def arts_check(arts, volumes):
    check(len(arts) == len({(p['topic'], p['name'], p['volume']) for p in arts}) == 64
          and len({p['topic'] for p in arts}) == 51
          and all(len({(p['topic'], p[role]) for p in arts}) == 64 for role in ('same', 'cross'))
          and len({p['section'] for p in arts}) == len(ARTS_PAGES) == 22
          and len({q for p in arts for q in p['questions']}) == 128
          and Counter(p['grade'] for p in arts) == {10: 14, 11: 50}, 'arts counts')
    for p, c, spec in zip(arts, read('changes'), ARTS_ROWS, strict=True):
        book, grade, _, printed, clause, suffix = spec
        key = 'arts.senior-' + suffix
        old, entry = c['previous'], c['current']
        check(p['topic'] == c['topic'] == key and p['pack'] == 'arts-senior' and p['subject'] == '艺术'
              and (p['name'], p['volume']) == ARTS_BOOKS[book][:2]
              and p['material_kind'] == '普通高中艺术学生用书（公开PDF影印本）' and p['format'] == 'PDF'
              and p['grade'] == p['topic_grade'] == grade and p['grade_range'] == [grade, 12]
              and p['band'] == '高中' and not entry.get('grade'), key)
        check(p['grade_note'] and p['classroom_observation'] and p['observation']
              and p['standard_check'] == p['standard_status'] and '2020年修订' in p['standard_status']
              and p['location'] == f"印刷第{printed}页（PDF文件第{printed + ARTS_BOOKS[book][4]}页）。" + p['observation']
              and p['chapter'].startswith(old['chapter'] + f' · 印刷第{printed}页 · '), key)
        module = int(p['volume'].split(' ')[0][-1]) + (3 if p['volume'].startswith('选择性') else 0)
        check(('跨模块迁移' in p['standard_status']) == (module != int(clause[0])), key)
        check(p['same'].startswith('arts.') and not p['cross'].startswith('arts.')
              and p['new_same'] and p['new_cross'] and p['same'] != key, key)
        check(c['action'] == 'append' and old['grade_range'] == [10, 12]
              and all(old[k] == entry[k] for k in ('name', 'volume', 'unit', 'band'))
              and all(entry[k] == p[k] for k in PLACEMENT + ('band', 'grade_range'))
              and all(c[k] == p[k] for k in ('standard_action', 'section', 'standard_questions'))
              and p['standard_action'] == 'register' and p['questions'] == p['standard_questions']
              == entry['diagnostic_questions']
              == [f'{key}.r710-b{book}-p{printed}-{kind}' for kind in ('basic', 'transfer')], key)
    totals = {info[:2]: (book, info[3]) for book, info in ARTS_BOOKS.items()}
    check(len(volumes) == len(totals) == 12 and len(read('deferred')) == 1
          and {(v['edition'], v['volume']) for v in volumes} == set(totals)
          == {(p['name'], p['volume']) for p in arts}, 'arts volumes')
    for v in volumes:
        name = (v['edition'], v['volume'])
        book, total = totals[name]
        missing = sorted(ARTS_MISSING.get(book, []))
        check(v['subject'] == '艺术' and v['observation_only'] == 0
              and v['with_page_reference'] == v['registered_topics'] == total
              and v['with_page_anchored_practice'] == total - len(missing)
              and sorted(v['missing_practice_topic_ids']) == missing, str(name))


def check_originals(arts, volumes):
    old = {p['topic']: p for p in read('arts-original')}
    check(len(old) == len(read('arts-original')) == 51 and old.keys() == {p['topic'] for p in arts},
          'original senior arts topics')
    check(sum(len(t['editions']) for t in old.values()) == 270, 'original arts entries')
    before = {q['id'] for t in old.values() for q in t['questions']}
    check(len(before) == 236 and not before.intersection(q for p in arts for q in p['questions']),
          'original arts questions')
    for p, c in zip(arts, read('changes'), strict=True):
        original = old[p['topic']]
        check(c['previous'] in original['editions'] and c['current'] not in original['editions']
              and (original['title'], original['grade']) == (p['title'], p['topic_grade']), p['topic'])
    for t in old.values():
        ids = {q['id'] for q in t['questions'] if q['topic'] == t['topic']}
        check(len(ids) == len(t['questions']) and all(set(r['questions']) <= ids for r in t['standard']),
              t['topic'])
    deferred, = read('deferred')
    boundary = read('age-boundary')
    missing = {(v['edition'], v['volume'], key) for v in volumes for key in v['missing_practice_topic_ids']}
    studied = {(v['edition'], v['volume']) for v in volumes}
    check(len(boundary) == 9 and sum(p['included_book'] for p in boundary) == 8, 'grade boundary')
    for p in boundary:
        check(p['grade'] in (4, 6, 8, 9) and p['topic'] not in old
              and p['included_book'] == ((p['edition'], p['volume']) in studied), p['topic'])
    pending = {(p['edition'], p['volume'], p['topic']) for p in boundary if p['included_book']}
    pending.add((deferred['edition']['name'], deferred['edition']['volume'], deferred['topic']))
    check(pending == missing and len(missing) == 9, 'unresolved chapter coverage')


def check_pep(directory):
    sources = read('pep-sources')
    decision = sources['decision']
    check(decision['approval'] == 2024 and all(decision[k] is None for k in ('edition', 'impression', 'isbn'))
          and (decision['registered'], decision['verified'], decision['pending'], decision['new_pairs'])
          == (34, 14, 20, 0), 'PEP Grade 6 approval and edition')
    catalog = sources['catalog']
    check(catalog['version'] == 493379552 and len(catalog['parts']) == 4
          and sum(p['records'] for p in catalog['parts']) == catalog['records'] == 3565, 'PEP catalog')
    check(sources['older_print']['approval'] == 2013
          and sources['older_print']['isbn'] == '978-7-107-29071-8', 'PEP older print')
    pending = read('pep-review')
    check(len({p['topic'] for p in pending}) == len(pending) == 20, 'PEP unresolved topics')
    for n, p in enumerate(pending, 1):
        check(p['id'] == f'EN6B-{n:02}' and p['activity_grade'] == 6 and p['pending_reason']
              and p['requires'] and p['book_printed'] is None and p['new_questions'] == [], p['id'])

    def records(data):
        if isinstance(data, dict):
            if 'sha256' in data:
                yield data
            for item in data.values():
                yield from records(item)
        elif isinstance(data, list):
            for item in data:
                yield from records(item)

    files = list(records(sources))
    check(len(files) == len({f['sha256'] for f in files}) == 38, 'PEP source inventory')
    check(hashlib.sha256((HERE / 'pep-sources.json').read_bytes()).hexdigest()
          == '80c680325ff42b23a0530afc0bcf0365cec2b84b6ffe04fc7587c4e495d77c78', 'PEP source manifest')
    if directory:
        for f in files:
            with (Path(directory) / f['sha256']).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == f['sha256'], f['file'])
        print('38 PEP source files OK')


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, arts = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == '83c42fc2cd36618dd77daf9f0fa35f67caa0c6f4'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9247, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 36, '英语': 30, '艺术': 64}
          and state['new_review_tasks'] == 98 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 66 and state['new_questions'] == 132 and
          state['new_same_subject_links'] == 66 and state['new_cross_subject_links'] == 82
          and state['supplement'] == {'questions': 128, 'same_subject_links': 64,
                                      'cross_subject_links': 64}, 'new counts')
    check(state['grade_1_9_topics'] == 9247 and state['grade_1_9_questions'] == 22655
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 16}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [27080, 154652, 54624] and
          state['all_subjects'] == {'topics': 43153, 'questions': 191731, 'links': 80166}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 9165,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 7210, '2': 2037, '3': 0}
          and state['review_tasks'] == {'math': 1460, 'english': 706}, 'review inventory')
    textbook_check(new, reviewed)
    arts_check(arts, state['arts_volumes'])
    check_originals(arts, state['arts_volumes'])
    source_check(sources, new, reviewed, arts)
    check_pep(sources)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + arts)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R710 OK: 130 pairs, 260 questions, 98 activities, 64 arts pairs in twelve volumes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
