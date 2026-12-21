"""Verify R709 classroom links, paired questions, source boundaries and grade routes."""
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
                 'english.md', 'english-sources.json', 'english-original.json', 'partial-products.json', 'arts.md',
                 'arts-sources.json', 'arts-alternate.json', 'others.json', 'deferred.json',
                 'pending.json', 'changes.json', 'review.json', 'audit.json', 'related.json',
                 'corrections.json'):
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
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 224, 'new questions')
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
    index = route_index(routes, 9181)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2339, ('数学', 2): 1754, ('英语', 1): 4773, ('英语', 2): 315}, 'route lengths')
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '3', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '3', key, p['title']] and
              index[key][5] == p['section'], key)
        if key == 'math.partial-products-two-digit-place-value':
            check(index[key][6:8] == [key + '.q1', key + '.q2'], key)
        else:
            check(index[key][6:8] == p['questions'], key)
    if previous:
        old = route_index(previous, 9115)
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
        check(rerouted == {'英语': 11, '数学': 15} and new_neighbours == {'英语': 15, '数学': 10},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 16}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R708. A same-subject neighbour may change in R709.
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
                        check(grade == 3 and (q, a) == questions[q[0]], q[0])
                if grade == 3:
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1408, '英语': 660},
          'subject task counts')
    check(len(all_ids) == 22523 and paired.keys() == index.keys() and len(teacher) == 2068, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 9099, '预备级课堂观察': 82}, 'worksheet evidence')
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
        if key == 'math.partial-products-two-digit-place-value':
            # The route, the grade worksheet and Beijing p. 4 use three different pairs.
            record = read('partial-products')
            page = read('placement-check')[0]
            check(record['edition'] == page['edition'] and page['topic'] == key
                  and record['edition']['diagnostic_questions'] == p['questions'], key)
            check(paired[key][6:8] == ['沪教版（五四学制，2022课标）', '三年级上册']
                  and paired[key][13:] == [key + '.r384-ma-p15-' + kind for kind in ('basic', 'transfer')], key)
            for q, qid, transfer in zip(record['questions'], p['questions'], (False, True), strict=True):
                check(qid == q['id'] and qid not in all_ids and q['topic'] == key
                      and q['transfer'] is transfer and q['prompt'] and q['feedback']
                      and len(set(q['options'])) == len(q['options']) == 3
                      and q['correct'] == (0 if transfer else 2), qid)
            continue
        for q in p['questions']:
            check((q, key, p['name'], p['volume'], p['reference']) in books
                  and question_topic[q] == key, q)


SOURCE_LISTS = {'math': 107, 'english': 60, 'arts': 8}
BOOKS = {
    '数学': ('北京版（2022课标）', '18d9a56e-8dfe-4770-b058-2350d303a20b', 6),
    '英语': ('北京版小学英语（2022课标）', '5b9deb85-4480-4103-8ed8-8b013847d95a', 7),
}
# The second printing's catalog ID and slide asset ID differ.
ENGLISH_SLIDES = 'b41825c8-e0b0-4965-825f-40d43b42e365'
ENGLISH_FIRST = '5bd0a1a5-4465-48f7-ac81-825b4b941eea'
# Digest of the sorted URL-to-SHA-256 map, independent of JSON/ZIP formatting.
SOURCE_MAP = '3f4da79298337f7490cc793a046eda82003a81de6fff15b63a585b2f2532ea6d'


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
    check(len(set(by_url.values())) == len(by_url) == 175, 'source lists')
    arts_sources(arts)
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}

    def check_clause(subject, section, printed):
        if subject == '数学':
            check(section.startswith('第二学段 · ') and
                  section.endswith('印刷第' + '–'.join(map(str, printed)) + '页'), section)
            return
        level, table, area, item = section.split()
        page = {'表5': {'人与自我': 14, '人与自然': 15}.get(area), '表8': 18, '表9': 19,
                '表10': 20, '表11': 21, '表12': 22, '表13': 23, '表14': 24,
                '表15': 26 if area == '表达性技能' and item in ('9', '12') else 25,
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
    audit = read('audit')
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
    check(not read('related'), 'additional reference pages')
    for p in new + reviewed + audit:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == len(by_url) == 207, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        with ZipFile(Path(directory) / next(f['sha256'] for f in read('arts-sources') if f['file'] == 'moe.zip')) as archive:
            member, = [f for f in archive.namelist() if f.rsplit('/', 1)[-1].startswith('13.')
                       and f.lower().endswith('.pdf')]
            with archive.open(member) as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == ARTS_DIGEST, member)
        print(f'{len(keys)} source files OK')


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '三年级下册'): 36, ('英语', '三年级下册'): 30}, 'Grade 3 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 98, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}3-{group}{n:02d}' for prefix, count in [('MA', 36), ('EN', 30)]
        for group, size in [('D', count), ('F', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        check(f"第{p['printed']}页" in p['location'].replace(' ', ''), p['topic'])
        check(p['grade'] == p['topic_grade'] == 3 and p['band'] == '小学'
              and p['route_questions'] == p['questions'] and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA3-' if p['subject'] == '数学' else 'EN3-'), p['topic'])

    def check_book(p, edition, first=False):
        name, book, offset = BOOKS[p['subject']]
        slides = book if p['subject'] == '数学' else ENGLISH_SLIDES
        if first:
            book = slides = ENGLISH_FIRST
        location = edition['location'].replace(' ', '')
        check(edition['name'] == p['name'] == name and edition['volume'] == p['volume']
              and edition['grade'] == p['grade'] and edition['band'] == '小学'
              and 'contentId=' + book in edition['reader'] and edition['reference'] == p['reference']
              and '/assets/' + slides + '.t/' in p['reference'] and p['leaf'] == p['printed'] + offset
              and location.startswith(f"印刷第{p['printed']}页")
              and f"国家平台第{p['leaf']}图" in location, p['topic'])

    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == len({row['section'] for row in evidence}) == 21 and
          len(clauses) == sum(len(p['activities']) for p in evidence) == 36, 'math evidence')
    math = sorted((p for p in new if p['subject'] == '数学'), key=lambda p: p['activity'])
    check({p['unit'] for p in math} == {
        '一 多位数乘两位数', '二 线段、射线和直线', '三 周长与面积', '四 分数的初步认识',
        '五 数量关系的应用（一）', '六 长方形和正方形', '七 数学百花园', '八 总复习',
        '曹冲称象的故事', '年、月、日的秘密'}, 'math units and activities')
    check([p['printed'] for p in math] == [2, 3, 5, 9, 14, 15, 16, 18, 19, 20, 25, 28, 31, 32,
          34, 41, 43, 44, 46, 51, 53, 54, 57, 61, 64, 67, 71, 73, 74, 79, 85, 88, 90, 95, 97, 98],
          'math pages')
    english = sorted((p for p in new if p['subject'] == '英语'), key=lambda p: p['activity'])
    check(len({p['section'] for p in english}) == 23 and Counter(p['unit'] for p in english) ==
          {f'Unit {i}': n for i, n in enumerate((4, 5, 5, 2, 4, 4, 4, 2), 1)}, 'English units')
    check([p['printed'] for p in english] == [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26,
          28, 30, 32, 35, 38, 42, 44, 46, 48, 52, 54, 56, 58, 60, 64, 66, 70, 72], 'English pages')
    lessons = iter(n for n in range(2, 29) if n not in (16, 20, 25, 27))
    for p in english:
        page = p['printed']
        label = 'Letters and Sounds' if page in (10, 20, 30, 46, 56, 66) else (
            'Culture Corner' if page == 72 else f'Lesson {next(lessons)}')
        check(p['chapter'].split(' · ')[:2] == [p['unit'], label], p['topic'])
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
    check(len(audit) == len(by_ref) == len({p['sha256'] for p in audit}) == 26
          and len({p['topic'] for p in audit}) == 25, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '三年级下册'): 11, ('英语', '三年级下册'): 15}, 'edition review')
    multiplication = 'math.partial-products-two-digit-place-value'
    position = 'english.answer-where-with-in-or-on'
    for p in audit:
        key = p['topic']
        pair, = p['pair_evidence']
        suffixes = ('.r657.basic', '.r657.transfer') if key in (multiplication, position) else ('.q1', '.q2')
        check(p['grade'] == 3 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['questions'] == [key + s for s in suffixes], key)
        if key == multiplication:
            # Page 4 uses R657 questions. The grade route uses the ordinary q1 and q2 instead.
            check(p['printed'] == 4 and p['section'] == '第二学段 · 数与代数 · 内容要求 1. 数与运算（1） · 印刷第20–21页'
                  and pair['section'] == '第二学段 · 数与代数 · 数与运算学业要求 · 用分步计算处理多位数乘除法 · 印刷第22页'
                  and pair['printed_pages'] == [22], key)
        else:
            check(p['section'] == pair['section'], key)
    placements = read('placement-check')
    check(len(placements) == 11 and {p['printed'] for p in placements} ==
          {4, 8, 17, 24, 35, 50, 56, 80, 87, 91, 99}, 'original math pages')
    for p in placements:
        edition = p['edition']
        original = by_ref[edition['reference']]
        check_book(original, edition)
        pair, = original['pair_evidence']
        check(original['subject'] == '数学' and all(p[k] == original[k] for k in ('topic', 'printed', 'leaf', 'sha256'))
              and (p['printed'] == 4) == (p['topic'] == multiplication)
              and edition['diagnostic_questions'] == original['questions'] and p['excerpt']
              and p['section'] == pair['section'] and p['standard_reference'] == pair['reference']
              and p['standard_pages'] == pair['printed_pages'] and len(p['checks']) == 2
              and all(p['checks']) and p['decision'] and p['observation'], p['topic'])
    old = read('english-original')
    check(len(old) == 15 and {p['reference'] for p in old} ==
          {p['reference'] for p in audit if p['subject'] == '英语'}, 'original English pages')
    old_labels = {9: 4, 15: 6, 19: 8, 29: 12, 34: 14, 36: None, 40: 16,
                  43: 17, 50: 20, 53: 21, 62: 25, 65: 26, 69: 27}
    check(Counter(by_ref[p['reference']]['printed'] for p in old) == Counter([3, 3, *old_labels]),
          'English editions')
    for edition in old:
        p = by_ref[edition['reference']]
        page, key = p['printed'], p['topic']
        first = ENGLISH_FIRST in p['reference']
        check_book(p, edition, first)
        check(p['questions'] == edition['diagnostic_questions'] and (page == 3) == (key == position), key)
        if page == 3:
            label = 'Play and ask' if first else 'Play and talk'
            check(p['section'] == '一级 表11 语法知识 3' and edition['unit'] == 'Unit 1 · ' + label, key)
        else:
            label = 'Revision I' if page == 36 else 'Lesson ' + str(old_labels[page])
            check(not first, key)
        check(edition['chapter'].split(' · ')[1] == label, key)

    index = {p['topic']: p for p in reviewed}
    check(len(index) == len(reviewed) == 32 and Counter((p['subject'], p['volume']) for p in reviewed)
          == {('数学', '三年级上册'): 7, ('数学', '三年级下册'): 9,
              ('英语', '三年级上册'): 4, ('英语', '三年级下册'): 12}, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(p['activity'][3:5] == '-F' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
    repairs = read('corrections')
    check(len(repairs) == len({p['topic'] for p in repairs}) == 9 and
          Counter(index[p['topic']]['subject'] for p in repairs) == {'数学': 5, '英语': 4}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


# PDF number, platform resource ID and original registered count by volume.
ARTS_BOOKS = {
    0: ('必修1 艺术与生活', '4e21b2d8-cc35-4de7-af0b-53502faa3822', 12),
    7: ('必修2 艺术与文化（上册）', '5742ea7f-e8ed-49cd-839b-2b3a8729edb8', 12),
    1: ('必修2 艺术与文化（下册）', 'f7877bf3-ea03-4073-8fc5-ea742d313601', 12),
    2: ('必修3 艺术与科学', '784622ef-0812-48e0-aa77-e0c701336161', 12),
    8: ('选择性必修1 美术创意实践', 'df329f52-46b8-48ee-95be-c5082d309fd3', 15),
    4: ('选择性必修3 舞蹈创编与表演', '544decfb-d40c-4209-b422-c5dc7223f453', 16),
    5: ('选择性必修4 戏剧创编与表演', '42d82533-4100-4dcd-ac38-b896db0d12d7', 16),
}
# Grade, lesson start, actual exercise page and verified curriculum clause.
ARTS_ROWS = [
    (0, 10, 4, 6, '1.1', 'art-origin-observation-and-use'),
    (0, 10, 56, 59, '1.2', 'build-seasonal-contrast-around-a-returning-motif'),
    (0, 10, 82, 83, '1.5', 'make-graphic-hierarchy-survive-a-change-of-viewing-distance'),
    (0, 10, 20, 22, '1.1', 'match-art-form-to-how-a-work-is-encountered'),
    (0, 10, 98, 100, '1.5', 'revise-installation-at-a-shared-site'),
    (0, 10, 12, 14, '1.1', 'translate-a-scene-across-media'),
    (7, 11, 90, 93, '7.2', 'choose-representative-lived-detail-for-a-play'),
    (7, 10, 4, 6, '2.1', 'compare-gesture-of-ink-and-musical-line'),
    (7, 10, 20, 23, '2.4', 'map-garden-path-lines-to-sequential-views'),
    (7, 10, 30, 32, '2.3', 'motif-meaning-by-placement-and-user'),
    (7, 10, 12, 14, '2.1', 'represent-continuity-through-transitions-of-sound-and-movement'),
    (7, 10, 72, 74, '2.2', 'shape-emotional-pace-without-changing-every-variable'),
    (7, 10, 56, 58, '2.2', 'transfer-accent-pattern-without-copying-the-sound'),
    (1, 11, 72, 74, '3.4', 'adapt-a-traditional-form-for-todays-setting'),
    (1, 11, 20, 25, '3.4', 'exhibit-object-record-versus-reconstruction'),
    (1, 11, 98, 101, '3.4', 'keep-composited-effects-consistent-with-film-space'),
    (1, 10, 46, 48, '2.4', 'test-how-landscape-selection-expresses-a-view'),
    (2, 10, 12, 14, '3.5', 'compose-a-science-visual-with-observed-and-imagined-layers'),
    (2, 11, 100, 102, '3.5', 'make-a-speculative-technology-choice-visible-in-a-story'),
    (2, 11, 84, 87, '3.2', 'vary-initial-conditions-in-rule-based-visual-art'),
    (8, 11, 100, 103, '4.2', 'adapt-decorative-spacing-to-a-curved-container'),
    (8, 11, 68, 71, '4.3', 'check-reversed-print-and-positive-areas'),
    (8, 11, 82, 83, '4.1', 'compare-built-form-with-adjacent-place-evidence'),
    (8, 11, 18, 20, '4.3', 'compare-ink-density-against-the-open-part-of-a-landscape'),
    (8, 11, 12, 15, '4.3', 'layer-ink-texture-to-describe-terrain'),
    (8, 11, 36, 36, '4.1', 'observe-and-paint-time-specific-light'),
    (8, 11, 44, 47, '4.2', 'portrait-emphasis-with-observed-proportion'),
    (8, 11, 94, 96, '4.3', 'preserve-identifying-structure-in-a-reduced-sculpture'),
    (8, 11, 88, 91, '4.3', 'prototype-simplification-with-use-tests'),
    (8, 11, 62, 64, '4.2', 'shape-calligraphic-line-through-spacing-and-character-weight'),
    (4, 11, 60, 65, '6.4', 'align-dance-and-projection-with-a-rehearsable-trigger'),
    (4, 11, 16, 18, '6.1', 'check-a-local-dance-step-against-rhythm-and-source'),
    (4, 11, 54, 55, '6.3', 'compare-tradition-in-a-ballets-music-gesture-and-stage-image'),
    (4, 11, 6, 11, '6.1', 'expand-an-observed-work-rhythm-into-group-dance'),
    (4, 11, 30, 34, '6.1', 'make-a-stage-composition-develop-its-cultural-theme'),
    (4, 11, 24, 26, '6.2', 'read-and-adjust-partner-cues-in-social-dance'),
    (4, 11, 42, 45, '6.1', 'test-alternative-motion-paths-from-one-painted-pose'),
    (4, 11, 36, 39, '6.3', 'test-classical-dance-expression-through-gaze-and-weight'),
    (5, 11, 80, 82, '7.4', 'assign-stage-handoffs-with-an-observable-done-condition'),
    (5, 11, 34, 37, '7.3', 'change-a-stage-tactic-when-an-obstacle-changes'),
    (5, 11, 8, 10, '7.3', 'establish-the-onstage-situation-before-the-first-line'),
    (5, 11, 52, 54, '7.1', 'infer-a-play-theme-from-recurring-actions-and-the-ending'),
    (5, 11, 40, 43, '7.1', 'make-a-dramatic-conflict-intensify-when-options-close'),
    (5, 11, 46, 49, '7.1', 'mark-a-causal-turn-in-nonlinear-staging'),
    (5, 11, 64, 66, '7.3', 'shape-xiqu-spoken-phrases-with-stage-purpose'),
    (5, 11, 92, 94, '7.4', 'test-a-scenography-cue-for-a-shift-in-point-of-view'),
]
ARTS_DEFERRED = [
    (0, 10, 30, [32, 34, 35], 'renaissance-viewer-and-perspective'),
    (7, 10, 46, [47, 48, 50, 51], 'distinguish-symbolic-layout-and-local-practical-needs'),
    (7, 10, 82, [83, 84, 85, 86], 'xiqu-coordinate-performed-time-and-space'),
    (1, 11, 56, [58, 59, 61], 'match-sculptural-surface-to-a-selected-form'),
    (8, 11, 50, [50, 51, 52, 53, 54], 'check-a-foreshortened-gesture-against-a-model'),
    (5, 11, 60, [60, 61, 62], 'align-a-character-entrance-with-the-xiqu-accompaniment'),
    (5, 11, 74, [75, 76, 77], 'read-rhythm-and-pose-in-stylized-xiqu-performance'),
]
ARTS_MODULES = {
    1: '必修模块 1 艺术与生活', 2: '必修模块 2 艺术与文化', 3: '必修模块 3 艺术与科学',
    4: '选择性必修模块 4 美术创意实践', 6: '选择性必修模块 6 舞蹈创编与表演',
    7: '选择性必修模块 7 戏剧创编与表演',
}
ARTS_PAGES = {
    '1.1': [11], '1.2': [11, 12], '1.5': [12],
    '2.1': [14], '2.2': [14], '2.3': [14], '2.4': [14],
    '3.2': [17], '3.4': [17], '3.5': [17],
    '4.1': [20], '4.2': [20], '4.3': [20],
    '6.1': [24], '6.2': [25], '6.3': [25], '6.4': [25],
    '7.1': [27], '7.2': [27], '7.3': [27], '7.4': [27],
}
ARTS_MEMBER = '13.普通高中艺术课程标准（2017年版2020年修订）.pdf'
ARTS_DIGEST = 'fbdaf07e7ca27e87f5bb7465a31df014c1f4fb811131cd142793ba1fa0b05c23'


def arts_sources(arts):
    sources = read('arts-sources')
    files = {s['file']: s for s in sources}
    check(len(files) == len(sources) == 8 and not read('arts-alternate'), 'arts source list')
    archive = files['moe.zip']
    check(archive['url'] == 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/W020200603315372317586.zip'
          and archive['sha256'] == '30204dfd2357c6d6f3bd66e55538f1fbb62a952459aff9c0293e3e2d608d004f'
          and archive['archive_member'] == ARTS_MEMBER and archive['member_sha256'] == ARTS_DIGEST,
          'senior arts curriculum archive')

    def page_check(row, book, page):
        doc = files[f'b{book}.pdf']
        check((row['printed'], row['leaf']) == (page, page + 5)
              and row['reference'] == doc['url'] + f'#page={page + 5}'
              and row['sha256'] == doc['sha256'], f'arts book {book} page {page}')

    def start_check(e, book, first, key):
        volume, resource, _ = ARTS_BOOKS[book]
        doc = files[f'b{book}.pdf']
        check(e['name'] == '沪教版高中艺术' and e['volume'] == volume
              and e['name'] + volume in doc['description'] and e['band'] == '高中'
              and e['grade_range'] == [10, 12] and not e.get('grade') and not e.get('diagnostic_questions')
              and e['unit'] and e['chapter'] and f'印刷第{first}页起' in e['location'].replace(' ', '')
              and e['reference'] == doc['url'] + f'#page={first + 5}'
              and e['reader'] == 'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document'
              f'&contentId={resource}&catalogType=tchMaterial&subCatalog=dzjc', key)

    for p, change, spec in zip(arts, read('changes'), ARTS_ROWS, strict=True):
        book, _, first, page, clause, suffix = spec
        key = 'arts.senior-' + suffix
        start_check(change['previous'], book, first, key)
        page_check(p, book, page)
        check(p['topic'] == key and p['slide'] == p['leaf'] and p['book'] == ARTS_BOOKS[book][1]
              and p['reader'] == change['previous']['reader'], key)
        support = [13] if book == 7 and page == 6 else []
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
    check(len(arts) == len({p['topic'] for p in arts}) == 46
          and len({p['section'] for p in arts}) == len(ARTS_PAGES) == 21
          and len({q for p in arts for q in p['questions']}) == 92
          and Counter(p['grade'] for p in arts) == {10: 14, 11: 32}, 'arts counts')
    for p, c, spec in zip(arts, read('changes'), ARTS_ROWS, strict=True):
        book, grade, _, printed, clause, suffix = spec
        key = 'arts.senior-' + suffix
        old, entry = c['previous'], c['current']
        check(p['topic'] == c['topic'] == key and p['pack'] == 'arts-senior' and p['subject'] == '艺术'
              and p['name'] == '沪教版高中艺术' and p['volume'] == ARTS_BOOKS[book][0]
              and p['material_kind'] == '普通高中艺术学生用书（公开PDF影印本）' and p['format'] == 'PDF'
              and p['grade'] == p['topic_grade'] == grade and p['grade_range'] == [grade, 12]
              and p['band'] == '高中' and not entry.get('grade'), key)
        check(p['grade_note'] and p['classroom_observation'] and p['observation']
              and p['standard_check'] == p['standard_status'] and '2020年修订' in p['standard_status']
              and p['location'] == f"印刷第{printed}页（PDF文件第{printed + 5}页）。" + p['observation']
              and p['chapter'].startswith(old['chapter'] + f' · 印刷第{printed}页 · '), key)
        if (book, clause) in ((7, '7.2'), (1, '3.4')):
            check('必修艺术与文化' in p['standard_status'] or '必修教材' in p['standard_status'], key)
        check(p['same'].startswith('arts.') and not p['cross'].startswith('arts.')
              and p['new_same'] and p['new_cross'] and p['same'] != key, key)
        check(c['action'] == 'append' and old['grade_range'] == [10, 12]
              and all(old[k] == entry[k] for k in ('name', 'volume', 'unit', 'reader', 'band'))
              and all(entry[k] == p[k] for k in PLACEMENT + ('band', 'grade_range'))
              and all(c[k] == p[k] for k in ('standard_action', 'section', 'standard_questions'))
              and p['standard_action'] == 'register' and p['questions'] == p['standard_questions']
              == entry['diagnostic_questions']
              == [f'{key}.r709-p{printed}-{kind}' for kind in ('basic', 'transfer')], key)
    totals = {title: total for title, _, total in ARTS_BOOKS.values()}
    deferred = read('deferred')
    check(len(volumes) == len(totals) == 7 and len(deferred) == 7
          and {v['volume'] for v in volumes} == set(totals) == {p['volume'] for p in arts}, 'arts volumes')
    for v in volumes:
        name = v['volume']
        missing = sorted(p['topic'] for p in deferred if p['edition']['volume'] == name)
        check(v['subject'] == '艺术' and v['edition'] == '沪教版高中艺术' and v['observation_only'] == 0
              and v['with_page_reference'] == v['registered_topics'] == totals[name]
              and v['with_page_anchored_practice'] == totals[name] - len(missing)
              and sorted(v['missing_practice_topic_ids']) == missing, name)


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, arts = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == '3a92e4a2ddccde2f36e12be48273e116074a7495'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9181, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 36, '英语': 30, '艺术': 46}
          and state['new_review_tasks'] == 98 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 66 and state['new_questions'] == 132 and
          state['new_same_subject_links'] == 66 and state['new_cross_subject_links'] == 82
          and state['supplement'] == {'questions': 92, 'same_subject_links': 46,
                                      'cross_subject_links': 46}, 'new counts')
    check(state['grade_1_9_topics'] == 9181 and state['grade_1_9_questions'] == 22523
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 16}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [27014, 154520, 54476] and
          state['all_subjects'] == {'topics': 43087, 'questions': 191471, 'links': 79890}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 9099,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 7112, '2': 2069, '3': 0}
          and state['review_tasks'] == {'math': 1408, 'english': 660}, 'review inventory')
    textbook_check(new, reviewed)
    arts_check(arts, state['arts_volumes'])
    source_check(sources, new, reviewed, arts)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + arts)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R709 OK: 112 pairs, 224 questions, 98 activities, 46 arts pairs in seven volumes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
