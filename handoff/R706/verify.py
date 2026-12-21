"""Verify R706 classroom links, paired questions, source boundaries and grade routes."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
MENU = 'math.pep4b-menu'
ORDER = 'english.beijing-four-upper-match-each-order-to-a-menu-column'
PLACEMENT = ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')
SOURCE_LISTS = {'math': 71, 'english': 42, 'pe': 84}
BOOKS = {
    '数学': ('北京版（2022课标）', '65f743d1-40c4-4654-8fc9-7ae458c841cb', 5),
    '英语': ('北京版小学英语（平台教材）', 'f0a47834-970c-3ed8-dc1a-e669e7389a21', 7),
}
# Four placements use three edition-specific pairs omitted from grade worksheets.
EXTRA_PAIRS = {
    'math.mixed-operations-priority-and-parentheses': ('r659.basic', 'r659.transfer', 1),
    'english.spatial-preposition-static': ('pep4-lower-lex-bedroom-basic',
                                          'pep4-lower-lex-bedroom-transfer', 2),
    'english.sports-activity-name-and-action-phrase': ('yilin4-upper-pair-sport-and-verb-basic',
                                                      'yilin4-upper-pair-sport-and-verb-transfer', 1),
}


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
                 'english.md', 'english-sources.json', 'english-original.json', 'pe.md',
                 'pe-sources.json', 'pe-alternate.json', 'others.json', 'deferred.json',
                 'pending.json', 'changes.json', 'review.json', 'audit.json', 'related.json',
                 'corrections.json'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    for r, p in zip(rows(z, 'teacher/原页与选练'), pages, strict=True):
        key = p['topic']
        grade = '–'.join(map(str, p['grade_range'])) if 'grade_range' in p else str(p['grade'])
        check(r[:5] == [key, p['title'], p['subject'], str(p['topic_grade']), grade], key)
        check(r[5:10] == [p['name'], p['volume'], p['unit'], p['chapter'], str(p['printed'])], key)
        check(r[10:14] == [p['reference'], p['observation'], *p['questions']], key)
        check(r[18] == p.get('standard_check', '') and r[30:] == ['', ''], key)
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
            check(len(q) == 16 and len(answer) == 10 and q[6] and answer[4]
                  and not any(answer[5:8]) and all(answer[-2:]), qid)
            check(len(set(q[7:10])) == 3 and all(q[7:10]) and not any(q[10:]) and
                  answer[2] == p['title'], qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 160, 'new questions')
    return questions


def activities(z, pages):
    index = {p['activity']: p for p in pages}
    check(len(index) == len(pages) == 100, 'activity count')
    student = rows(z, 'student/数英关联练习')
    teacher = rows(z, 'teacher/数英关联练习参考')
    result = {}
    for a, b, lesson in zip(student, teacher, read('lessons'), strict=True):
        code = lesson['id']
        p = index.pop(code)
        check(lesson['grade'] == p['grade'] and lesson['subject'] == p['subject'], code)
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


def check_routes(routes, previous, new, reviewed):
    index = route_index(routes, 8971)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2175, ('数学', 2): 1802, ('英语', 1): 4630, ('英语', 2): 364}, 'route lengths')
    for a, b in ((MENU, ORDER), (ORDER, MENU)):
        check(index[a][9:11] == [a + ' → ' + b, index[b][0]] and index[a][1] == '4', a)
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '4', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '4', key, p['title']] and
              index[key][5] == p['section'], key)
    if previous:
        old = route_index(previous, 8903)
        check(old.keys() <= index.keys() and index.keys() - old.keys() ==
              {p['topic'] for p in new}, 'new topics')
        shortened = set()
        for key, r in old.items():
            current = index[key]
            check(r[:8] == current[:8] and r[11:] == current[11:], key)
            if r[9].count(' → ') != current[9].count(' → '):
                check(r[9].count(' → ') == 2 and current[9].count(' → ') == 1, key)
                shortened.add(key)
        check(Counter(index[k][0] for k in shortened) == {'数学': 17, '英语': 16}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed} | {MENU}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # R705 route fields are historical. Edition pairs may differ from that index.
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
    check(Counter(index[r[1]][0] for r in teacher.values()) == {'数学': 1244, '英语': 518},
          'subject task counts')
    check(len(all_ids) == 22103 and paired.keys() == index.keys() and len(teacher) == 1762, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 8889, '预备级课堂观察': 82}, 'worksheet evidence')
    check(not any(q.startswith('pe.') for q in all_ids), 'PE in core worksheets')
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
            check(in_book == (q in all_ids) == (key not in EXTRA_PAIRS), q)
    placement = read('placement-check')
    key = placement['topic']
    entry = placement['edition']
    # Beijing page 5 shares its pair with PEP page 11, the worksheet recommendation.
    check(paired[key][13:] == entry['diagnostic_questions'] and
          paired[key][6] == '人教版（2022课标）' and '第 11 页' in paired[key][10], key)
    check(clauses[key][5:] == [placement['section'], *entry['diagnostic_questions']] and
          standards[key][5:7] == ['20', placement['standard_reference']], key)


def source_check(directory, new, reviewed, pe):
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
    check(len(set(by_url.values())) == 197, 'source lists')
    # The two deferred volumes were checked against another platform rendering.
    # Three images differ in bytes, while 17 share a digest with the first rendering.
    pe_files = {p['file']: p for p in read('pe-sources')}
    alternate = read('pe-alternate')
    check(len(alternate) == len({p['url'] for p in alternate}) == 17 and len(pe_files) == 84,
          'alternate sources')
    copies = {p['file']: p for p in alternate}
    for p in alternate:
        original = pe_files[p['paired_file']]
        check(p['identical'] and p['file'] == 'cmp' + p['paired_file']
              and p['sha256'] == original['sha256'], p['url'])
        register(p['url'], p['sha256'])
    for prefix, slides in [('f', range(15, 20)), ('g', range(28, 43))]:
        for slide in slides:
            filename = f'{prefix}{slide}.jpg'
            other = 'cmp' + filename
            changed = other in {'cmpf15.jpg', 'cmpf19.jpg', 'cmpg38.jpg'}
            alt = (pe_files if changed else copies)[other]
            check(alt['url'].endswith(f'/image/{slide}.jpg') and
                  (alt['sha256'] != pe_files[filename]['sha256']) == changed, other)

    def pe_proof(p, offset):
        check(p['slide'] == p['printed'] + offset and p['reference'].endswith(f"/{p['slide']}.jpg")
              and lists['pe'][p['reference']] == p['sha256'], p['reference'])

    for change in read('changes'):
        check(change['previous']['reference'] in lists['pe'], change['topic'])
    for p in pe + read('deferred'):
        document, page = p['standard_reference'].split('#page=')
        check(p['standard'] == 'moe-pe-health-2025' and lists['pe'][document] == p['standard_sha256']
              and document.endswith('.pdf') and int(page) == p['standard_pages'][0] + 3, p['topic'])
        if 'checked' in p:
            for r in p['checked']:
                pe_proof(r, 5)
        else:
            offset = 7 if p['material_kind'] == '教师用书' else 5
            for r in [p, *p.get('supporting_pages', [])]:
                pe_proof(r, offset)

    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    for p in new + reviewed + [read('placement-check')]:
        label, standard = subjects[p.get('subject', '数学')]
        start = p['standard_pages'][0] if 'standard_pages' in p else 20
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
    check(len(related) == 5, 'additional reference pages')
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == 263, 'source count')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def pe_check(pe, volumes):
    # Count distinct topics per book. One football topic has two teaching ranges.
    totals = {'九年级全一册': (30, 2), '体能全一册': (47, 1),
              '其他民族民间传统体育类运动全一册': (26, 1), '基本运动技能全一册': (8, 6),
              '足球运动全一册': (10, 1)}
    check(len(volumes) == 5 and len(pe) == 12 and len({p['topic'] for p in pe}) == 11
          and len({p['section'] for p in pe}) == 11, 'PE inventory')
    for volume, (total, count) in totals.items():
        row, = [r for r in volumes if r['volume'] == volume]
        name = ('华东师大版体育与健康（2026）' if volume == '九年级全一册'
                else '沪教版体育与健康教师用书（五四学制）')
        check(row['edition'] == name and row['subject'] == '体育与健康' and row['registered_topics'] ==
              row['with_page_anchored_practice'] == total and not row['missing_practice_topic_ids'], volume)
        check(len({p['topic'] for p in pe if p['volume'] == volume and p['name'] == name}) == count,
              volume)
    check({p['topic'] for p in pe if not p['new_same']} == {'pe.select-a-locomotor-action-for-a-route'}
          and all(p['new_cross'] for p in pe), 'reused edge')
    check(len({p['reference'] for p in pe}) == 12, 'PE pages')
    for i, (change, p) in enumerate(zip(read('changes'), pe, strict=True)):
        key, current, old = change['topic'], change['current'], change['previous']
        grade, main = p['grade'], p['topic_grade']
        span = {3: [2, 3], 10: [6, 8]}.get(i)
        check(change['action'] == 'append' and not old.get('diagnostic_questions') and
              key == p['topic'] and current['name'] == old['name'] and current['volume'] == old['volume']
              and current['chapter'] != old['chapter'], key)
        check(all(current[k] == p[k] for k in PLACEMENT + ('band',))
              and current['diagnostic_questions'] == p['questions'], key)
        check(current.get('grade_range') == p.get('grade_range') == span and
              current.get('grade') == (None if span else grade), key)
        check(grade == [9, 9, 5, 3, 1, 1, 1, 1, 1, 1, 8, 9][i] and
              main == [8, 9, 5, 3, 1, 2, 2, 2, 1, 2, 9, 9][i], key)
        check(p['printed'] == [40, 58, 24, 196, 10, 13, 75, 12, 11, 76, 97, 106][i] and
              p['standard_pages'] == [[7, 8], [19], [108], [76], [11], [12], [12], [12],
                                      [11], [108], [36], [36]][i], key)
        check(p['questions'] == [f"{key}.r706-p{p['printed']}-{kind}" for kind in ('basic', 'transfer')], key)
        check(p['material_kind'] == ('学生用书' if i < 2 else '教师用书') and p['subject'] == '体育与健康'
              and p['band'] == ('初中' if grade >= 6 else '小学') and p['classroom_observation']
              and p['grade_note'] and p['standard_check'] and p['book'] in p['reader']
              and p['book'] in old['reader'] and p['reference'].rsplit('/', 1)[0] ==
              old['reference'].rsplit('/', 1)[0], key)
        stage = '一' if main <= 2 else '二' if main <= 4 else '三' if main <= 6 else '四'
        check(p['section'].startswith('水平' + stage + ' · ') and p['standard_action'] == 'register'
              and p['standard_questions'] == p['questions'] and
              all(change[f] == p[f] for f in ('section', 'standard_action', 'standard_questions')), key)
        check(p['same'].startswith('pe.') and not p['cross'].startswith('pe.'), key)
    check(pe[3]['volume'] == '其他民族民间传统体育类运动全一册' and
          pe[3]['topic'] == 'pe.preserve-a-traditional-game-while-adapting-participation' and
          pe[10]['volume'] == pe[11]['volume'] == '足球运动全一册', 'teacher book ranges')
    check(pe[10]['topic'] == pe[11]['topic'] == 'pe.football-level-4-practice' and
          pe[10]['questions'] != pe[11]['questions'], 'football groups')
    deferred = read('deferred')
    check(len(deferred) == 2, 'deferred PE placements')
    for p, key, grade, pages, page in zip(deferred, ['pe.name-main-body-functions-and-where-a-baby-develops',
                                        'pe.changquan-level-3-officiating'], (2, 6),
                                        (range(10, 24), range(23, 38)), (20, 81), strict=True):
        check(p['topic'] == key and p['grade'] == p['topic_grade'] == grade and p['reason']
              and p['standard_status'] and p['standard_pages'] == [page]
              and [r['printed'] for r in p['checked']] == list(pages)
              and p['edition']['reference'] == p['checked'][0]['reference']
              and not p['edition'].get('diagnostic_questions'), key)


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '四年级上册'): 38, ('英语', '四年级上册'): 30}, 'Grade 4 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 100, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}4-{group}{n:02d}' for prefix, count in [('MA', 38), ('EN', 30)]
        for group, size in [('C', count), ('E', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        check(p['grade'] == p['topic_grade'] == 4 and p['route_questions'] == p['questions']
              and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA4-' if p['subject'] == '数学' else 'EN4-'), p['topic'])
    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == 12 and len(clauses) == sum(len(p['activities']) for p in evidence) == 38,
          'math evidence')
    english = [p for p in new if p['subject'] == '英语']
    check(len({p['section'] for p in english}) == 19 and
          Counter(Counter(p['unit'] for p in english).values()) == {5: 2, 4: 4, 2: 2}, 'English units')
    check({p['chapter'].split(' · ')[2] for p in english} ==
          {'Letters and Sounds', *(f'Lesson {n}' for n in range(1, 29))} and
          sum('Letters and Sounds' in p['chapter'] for p in english) == 2, 'English lessons')
    check(len({p['unit'] for p in new if p['subject'] == '数学'}) == 11, 'math units and activity')
    for p in new:
        key = p['topic']
        name, book, offset = BOOKS[p['subject']]
        check(p['name'] == name and book in p['reader'] and book in p['reference'] and
              p['leaf'] == p['printed'] + offset and p['material_kind'] == '学生教材' and
              p['scope'] == '普通' and p['questions'] == [key + '.q1', key + '.q2'], key)
        if p['subject'] == '数学':
            row = clauses[p['activity']]
            check(row['section'] == p['section'] and row['excerpt']
                  and row['printed'] == p['standard_pages'] and row['reference'] == p['standard_reference']
                  and row['sha256'] == p['standard_sha256'], key)
        else:
            table = p['section'].split()[1]
            check(p['section'].startswith('一级 ') and p['standard_pages'] in {
                '表5': [[14], [15]], '表8': [[18]], '表9': [[19]], '表14': [[24]],
                '表13': [[23]], '表15': [[25]]}[table], key)
    audit = read('audit')
    check(len(audit) == len({(p['topic'], p['name'], p['reference']) for p in audit}) == 39 and
          len({p['topic'] for p in audit}) == 23 and len({p['sha256'] for p in audit}) == 35, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '四年级上册'): 4, ('英语', '四年级上册'): 35}, 'edition review')
    check(all(p['grade'] == 4 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['pair_evidence'] for p in audit),
          'retained references')
    mismatches = Counter(p['topic'] for p in audit
                         if p['section'] not in {r['section'] for r in p['pair_evidence']})
    check(mismatches == {'english.spatial-preposition-static': 2,
                         'english.sports-activity-name-and-action-phrase': 1,
                         'english.read-class-timetable-day-period-and-room': 3}, 'other evidence')
    for key, (basic, transfer, count) in EXTRA_PAIRS.items():
        group = [p for p in audit if p['topic'] == key]
        check(len(group) == count and all(p['questions'] ==
              [key + '.' + basic, key + '.' + transfer] for p in group), key)
    placement = read('placement-check')
    original, = [p for p in audit if p['topic'] == placement['topic']]
    check(placement['topic'] == 'math.large-integers-four-digit-groups' and
          placement['edition']['name'] == original['name'] == BOOKS['数学'][0] and
          BOOKS['数学'][1] in original['reference'] and placement['edition']['grade'] == 4,
          'original Beijing math placement')
    check(placement['printed'] == 5 and placement['leaf'] == 10 and all(
        placement[k] == original[k] for k in ('printed', 'leaf', 'sha256'))
        and placement['edition']['reference'] == original['reference']
        and placement['edition']['diagnostic_questions'] == original['questions']
        and any(e['section'] == placement['section'] and e['printed_pages'] == [20, 21]
                for e in original['pair_evidence']), 'Beijing math page 5')
    editions = read('english-original')
    feeling = 'english.match-worry-and-excitement-to-speakers'
    names = {p['reference']: p['questions'] for p in audit if p['name'] == BOOKS['英语'][0]
             and p['topic'] == feeling}
    expected = {'007b33ae-8a3b-46a2-a0af-f87a81f58bcb', BOOKS['英语'][1]}
    check(len(names) == len(editions) == 2, 'Beijing English placements')
    for e in editions:
        book, = [key for key in expected if key in e['reader']]
        expected.remove(book)
        check(e['name'] == BOOKS['英语'][0] and e['grade'] == 4 and e['volume'] == '四年级上册'
              and book in e['reference'] and e['reference'].endswith('/10.jpg')
              and names[e['reference']] == e['diagnostic_questions'] ==
              [feeling + '.r662.basic', feeling + '.r662.transfer']
              and e['location'].startswith('印刷第 3 页') and '担心' in e['location'], book)
    check(not expected, 'both printings of Beijing English')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == 32, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
    repairs = read('corrections')
    check(len(repairs) == len({p['topic'] for p in repairs}) == 8 and
          Counter(index[p['topic']]['subject'] for p in repairs) == {'数学': 3, '英语': 5}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, pe = read('new'), read('review'), read('others')
    state = read('state')
    check(state['page_pairs'] == {'数学': 38, '英语': 30, '体育与健康': 12}
          and state['new_review_tasks'] == 100 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 68 and state['new_questions'] == 136 and
          state['new_same_subject_links'] == 68 and state['new_cross_subject_links'] == 84
          and state['supplement'] == {'questions': 24, 'same_subject_links': 11,
                                      'cross_subject_links': 12}, 'new counts')
    check(state['grade_1_9_topics'] == 8971 and state['grade_1_9_questions'] == 22103
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 17, 'english': 16}, 'grade counts')
    check([state[k] for k in ('topics', 'questions', 'links')] == [26804, 154100, 54008] and
          state['all_subjects'] == {'topics': 42877, 'questions': 190865, 'links': 79236}, 'total counts')
    check(state['grade_1_9_evidence'] == {'both_questions_same_outcome': 8889,
                                        'separate_pair': 0, 'preparatory': 82}
          and state['grade_1_9_steps'] == {'1': 6805, '2': 2166, '3': 0}
          and state['review_tasks'] == {'math': 1244, 'english': 518}, 'review inventory')
    textbook_check(new, reviewed)
    pe_check(pe, state['pe_volumes'])
    source_check(sources, new, reviewed, pe)
    with ZipFile(bundle) as z:
        questions = supplement(z, new + pe)
        tasks = activities(z, reviewed + new)
    if routes or grades or previous:
        check(routes and grades, 'provide both --routes and --grades')
        index = check_routes(routes, previous, new, reviewed)
        review(grades, index, reviewed + new, tasks, questions)
    print('R706 OK: 80 new pairs, 160 questions, 100 activities, 12 PE pairs for 11 distinct topics')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
