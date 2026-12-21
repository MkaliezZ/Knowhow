"""Verify R712 classroom links, paired questions, source boundaries and grade routes."""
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
                 'english.md', 'english-sources.json', 'english-original.json', 'math-shared.json', 'it.md',
                 'it-original.json', 'it-sources.json', 'others.json', 'deferred.json',
                 'pending.json', 'changes.json', 'review.json', 'audit.json', 'related.json',
                 'corrections.json', 'pep.md', 'pep-review.json', 'pep-sources.json'):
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
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '信息科技' else '否'], qid)
            check(len(q) == 16 and len(answer) == 10 and q[6] and answer[4]
                  and not any(answer[5:8]) and all(answer[-2:]), qid)
            check(len(set(q[7:10])) == 3 and all(q[7:10]) and not any(q[10:]) and
                  answer[2] == p['title'], qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == len({q[6] for q, a in questions.values()}) == 230, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 113, 'activity count')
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
    check(not index and len({a[4] for a, b in result.values()}) == 113, 'missing or repeated activities')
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
    index = route_index(routes, 9399)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2502, ('数学', 2): 1706, ('英语', 1): 4924, ('英语', 2): 267}, 'route lengths')
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '6', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '6', key, p['title']] and
              index[key][5] == p['section'], key)
        check(index[key][6:8] == p['questions'], key)
    if previous:
        old = route_index(previous, 9318)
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
        check(rerouted == {'英语': 2, '数学': 10} and new_neighbours == {'数学': 3},
              'equal-length reroutes and new neighbours')
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 16}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # Audit rows describe R711. A same-subject neighbour may change in R712.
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1571, '英语': 811},
          'subject task counts')
    check(len(all_ids) == 22959 and paired.keys() == index.keys() and len(teacher) == 2382, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 9317, '预备级课堂观察': 82}, 'worksheet evidence')
    check(not any(q.startswith('it.') for q in all_ids), 'it in core worksheets')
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


def it_check(pages, volumes):
    prior = read('it-original')
    originals = {t['topic']: t for t in prior}
    check(len(prior) == len(originals) == 32 and originals.keys() == {p['topic'] for p in pages},
          'original it topics')
    check(sum(len(p['editions']) for p in prior) == 120, 'original it references')
    before = {q['id'] for p in prior for q in p['questions'] if q['topic'] == p['topic']}
    questions = {q for p in pages for q in p['questions']}
    check(len(before) == 120 and len(questions) == 68 and questions.isdisjoint(before),
          'old and new it questions')
    check(len({p['section'] for p in pages}) == 29 and Counter(
        (p['grade'], p['topic_grade']) for p in pages) ==
        {(10, 10): 8, (10, 11): 1, (10, 12): 2, (11, 10): 2, (11, 11): 19,
         (11, 12): 1, (12, 12): 1}, 'it teaching grades')
    links = set()
    for p, change in zip(pages, read('changes'), strict=True):
        key = p['topic']
        old = originals[key]
        check(p['pack'] == 'information-technology-senior' and p['subject'] == '信息科技' and p['classroom_observation']
              and (p['title'], p['topic_grade']) == (old['title'], old['grade']), key)
        check(change['action'] == 'append' and change['previous'] in old['editions']
              and not change['previous'].get('diagnostic_questions') and change['current'] not in old['editions']
              and all(p[k] == change[k] for k in ('topic', 'section', 'standard_action', 'standard_questions')), key)
        current = change['current']
        check(change['previous'].get('grade', old['grade']) == p['grade']
              and all(change['previous'][k] == p[k] for k in ('name', 'volume', 'unit'))
              and all(current[k] == p[k] for k in (*PLACEMENT, 'grade'))
              and current['diagnostic_questions'] == p['questions'], key)
        check(p['grade_note'] and p['standard_check'] == p['standard_status'] and
              p['new_same'] and p['new_cross'] and p['same'].startswith('it.')
              and not p['cross'].startswith('it.'), key)
        if p['grade'] < p['topic_grade']:
            check(p['bridge_standard_pages'] and p['bridge_outcome'] and '前置' in p['grade_note'], key)
        links.update((p[k], key) for k in ('same', 'cross'))
    check(len(links) == 68, 'distinct it links')
    check(len(volumes) == 20 and {(p['name'], p['volume']) for p in pages} ==
          {(v['edition'], v['volume']) for v in volumes}, 'it volumes')

    check(sum(v['registered_topics'] for v in volumes) == 73 and
          all(v['subject'] == '信息科技' and not v['missing_practice_topic_ids'] and
              v['registered_topics'] == v['with_page_anchored_practice'] == v['with_page_reference']
              for v in volumes), 'IT coverage')
    pending = read('deferred')
    missing = {(d['edition']['name'], d['edition']['volume'], d['topic']) for d in pending}
    check(len(pending) == len(missing) == 18 and len({x[:2] for x in missing}) == 5 and
          {x[:2] for x in missing}.isdisjoint((p['name'], p['volume']) for p in pages),
          'pending IT volumes')
    # Three online chapters already have questions, but lack a printed page.
    check(Counter((d['edition']['name'], len(d['edition'].get('diagnostic_questions', [])))
                  for d in pending) == {
        ('Runestone Academy 高中计算机科学补充读本', 2): 3,
        ('Runestone Academy 高中计算机科学补充读本', 0): 2,
        ('沪科教版普通高中信息技术', 0): 10, ('人教／鄂教版小学科学', 0): 2,
        ('义务教育信息科技教学指南（国家平台）', 0): 1}, 'unresolved IT chapters')
    for d in pending:
        check(d['reason'] and d['standard_status'] and d['edition']['reference']
              and questions.isdisjoint(d['edition'].get('diagnostic_questions', [])), d['topic'])


def check_shared(directory):
    key = 'math.bnu-six-lower-exposed-disc'
    sha = '4bc4aa5b590a54a55bafcbc124babeaed8bb94675d619859a3e468ec6d66185e'
    url = 'https://jks-ai.bdfz.net/pdf/d346ef5a-9c46-40c0-ad12-069479115825#page=10'
    beijing, = [p for p in read('audit') if p['topic'] == key]
    shared, = read('math-shared')
    other = shared['edition']
    pair = [key + '.bnu-six-lower-page-guide-p6-' + mode for mode in ('basic', 'transfer')]
    check(beijing['printed'] == 5 and beijing['questions'] == pair and shared['topic'] == key
          and shared['sha256'] == sha and (shared['printed'], shared['leaf']) == (6, 10)
          and shared['reference'] == other['reference'] == url and other['grade'] == 6
          and other['name'] == '北师大版（2011课标）' and '第6页' in other['chapter']
          and other['volume'] == beijing['volume'] and other['diagnostic_questions'] == pair, key)
    if directory:
        check(hashlib.sha256((Path(directory) / sha).read_bytes()).hexdigest() == sha, key)
        print('Shared BNU page 6 OK')


def it_sources(others):
    """Check R712 IT editions, student pages, curriculum pages and grade assignments."""
    import hashlib
    import json

    manifest = read('it-sources')
    docs = {row['file']: row for row in manifest}
    check(len(docs) == len(manifest) == 21, 'IT sources')
    # Bind the original URLs, file digests, edition notes and page offsets together.
    snapshot = json.dumps(sorted((f, m['url'], m['sha256'], m['description'])
                                 for f, m in docs.items()), ensure_ascii=False, separators=(',', ':'))
    check(hashlib.sha256(snapshot.encode()).hexdigest() ==
          '680db57c3c1f61dac5ab5ffe680d5ce9a541e181b5dc207f4e30f14828316401', 'IT source manifest')
    standard = docs['m.pdf']
    check(standard['sha256'] == 'bcbc9c5d7e07b1941c52fd8280ea194fbf4d923700c2ddcd36906ebd9c453d73'
          and '普通高中信息科技课程标准（2017年版2025年修订）' in standard['description'], 'IT standard')
    # File stem, edition, volume, PDF offset and role of the original document.
    materials = {
        'b0': ('Antti Laaksonen 信息学奥赛拓展读本', 'Competitive Programmer’s Handbook（作者公开版，2018年7月，面向IOI与ICPC选手）', 10, '高中信息学竞赛拓展读本（作者公开稿）'),
        'b10': ('沪科教版普通高中信息技术', '必修1 数据与计算', 7, '普通高中信息技术学生用书（电子版）'),
        'b11': ('沪科教版普通高中信息技术', '必修2 信息系统与社会', 7, '普通高中信息技术学生用书（电子版）'),
        'b14': ('沪科教版普通高中信息技术', '选择性必修4 人工智能初步', 7, '普通高中信息技术学生用书（电子版）'),
        'b15': ('沪科教版普通高中信息技术', '选择性必修5 三维设计与创意', 7, '普通高中信息技术学生用书（电子版）'),
        'b16': ('沪科教版普通高中信息技术', '选择性必修6 开源硬件项目设计', 7, '普通高中信息技术学生用书（电子版）'),
        'b17': ('浙教版普通高中信息技术', '选择性必修4 人工智能初步', 6, '普通高中信息技术学生用书（电子版）'),
        'b18': ('浙教版普通高中信息技术', '选择性必修6 开源硬件项目设计', 6, '普通高中信息技术学生用书（电子版）'),
        'b19': ('清华大学出版社高中补充读本', '人工智能通识（高中版）', 0, '高中人工智能补充读本（出版社单元节选）'),
        'b20': ('粤教版普通高中信息技术', '必修2 信息系统与社会', 9, '普通高中信息技术学生用书（电子版）'),
        'b21': ('粤教版普通高中信息技术', '选择性必修2 网络基础', 9, '普通高中信息技术学生用书（电子版）'),
        'b22': ('粤教版普通高中信息技术', '选择性必修4 人工智能初步', 9, '普通高中信息技术学生用书（电子版）'),
        'b23': ('粤教版普通高中信息技术', '选择性必修5 三维设计与创意', 9, '普通高中信息技术学生用书（电子版）'),
        'b24': ('粤教版普通高中信息技术', '选择性必修6 开源硬件项目设计', 9, '普通高中信息技术学生用书（电子版）'),
        'b3': ('人教B版普通高中数学', '必修 第二册', 7, '跨科支撑页（普通高中数学学生用书）'),
        'b4': ('人教中图版普通高中信息技术', '必修2 信息系统与社会', 7, '普通高中信息技术学生用书（电子版）'),
        'b5': ('人教中图版普通高中信息技术', '选择性必修3 数据管理与分析', 7, '普通高中信息技术学生用书（电子版）'),
        'b6': ('人教中图版普通高中信息技术', '选择性必修4 人工智能初步', 7, '普通高中信息技术学生用书（电子版）'),
        'b7': ('人教版普通高中通用技术', '选择性必修1 电子控制技术', 7, '跨科支撑页（普通高中通用技术学生用书）'),
        'b9': ('吴邦一高中程序设计选修参考讲义（台北市立景美女中公开）', 'AP325 从APCS实作题检测三级到五级（v1.3，2021年）', 11, '高中程序设计选修补充讲义'),
    }
    # Clause ID, full module name, printed curriculum pages.
    clauses = {
        0: ('必修模块 1 数据与计算 · 内容要求 1.1 · 印刷第12页', [12]),
        1: ('必修模块 1 数据与计算 · 内容要求 1.2 · 印刷第12页', [12]),
        3: ('必修模块 1 数据与计算 · 内容要求 1.4 · 印刷第12页', [12]),
        7: ('必修模块 2 信息系统与社会 · 内容要求 2.1 · 印刷第15页', [15]),
        8: ('必修模块 2 信息系统与社会 · 内容要求 2.2 · 印刷第15页', [15]),
        9: ('必修模块 2 信息系统与社会 · 内容要求 2.3 · 印刷第15页', [15]),
        11: ('必修模块 2 信息系统与社会 · 内容要求 2.5 · 印刷第15页', [15]),
        12: ('必修模块 2 信息系统与社会 · 内容要求 2.6 · 印刷第15页', [15]),
        13: ('必修模块 2 信息系统与社会 · 内容要求 2.7 · 印刷第15页', [15]),
        14: ('必修模块 2 信息系统与社会 · 内容要求 2.8 · 印刷第15页', [15]),
        23: ('选择性必修模块 2 网络基础 · 内容要求 2.2 · 印刷第20页', [20]),
        25: ('选择性必修模块 2 网络基础 · 内容要求 2.4 · 印刷第20页', [20]),
        27: ('选择性必修模块 2 网络基础 · 内容要求 2.6 · 印刷第20页', [20]),
        28: ('选择性必修模块 2 网络基础 · 内容要求 2.7 · 印刷第20页', [20]),
        29: ('选择性必修模块 2 网络基础 · 内容要求 2.8 · 印刷第20–21页', [20, 21]),
        37: ('选择性必修模块 3 数据管理与分析 · 内容要求 3.8 · 印刷第23页', [23]),
        41: ('选择性必修模块 4 人工智能初步 · 内容要求 4.4 · 印刷第25–26页', [25, 26]),
        42: ('选择性必修模块 4 人工智能初步 · 内容要求 4.5 · 印刷第26页', [26]),
        44: ('选择性必修模块 4 人工智能初步 · 内容要求 4.7 · 印刷第26页', [26]),
        45: ('选择性必修模块 5 三维设计与创意 · 内容要求 5.1 · 印刷第27页', [27]),
        47: ('选择性必修模块 5 三维设计与创意 · 内容要求 5.3 · 印刷第27页', [27]),
        51: ('选择性必修模块 5 三维设计与创意 · 内容要求 5.7 · 印刷第28页', [28]),
        52: ('选择性必修模块 6 开源硬件项目设计 · 内容要求 6.1 · 印刷第30页', [30]),
        53: ('选择性必修模块 6 开源硬件项目设计 · 内容要求 6.2 · 印刷第30页', [30]),
        57: ('选择性必修模块 6 开源硬件项目设计 · 内容要求 6.6 · 印刷第30页', [30]),
        59: ('选择性必修模块 6 开源硬件项目设计 · 内容要求 6.8 · 印刷第30页', [30]),
        64: ('选修模块 1 算法初步 · 内容要求 1.5 · 印刷第33页', [33]),
        68: ('选修模块 2 移动应用设计 · 内容要求 2.2 · 印刷第34页', [34]),
        74: ('选修模块 2 移动应用设计 · 内容要求 2.8 · 印刷第35页', [35]),
    }
    # Source, primary PDF leaf, additional leaves, clause, main grade, teaching grade, topic.
    evidence = (
        ('b0', 83, (), 64, 12, 12, 'form-dp-states-and-reuse-subresults'),
        ('b3', 89, (), 37, 11, 10, 'validate-a-discovered-association-before-using-it-for-decisions'),
        ('b4', 133, (), 74, 12, 10, 'check-mobile-privacy-across-permission-storage-and-export'),
        ('b4', 133, (), 68, 12, 10, 'separate-mobile-device-capability-from-platform-support'),
        ('b5', 65, (66,), 28, 11, 11, 'follow-object-identities-from-identification-to-sensing'),
        ('b6', 88, (), 42, 11, 11, 'verify-an-open-framework-module-from-input-to-human-handoff'),
        ('b7', 97, (), 57, 11, 11, 'implement-a-stateful-output-module-with-separate-thresholds'),
        ('b9', 158, (159,), 64, 12, 11, 'combine-divide-and-conquer-subproblems'),
        ('b10', 38, (), 1, 10, 10, 'audit-the-denominator-and-coverage-of-a-data-report'),
        ('b10', 22, (), 0, 10, 10, 'decode-binary-fields-with-a-shared-format'),
        ('b10', 80, (81,), 3, 10, 10, 'translate-and-check-a-bounded-algorithm'),
        ('b11', 123, (119,), 14, 10, 10, 'match-system-protections-to-specific-loss-scenarios'),
        ('b14', 53, (54,), 12, 10, 11, 'separate-a-generated-command-from-confirmed-system-state'),
        ('b15', 27, (26,), 47, 11, 11, 'rebuild-a-3d-feature-from-constructive-operations'),
        ('b15', 94, (), 51, 11, 11, 'support-a-3d-work-critique-with-visible-design-evidence'),
        ('b15', 13, (), 45, 11, 11, 'weigh-evidence-for-a-3d-design-trend'),
        ('b16', 10, (), 52, 11, 11, 'judge-whether-an-open-hardware-change-is-reproducible'),
        ('b16', 23, (27,), 53, 11, 11, 'trace-an-open-hardware-prototype-from-need-to-acceptance'),
        ('b17', 169, (), 44, 11, 11, 'turn-an-ai-use-agreement-into-auditable-deployment-limits'),
        ('b18', 62, (), 57, 11, 11, 'separate-device-startup-from-repeated-sampling'),
        ('b19', 54, (), 41, 11, 11, 'choose-evidence-model-adaptation-or-decoding-for-a-generation-failure'),
        ('b20', 87, (88,), 9, 10, 10, 'choose-local-network-roles-and-check-an-authorized-service'),
        ('b20', 49, (), 8, 10, 10, 'derive-system-output-from-validated-business-events'),
        ('b20', 18, (), 11, 10, 10, 'test-public-service-access-across-entry-channels'),
        ('b20', 42, (), 7, 10, 10, 'trace-data-and-responsibility-across-a-platform-service'),
        ('b21', 24, (23,), 23, 11, 11, 'deduce-cut-links-from-a-physical-network-layout'),
        ('b21', 95, (), 27, 11, 11, 'match-network-security-controls-to-scope-and-data-state'),
        ('b21', 31, (29, 30), 23, 11, 11, 'select-a-transmission-medium-under-path-constraints'),
        ('b21', 127, (), 29, 11, 11, 'separate-a-proximity-event-from-continuous-networked-service'),
        ('b21', 54, (), 25, 11, 11, 'separate-host-configuration-from-shared-service-state'),
        ('b22', 122, (), 44, 11, 11, 'turn-an-ai-use-agreement-into-auditable-deployment-limits'),
        ('b23', 73, (), 47, 11, 11, 'rebuild-a-3d-feature-from-constructive-operations'),
        ('b24', 144, (), 13, 10, 11, 'apply-sharing-terms-across-platform-audiences'),
        ('b24', 140, (144,), 59, 11, 11, 'publish-an-open-hardware-revision-with-a-traceable-design-package'),
    )
    # The same high-school standard also supports earlier or later work on six topics.
    bridges = {
        'apply-sharing-terms-across-platform-audiences': (15, '必修2 第2.7项，在选择性必修6中复核作品许可和传播范围'),
        'check-mobile-privacy-across-permission-storage-and-export': (15, '必修2 第2.8项，检查采集及导出风险'),
        'combine-divide-and-conquer-subproblems': (33, '选修1 第1.5项，结合高中选修参考讲义作连续和纸面推演'),
        'separate-a-generated-command-from-confirmed-system-state': (15, '必修2 第2.6项，联系选择性必修4的语音交互案例'),
        'separate-mobile-device-capability-from-platform-support': (15, '必修2 第2.8项，按需判断功能授权'),
        'validate-a-discovered-association-before-using-it-for-decisions': (12, '必修1 第1.2项，由调查数据合并复核成功比例'),
    }
    check(set(docs) == {'m.pdf'} | {tag + '.pdf' for tag in materials}, 'IT document set')

    def check_page(page, doc, leaf, offset):
        check(page['leaf'] == leaf and page['printed'] == leaf - offset
              and page['reference'] == doc['url'] + f'#page={leaf}'
              and page['sha256'] == doc['sha256'], f"{doc['file']} page {leaf}")

    rows = {(row['name'], row['volume'], row['topic']): row for row in others}
    check(len(rows) == len(others) == len(evidence) == 34 and len({k[-1] for k in rows}) == 32,
          'IT volume-topic pairs')
    for tag, leaf, supporting, clause, topic_grade, grade, suffix in evidence:
        name, volume, offset, kind = materials[tag]
        key = 'it.senior-' + suffix
        doc = docs[tag + '.pdf']
        check((name, volume, key) in rows, f'{tag} {key}')
        p = rows[name, volume, key]
        check(p['pack'] == 'information-technology-senior' and p['subject'] == '信息科技'
              and p['band'] == '高中' and (p['topic_grade'], p['grade']) == (topic_grade, grade)
              and 'grade_range' not in p and p['material_kind'] == kind
              and p['format'] == 'PDF' and p['slide'] == leaf, key)
        check_page(p, doc, leaf, offset)
        printed = leaf - offset
        locator = f'印刷第{printed}页（PDF文件第{leaf}页）'
        check(p['location'] == locator + '。' + p['observation'] and p['observation'].strip()
              and f' · 印刷第{printed}页 · ' in p['chapter'] and p['classroom_observation'].strip(), key)
        if tag in ('b0', 'b9', 'b19'):
            reader = 'https://www.tup.tsinghua.edu.cn/booksCenter/book_11156101.html' if tag == 'b19' else doc['url']
            check(p['book'] == doc['file'] and p['reader'] == reader, key)
        else:
            resource = doc['url'].rsplit('/', 1)[1]
            check(doc['url'].startswith('https://jks-ai.bdfz.net/pdf/') and p['book'] == resource
                  and p['reader'] == 'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document'
                  f'&contentId={resource}&catalogType=tchMaterial&subCatalog=tchMaterial', key)
        supplements = p.get('supporting_pages', [])
        check(len(supplements) == len(supporting) and bool(p.get('supporting_note')) == bool(supporting), key)
        for extra, number in zip(supplements, supporting, strict=True):
            check_page(extra, doc, number, offset)
        check(f'{grade}年级课堂安排' in p['grade_note'] and
              f'知识点主年级为{topic_grade}。' in p['grade_note'], key)
        if grade != topic_grade:
            bridge, outcome = bridges[suffix]
            check(p['bridge_standard_pages'] == [bridge] and p['bridge_outcome'] == outcome
                  and f'第{bridge}页{outcome}' in p['grade_note']
                  and (grade > topic_grade or '前置' in p['grade_note']), key)
        else:
            check('bridge_standard_pages' not in p and 'bridge_outcome' not in p, key)
        section, pages = clauses[clause]
        check(p['standard'] == 'moe-senior-information-technology-2025' and p['section'] == section
              and p['standard_pages'] == pages and p['standard_pdf_pages'] == [n + 3 for n in pages]
              and p['standard_file'] == 'm.pdf' and p['standard_sha256'] == standard['sha256']
              and p['standard_reference'] == standard['url'] + f'#page={pages[0] + 3}'
              and p['standard_action'] == 'register', key)


SOURCE_LISTS = {'math': 107, 'english': 68, 'it': 21}
BOOKS = {
    '数学': ('北京版', '876be786-adea-4f7e-9245-beb1774b84b6', 5),
    '英语': ('北京版小学英语（平台教材）', '4f559402-173b-4e30-8dd9-34c180ef9409', 4),
}
SPREADS = {'EN6-G01': (78, 79, 3), 'EN6-G08': (37, 39, 1), 'EN6-G14': (26, 27, 3)}
JUNIOR = {'EN6-G02', 'EN6-G05', 'EN6-G09', 'EN6-G12', 'EN6-G13', 'MA6-G13'}
# Digest of the sorted URL-to-SHA-256 map, independent of JSON/ZIP formatting.
SOURCE_MAP = 'a078c3e648cbcd07718e7eb732f12438fe7020287e346ab9c42384dcf5036e71'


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
    check(len(set(by_url.values())) == len(by_url) == 196, 'source lists')
    it_sources(others)
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    audit = read('audit')
    for subject, (label, _) in subjects.items():
        prefix = label[0]
        entries = {p['filename']: p for p in read(label + '-sources')}
        matched = {p['leaf']: p for p in new + audit if p['subject'] == subject}
        leaves = (set(range(1, 110)) - {4, 105, 107} if subject == '数学'
                  else set(range(1, 68)))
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
                check(row['leaf'] == i and row['printed'] == (i - 5 if 6 <= i <= 108 else None)
                      and row['activity'] == matched.get(i, {}).get('activity'), url)
        if label == 'math':
            pdf = entries['m.pdf']
            check(pdf['printed'] == [23, 24, 32, 33, 39, 40, 49, 50]
                  and pdf['leaf'] == [p + 3 for p in pdf['printed']], label)
        if label == 'english':
            check('2013 年审定' in entries['e1.jpg']['purpose']
                  and '一年级起点' in entries['e1.jpg']['purpose']
                  and '北京出版社' in entries['e2.jpg']['purpose']
                  and '六年级下学期' in entries['e3.jpg']['purpose'], 'English edition')

    def check_clause(subject, section, printed):
        if subject == '数学':
            if section.startswith('第四学段'):
                check(section == '第四学段 · 数与代数 · 内容要求 1. 数与式（1）有理数④ · 印刷第54页'
                      and printed == [54], section)
                return
            check(section.startswith('第三学段 · ') and
                  section.endswith('印刷第' + '–'.join(map(str, printed)) + '页'), section)
            return
        if section.startswith('附录'):
            check(section == '附录 2 第 86 页 · 四、1 语调（升调、降调）' and printed == [86], section)
            return
        level, table, area, item = section.split()
        page = {'表6': {'人与自我': 15, '人与社会': 15, '人与自然': 16}.get(area),
                '表8': 18, '表9': 19, '表10': 20, '表11': 21, '表12': 22, '表13': 23, '表14': 24,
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

    related = read('related')
    by_page = {page['printed']: page for page in related}
    check(len(related) == len(by_page) == 4, 'four additional source pages')
    tasks = {p['activity']: p for p in reviewed}
    for code, (first, last, offset) in SPREADS.items():
        lead = tasks[code]
        check(lead['printed'] == first and lead['leaf'] == first + offset
              and all(f'第{n}页' in lead['observation'].replace(' ', '') for n in range(first, last + 1)),
              lead['topic'])
        for n in range(first + 1, last + 1):
            check(n in by_page, code)
            page = by_page[n]
            check(page['leaf'] == n + offset and
                  page['reference'] == lead['reference'].rsplit('/', 1)[0] + f'/{n + offset}.jpg', code)
    check(len({p['reference'] for p in new + audit}) == 123 and
          len({p['reference'] for p in reviewed}) == 32, 'textbook image counts')
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == len(by_url) == 232, 'source count')
    check(hashlib.sha256(json.dumps(by_url, sort_keys=True).encode()).hexdigest() == SOURCE_MAP,
          'source URL or digest changed')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '六年级下册'): 40, ('英语', '六年级下册'): 41}, 'Grade 6 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 113, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}6-{group}{n:02d}' for prefix, count in [('MA', 40), ('EN', 41)]
        for group, size in [('F', count), ('G', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        location = p['location'].replace(' ', '')
        code = p['activity']
        if code in SPREADS:
            first, last, _ = SPREADS[code]
            check(f'第{first}–{last}页' in location, p['topic'])
        else:
            check(f"第{p['printed']}页" in location, p['topic'])
            if '平台文件' in location:
                check(f"平台文件第{p['leaf']}页" in location, p['topic'])
            elif '平台' in location:
                check(f"第{p['leaf']}图" in location or f"平台图{p['leaf']}" in location, p['topic'])
        check(p['grade'] == p['topic_grade'] == 6 and p['band'] == ('初中' if code in JUNIOR else '小学')
              and p['route_questions'] == p['questions'] and p['route_section'] == p['section'], p['topic'])
        check(code.startswith('MA6-' if p['subject'] == '数学' else 'EN6-'), p['topic'])
        check((code == 'MA6-G13') == p['section'].startswith('第四学段') and
              (code == 'EN6-G15') == p['section'].startswith('附录'), code)

    def check_asset(p, edition, book, offset):
        check(edition['grade'] == 6 and edition['band'] == ('初中' if p.get('activity') in JUNIOR else '小学') and
              'contentId=' + book + '&' in edition['reader'] and edition['reference'] == p['reference']
              and '/assets/' + book + '.t/' in p['reference'] and p['leaf'] == p['printed'] + offset,
              p['topic'])

    def check_book(p, edition):
        name, book, offset = BOOKS[p['subject']]
        check_asset(p, edition, book, offset)
        location = edition['location'].replace(' ', '')
        check(edition['name'] == p['name'] == name and edition['volume'] == p['volume'] == '六年级下册'
              and location.startswith(f"印刷第{p['printed']}页")
              and f"国家平台第{p['leaf']}图" in location, p['topic'])
        if p['subject'] == '数学':
            if p['printed'] == 5:
                check(edition['unit'] == '圆柱的表面积' and
                      edition['chapter'] == '圆柱的表面积 · 按是否封口计算圆柱制作用料', p['topic'])
                return
            starts = (1, 21, 49, 51, 53)
            units = ('圆柱和圆锥', '比和比例', '绘制校园平面图', '数学百花园', '总复习')
            idx = sum(p['printed'] >= first for first in starts) - 1
            check(edition['unit'] == units[idx] and f"第{p['printed']}页" in edition['chapter'], p['topic'])

    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == len({row['section'] for row in evidence}) == 17 and
          len(clauses) == sum(len(p['activities']) for p in evidence) == 40, 'math evidence')
    math = sorted((p for p in new if p['subject'] == '数学'), key=lambda p: p['activity'])
    check([p['printed'] for p in math] == [2, 3, 4, 8, 9, 11, 13, 15, 17, 19, 21, 23, 24, 26, 28, 30,
          32, 33, 35, 38, 41, 44, 49, 52, 55, 57, 58, 61, 62, 64, 66, 68, 73, 77, 80, 86, 91, 93, 96, 98],
          'math pages')
    english = sorted((p for p in new if p['subject'] == '英语'), key=lambda p: p['activity'])
    check([p['printed'] for p in english] == [3, 5, 7, 9, 11, 13, 14, 16, 17, 19, 21, 23, 24, 25, 27, 29,
          31, 32, 33, 35, 37, 39, 40, 42, 44, 45, 46, 49, 50, 51, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63],
          'English pages')

    def check_unit(edition, page):
        if page <= 53:
            unit = 'Unit ' + 'One Two Three Four Five Six'.split()[min(5, (page - 2) // 8)]
            lesson = page // 2 if page < 42 else 21 if page < 48 else 22
            label = f'Lesson {lesson}'
        elif page <= 59:
            unit = 'English Songs'
            label = ('Beautiful Dreamer', 'Sailing', 'Let’s Protect the Earth', 'Sunshining Day',
                     'Moon River', 'Auld Lang Syne')[page - 54]
        else:
            unit, label = {60: ('Word List (1)', 'Lesson 2'), 61: ('Word List (1)', 'Lesson 17'),
                           62: ('Word List (2)', 'Read the lesson numbers'),
                           63: ('Irregular Verbs', 'Infinitive and Past Tense')}[page]
        check(edition['unit'] == unit and edition['chapter'].split(' · ')[:2] == [unit, label], page)

    for p in english:
        check_unit(p, p['printed'])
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
          {('数学', '六年级下册'): 21, ('英语', '六年级下册'): 21}, 'edition review')
    check(len({k for p in new + audit + reviewed for k in p['questions']}) == 310,
          'distinct questions for new, original and review pages')
    cylinder = 'math.bnu-six-lower-exposed-disc'
    lost = 'english.match-a-lost-pet-to-a-description'
    for p in audit:
        key = p['topic']
        pair, = p['pair_evidence']
        suffixes = {cylinder: ('.bnu-six-lower-page-guide-p6-basic', '.bnu-six-lower-page-guide-p6-transfer'),
                    lost: ('.r668.basic', '.r668.transfer')}.get(key, ('.q1', '.q2'))
        check((p['subject'] == '数学' and p['printed'] == 5) == (key == cylinder), key)
        check(p['grade'] == 6 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['questions'] == [key + s for s in suffixes]
              and p['section'] == pair['section'], key)
    placements = sorted(read('placement-check'), key=lambda p: p['printed'])
    check([p['printed'] for p in placements] == [5, 6, 7, 10, 12, 14, 16, 22, 25, 27, 34,
          37, 43, 46, 50, 51, 54, 63, 85, 94, 97], 'original math pages')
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
    check({by_ref[p['reference']]['printed'] for p in old} | {p['printed'] for p in english}
          == set(range(2, 64)), 'English editions')
    for edition in old:
        p = by_ref[edition['reference']]
        page, key = p['printed'], p['topic']
        check_book(p, edition)
        check(p['questions'] == edition['diagnostic_questions'] and (page == 6) == (key == lost), key)
        if page == 6:
            check(p['section'] == '二级 表8 语篇类型 1' and edition['unit'] == '从寻找小猫的对话提取外貌线索'
                  and edition['chapter'] == edition['unit'] + ' · 从寻宠对话提取外貌特征'
                  and 'Lesson 3 · Listen and say' in edition['location'], key)
        else:
            check_unit(edition, page)

    for rows, math_count, english_count in ((new, 17, 36), (audit, 11, 14), (reviewed, 13, 14)):
        for subject, count in (('数学', math_count), ('英语', english_count)):
            clauses = {p['section'] for p in rows if p['subject'] == subject}
            check(len(clauses) == count, subject + ' distinct clauses')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == len(reviewed) == 32 and Counter((p['subject'], p['volume']) for p in reviewed)
          == {('数学', '六年级上册'): 9, ('数学', '六年级下册'): 7,
              ('英语', '六年级上册'): 11, ('英语', '六年级下册'): 5}, 'reviewed pairs')
    editions = {
        ('译林版小学英语（三年级起点，2014年第二版）', '六年级下册'): ('2b63b996-3f8c-439a-bb0c-3f127c9507af', 3),
        ('人教版（旧版）', '六年级下册'): ('8e650f4c-e616-4699-ac0a-4911b22e2f2e', 5),
        ('外研版初中英语（五四学制·新教材）', '六年级上册'): ('58bb2298-740a-d9b2-20b1-439bf7afc7c8', 5),
        ('外研版小学英语（三年级起点·新教材）', '六年级上册'): ('a415cb61-eb1d-170b-b7d0-e810717bf6f8', 6),
        ('人教版（2022课标）', '六年级上册'): ('845136d4-e27b-4e7e-b9a9-00cadf4f9e20', 5),
        ('冀教版小学英语（2024年审定）', '六年级上册'): ('eb52c514-7835-407a-93b4-78bc2b0300e3', 6),
        ('外研版初中英语（五四学制·新教材）', '六年级下册'): ('99cfbf74-fae2-cbd7-a2fb-5939f99646d5', 6),
        ('接力版小学英语（2022课标修订）', '六年级上册'): ('5a69664c-525c-49c1-8e65-23c3c7c5f6fc', 9),
        ('译林版小学英语（2024年审定）', '六年级上册'): ('32d2e60a-be5a-4c1c-92d6-8b99e00f6db3', 1),
        ('人教版（2011课标）', '六年级下册'): ('8e650f4c-e616-4699-ac0a-4911b22e2f2e', 5),
        ('沪教版初中英语（五四学制·新教材）', '六年级上册'): ('060066ae-cd3b-d133-02c2-e34685671790', 9),
        ('沪教版（五四学制，2022课标）', '六年级上册'): ('84695cf7-446d-1d28-3285-6b42d31003e6', 7),
    }
    pages = {
        'EN6-G01': ('译林版小学英语（三年级起点，2014年第二版）', '六年级下册', 78, '.yilin6-lower-u8-s-basic'),
        'EN6-G02': ('外研版初中英语（五四学制·新教材）', '六年级上册', 21, '.fltrp54-g6-upper-got-question-basic'),
        'EN6-G03': ('外研版小学英语（三年级起点·新教材）', '六年级上册', 20, '.fltrp6-upper-p020-basic'),
        'EN6-G04': ('冀教版小学英语（2024年审定）', '六年级上册', 63, '.jijiao6-upper-p063-evowel-basic'),
        'EN6-G05': ('外研版初中英语（五四学制·新教材）', '六年级下册', 56, '.fltrp54-g6-lower-can-basic'),
        'EN6-G06': ('接力版小学英语（2022课标修订）', '六年级上册', 27, '.jieli-six-upper-p27-basic'),
        'EN6-G07': ('译林版小学英语（2024年审定）', '六年级上册', 12, '.yilin6-upper-u1-cb-basic'),
        'EN6-G08': ('译林版小学英语（2024年审定）', '六年级上册', 37, '.yilin6-upper-u3-sa-basic'),
        'EN6-G09': ('外研版初中英语（五四学制·新教材）', '六年级上册', 29, '.fltrp54-g6-upper-notebook-basic'),
        'EN6-G10': ('译林版小学英语（2024年审定）', '六年级上册', 52, '.yilin6-upper-u4-ga-basic'),
        'EN6-G11': ('冀教版小学英语（2024年审定）', '六年级上册', 82, '.jijiao6-upper-p082-fest-chongyang-basic'),
        'EN6-G12': ('沪教版初中英语（五四学制·新教材）', '六年级上册', 14, '.shanghai54-g6-upper-class-hear-basic'),
        'EN6-G13': ('外研版初中英语（五四学制·新教材）', '六年级上册', 61, '.fltrp54-g6-upper-cards-basic'),
        'EN6-G14': ('译林版小学英语（三年级起点，2014年第二版）', '六年级下册', 26, '.yilin6-lower-u3-s-basic'),
        'EN6-G15': ('译林版小学英语（三年级起点，2014年第二版）', '六年级下册', 11, '.yilin6-lower-u1-so-basic'),
        'EN6-G16': ('译林版小学英语（三年级起点，2014年第二版）', '六年级下册', 55, '.p55-basic'),
        'MA6-G01': ('人教版（旧版）', '六年级下册', 24, '.q1'),
        'MA6-G02': ('人教版（旧版）', '六年级下册', 99, '.basic'),
        'MA6-G03': ('人教版（2022课标）', '六年级上册', 81, '.q1'),
        'MA6-G04': ('人教版（2022课标）', '六年级上册', 116, '.pep-six-upper-chapter-review-p116-basic'),
        'MA6-G05': ('人教版（2022课标）', '六年级上册', 39, '.q1'),
        'MA6-G06': ('人教版（2022课标）', '六年级上册', 2, '.pep-g6u-p2-basic'),
        'MA6-G07': ('人教版（2022课标）', '六年级上册', 69, '.r181-circle-basic'),
        'MA6-G08': ('人教版（旧版）', '六年级下册', 9, '.basic'),
        'MA6-G09': ('人教版（2011课标）', '六年级下册', 63, '.pep-six-lower-chapter-review-p63-basic'),
        'MA6-G10': ('人教版（2022课标）', '六年级上册', 29, '.r173-basic'),
        'MA6-G11': ('人教版（旧版）', '六年级下册', 67, '.q1'),
        'MA6-G12': ('人教版（旧版）', '六年级下册', 12, '.basic'),
        'MA6-G13': ('沪教版（五四学制，2022课标）', '六年级上册', 37, '.r388-ma-p37-basic'),
        'MA6-G14': ('人教版（2022课标）', '六年级上册', 18, '.q1'),
        'MA6-G15': ('人教版（2011课标）', '六年级下册', 2, '.pep-six-lower-chapter-review-p2-basic'),
        'MA6-G16': ('人教版（2022课标）', '六年级上册', 24, '.pep-six-upper-chapter-review-p24-basic'),
    }
    for key, p in index.items():
        other = index[p['cross']]
        check(p['activity'][3:5] == '-G' and other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
        name, volume, page, suffix = pages[p['activity']]
        check((p['name'], p['volume'], p['printed']) == (name, volume, page), key)
        check_asset(p, p, *editions[name, volume])
        if suffix == '.q1':
            follow = '.q3' if p['activity'] in ('MA6-G03', 'MA6-G05', 'MA6-G11') else '.q2'
        else:
            follow = suffix.removesuffix('basic') + 'transfer'
        check(p['questions'] == [key + suffix, key + follow], key)
    repairs = read('corrections')
    check(len(repairs) == 7 and {index[p['topic']]['activity'] for p in repairs} ==
          {'MA6-G15', *[f'EN6-G{n:02d}' for n in (3, 4, 5, 11, 12, 13)]}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        # Keep each legacy series' page prefix so the existing edition index
        # can still parse its printed page and platform image.
        page, image = p['printed'], p['leaf']
        if p['activity'] == 'MA6-G15':
            prefix = f'教材第 {page} 页（国家平台第 {image} 图）。'
        elif p['activity'] == 'EN6-G12':
            prefix = f'印刷第 {page} 页 · 国家平台第 {image} 图。'
        else:
            prefix = f'印刷第 {page} 页（国家平台第 {image} 图）。'
        check(after['location'] == prefix + p['observation'], p['topic'])
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])
        check(('mirror' in change) == (p['activity'] == 'MA6-G15'), p['topic'])
        if 'mirror' in change:
            check(change['mirror'] == {label: dict(change[label], name='人教版（旧版）')
                                       for label in ('previous', 'current')}, p['topic'])


def check_pep():
    # An activity in Grade 6 can reuse an earlier or later topic. A theme alone
    # cannot establish a textbook placement or a printed page.
    entries = read('pep-review')
    sources = read('pep-sources')
    check([r['volume'] for r in sources['resource_links']] ==
          ['三年级上册', '三年级下册', '四年级上册', '四年级下册', '五年级上册', '五年级下册', '六年级上册'],
          'PEP digital resources')
    pages = {r['printed'] for r in sources['local_rechecks'] if r['printed']}
    check(pages == set(range(2, 8)) and len(sources['local_rechecks']) == 10
          and len(sources['new_requests']) == 12, 'PEP preview')
    check(len(entries) == len({p['topic'] for p in entries}) == 20 and
          sum(p['existing_registrations'] for p in entries) == 35 and
          sum(len(p['existing_pairs']) for p in entries) == 21, 'PEP prior evidence')
    for i, p in enumerate(entries, 1):
        check(p['id'] == f'EN6B-{i:02d}' and p['topic_grade'] == {15: 7, 18: 5}.get(i, 6)
              and p['activity_grade'] == 6 and p['book_printed'] is None
              and not p['new_questions'] and p['reason'] and pages.issuperset(p['pages_considered']),
              p['id'])


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, it = read('new'), read('review'), read('others')
    state = read('state')
    check(state['baseline'] == 'a8d7f88060278f004b9f24e08f32c24288542931'
          and state['grade_1_9_pages'] == {'same_grade_textbooks': 9399, 'prior_grade_textbooks': 0,
                                          'standards': 0}, 'release baseline')
    check(state['page_pairs'] == {'数学': 40, '英语': 41, '信息科技': 34}
          and state['new_review_tasks'] == 113 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 81 and state['new_questions'] == 162 and
          state['new_same_subject_links'] == 81 and state['new_cross_subject_links'] == 97
          and state['supplement'] == {'questions': 68, 'same_subject_links': 34,
                                      'cross_subject_links': 34}, 'new counts')
    check(state['grade_1_9_topics'] == 9399 and state['grade_1_9_questions'] == 22959
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 16}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [27232, 154956, 54960] and
          state['all_subjects'] == {'topics': 43305, 'questions': 192193, 'links': 80660}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 9317,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 7426, '2': 1973, '3': 0}
          and state['review_tasks'] == {'math': 1571, 'english': 811}, 'review inventory')
    check_pep()
    textbook_check(new, reviewed)
    it_check(it, state['it_volumes'])
    source_check(sources, new, reviewed, it)
    check_shared(sources)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + it)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R712 OK: 115 pairs, 230 questions, 113 activities, 34 IT pairs in 20 volumes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
