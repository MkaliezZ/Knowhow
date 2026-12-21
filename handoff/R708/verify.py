"""Verify R708 classroom links, paired questions, source boundaries and grade routes."""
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
                 'english.md', 'english-sources.json', 'english-original.json', 'english-related.json', 'yilin-calendar.json', 'science.md',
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
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 204, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 106, 'activity count')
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
    check(not index and len({a[4] for a, b in result.values()}) == 106, 'missing or repeated activities')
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
    index = route_index(routes, 9115)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2287, ('数学', 2): 1770, ('英语', 1): 4727, ('英语', 2): 331}, 'route lengths')
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '6', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '6', key, p['title']] and
              index[key][5] == p['section'], key)
        if key == 'english.holiday-names-versus-events-in-english-calendars':
            check(index[key][6:8] == [key + '.jijiao6-upper-p054-festival-' + kind
                                      for kind in ('basic', 'transfer')], key)
        else:
            check(index[key][6:8] == p['questions'], key)
    if previous:
        old = route_index(previous, 9041)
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
        check(rerouted == {'英语': 4, '数学': 21} and new_neighbours == {'英语': 10, '数学': 8},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 16}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R707. A same-subject neighbour may change in R708.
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
                        check(grade == 6 and (q, a) == questions[q[0]], q[0])
                if grade == 6:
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1356, '英语': 614},
          'subject task counts')
    check(len(all_ids) == 22391 and paired.keys() == index.keys() and len(teacher) == 1970, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 9033, '预备级课堂观察': 82}, 'worksheet evidence')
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
        if key == 'english.holiday-names-versus-events-in-english-calendars':
            # This edition has its own two questions. The grade worksheet uses Jijiao.
            record = read('yilin-calendar')
            edition = record['edition']
            check(all(edition[k] == p[k] for k in ('name', 'volume', 'grade', 'reference'))
                  and edition['diagnostic_questions'] == p['questions'], key)
            for q, qid, transfer in zip(record['questions'], p['questions'], (False, True), strict=True):
                check(qid == q['id'] and qid not in all_ids and q['topic'] == key
                      and q['textbook_only'] and q['transfer'] is transfer and q['prompt']
                      and len(set(q['options'])) == len(q['options']) == (3 if transfer else 4)
                      and q['correct'] == (2 if transfer else 1), qid)
            continue
        for q in p['questions']:
            in_book = (q, key, p['name'], p['volume'], p['reference']) in books
            check(in_book and question_topic[q] == key, q)
    placement = read('placement-check')
    key = placement['topic']
    entry = placement['edition']
    check(paired[key][6:8] == ['人教版（2022课标）', '六年级上册']
          and all((q, key, entry['name'], entry['volume'], entry['reference']) in books
                  for q in entry['diagnostic_questions'])
          and paired[key][13:] == entry['diagnostic_questions'], key)
    check(clauses[key][5:] == [placement['section'], *entry['diagnostic_questions']] and
          standards[key][5:7] == ['24', placement['standard_reference']], key)


SOURCE_LISTS = {'math': 102, 'english': 44, 'science': 39}
BOOKS = {
    '数学': ('北京版（2022课标）', 'a19ce1ec-8cf9-4b30-b0cf-8fe05b561e3e', 5),
    '英语': ('北京版小学英语（平台教材）', '899e51ef-9692-440a-bba8-a1aacdec0584', 7),
}
# Digest of the sorted URL-to-SHA-256 map, independent of JSON/ZIP formatting.
SOURCE_MAP = '7fcb6ca49302bcd44db228585090c79dd479ba4336579411a8d4d4e27170acc4'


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
    check(len(set(by_url.values())) == 185, 'source lists')
    science_sources(science)
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}

    def check_clause(subject, section, printed):
        if subject == '数学':
            check(section.endswith('印刷第' + '–'.join(map(str, printed)) + '页'), section)
            return
        table = section.split()[1]
        page = {'表1': 7, '表3': 10, '表6': 16 if '人与自然' in section else 15, '表8': 18,
                '表9': 19, '表10': 20, '表11': 21, '表12': 22, '表14': 24,
                '表16': 27 if '表达性技能' in section else 26}.get(table)
        check(section.startswith('二级 ') and page and printed == [page], section)

    placement = read('placement-check')
    for p in new + reviewed + [placement]:
        subject = p.get('subject', '数学')
        label, standard = subjects[subject]
        printed = [24] if p is placement else p['standard_pages']
        check_clause(subject, p['section'], printed)
        document, page = p['standard_reference'].split('#page=')
        check(p['standard'] == standard and p['section'] and
              (p is placement or p['standard_start'] == printed[0]) and int(page) == printed[0] + 3,
              p['topic'])
        check(document.endswith('.pdf') and lists[label].get(document) == p['standard_sha256'], document)
    for p in new:
        check(lists[subjects[p['subject']][0]].get(p['reference']) == p['sha256'], p['topic'])
    audit = read('audit')
    for p in audit:
        label, standard = subjects[p['subject']]
        if p['name'] == BOOKS[p['subject']][0]:
            check(lists[label].get(p['reference']) == p['sha256'], p['topic'])
        for evidence in p['pair_evidence']:
            document, page = evidence['reference'].split('#page=')
            check_clause(p['subject'], evidence['section'], evidence['printed_pages'])
            check(evidence['questions'] == p['questions'] and evidence['standard'] == standard
                  and document in lists[label] and document.endswith('.pdf')
                  and int(page) == evidence['printed_pages'][0] + 3, p['topic'])
    check(read('english-related')['reference'].split('#page=')[0] in lists['english'],
          'shared Jieli English source')
    check(not read('related'), 'additional reference pages')
    for p in new + reviewed + audit:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == len(by_url) == 244, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '六年级上册'): 40, ('英语', '六年级上册'): 34}, 'Grade 6 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 106, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}6-{group}{n:02d}' for prefix, count in [('MA', 40), ('EN', 34)]
        for group, size in [('C', count), ('E', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        check(f"第{p['printed']}页" in p['location'].replace(' ', ''), p['topic'])
        check(p['grade'] == p['topic_grade'] == 6 and p['route_questions'] == p['questions']
              and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA6-' if p['subject'] == '数学' else 'EN6-'), p['topic'])
    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == len({row['section'] for row in evidence}) == 16 and
          len(clauses) == sum(len(p['activities']) for p in evidence) == 40, 'math evidence')
    english = [p for p in new if p['subject'] == '英语']
    check(len({p['section'] for p in english}) == 21 and
          Counter(Counter(p['unit'] for p in english).values()) == {5: 6, 2: 2}, 'English units')
    check([p['chapter'].split(' · ')[2] for p in english if 'Letters and Sounds' not in p['chapter']] ==
          [f'Lesson {n}' for n in range(1, 29)] and
          [p['printed'] for p in english if p['chapter'].split(' · ')[2] == 'Letters and Sounds'] ==
          [14, 28, 42, 62, 76, 90], 'English lessons')
    check({p['unit'] for p in new if p['subject'] == '数学'} == {
        '一、分数乘法', '二、分数除法', '三、百分数', '四、数量关系的应用（三）', '五、圆', '六、方向与位置',
        '七、扇形统计图', '八、数学百花园', '九、总复习', '综合实践活动 制订1分钟跳绳标准',
        '综合实践活动 制订家庭理财方案', '综合实践活动 营养午餐'}, 'math units and activities')
    for p in new:
        key = p['topic']
        name, book, offset = BOOKS[p['subject']]
        check(p['activity'][3:5] == '-C' and p['observation'] and p['grade_note'], key)
        check(p['name'] == name and book in p['reader'] and book in p['reference'] and
              p['leaf'] == p['printed'] + offset and p['material_kind'] == '学生教材' and
              p['scope'] == '普通' and p['band'] == '小学' and p['questions'] == [key + '.q1', key + '.q2'], key)
        if p['subject'] == '数学':
            check(p['section'].startswith('第三学段 · '), key)
            row = clauses[p['activity']]
            check(row['section'] == p['section'] and row['excerpt']
                  and row['printed'] == p['standard_pages'] and row['reference'] == p['standard_reference']
                  and row['sha256'] == p['standard_sha256'], key)
        else:
            check(p['section'].split()[1] in {'表6', '表8', '表9', '表12', '表14', '表16'}
                  and ('Letters and Sounds' in p['chapter']) == ('表9 ' in p['section']), key)
    audit = read('audit')
    check(len(audit) == len({(p['topic'], p['name'], p['reference']) for p in audit}) == 29 and
          len({p['topic'] for p in audit}) == 27 and len({p['sha256'] for p in audit}) == 29, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '六年级上册'): 6, ('英语', '六年级上册'): 23}, 'edition review')
    check(all(p['grade'] == 6 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and len(set(p['questions'])) == len(p['questions']) == 2
              and all(q.startswith(p['topic'] + '.') for q in p['questions']) and p['pair_evidence']
              for p in audit), 'retained references')
    # The route describes the holiday theme. The calendar questions assess reading skills.
    calendar = 'english.holiday-names-versus-events-in-english-calendars'
    separate, = [p for p in audit if p['section'] not in {e['section'] for e in p['pair_evidence']}]
    check(separate['topic'] == calendar and separate['section'] == '二级 表6 人与社会 7'
          and separate['printed'] == 46 and separate['leaf'] == 47
          and separate['questions'] == [calendar + '.r112-yilin6u-p046-calendar-' + kind
                                        for kind in ('basic', 'transfer')]
          and [e['section'] for e in separate['pair_evidence']] == ['二级 表16 理解性技能 8'],
          'Yilin calendar route and question evidence')
    placement = read('placement-check')
    original, = [p for p in audit if p['topic'] == placement['topic']]
    edition = placement['edition']
    check(placement['topic'] == 'math.pep6a-land-factor' and
          edition['name'] == original['name'] == BOOKS['数学'][0] and
          BOOKS['数学'][1] in original['reference'] and BOOKS['数学'][1] in edition['reader']
          and edition['grade'] == 6 and edition['volume'] == original['volume']
          and edition['location'].startswith('印刷第 5 页'), 'original Beijing math placement')
    check(edition['diagnostic_questions'] == original['questions'] ==
          [placement['topic'] + '.pep-six-upper-chapter-review-p17-' + kind for kind in ('basic', 'transfer')],
          'math edition pair')
    check(placement['printed'] == 5 and placement['leaf'] == 10 and all(
        placement[k] == original[k] for k in ('printed', 'leaf', 'sha256', 'section'))
        and edition['reference'] == original['reference'] and len(placement['checks']) == 2
        and placement['decision'] and placement['observation']
        and {e['section'] for e in original['pair_evidence']} == {
            '第三学段 · 数与代数 · 内容要求 1. 数与运算（3） · 印刷第24页',
            '第三学段 · 数与代数 · 内容要求 2. 数量关系（6） · 印刷第24页'}
        and all(e['reference'] == placement['standard_reference'] for e in original['pair_evidence']),
        'Beijing math page 5')
    travel = 'english.jieli6b-role-p47'
    english_original, = read('english-original')
    english_audit, = [p for p in audit if p['topic'] == travel]
    shared = read('english-related')
    check(english_original['name'] == english_audit['name'] == BOOKS['英语'][0]
          and BOOKS['英语'][1] in english_original['reader'] and BOOKS['英语'][1] in english_original['reference']
          and english_original['reference'] == english_audit['reference']
          and english_original['grade'] == shared['grade'] == 6 and english_original['volume'] == '六年级上册'
          and english_original['location'].startswith('印刷第 3 页') and english_audit['printed'] == 3
          and english_audit['leaf'] == 10 and english_audit['section'] == '二级 表16 表达性技能 1'
          and english_audit['questions'] == english_original['diagnostic_questions'] ==
          shared['diagnostic_questions'] == [travel + '.read', travel + '.apply'], 'Beijing English page 3')
    jieli = '74d234e0-f633-4f6a-ac1d-82c29f3902ba'
    check(shared['name'] == '接力版小学英语（三年级起点·刘文渊主编）' and shared['volume'] == '六年级下册'
          and shared['location'].startswith('印刷第 47 页（PDF 文件第 53 页）') and jieli in shared['reader']
          and shared['reference'].endswith('/' + jieli + '#page=53'), 'Jieli English page 47')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == len(reviewed) == 32 and Counter((p['subject'], p['volume'], p['band']) for p in reviewed)
          == {('数学', '六年级上册', '小学'): 12, ('数学', '六年级下册', '小学'): 4,
              ('英语', '六年级上册', '小学'): 8, ('英语', '六年级下册', '小学'): 2,
              ('英语', '六年级上册', '初中'): 5, ('英语', '六年级下册', '初中'): 1}, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(p['activity'][3:5] == '-E' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
    repairs = read('corrections')
    check(len(repairs) == len({p['topic'] for p in repairs}) == 7 and
          Counter(index[p['topic']]['subject'] for p in repairs) == {'数学': 2, '英语': 5}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


# Book ID, topic grade, printed page, supporting pages, revised outcome,
# and 2017 or 2022 comparison. The 2014 books predate both standards.
SCIENCE = [
    (13, 5, 59, [], [12], [10]),
    (13, 5, 62, [], [92], [56]),
    (13, 5, 64, [], [12], [13]),
    (13, 5, 65, [], [44], [51]),
    (15, 6, 45, [], [85], [50]),
    (15, 5, 51, [], [43], [51]),
    (15, 5, 64, [], [13], [57]),
    (16, 6, 46, [], [13], [46]),
    (18, 4, 59, [], [103], [57]),
    (18, 4, 61, [], [103], [57]),
    (26, 5, 55, [], [12], [12]),
    (26, 5, 56, [], [79], [79]),
    (26, 6, 57, [], [85], [85]),
    (26, 5, 79, [], [14], [14]),
    (27, 4, 5, [], [57], [57]),
    (31, 9, 182, [], [21], [21]),
    (35, 7, 177, [], [80], [80]),
    (35, 8, 187, [], [80], [80]),
    (51, 7, 165, [], [13], [13]),
    (52, 8, 207, [], [22], [22]),
    (55, 8, 140, [141], [50], [50]),
    (57, 9, 122, [121], [86], [86]),
    (58, 7, 177, [176], [85], [85]),
    (60, 8, 177, [], [22], [22]),
    (61, 7, 153, [], [21], [21]),
    (62, 8, 153, [], [22], [22]),
    (69, 1, 43, [42], [9, 10], [12]),
    (75, 4, 9, [7], [57], [57]),
]
# Printed page to PDF leaf.
SCIENCE_OFFSETS = {
    13: 3, 15: 3, 16: 3, 18: 3, 26: 5, 27: 5, 31: 5, 35: 7,
    51: 7, 52: 7, 55: 7, 57: 7, 58: 7, 60: 6, 61: 6, 62: 7, 69: 5, 75: 5}

DEFERRED_SCIENCE = [
    (13, [24, 25, 26, 27, 28]),
    (13, [46, 47, 48]),
    (13, [49, 50, 51, 52]),
    (13, [30, 31, 32, 33]),
    (15, [27, 28, 29]),
    (15, [44, 45, 46]),
    (16, [10, 11, 12]),
    (18, [31, 32, 33]),
    (18, [31, 32, 33]),
    (26, [94, 95, 96, 97]),
    (26, [66, 67, 68, 69, 70]),
    (27, [2, 3, 4, 5, 20, 21, 22]),
    (27, [97, 98, 99, 100, 101]),
]
# Registered topics and topics with page references, by edition and volume.
SCIENCE_TOTALS = {
    ('人教/鄂教版（2017课标）', '五年级上册'): (26, 26),
    ('人教/鄂教版（2017课标）', '六年级上册'): (24, 24),
    ('人教/鄂教版（2017课标）', '六年级下册'): (44, 43),
    ('人教/鄂教版（2017课标）', '四年级下册'): (48, 46),
    ('人教/鄂教版（2022课标）', '六年级上册'): (48, 47),
    ('人教/鄂教版（2022课标）', '四年级上册'): (54, 52),
    ('华东师范大学出版社《科学》（2014年第一版）', '科学九年级下册'): (1, 1),
    ('华东师范大学出版社《科学》（2022年版课程标准修订教材）', '科学八年级上册'): (2, 2),
    ('武汉出版社《科学》（2022年版课程标准修订教材）', '科学七年级上册'): (6, 6),
    ('武汉出版社《科学》（2022年版课程标准修订教材）', '科学七年级下册'): (12, 12),
    ('武汉出版社《科学》（2022年版课程标准修订教材）', '科学八年级下册'): (7, 7),
    ('浙江教育出版社《科学》（2014年第一版）', '科学九年级下册'): (1, 1),
    ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学七年级上册'): (19, 19),
    ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学九年级上册'): (29, 29),
    ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学八年级上册'): (33, 33),
    ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学八年级下册'): (34, 34),
    ('苏教版（2022课标）', '三年级上册'): (5, 5),
    ('苏教版（2022课标）', '四年级上册'): (1, 1),
}
PRIOR = {'science.water-downhill-route': ('prior24.pdf', 1, 9, 14, 'dx-wheel-and-channel', 'q2')}


def science_sources(science):
    sources = read('science-sources')
    files = {s['file']: s for s in sources}
    check(len(files) == len(sources) == 39 and not read('science-alternate'), 'science sources')
    images = {s['url']: s for s in sources if s['file'].endswith('.webp')}
    used = set()

    def page_check(p, filename, printed, leaf):
        doc = files[filename]
        used.add(filename)
        check((p['printed'], p['leaf']) == (printed, leaf)
              and p['reference'] == doc['url'] + f'#page={leaf}'
              and p['sha256'] == doc['sha256'], filename)

    for p, (book, main, printed, support, revised, original) in zip(science, SCIENCE, strict=True):
        key = p['topic']
        filename = f'book{book}.pdf'
        offset = SCIENCE_OFFSETS[book]
        page_check(p, filename, printed, printed + offset)
        doc = files[filename]
        check(p['name'] + p['volume'] in doc['description'], filename)
        url = doc['url']
        if book == 15:
            check(p['reader'].replace('github.com/TapXWorld/ChinaTextbook/blob/',
                                      'raw.githubusercontent.com/TapXWorld/ChinaTextbook/') == url, key)
        elif book in (13, 31, 35, 55, 57, 75):
            check(p['reader'] == url, key)
        else:
            check('contentId=' + url.rsplit('/', 1)[1] in p['reader'], key)
        check(bool(support) == bool(p.get('supporting_note')), key)
        for row, n in zip(p.get('supporting_pages', []), support, strict=True):
            page_check(row, filename, n, n + offset)
        standard, delta = ('2017.pdf', 3) if book < 26 else ('2022.pdf', 7)
        doc = files[standard]
        used.add(standard)
        check(p['source_reference'] == doc['url'] + f'#page={original[0] + delta}'
              and p['original_standard_sha256'] == doc['sha256']
              and p['original_standard_pages'] == original and p['standard_pages'] == revised, key)
        proof = [{'printed': revised[0], 'reference': p['standard_reference'],
                  'sha256': p['standard_sha256']}, *p.get('standard_supporting_pages', [])]
        for row, number in zip(proof, revised, strict=True):
            image = images[row['reference']]
            used.add(image['file'])
            check(image['sha256'] == row['sha256'] and row['printed'] == number
                  and f'印刷第{number}页' in image['description'], key)
        if key in PRIOR:
            prior = p['prior_evidence']
            file, grade, page, leaf, basic, transfer = PRIOR[key]
            page_check(prior, file, page, leaf)
            check(prior['chapter'] and prior['grade'] == grade == main
                  and prior['name'] + prior['volume'] in files[file]['description'], key)
            check(prior['registration_reference'] == prior['reference']
                  and prior['questions'] == p['standard_questions'] == [key + '.' + basic, key + '.' + transfer]
                  and set(prior['questions']).isdisjoint(p['questions']), key)

    # The directory is not evidence for practice. Keep the original placements intact.
    register = files['record.pdf']
    records = {(p['topic'], p['name'], p['volume']) for p in science}
    for p, (book, printed) in zip(read('deferred'), DEFERRED_SCIENCE, strict=True):
        e = p['edition']
        key = p['topic']
        record = (key, e['name'], e['volume'])
        check(record not in records and p['reason'] and p['standard_status'] and
              not e.get('diagnostic_questions') and not p.get('questions'), key)
        records.add(record)
        filename = f'book{book}.pdf'
        doc = files[filename]
        check(e['name'] + e['volume'] in doc['description']
              and e.get('grade', p['grade']) == p['grade'] == '一二三四五六'.index(e['volume'][0]) + 1, key)
        if book in (13, 15):
            used.add('record.pdf')
            check(p['directory_sha256'] == register['sha256']
                  and e['reference'] == register['url'] + ('#page=34' if book == 13 else '#page=35'), key)
        else:
            check('directory_sha256' not in p and doc['url'].rsplit('/', 1)[1] in e['reference'], key)
        for row, n in zip(p['checked'], printed, strict=True):
            page_check(row, filename, n, n + SCIENCE_OFFSETS[book])
    check(used == set(files), 'unused science sources')


def science_check(science, volumes):
    topics = Counter(p['topic'] for p in science)
    check(len(science) == 28 and len(topics) == 26 and len({p['section'] for p in science}) == 25
          and topics['science.compare-organic-material-uses-and-life-cycle-evidence'] == 3
          and len({(p['topic'], p['name'], p['volume']) for p in science}) == 28
          and len({qid for p in science for qid in p['questions']}) == 56, 'science topics')
    check({p['topic'] for p in science if 'prior_evidence' in p} == set(PRIOR), 'prior evidence')
    for p, change, spec in zip(science, read('changes'), SCIENCE, strict=True):
        book, main, printed, _, revised, _ = spec
        old, current, key = change['previous'], change['current'], change['topic']
        grade = '一二三四五六七八九'.index(p['volume'].removeprefix('科学')[0]) + 1
        check(p['topic'] == key and p['subject'] == '科学' and p['pack'] == 'science'
              and p['material_kind'] == '学生教材' and p['format'] == 'PDF'
              and p['topic_grade'] == main and p['grade'] == grade
              and p['band'] == ('初中' if grade > 6 else '小学'), key)
        check(p['grade_note'] and p['classroom_observation'] and p['standard_check'] and p['observation']
              and p['location'] == f"印刷第{printed}页（PDF文件第{p['leaf']}页）。" + p['observation']
              and f' · 印刷第{printed}页 · ' in p['chapter'], key)
        check(p['same'].startswith('science.') and not p['cross'].startswith('science.')
              and p['new_same'] and p['new_cross'], key)
        check(change['action'] == 'append' and (old is None) == (book < 31), key)
        if old is not None:
            check(not old.get('diagnostic_questions') and old['name'] == current['name']
                  and old['volume'] == current['volume'] and old['location'] != current['location']
                  and old['reference'], key)
        check(all(current[k] == p[k] for k in PLACEMENT + ('band', 'grade'))
              and current['diagnostic_questions'] == p['questions']
              == [f'{key}.r708-p{printed}-{kind}' for kind in ('basic', 'transfer')], key)
        stage = '一二三四'[min((main - 1) // 2, 3)]
        check(p['standard'] == 'moe-science-2025'
              and p['section'].startswith(f"第{stage}学段 · 印刷第{'–'.join(map(str, revised))}页 · ")
              and all(change[k] == p[k] for k in ('section', 'standard_action', 'standard_questions')), key)
        if min((main + 1) // 2, 4) == min((grade + 1) // 2, 4):
            check(p['standard_action'] == 'register' and p['standard_questions'] == p['questions'], key)
        else:
            check(key in PRIOR and p['standard_action'] == 'retain' and grade == 3, key)
    check(len(volumes) == len(SCIENCE_TOTALS) == 18
          and {(p['name'], p['volume']) for p in science} == set(SCIENCE_TOTALS)
          == {(v['edition'], v['volume']) for v in volumes}, 'science volumes')
    deferred = read('deferred')
    for v in volumes:
        key = v['edition'], v['volume']
        total, references = SCIENCE_TOTALS[key]
        missing = [p['topic'] for p in deferred if (p['edition']['name'], p['edition']['volume']) == key]
        check(v['subject'] == '科学' and v['registered_topics'] == total
              and v['observation_only'] == 0 and v['with_page_reference'] == references
              and v['with_page_anchored_practice'] == total - len(missing)
              and sorted(v['missing_practice_topic_ids']) == sorted(missing), key)


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, science = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == 'c3ea87bec2f062c9855ddf513962a43f8cdad257'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9115, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 40, '英语': 34, '科学': 28}
          and state['new_review_tasks'] == 106 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 74 and state['new_questions'] == 148 and
          state['new_same_subject_links'] == 74 and state['new_cross_subject_links'] == 90
          and state['supplement'] == {'questions': 56, 'same_subject_links': 28,
                                      'cross_subject_links': 28}, 'new counts')
    check(state['grade_1_9_topics'] == 9115 and state['grade_1_9_questions'] == 22391
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 16}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [26948, 154388, 54328] and
          state['all_subjects'] == {'topics': 43021, 'questions': 191247, 'links': 79650}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 9033,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 7014, '2': 2101, '3': 0}
          and state['review_tasks'] == {'math': 1356, 'english': 614}, 'review inventory')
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
    print('R708 OK: 102 pairs, 204 questions, 106 activities, 28 science pairs including one with prior evidence')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
