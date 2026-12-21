"""Verify R704 classroom links, paired questions, source boundaries and grade routes."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
CONDITION = 'english.second-conditional-hypothesis'
CONDITION_CLAUSE = '附录 4 第 141 页 · 三（七）2 状语从句'
CONDITION_PAIR = [CONDITION + '.q1', CONDITION + '.q4']
PLACEMENT = ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')
SOURCE_LISTS = {'math': 87, 'english': 35, 'conditional': 11, 'pe': 54}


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
                 'english.md', 'english-sources.json', 'conditional.md', 'conditional.json',
                 'conditional-sources.json', 'pe.md', 'pe-sources.json', 'pe-alternate.json',
                 'pe-supplement.json', 'others.json', 'deferred.json', 'pending.json', 'changes.json',
                 'review.json', 'audit.json', 'related.json', 'corrections.json'):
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
    questions = {}
    for subject in {p['subject'] for p in pages}:
        wanted = [(p, q, mode) for p in pages if p['subject'] == subject
                  for q, mode in zip(p['questions'], ['基础', '迁移'], strict=True)]
        for q, answer, (p, qid, kind) in zip(rows(z, 'student/' + subject),
                                            rows(z, 'teacher/' + subject), wanted, strict=True):
            check(qid not in questions and q[:2] == answer[:2] == [qid, p['topic']], qid)
            questions[qid] = q, answer
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '体育与健康' else '否'], qid)
            check(q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 164, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 90, 'activity count')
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
        check(z.namelist() == ['grade-routes.csv'], 'route archive')
        data = list(rows(z, 'grade-routes'))
    index = {r[2]: r for r in data}
    check(len(index) == len(data) == total, 'grade index')
    return index


def review(routes, grades, previous, pages, tasks, questions, entry):
    index = route_index(routes, 8837)
    counts = Counter(r[9].count(' → ') for r in index.values())
    check(counts == {1: 6605, 2: 2232}, counts)
    for p in read('audit'):
        r = index[p['topic']]
        check(r[5:10] == [p['section'], *p['questions'], p['same'], p['route']], p['topic'])
    # The topic's ordinary route retains its vocabulary pair. Its page recommendation is separate.
    check(index[CONDITION][5:8] == ['三级 表10 词汇知识 2',
          CONDITION + '.appendix3-invite-basic', CONDITION_PAIR[1]], 'legacy route')
    if previous:
        old = route_index(previous, 8779)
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
        check(shortened == {p['topic'] for p in read('review')}, 'changed routes')
        for p in read('review'):
            check(p['previous_route'] == old[p['topic']][9] and p['route'] == index[p['topic']][9], p['topic'])
    with ZipFile(grades) as z:
        check(z.testzip() is None, 'worksheet CRC')
        all_ids = set()
        conditional_answers = dict(zip(CONDITION_PAIR, (
            ('基础', 'would find'), ('迁移', 'If we had more seats, we would invite more people.')
        ), strict=True))
        teacher, student, paired, clauses = {}, {}, {}, {}
        for grade in range(1, 10):
            for subject in ('英语', '数学'):
                prefix = f'grade-{grade}/{subject}/'
                for q, a in zip(rows(z, prefix + 'student/题目'), rows(z, prefix + 'teacher/答案'), strict=True):
                    check(q[:2] == a[:2] and q[0] not in all_ids and q[2] == str(grade), q[0])
                    all_ids.add(q[0])
                    if q[0] in questions:
                        check(grade == 9 and (q, a) == questions[q[0]], q[0])
                    if q[0] in conditional_answers:
                        mode, answer = conditional_answers[q[0]]
                        check(subject == '英语' and grade == 9 and
                              q[1:6] == [CONDITION, '9', '单选', mode, '否'], q[0])
                        check(dict(zip('ABCD', q[7:11], strict=True)).get(a[3]) == a[4] == answer, q[0])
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
        check(len(all_ids) == 21835 and paired.keys() == index.keys() and len(teacher) == 1564, 'worksheets')
        check(Counter(r[4] for r in clauses.values()) == {
            '教材两题同条登记': 8755, '预备级课堂观察': 82}, 'worksheet evidence')
        check(set(CONDITION_PAIR) <= all_ids and CONDITION + '.appendix3-invite-basic' in all_ids,
              'conditional question ids')
        check(paired[CONDITION][6:] == [entry[k] for k in PLACEMENT] + CONDITION_PAIR,
              'conditional page 51')
        check(clauses[CONDITION][2:] == [*CONDITION_PAIR, '教材两题同条登记', CONDITION_CLAUSE,
                                          *CONDITION_PAIR], 'conditional evidence')
        for p in read('audit'):
            key = p['topic']
            check(paired[key][6:8] == [p['name'], p['volume']] and paired[key][11] == p['reference'], key)
            check(paired[key][13:] == clauses[key][2:4] == clauses[key][6:] == p['questions']
                  and clauses[key][5] == p['section'] and set(p['questions']) <= all_ids, key)
        for p in pages:
            key, code = p['topic'], p['activity']
            a, b = tasks[code]
            check(student[code] == [code, *a[3:]] and teacher[code][:10] == b[:10], code)
            r = index[key]
            check(r[8] == p['same'] and r[9] == key + ' → ' + p['cross'], key)
            check(teacher[code][10:] == r[5:8] == b[23:], code)
            check(paired[key][6:13] == [p[f] for f in PLACEMENT], key)
            check(paired[key][13:] == clauses[key][2:4] == clauses[key][6:] == p['questions'], key)
            check(clauses[key][5] == p['section'] and set(p['questions']) <= all_ids, key)


def check_conditional():
    record = read('conditional')
    entry = record['entry']
    check(record['topic'] == CONDITION and entry['diagnostic_questions'] == CONDITION_PAIR, CONDITION)
    check(entry['grade'] == 9 and entry['volume'] == '九年级下册'
          and entry['name'] == '沪教版初中英语（五四学制·2013年审定）', CONDITION)
    check(entry['unit'] == 'Unit 4 Natural disasters · 原创迁移练习'
          and '原创迁移练习：' in entry['location'] and 'The great flood' in entry['chapter']
          and entry['location'].startswith('印刷第 51 页（国家平台第 61 图）'), CONDITION)
    book = '8a9962e7-f8e6-4f5f-8e2a-df9bf874bf0c'
    check(book in entry['reader'] and book in entry['reference']
          and entry['reference'].endswith('/61.jpg'), CONDITION)
    return entry


def source_check(directory, new, reviewed, pe, entry):
    lists = {}
    by_url = {}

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
    check(len(set(by_url.values())) == 186, 'source lists')
    check(lists['conditional'].get(entry['reference']) ==
          'e30374e733d770cb3edffef400102a4bc73544f14b1169144bad3c19dc308a66', CONDITION)
    check(any(url.endswith('.pdf') and lists['english'].get(url) == key
              for url, key in lists['conditional'].items()), 'shared English standard')
    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025'),
                '体育与健康': ('pe', 'moe-pe-health-2025')}
    for p in new + reviewed + pe:
        label, standard = subjects[p['subject']]
        start = p['standard_pages'][0]
        document, page = p['standard_reference'].split('#page=')
        check(p['standard'] == standard and p['section'] and p.get('standard_start', start) == start
              and int(page) == start + 3, p['topic'])
        check(document.endswith('.pdf') and lists[label].get(document) == p['standard_sha256'], document)
    for p in new + pe:
        label, _ = subjects[p['subject']]
        check(lists[label].get(p['reference']) == p['sha256'], p['topic'])
    for p in read('deferred')[0]['checked']:
        check(lists['pe'].get(p['reference']) == p['sha256'], p['reference'])
    related = read('related')
    check(len(related) == 6, 'additional reference pages')
    for p in new + reviewed + read('audit') + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    check(len(set(by_url.values())) == 233, 'main sources')
    alternate = read('pe-alternate')
    primary = {(p['grade'], p['printed']): p['sha256'] for p in pe}
    check(len(primary) == len(pe), 'distinct PE pages')
    check(len(alternate) == 11 and {(p['grade'], p['printed']) for p in alternate} ==
          {k for k in primary if k[0] <= 3}, 'alternate PE pages')
    for p in alternate:
        check((p['sha256'] == primary[p['grade'], p['printed']]) == p['identical'], p['url'])
        register(p['url'], p['sha256'])
    check({(p['grade'], p['printed']) for p in alternate if not p['identical']}
          == {(1, 57), (3, 35)}, 'different page images')
    extra, = read('pe-supplement')
    check(extra['url'].endswith('/47.jpg') and '第42页' in extra['description']
          and (5, 42) not in primary and (5, 38) in primary, 'PE background only')
    register(extra['url'], extra['sha256'])
    keys = set(by_url.values())
    check(len(keys) == 236, 'verified source count')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def pe_check(pe, volumes):
    check(Counter(p['grade'] for p in pe) == {1: 7, 2: 1, 3: 3, 4: 6, 5: 7}, 'PE grades')
    check(len({p['topic'] for p in pe}) == 23 and
          sum(p['topic_grade'] != p['grade'] for p in pe) == 16, 'PE topic grades')
    changes = read('changes')
    by_page = {(p['topic'], p['reference']): p for p in pe}
    check(len(changes) == len(by_page) == 24 and Counter(
        (p['topic'], p['current']['reference']) for p in changes) == Counter(by_page.keys()), 'PE pairs')
    for change in changes:
        key, current, old = change['topic'], change['current'], change['previous']
        p = by_page[key, current['reference']]
        check(change['action'] == 'append' and all(current[k] == old[k] for k in
              ('name', 'volume', 'grade')) and current['chapter'] != old['chapter'], key)
        check(all(current[k] == p[k] for k in PLACEMENT + ('grade', 'band'))
              and current['diagnostic_questions'] == p['questions'], key)
        check(p['questions'] == [f"{key}.r704-p{p['printed']}-{kind}" for kind in ('basic', 'transfer')], key)
        check(p['material_kind'] == '学生用书' and p['subject'] == '体育与健康'
              and p['band'] == '小学' and p['classroom_observation'] and p['standard_check'], key)
        check(p['slide'] == p['printed'] + 5 and p['reference'].endswith(f"/{p['slide']}.jpg"), key)
        grade = p['topic_grade']
        level = '水平' + '一二三'[(grade - 1) // 2]
        check(1 <= grade <= 6 and str(grade) in p['grade_note'] and
              p['section'].startswith((level, '课程总目标')), key)
        check(p['new_same'] and p['new_cross'] and p['same'].startswith('pe.')
              and not p['cross'].startswith('pe.'), key)
    deferred, = read('deferred')
    check(deferred['grade'] == 2 and deferred['topic'] not in {p['topic'] for p in pe} and
          [(p['printed'], p['slide']) for p in deferred['checked']] ==
          [(n, n + 5) for n in range(10, 24)], 'deferred PE topic')
    check(len(volumes) == 5, 'PE volumes')
    for grade, total in enumerate((11, 31, 30, 23, 10), 1):
        name, volume = next((p['name'], p['volume']) for p in pe if p['grade'] == grade)
        row, = [r for r in volumes if r['volume'] == volume and r['edition'] == name]
        pending = [deferred['topic']] if grade == 2 else []
        check(row['registered_topics'] == total and row['with_page_anchored_practice'] == total - len(pending)
              and row['missing_practice_topic_ids'] == pending, volume)


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '九年级上册'): 32, ('英语', '九年级下册'): 26}, 'Grade 9 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 90, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}9-{group}{n:02d}' for prefix, count in [('MA', 32), ('EN', 26)]
        for group, size in [('C', count), ('E', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        check(p['grade'] == p['topic_grade'] == 9 and p['route_questions'] == p['questions']
              and p['route_section'] == p['section'], p['topic'])
    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == 20 and len(clauses) == sum(len(p['activities']) for p in evidence) == 32,
          'math evidence')
    for p in new:
        key = p['topic']
        check(p['material_kind'] == '学生教材' and p['scope'] == '普通', key)
        if p['subject'] == '数学':
            row = clauses[p['activity']]
            check(p['leaf'] == p['printed'] + 2 and row['section'] == p['section'] and row['excerpt']
                  and row['printed'] == p['standard_pages'] and row['reference'] == p['standard_reference']
                  and row['sha256'] == p['standard_sha256'], key)
        else:
            table, = [page for label, page in [('表10', 20), ('表11', 21), ('表19', 30)]
                      if label in p['section']]
            check(p['leaf'] == p['printed'] + 5 and p['standard_pages'] == [table], key)
    audit = read('audit')
    check(len(audit) == len({(p['name'], p['volume']) for p in audit}) == 13, 'edition count')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '九年级上册'): 8, ('英语', '九年级上册'): 2, ('英语', '九年级下册'): 3}, 'edition review')
    check(all(p['grade'] == 9 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] for p in audit), 'retained references')
    placement = read('placement-check')
    original, = [p for p in audit if p['topic'] == placement['topic']]
    check(placement['printed'] == 8 and placement['leaf'] == 10 and all(
        placement[k] == original[k] for k in ('printed', 'leaf', 'section', 'sha256'))
        and placement['edition']['reference'] == original['reference']
        and placement['edition']['diagnostic_questions'] == original['questions'], 'original page 8')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == 32, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
    repairs = read('corrections')
    check(len(repairs) == len({p['topic'] for p in repairs}) == 10, 'corrected locations')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        expected = dict(before, location=after['location'])
        if p['topic'] == 'math.sh54-9a-feasible-peak':
            check(p['printed'] == 36 and p['leaf'] == 43, p['topic'])
            expected['chapter'] = '27.5 二次函数的简单应用 · 第36页 · 求喷泉水流的最高点和落点'
        check(before['location'] != after['location'] and expected == after, p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, pe = read('new'), read('review'), read('others')
    state = read('state')
    check(state['page_pairs'] == {'数学': 32, '英语': 26, '体育与健康': 24}
          and state['new_review_tasks'] == 90 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 58 and state['new_questions'] == 116 and
          state['supplement']['questions'] == 48, 'new question counts')
    check(state['grade_1_9_topics'] == 8837 and state['grade_1_9_questions'] == 21835
          and state['five_four_placements'] == 22237, 'grade counts')
    textbook_check(new, reviewed)
    pe_check(pe, state['pe_volumes'])
    entry = check_conditional()
    source_check(sources, new, reviewed, pe, entry)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + pe)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        review(routes, grades, previous, reviewed + new, tasks, questions, entry)
    print('R704 OK: 82 new pairs, 164 questions, 90 activities, 1 additional page with 2 existing questions')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
