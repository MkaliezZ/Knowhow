"""Verify R713 classroom links, paired questions, source boundaries and grade routes."""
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
                 'english.md', 'english-sources.json', 'english-original.json', 'science.md',
                 'science-original.json', 'science-sources.json', 'others.json', 'deferred.json',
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
        check(r[32:] == [], key)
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
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 174, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 148, 'activity count')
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
        check(b[10:14] == [p['section'], *p['questions'], p['same']] and all(b[:18] + b[19:]), code)
        check(bool(b[18]) == (code != 'MA9-G25'), code)
        check(b[16:23] == [p['name'], p['volume'], str(p['printed']), p['reference'],
                         p['observation'], str(p['standard_start']), p['standard_reference']], code)
        check(b[23:] == [p['route_section'], *p['route_questions']], code)
        result[code] = (a, b)
    check(not index and len({a[4] for a, b in result.values()}) == 148, 'missing or repeated activities')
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
    index = route_index(routes, 9483)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2577, ('数学', 2): 1674, ('英语', 1): 4997, ('英语', 2): 235}, 'route lengths')
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '9', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '9', key, p['title']] and
              index[key][5] == p['section'], key)
        check(index[key][6:8] == p['questions'], key)
    if previous:
        old = route_index(previous, 9399)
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
        check(rerouted == {'数学': 26} and new_neighbours == {'数学': 6, '英语': 14},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 32, '英语': 32}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R712. A same-subject neighbour may change in R713.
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
                        check(grade == 9 and (q, a) == questions[q[0]], q[0])
                if grade == 9:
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1646, '英语': 884},
          'subject task counts')
    check(len(all_ids) == 23127 and paired.keys() == index.keys() and len(teacher) == 2530, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 9401, '预备级课堂观察': 82}, 'worksheet evidence')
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
            check((q, key, p['name'], p['volume'], p['reference']) in books
                  and question_topic[q] == key, q)


def science_check(others):
    """Check teacher readings, their original placements and the 60 remaining science gaps."""
    from collections import Counter
    import hashlib
    import json

    def snapshot(records):
        lines = sorted(json.dumps(item, sort_keys=True, separators=(',', ':'), ensure_ascii=False)
                       for item in records)
        return hashlib.sha256('\n'.join(lines).encode()).hexdigest()

    manifest = read('science-sources')
    check(len(manifest) == 12 and snapshot(manifest) ==
          'e18eb5f93667f96def68b67c2725f8b20340fce38938ae35321fdeb77f74fa7e',
          'science materials, curriculum and source hashes')
    docs = {entry['file']: entry for entry in manifest}
    original = read('science-original')
    check(len(original) == 3 and snapshot(original) ==
          '369b50ab5bff7a2e8a48c7a8b0e1088bbf92c2550b7f03acf6d60b124ee539a2',
          'science original references and questions')
    before = {item['topic']: item for item in original}
    changes = read('changes')
    updates = {item['topic']: item for item in changes}
    check(len(changes) == len(others) == 3 and updates.keys() == before.keys() ==
          {p['topic'] for p in others}, 'science supplement')
    questions = {q['id'] for item in original for q in item['questions']}
    added = {qid for p in others for qid in p['questions']}
    check(len(questions) == 18 and len(added) == 6 and questions.isdisjoint(added)
          and sum(len(item['editions']) for item in original) == 9, 'science prior pairs')

    # Grade, primary file, printed page, secondary leaves, material type and curriculum.
    plan = {
        'science.diagram-flowchart-decision': (
            5, 'algo38.jpg', 37, [36, 37, 39, 40], '跨科教师用书（五年级信息科技教学指南）', 103,
            '工程设计与物化：从设计中的目标、限制、可比较指标提出一个可验证的验收规则',
            'science.prototype-before-after-same-test', 'math.classify-integer-measurements-on-the-boundaries-of-bands'),
        'science.data-zero-missing-record-meaning': (
            5, 'weather.pdf', 8, [1, 7], '教师补充阅读（气象数据论文）', 12, '学段目标：探究实践（2）',
            'science.bib-number-object-record-check', 'it.filter-records-by-field-conditions'),
        'science.pond-clouding-light-ecosystem-cause-check': (
            6, 'turbidity.pdf', 1, [], '教师补充阅读（EPA 水质资料）', 50,
            '生命系统的构成层次：界定栖息环境的组成和需要持续获得的输入',
            'science.leaf-arrangement-light-access', 'math.multiple-bar-chart-legend-group-compare'),
    }
    placement = ('name', 'volume', 'unit', 'chapter', 'grade', 'band', 'reader', 'reference', 'location')
    used = {'2022.pdf'}
    for p in others:
        key = p['topic']
        grade, name, printed, support, kind, page, clause, same, cross = plan[key]
        prior, change = before[key], updates[key]
        prev, now = change['previous'], change['current']
        guide = name.endswith('.jpg')
        leaf = printed + int(guide)
        expected = [f'{key}.r713-reading-{label}' for label in ('basic', 'transfer')]
        check(p['pack'] == 'science' and p['subject'] == '科学' and p['band'] == '小学'
              and 'grade_range' not in p and p['grade'] == p['topic_grade'] == prior['grade'] == grade
              and p['title'] == prior['title'] and p['material_kind'] == kind
              and p['grade_note'] and p['classroom_observation'] and '原创' in p['observation'], key)
        check(change['action'] == 'append' and prev in prior['editions'] and now not in prior['editions']
              and not prev.get('diagnostic_questions') and all(prev[k] == p[k] for k in ('name', 'volume', 'grade'))
              and now == {**{k: p[k] for k in placement}, 'diagnostic_questions': expected}
              and p['chapter'].startswith(prev['chapter'] + f' · 印刷第{printed}页 · '), key)
        check(p['questions'] == p['standard_questions'] == change['standard_questions'] == expected
              and p['new_same'] and p['new_cross'] and (p['same'], p['cross']) == (same, cross), key)
        doc = docs[name]
        used.add(name)
        if guide:
            # The original registration opens the lesson introduction (image 36).
            check(prev['reader'] == p['reader'] and p['unit'] == prev['unit']
                  and prev['reference'] == docs['algo36.jpg']['url'], key)
            cover = docs['algo1.jpg']
            check(p.get('cover') == dict(file='algo1.jpg', printed=None, leaf=1,
                                          reference=cover['url'], sha256=cover['sha256']), key)
            used.add('algo1.jpg')
            label = f'国家平台第{leaf}图'
        else:
            # The two supplemental PDFs originally had neither a reader nor a unit field.
            check('reader' not in prev and 'unit' not in prev and 'cover' not in p
                  and p['unit'] and p['reader'] == doc['url'] and prev['reference'] == p['reference'], key)
            label = f'PDF文件第{leaf}页'
        check(p['book'] == name and p['format'] == ('JPG' if guide else 'PDF')
              and p['leaf'] == p['slide'] == leaf and p['printed'] == printed
              and p['reference'] == doc['url'] + ('' if guide else f'#page={leaf}')
              and p['sha256'] == doc['sha256']
              and p['location'] == f'印刷第{printed}页（{label}）。' + p['observation'], key)
        extra = []
        for number in support:
            file = f'algo{number}.jpg' if guide else name
            aux = docs[file]
            used.add(file)
            extra.append(dict(file=file, leaf=number, printed=number - int(guide),
                              reference=aux['url'] + ('' if guide else f'#page={number}'),
                              sha256=aux['sha256']))
        check(p.get('supporting_pages', []) == extra and bool(p.get('supporting_note')) == bool(extra), key)

        # The current standard is a page image. The original 2022 PDF has seven front-matter pages.
        image = f's{page}.webp'
        used.add(image)
        check(p['standard'] == 'moe-science-2025'
              and p['section'] == change['section'] == f'第三学段 · 印刷第{page}页 · {clause}'
              and p['standard_action'] == change['standard_action'] == 'register'
              and p['standard_pages'] == p['original_standard_pages'] == [page]
              and p['standard_reference'] == docs[image]['url']
              and p['standard_sha256'] == docs[image]['sha256']
              and p['source_reference'] == docs['2022.pdf']['url'] + f'#page={page + 7}'
              and p['original_standard_sha256'] == docs['2022.pdf']['sha256']
              and p['standard_status'] == p['standard_check'] and f'第三学段第{page}页' in p['standard_check']
              and 'prior_evidence' not in p and 'bridge_standard_pages' not in p, key)
    check(used == docs.keys(), 'unused science evidence')

    pending = read('deferred')
    # This digest includes the original placements and reasons. Files behind the
    # deferred evidence are not treated as accepted teaching sources.
    check(len(pending) == 60 and snapshot(pending) ==
          'b18abf2db6c0276ae798252892bfc99748009188ab9238a99e0a1097875dcd47',
          'science unresolved evidence')
    missing = {(r['edition']['name'], r['edition']['volume'], r['topic']) for r in pending}
    check(len(missing) == 60 and len({x[:2] for x in missing}) == 21 and len({x[2] for x in missing}) == 57
          and {x[:2] for x in missing}.isdisjoint((p['name'], p['volume']) for p in others)
          and Counter(r['status'] for r in pending) == {
              'standards_only': 31, 'insufficient_textbook_evidence': 27,
              'no_printed_number': 1, 'data_only': 1}, 'science pending placements')
    for row in pending:
        entry, status = row['edition'], row['status']
        check(row['reason'] and row['standard_status'] and entry['reference']
              and not entry.get('diagnostic_questions'), row['topic'])
        if status == 'insufficient_textbook_evidence':
            offset = 5 if '2022' in entry['name'] else (2 if row['grade'] <= 3 and
                                                       '下册' in entry['volume'] else 3)
            check(row['checked'] and all(x['leaf'] == x['printed'] + offset and
                                         x['reference'].endswith(f"#page={x['leaf']}")
                                         for x in row['checked']), row['topic'])
        else:
            check(all(x['printed'] is None for x in row['checked']), row['topic'])


SOURCE_LISTS = {'math': 179, 'english': 154, 'science': 12}
BOOKS = {
    '数学': ('北京版数学（平台教材）', '71a82bac-0c70-4d53-9e8f-22be536415f0', 9),
    '英语': ('北师大版英语（平台教材）', '4fda3b14-5955-0c46-3bc7-1990ba4d0fc3', 7),
}
# One file may have two CDN addresses. Preserve both the URL map and byte identities.
SOURCE_MAP = '131737668a9fdfa55b19d7ed25f83a0527084e96f073716b2069ba44e2460fd5'
SIDE_PAGES = {
    'EN9-G02': [(131, 142)], 'EN9-G03': [(152, 163)], 'EN9-G16': [(36, 43), (37, 44)],
    'MA9-G10': [(129, 136), (130, 137), (131, 138)], 'MA9-G18': [(45, 52)],
    'MA9-G19': [(99, 106)], 'MA9-G22': [(121, 128)], 'MA9-G25': [(None, 6), (2, 9), (17, 24)],
}


def evidence_digest(records):
    # File order, classroom text, display names and graph neighbours may change.
    rows = [(p.get('activity'), p['topic'], p['questions'], p['name'], p['volume'],
             p['printed'], p['leaf'], p['reference'], p['section']) for p in records]
    return hashlib.sha256(json.dumps(sorted(rows)).encode()).hexdigest()


def source_check(sources, new, reviewed, others):
    lists, by_url = {}, {}

    def register(url, key):
        check(url.startswith('https://') and len(key) == 64
              and all(c in '0123456789abcdef' for c in key), url)
        check(by_url.setdefault(url, key) == key, url)

    for label, count in SOURCE_LISTS.items():
        rows = read(label + '-sources')
        lists[label] = {p['url']: p['sha256'] for p in rows}
        check(len(rows) == len(lists[label]) == count, label)
        for p in rows:
            register(p['url'], p['sha256'])
    check(len(set(by_url.values())) == len(by_url) == 345, 'source lists')
    science_check(others)
    audit = read('audit')
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    for subject, (label, _) in subjects.items():
        prefix = label[0]
        entries = {p['filename']: p for p in read(label + '-sources')}
        matched = {p['leaf']: p for p in new + audit if p['subject'] == subject}
        leaves = set(range(1, 181)) - {3, 5} if label == 'math' else set(range(1, 154))
        check(len(entries) == SOURCE_LISTS[label] and
              set(entries) == {f'{prefix}{i}.jpg' for i in leaves} | {prefix + '.pdf'}, label)
        check(entries[prefix + '.pdf']['url'].endswith('.pdf'), label)
        for i in leaves:
            row = entries[f'{prefix}{i}.jpg']
            url = row['url']
            check('/assets/' + BOOKS[subject][1] + '.t/' in url and url.endswith(f'/{i}.jpg')
                  and row['purpose'], url)
            if i in matched:
                check(url == matched[i]['reference'] and row['sha256'] == matched[i]['sha256'], url)
            if label == 'math':
                check(row['leaf'] == i and row['printed'] == (i - 9 if 10 <= i <= 179 else None)
                      and row['activity'] == matched.get(i, {}).get('activity'), url)
            elif 8 <= i <= 152:
                check(row['purpose'].startswith(f'第 {i - 7} 页 / 图 {i} · '), url)
        toc = range(6, 10) if label == 'math' else range(5, 8)
        check(all('目录' in entries[f'{prefix}{i}.jpg']['purpose'] for i in toc), label)
        if label == 'math':
            pdf = entries['m.pdf']
            check(pdf['printed'] == [57, 66, 67, 68, 69, 70, 77]
                  and pdf['leaf'] == [p + 3 for p in pdf['printed']]
                  and '2022年版课标' in entries['m180.jpg']['purpose'], label)
        else:
            check('九年级上册' in entries['e1.jpg']['purpose'] and '2024 年审核' in entries['e1.jpg']['purpose']
                  and '北京师范大学出版社' in entries['e2.jpg']['purpose']
                  and '2026 年 7 月第 1 版第 1 次印刷' in entries['e3.jpg']['purpose']
                  and '祖孙' in entries['e9.jpg']['purpose'] and 'R680' in entries['e10.jpg']['purpose']
                  and 'Topic Talk' in entries['e120.jpg']['purpose']
                  and '2022 年版课标' in entries['e153.jpg']['purpose'], 'English edition')

    def check_clause(subject, section, printed, reference):
        label = subjects[subject][0]
        uri, _, page = reference.partition('#page=')
        check(uri.endswith('.pdf') and uri in lists[label] and printed and page == str(printed[0] + 3),
              reference)
        if subject == '数学':
            check(section.startswith('第四学段 · ') and
                  section.endswith('印刷第' + '–'.join(map(str, printed)) + '页'), section)
        elif section.startswith('附录'):
            check(section == '附录 4 第 141 页 · 三（七）2 状语从句' and printed == [141], section)
        elif section.startswith('三级 九年级 表19 '):
            area, item = section.split()[-2:]
            check(area in ('理解性技能', '表达性技能') and item.isdigit()
                  and printed == [31 if area == '表达性技能' and int(item) >= 9 else 30], section)
        else:
            words = section.split()
            mapping = {'表1': 7, '表2': 9, '表7': 16, '表8': 18, '表9': 19, '表10': 20, '表11': 21,
                       '表12': 22, '表13': 23, '表14': 24, '表20': 33}
            check(len(words) >= 3 and words[0] in ('三级', '三级+') and words[1] in mapping
                  and printed == [mapping[words[1]]], section)

    for p in new + reviewed + read('placement-check'):
        subject = p.get('subject', '数学')
        label, standard = subjects[subject]
        printed = p['standard_pages']
        check_clause(subject, p['section'], printed, p['standard_reference'])
        check(p['standard'] == standard and ('edition' in p or p['standard_start'] == printed[0])
              and lists[label][p['standard_reference'].partition('#')[0]] == p['standard_sha256'], p['topic'])
    for p in audit:
        check(len(p['pair_evidence']) == 1, p['topic'])
        pair = p['pair_evidence'][0]
        check_clause(p['subject'], pair['section'], pair['printed_pages'], pair['reference'])
        check(pair['questions'] == p['questions'] and pair['section'] == p['section']
              and pair['standard'] == subjects[p['subject']][1], p['topic'])

    related = read('related')
    tasks = {p['activity']: p for p in reviewed}
    check(Counter((p['activity'], p['printed'], p['leaf']) for p in related) ==
          Counter((code, page, leaf) for code, links in SIDE_PAGES.items() for page, leaf in links),
          'related evidence')
    for p in related:
        base = tasks[p['activity']]['reference'].rsplit('/', 1)[0]
        check(p['reference'] == base + f"/{p['leaf']}.jpg", p['activity'])
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg"), p['reference'])
        register(p['reference'], p['sha256'])
    check(len({p['reference'] for p in new + audit}) == 98 and
          len({p['reference'] for p in reviewed}) == 63, 'textbook image counts')
    keys = set(by_url.values())
    check(len(keys) == 419 and len(by_url) == 420, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if sources:
        for key in sorted(keys):
            with (Path(sources) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def textbook_check(new, reviewed):
    audit = read('audit')
    for rows, numbers, fingerprint in (
        (new, (43, 41), '6d8e69fa34e2149f0a8be132d75cb192478b754fb3c434a8f13384527e1b7b1c'),
        (audit, (13, 1), '7460afc17068050044524a1024f8c0372060a4287689024d25cd729a6198728b'),
        (reviewed, (32, 32), '910fb3f5791415e62f84f5488f1d6eece3cab10aced2da408fac1dc58c247159'),
    ):
        check(Counter(p['subject'] for p in rows) == dict(zip(('数学', '英语'), numbers))
              and evidence_digest(rows) == fingerprint, 'topic, book, pair, page or clause changed')
    check(len({p['topic'] for p in new + audit + reviewed}) == 162 and
          len({q for p in new + audit + reviewed for q in p['questions']}) == 324, 'distinct pairs')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}9-{group}{n:02d}' for prefix, count in [('MA', 43), ('EN', 41)]
        for group, size in [('F', count), ('G', 32)] for n in range(1, size + 1)}, 'activity set')

    def check_asset(p, edition, book, offset):
        key = p['topic']
        location = edition['location'].replace(' ', '')
        check(edition['grade'] == 9 and edition['band'] == '初中' and edition['unit'] and edition['chapter']
              and 'contentId=' + book + '&' in edition['reader'] and edition['reference'] == p['reference']
              and '/assets/' + book + '.t/' in p['reference'], key)
        if p.get('activity') == 'MA9-G25':
            check(p['printed'] == '' and p.get('page_sequence') == 1 and p['leaf'] == 8
                  and '章首页序1' in location and '据目录' in location and '印刷' not in location
                  and all(s in p['observation'] for s in ('未印页码', '目录', '第2页', '第17页')), key)
        else:
            check('page_sequence' not in p and p['leaf'] == p['printed'] + offset
                  and f"第{p['printed']}页" in location, key)
        if '平台' in location or p.get('activity', '')[3:5] != '-G':
            check(f"第{p['leaf']}图" in location, key)

    def primary(p, edition):
        name, book, offset = BOOKS[p['subject']]
        check_asset(p, edition, book, offset)
        check(p['name'] == edition['name'] == name and p['volume'] == edition['volume'] == '九年级上册',
              p['topic'])

    for p in new + reviewed:
        code = p['activity']
        check(p['topic_grade'] == p['grade'] == 9 and p['observation']
              and code.startswith('MA9-' if p['subject'] == '数学' else 'EN9-')
              and p['route_questions'] == p['questions'] and p['route_section'] == p['section'], code)
        check((code == 'EN9-G07') == p['section'].startswith('附录')
              and (code == 'EN9-G26') == p['section'].startswith('三级+'), code)

    units = {
        '数学': [(33, '第十八章 相似形'), (76, '第十九章 二次函数和反比例函数'),
                 (101, '第二十章 解直角三角形'), (115, '综合与实践 测量物体的高度——以“滑雪大跳台”为例'),
                 (157, '第二十一章 圆'), (168, '综合与实践 设计4×100 m赛跑各跑道的起跑线位置')],
        '英语': [(20, 'Unit 1 Information and Media'), (42, 'Unit 2 Literature'),
                 (64, 'Unit 3 Growing Up'), (86, 'Unit 4 Personal Finance'), (108, 'Unit 5 Art')],
    }
    documents = read('standard-evidence')
    clauses = {code: row for row in documents for code in row['activities']}
    check(len(documents) == len({p['section'] for p in documents}) == 27
          and len(clauses) == sum(len(p['activities']) for p in documents) == 43
          and clauses.keys() == {p['activity'] for p in new if p['subject'] == '数学'}, 'math evidence')
    for p in new:
        key, page = p['topic'], p['printed']
        primary(p, p)
        check(p['activity'][3:5] == '-F' and '九年级' in p['grade_note']
              and p['material_kind'] == '学生教材' and p['scope'] == '普通'
              and p['questions'] == [key + '.q1', key + '.q2'], key)
        check(p['unit'] == next(name for last, name in units[p['subject']] if page <= last), key)
        if p['subject'] == '数学':
            row = clauses[p['activity']]
            check(f'第{page}页' in p['chapter'].replace(' ', '') and row['section'] == p['section']
                  and row['excerpt'] and row['printed'] == p['standard_pages']
                  and row['reference'] == p['standard_reference'] and row['sha256'] == p['standard_sha256'], key)
        else:
            check(p['chapter'].startswith(p['unit'] + ' · ') and p['section'].startswith('三级 '), key)

    by_ref = {p['reference']: p for p in audit}
    for p in audit:
        key = p['topic']
        suffixes = ('.r680.basic', '.r680.transfer') if key in (
            'math.map-pair-order', 'english.news-channel-reason') else ('.q1', '.q2')
        check(p['grade'] == 9 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['questions'] == [key + s for s in suffixes]
              and len(p['pair_evidence']) == 1 and p['pair_evidence'][0]['questions'] == p['questions']
              and p['pair_evidence'][0]['section'] == p['section'], key)
    placements = read('placement-check')
    check(sorted(p['printed'] for p in placements) == [2, 16, 29, 35, 55, 75, 93, 102, 116, 140, 145, 160, 169],
          'original math pages')
    for p in placements:
        edition = p['edition']
        check(edition['reference'] in by_ref, p['topic'])
        original = by_ref[edition['reference']]
        primary(original, edition)
        pair = original['pair_evidence'][0]
        check(original['subject'] == '数学' and all(p[k] == original[k] for k in ('topic', 'printed', 'leaf', 'sha256'))
              and edition['diagnostic_questions'] == original['questions'] and p['excerpt']
              and p['section'] == pair['section'] and p['standard_reference'] == pair['reference']
              and p['standard_pages'] == pair['printed_pages'] and len(p['checks']) == 2
              and all(p['checks']) and p['decision'] and p['observation'], p['topic'])
    old = read('english-original')
    check(len(old) == 1 and old[0]['reference'] in by_ref, 'original English page')
    edition = old[0]
    p = by_ref[edition['reference']]
    primary(p, edition)
    check(p['topic'] == 'english.news-channel-reason' and p['printed'] == 3 and p['leaf'] == 10
          and p['section'] == '三级 九年级 表19 理解性技能 6' and p['questions'] == edition['diagnostic_questions']
          and all(s in p['reason'] for s in ('第2页', '第3页', '第113页')), p['topic'])

    editions = {
        ('人教版初中英语（新教材）', '九年级上册'): ('7055a895-2dbd-8b3d-4988-6c357fe5dae1', 9),
        ('人教版（2022课标）', '九年级上册'): ('937a48c1-de81-4cc6-91b2-617cd859de4b', 7),
        ('人教版（旧版）', '九年级下册'): ('ab188631-292c-455e-8082-e09a0ab4001c', 7),
        ('北师大版（2022课标）', '九年级上册'): ('4f797247-0ec5-4a00-9ad5-9942d4ff32c6', 7),
        ('外研版初中英语（五四学制·新教材）', '九年级全一册'): ('ed902c9b-1f3a-9106-f610-a2a16e2cd73f', 6),
        ('沪教版初中英语（2022课标修订）', '九年级上册'): ('b1a19b7a-5a7f-4d0e-9f9d-b5e59dafc979', 7),
        ('沪教版初中英语（五四学制·新教材）', '九年级上册'): ('1dcc5207-c993-09a4-09a8-079686747f38', 7),
        ('译林版初中英语（新教材）', '九年级上册'): ('01b3ebf7-5e9a-471e-a5fe-beb76deb5207', 1),
        ('鲁教人教版初中英语（五四学制·新教材）', '九年级全一册'): ('830ebaf5-86d4-417d-b4f0-c17e757d733d', 11),
    }
    index = {p['topic']: p for p in reviewed}
    for key, p in index.items():
        check(p['cross'] in index, key)
        other = index[p['cross']]
        check(p['activity'][3:5] == '-G' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
        check_asset(p, p, *editions[p['name'], p['volume']])
    check(read('corrections') == [], 'R713 preserves the original placements')


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, others = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == '7034dbc7dcfe07d7150bfd1c5c330f6de06d0347'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9483, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 43, '英语': 41, '科学': 3}
          and state['new_review_tasks'] == 148 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 84 and state['new_questions'] == 168 and
          state['new_same_subject_links'] == 84 and state['new_cross_subject_links'] == 116
          and state['supplement'] == {'questions': 6, 'same_subject_links': 3,
                                      'cross_subject_links': 3}, 'new counts')
    check(state['grade_1_9_topics'] == 9483 and state['grade_1_9_questions'] == 23127
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 32, 'english': 32}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [27316, 155124, 55160] and
          state['all_subjects'] == {'topics': 43389, 'questions': 192367, 'links': 80866}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 9401,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 7574, '2': 1909, '3': 0}
          and state['review_tasks'] == {'math': 1646, 'english': 884}, 'review inventory')
    textbook_check(new, reviewed)
    source_check(sources, new, reviewed, others)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + others)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R713 OK: 87 pairs, 174 questions, 148 activities, 3 science pairs')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
