"""Verify R707 classroom links, paired questions, source boundaries and grade routes."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
RULE = 'english.read-habit-advice-distinguish-tip-and-sign-rule'
SCALE = 'math.undo-equal-scaling'
PLACEMENT = ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')
SOURCE_LISTS = {'math': 85, 'english': 42, 'science': 32}
BOOKS = {
    '数学': ('北京版（2022课标）', '9a5120d1-ce55-4649-a01b-030d1dcc38d6', 6),
    '英语': ('北京版小学英语（平台教材）', '32eb3cef-0891-797d-4db0-9d57e55ac2b1', 7),
}
# Digest of the sorted URL-to-SHA-256 map, independent of JSON/ZIP formatting.
SOURCE_MAP = '89f37e7921c151b44021db173518e2f03ca2bbc210c993c41a395e4175ec3d19'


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
                 'english.md', 'english-sources.json', 'english-original.json', 'science.md',
                 'science-sources.json', 'science-alternate.json', 'others.json', 'deferred.json',
                 'pending.json', 'changes.json', 'review.json', 'audit.json', 'related.json',
                 'corrections.json'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    for r, p in zip(rows(z, 'teacher/原页与选练'), pages, strict=True):
        key = p['topic']
        grade = str(p['grade'])
        check(r[:5] == [key, p['title'], p['subject'], str(p['topic_grade']), grade], key)
        check(r[5:10] == [p['name'], p['volume'], p['unit'], p['chapter'], str(p['printed'])], key)
        check(r[10:14] == [p['reference'], p['observation'], *p['questions']], key)
        kind = '课标题证'
        if p.get('standard_action', 'register') != 'register':
            kind = '跨年级选练，沿用原知识点的课标题证 ' + '、'.join(p['standard_questions'])
        check(r[18] == p.get('standard_check', '') and r[30:] == [p.get('source_reference', ''), ''], key)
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
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '科学' else '否'], qid)
            check(len(q) == 16 and len(answer) == 10 and q[6] and answer[4]
                  and not any(answer[5:8]) and all(answer[-2:]), qid)
            check(len(set(q[7:10])) == 3 and all(q[7:10]) and not any(q[10:]) and
                  answer[2] == p['title'], qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 178, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 102, 'activity count')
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
    check(not index and len({a[4] for a, b in result.values()}) == 102, 'missing or repeated activities')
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
    index = route_index(routes, 9041)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2231, ('数学', 2): 1786, ('英语', 1): 4677, ('英语', 2): 347}, 'route lengths')
    for a, b in ((RULE, SCALE), (SCALE, RULE)):
        check(index[a][9:11] == [a + ' → ' + b, index[b][0]] and index[a][1] == '5', a)
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '5', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '5', key, p['title']] and
              index[key][5:8] == [p['section'], *p['questions']], key)
    if previous:
        old = route_index(previous, 8971)
        check(old.keys() <= index.keys() and index.keys() - old.keys() ==
              {p['topic'] for p in new}, 'new topics')
        check(old[RULE][9] == RULE + ' → english.class-rule-command-and-prohibition → '
              'civics.match-a-classroom-observation-to-the-time-and-place-of-a-rule', RULE)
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
        check(rerouted == {'英语': 3, '数学': 4} and new_neighbours == {'英语': 14, '数学': 3},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 17}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed} | {RULE}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R706. A same-subject neighbour may change in R707.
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1300, '英语': 564},
          'subject task counts')
    check(len(all_ids) == 22243 and paired.keys() == index.keys() and len(teacher) == 1864, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 8959, '预备级课堂观察': 82}, 'worksheet evidence')
    check(not any(q.startswith('science.') for q in all_ids), 'science in core worksheets')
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
            in_book = (q, key, p['name'], p['volume'], p['reference']) in books
            check(in_book and question_topic[q] == key, q)
    placement = read('placement-check')
    key = placement['topic']
    entry = placement['edition']
    check(paired[key][6:13] == [entry[f] for f in PLACEMENT]
          and paired[key][13:] == entry['diagnostic_questions'], key)
    check(clauses[key][5:] == [placement['section'], *entry['diagnostic_questions']] and
          standards[key][5:7] == ['24', placement['standard_reference']], key)


def source_check(directory, new, reviewed, science):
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
    check(len(set(by_url.values())) == 159, 'source lists')
    science_sources(science)
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    for p in new + reviewed + [read('placement-check')]:
        label, standard = subjects[p.get('subject', '数学')]
        start = p['standard_pages'][0] if 'standard_pages' in p else 24
        document, page = p['standard_reference'].split('#page=')
        check(p['standard'] == standard and p['section'] and p.get('standard_start', start) == start
              and int(page) == start + 3, p['topic'])
        check(document.endswith('.pdf') and lists[label].get(document) == p['standard_sha256'], document)
    for p in new:
        label, _ = subjects[p['subject']]
        check(lists[label].get(p['reference']) == p['sha256'], p['topic'])
    audit = read('audit')
    for p in audit:
        label, standard = subjects[p['subject']]
        for evidence in p['pair_evidence']:
            document, page = evidence['reference'].split('#page=')
            check(evidence['questions'] == p['questions'] and evidence['section'] and
                  evidence['standard'] == standard and document in lists[label] and
                  int(page) == evidence['printed_pages'][0] + 3, p['topic'])
    related = read('related')
    check(not related, 'additional reference pages')
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == len(by_url) == 214, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


# ID in the source list, main grade, selected page, supporting pages, 2025
# outcome pages, and pages in the standard used to prepare this edition.
SCIENCE = [
    (2, 3, 60, [55], [103], [57]),
    (2, 3, 11, [9], [10], [39]),
    (10, 1, 10, [12], [11], [11]),
    (10, 1, 26, [28], [8], [8]),
    (10, 2, 4, [58, 60], [19], [19]),
    (11, 1, 4, [54], [9, 10], [9, 10]),
    (11, 2, 43, [41], [35], [35]),
    (11, 2, 29, [30], [57], [57]),
    (11, 2, 28, [], [9], [9]),
    (12, 5, 77, [76], [62], [49]),
    (13, 6, 53, [], [91], [91]),
    (13, 5, 83, [], [36], [35]),
    (14, 1, 28, [27], [19], [19]),
    (14, 2, 27, [28], [19], [19]),
    (14, 4, 60, [59], [12], [102]),
    (14, 2, 54, [61], [102], [102]),
    (14, 2, 38, [], [35], [35]),
    (14, 3, 7, [4, 8], [67], [57]),
    (15, 1, 58, [60], [19], [19]),
]
# The grade-specific exercises below are not evidence for a higher stage.
# Each tuple identifies the actual registered pair and its separate page.
PRIOR = {
    'science.hygiene-classroom-paper-scenario': ('book6.pdf', 5, 43, 46, 'r700-p43-basic', 'r700-p43-transfer'),
    'science.operation-throughput-bottleneck-queues': ('prior32.jpg', 6, 92, 97, 'r689.basic', 'r689.transfer'),
    'science.push-changes-speed-matched-span': ('prior33.jpg', 5, 47, 52, 'r689.basic', 'r689.transfer'),
    'science.floating-object-shape': ('book3.pdf', 3, 44, 46, 'pep-hubei-g3l-2017-p44-basic',
                                      'pep-hubei-g3l-2017-p44-transfer'),
    'science.plant-life-sequence-dated-record': ('book13.pdf', 3, 30, 35, 'q1', 'q2'),
}


def science_sources(science):
    files = {s['file']: s for s in read('science-sources')}
    check(len(files) == 32 and not read('science-alternate'), 'science sources')
    images = {s['url']: s for s in files.values() if s['file'].endswith('.webp')}

    def page_check(p, filename, printed, leaf):
        document = files[filename]
        url = document['url']
        if filename.endswith('.jpg'):
            check(url.endswith(f'/{leaf}.jpg'), url)
        else:
            url += f'#page={leaf}'
        check((p['printed'], p['leaf']) == (printed, leaf) and p['reference'] == url
              and p['sha256'] == document['sha256'], filename)

    for p, (book, main, printed, support, revised, original) in zip(science, SCIENCE, strict=True):
        key = p['topic']
        filename = f'book{book}.pdf'
        offset = 3 if book == 2 else 5
        page_check(p, filename, printed, printed + offset)
        chapter = files[filename]
        check(p['name'] + p['volume'] in chapter['description'], filename)
        if book == 2:
            check(p['reader'].replace('github.com/TapXWorld/ChinaTextbook/blob/',
                                      'raw.githubusercontent.com/TapXWorld/ChinaTextbook/') == chapter['url'], key)
        else:
            check('contentId=' + chapter['url'].rsplit('/', 1)[1] in p['reader'], key)
        check(bool(support) == bool(p.get('supporting_note')), key)
        for r, n in zip(p.get('supporting_pages', []), support, strict=True):
            page_check(r, filename, n, n + offset)
        # Original and revised pages can differ even within one learning stage.
        standard, delta = ('2017.pdf', 3) if book == 2 else ('2022.pdf', 7)
        doc = files[standard]
        check(p['source_reference'] == doc['url'] + f'#page={original[0] + delta}'
              and p['original_standard_sha256'] == doc['sha256']
              and p['original_standard_pages'] == original and p['standard_pages'] == revised, key)
        proof = [{'printed': revised[0], 'reference': p['standard_reference'],
                  'sha256': p['standard_sha256']}, *p.get('standard_supporting_pages', [])]
        for row, number in zip(proof, revised, strict=True):
            image = images[row['reference']]
            check(image['sha256'] == row['sha256'] and row['printed'] == number
                  and f'印刷第{number}页' in image['description'], key)
        if key in PRIOR:
            prior = p['prior_evidence']
            file, grade, page, leaf, basic, transfer = PRIOR[key]
            page_check(prior, file, page, leaf)
            check(prior['chapter'] and prior['grade'] == grade and (grade + 1) // 2 == (main + 1) // 2
                  and prior['name'] + prior['volume'] in files[file]['description'], key)
            registered = prior['registration_reference']
            if file == 'book13.pdf':
                check('contentId=' + files[file]['url'].rsplit('/', 1)[1] in registered
                      and registered.endswith('&page=35'), key)
            else:
                check(registered == prior['reference'], key)
            check(prior['questions'] == p['standard_questions'] == [key + '.' + basic, key + '.' + transfer]
                  and set(prior['questions']).isdisjoint(p['questions']), key)

    # The directory cited in some older records is not a textbook page.
    deferred = [
        (0, [32, 33, 34]), (0, [19, 21, 22, 23, 24]), (1, [9, 10, 11, 12, 13]),
        (2, [22, 23, 24, 25]), (2, [9, 10, 11]), (2, [52, 53, 54]),
        (3, [50, 51, 52, 53, 55]), (4, [41, 42, 43, 44, 45, 46]),
        (4, [17, 18, 19, 23]), (4, [15, 16, 23]), (5, [17, 18, 19, 23]),
        (11, [62, 63, 64]), (12, [65, 66]), (13, [83, 84, 85, 86]),
    ]
    register = files['record.pdf']
    used = {(p['topic'], p['name'], p['volume']) for p in science}
    for p, (book, printed) in zip(read('deferred'), deferred, strict=True):
        e = p['edition']
        key = p['topic']
        record = (key, e['name'], e['volume'])
        check(record not in used and p['reason'] and p['standard_status'] and
              not e.get('diagnostic_questions') and not p.get('questions'), key)
        used.add(record)
        filename = f'book{book}.pdf'
        check(e['name'] + e['volume'] in files[filename]['description']
              and e.get('grade', p['grade']) == p['grade'] == '一二三'.index(e['volume'][0]) + 1, key)
        if book < 10:
            check(p['directory_sha256'] == register['sha256'] and
                  e['reference'].split('#')[0] == register['url'], key)
        offset = 5 if book >= 10 else 3 - book % 2
        for row, n in zip(p['checked'], printed, strict=True):
            page_check(row, filename, n, n + offset)


def science_check(science, volumes):
    check(len(science) == len({p['topic'] for p in science}) == 19 and
          len({p['section'] for p in science}) == 18, 'science topics')
    check({p['topic'] for p in science if 'prior_evidence' in p} == set(PRIOR), 'prior evidence')
    for p, change, spec in zip(science, read('changes'), SCIENCE, strict=True):
        book, main, printed, _, revised, _ = spec
        old, current, key = change['previous'], change['current'], change['topic']
        grade = '一二三'.index(p['volume'][0]) + 1
        check(p['topic'] == key and p['subject'] == '科学' and p['pack'] == 'science'
              and p['material_kind'] == '学生教材' and p['format'] == 'PDF'
              and p['topic_grade'] == main and p['grade'] == grade and p['band'] == '小学', key)
        check(p['grade_note'] and p['classroom_observation'] and p['standard_check'] and p['observation']
              and p['location'].startswith(f"印刷第{printed}页（PDF文件第{p['leaf']}页）。")
              and f'印刷第{printed}页' in p['chapter'], key)
        check(p['same'].startswith('science.') and not p['cross'].startswith('science.')
              and p['new_same'] and p['new_cross'], key)
        check(change['action'] == 'append' and not old.get('diagnostic_questions')
              and old['name'] == current['name'] and old['volume'] == current['volume']
              and old['location'] != current['location'] and old['reference'], key)
        check(all(current[k] == p[k] for k in PLACEMENT + ('band', 'grade'))
              and current['diagnostic_questions'] == p['questions']
              == [f'{key}.r707-p{printed}-{kind}' for kind in ('basic', 'transfer')], key)
        stage = '一二三'[(main - 1) // 2]
        check(p['standard'] == 'moe-science-2025'
              and p['section'].startswith(f"第{stage}学段 · 印刷第{'–'.join(map(str, revised))}页 · ")
              and all(change[k] == p[k] for k in ('section', 'standard_action', 'standard_questions')), key)
        if (main + 1) // 2 == (grade + 1) // 2:
            check(p['standard_action'] == 'register' and p['standard_questions'] == p['questions'], key)
        else:
            action = 'register_prior_pair' if key == 'science.floating-object-shape' else 'retain'
            check(key in PRIOR and p['standard_action'] == action, key)

    counts = Counter((p['name'], p['volume']) for p in science)
    totals = {('人教/鄂教版（2017课标）', '三年级上册'): 27}
    totals.update({('人教/鄂教版（2022课标）', volume): total for volume, total in [
        ('一年级上册', 33), ('一年级下册', 43), ('三年级上册', 65), ('三年级下册', 66),
        ('二年级上册', 33), ('二年级下册', 32)]})
    check(len(volumes) == len(totals) == 7 and set(counts) ==
          {(v['edition'], v['volume']) for v in volumes}, 'science volumes')
    for v in volumes:
        key = v['edition'], v['volume']
        missing = [p['topic'] for p in read('deferred') if
                   (p['edition']['name'], p['edition']['volume']) == key]
        unreferenced = int(key[0] == '人教/鄂教版（2022课标）' and key[1] in ('一年级下册', '三年级下册'))
        check(v['observation_only'] == 0 and v['with_page_reference'] == totals[key] - unreferenced, key)
        check(v['subject'] == '科学' and v['registered_topics'] == totals[key]
              and v['with_page_anchored_practice'] == totals[key] - len(missing)
              and sorted(v['missing_practice_topic_ids']) == sorted(missing), key)


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '五年级上册'): 40, ('英语', '五年级上册'): 30}, 'Grade 5 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 102, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}5-{group}{n:02d}' for prefix, count in [('MA', 40), ('EN', 30)]
        for group, size in [('C', count), ('E', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        check(f"第{p['printed']}页" in p['location'].replace(' ', ''), p['topic'])
        check(p['grade'] == p['topic_grade'] == 5 and p['route_questions'] == p['questions']
              and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA5-' if p['subject'] == '数学' else 'EN5-'), p['topic'])
    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == 15 and len(clauses) == sum(len(p['activities']) for p in evidence) == 40,
          'math evidence')
    english = [p for p in new if p['subject'] == '英语']
    check(len({p['section'] for p in english}) == 21 and
          Counter(Counter(p['unit'] for p in english).values()) == {5: 2, 4: 4, 2: 2}, 'English units')
    check({p['chapter'].split(' · ')[2] for p in english} ==
          {'Letters and Sounds', *(f'Lesson {n}' for n in range(1, 29))} and
          [p['printed'] for p in english if 'Letters and Sounds' in p['chapter']] == [28, 62], 'English lessons')
    check(len({p['unit'] for p in new if p['subject'] == '数学'}) == 9, 'math units and activities')
    for p in new:
        key = p['topic']
        name, book, offset = BOOKS[p['subject']]
        check(p['activity'][3:5] == '-C' and p['observation'] and p['grade_note'], key)
        check(p['name'] == name and book in p['reader'] and book in p['reference'] and
              p['leaf'] == p['printed'] + offset and p['material_kind'] == '学生教材' and
              p['scope'] == '普通' and p['questions'] == [key + '.q1', key + '.q2'], key)
        if p['subject'] == '数学':
            check(p['section'].startswith('第三学段 · '), key)
            row = clauses[p['activity']]
            check(row['section'] == p['section'] and row['excerpt']
                  and row['printed'] == p['standard_pages'] and row['reference'] == p['standard_reference']
                  and row['sha256'] == p['standard_sha256'], key)
        else:
            table = p['section'].split()[1]
            check(p['section'].startswith('二级 ') and p['standard_pages'] in {
                '表6': [[15], [16]], '表8': [[18]], '表9': [[19]], '表11': [[21]],
                '表12': [[22]], '表13': [[23]], '表14': [[24]], '表16': [[26], [27]]}[table], key)
    audit = read('audit')
    check(len(audit) == len({(p['topic'], p['name'], p['reference']) for p in audit}) == 26 and
          len({p['topic'] for p in audit}) == 21 and len({p['sha256'] for p in audit}) == 26, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '五年级上册'): 6, ('英语', '五年级上册'): 20}, 'edition review')
    check(all(p['grade'] == 5 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['pair_evidence'] for p in audit),
          'retained references')
    check(all(p['section'] in {e['section'] for e in p['pair_evidence']} for p in audit),
          'audited pair belongs to route clause')
    placement = read('placement-check')
    original, = [p for p in audit if p['topic'] == placement['topic']]
    check(placement['topic'] == 'math.compute-distance-for-decimal-hours' and
          placement['edition']['name'] == original['name'] == BOOKS['数学'][0] and
          BOOKS['数学'][1] in original['reference'] and placement['edition']['grade'] == 5,
          'original Beijing math placement')
    check(placement['edition']['diagnostic_questions'] ==
          [placement['topic'] + ending for ending in ('.r661.basic', '.r661.transfer')], 'math edition pair')
    check(placement['printed'] == 4 and placement['leaf'] == 10 and all(
        placement[k] == original[k] for k in ('printed', 'leaf', 'sha256'))
        and placement['edition']['reference'] == original['reference']
        and placement['edition']['diagnostic_questions'] == original['questions']
        and any(e['section'] == placement['section'] and e['printed_pages'] == [24]
                for e in original['pair_evidence']), 'Beijing math page 4')
    editions = read('english-original')
    preference = 'english.explain-a-book-preference'
    names = {p['reference']: p['questions'] for p in audit if p['name'] == BOOKS['英语'][0]
             and p['topic'] == preference}
    expected = {'0303db18-107f-4695-abb5-e55521a88a77', BOOKS['英语'][1]}
    check(len(names) == len(editions) == 2, 'Beijing English placements')
    for e in editions:
        book, = [key for key in expected if key in e['reader']]
        expected.remove(book)
        check(e['name'] == BOOKS['英语'][0] and e['grade'] == 5 and e['volume'] == '五年级上册'
              and book in e['reference'] and e['reference'].endswith('/10.jpg')
              and names[e['reference']] == e['diagnostic_questions'] ==
              [preference + '.r665.basic', preference + '.r665.transfer']
              and e['location'].startswith('印刷第 3 页') and '更喜欢' in e['location'], book)
    check(not expected, 'both printings of Beijing English')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == 32, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(p['activity'][3:5] == '-E' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
    repairs = read('corrections')
    check(len(repairs) == len({p['topic'] for p in repairs}) == 4 and
          Counter(index[p['topic']]['subject'] for p in repairs) == {'数学': 2, '英语': 2}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, science = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == '7fedad03638e21ce3eb7a05dbecce81be18421e6'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9041, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 40, '英语': 30, '科学': 19}
          and state['new_review_tasks'] == 102 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 70 and state['new_questions'] == 140 and
          state['new_same_subject_links'] == 70 and state['new_cross_subject_links'] == 86
          and state['supplement'] == {'questions': 38, 'same_subject_links': 19,
                                      'cross_subject_links': 19}, 'new counts')
    check(state['grade_1_9_topics'] == 9041 and state['grade_1_9_questions'] == 22243
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 17}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [26874, 154240, 54164] and
          state['all_subjects'] == {'topics': 42947, 'questions': 191043, 'links': 79430}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 8959,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 6908, '2': 2133, '3': 0}
          and state['review_tasks'] == {'math': 1300, 'english': 564}, 'review inventory')
    textbook_check(new, reviewed)
    science_check(science, state['science_volumes'])
    source_check(sources, new, reviewed, science)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + science)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R707 OK: 89 pairs, 178 questions, 102 activities, 19 science pairs including 5 with prior evidence')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
