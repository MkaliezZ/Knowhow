"""Verify R705 classroom links, paired questions, source boundaries and grade routes."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
DIRECTION = 'english.follow-a-body-part-and-action-in-an-english-direction'
MIRROR = 'math.mirror-pose-one-change'
PLACEMENT = ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')
SOURCE_LISTS = {'math': 76, 'english': 42, 'arts': 69}
BOOKS = {
    '数学': ('北京版（2022课标）', '09bc5d13-3b26-4448-a0ba-d95ea8b893a8', 5),
    '英语': ('北京版小学英语（2022课标）', 'a32e4bcb-b71c-7ff1-7bfa-3ea94d02e821', 7),
}
# In the audit, these edition-specific pairs aren't among the selected grade worksheets.
EXTRA_PAIRS = {
    'english.alphabet-match-upper-and-lower': ('pep3-upper-cases-unit-1', 8),
    'english.greeting-versus-leave-taking': ('jijiao3-upper-morning-in-class', 6),
    'english.family-member-reference': ('jijiao3-upper-family-unit-map-person', 2),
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
                 'english.md', 'english-sources.json', 'english-original.json', 'arts.md',
                 'arts-sources.json', 'arts-alternate.json', 'others.json', 'deferred.json',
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
        if p.get('standard_questions', p['questions']) != p['questions']:
            kind = '跨年级选练，沿用原知识点的课标题证 ' + '、'.join(p['standard_questions'])
        check(r[18] == p.get('standard_check', '') and r[30:] == [
            p.get('standard_transcription', ''), ''], key)
        check(r[14:18] == [kind, p['section'], '、'.join(map(str, p['standard_pages'])),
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
            check(q[2:6] == [str(p['topic_grade']), '单选', kind, '是' if subject == '艺术' else '否'], qid)
            check(q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
            check(len(set(q[7:10])) == 3 and all(q[7:10]) and not any(q[10:]) and
                  answer[2] == p['title'], qid)
            check(dict(zip('ABCD', q[7:11], strict=True)).get(answer[3]) == answer[4], qid)
    check(len(questions) == 160, 'new questions')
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
    index = route_index(routes, 8903)
    check(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): 2120, ('数学', 2): 1819, ('英语', 1): 4584, ('英语', 2): 380}, 'route lengths')
    for a, b in ((DIRECTION, MIRROR), (MIRROR, DIRECTION)):
        check(index[a][9:11] == [a + ' → ' + b, index[b][0]] and index[a][1] == '3', a)
    for p in new + reviewed:
        key = p['topic']
        check(index[key][:4] == [p['subject'], '3', key, p['title']], key)
        check(index[key][5:10] == [p['route_section'], *p['route_questions'], p['same'],
                                   key + ' → ' + p['cross']], key)
    for p in read('audit'):
        key = p['topic']
        check(index[key][:4] == [p['subject'], '3', key, p['title']] and
              index[key][5] == p['section'], key)
    if previous:
        old = route_index(previous, 8837)
        check(old.keys() <= index.keys() and index.keys() - old.keys() ==
              {p['topic'] for p in new}, 'new topics')
        shortened = set()
        for key, r in old.items():
            current = index[key]
            check(r[:8] == current[:8] and r[11:] == current[11:], key)
            if r[9].count(' → ') != current[9].count(' → '):
                check(r[9].count(' → ') == 2 and current[9].count(' → ') == 1, key)
                shortened.add(key)
        check(Counter(index[k][0] for k in shortened) == {'数学': 16, '英语': 17}, 'shorter paths')
        check(shortened == {p['topic'] for p in reviewed} | {DIRECTION}, 'changed routes')
        for p in reviewed:
            check(p['previous_route'] == old[p['topic']][9] and
                  p['route'] == index[p['topic']][9], p['topic'])
        for p in read('audit'):
            # R704 route fields are historical. Edition pairs may differ from that index.
            check(old[p['topic']][8:10] == [p['same'], p['route']], p['topic'])
    return index


def review(grades, index, pages, tasks, questions):
    all_ids, books = set(), set()
    teacher, student, paired, clauses, standards = {}, {}, {}, {}, {}
    with ZipFile(grades) as z:
        check(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())), 'worksheet archive')
        for grade in range(1, 10):
            for subject in ('英语', '数学'):
                prefix = f'grade-{grade}/{subject}/'
                for q, a in zip(rows(z, prefix + 'student/题目'), rows(z, prefix + 'teacher/答案'), strict=True):
                    check(q[:2] == a[:2] and q[0] not in all_ids and q[2] == str(grade), q[0])
                    check(index[q[1]][:2] == [subject, str(grade)], q[0])
                    all_ids.add(q[0])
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
                          set(p[13:] + c[6:] + guide[6:8] + guide[11:13]) <= all_ids, key)
                    paired[key], clauses[key], standards[key] = p, c, s
                if subject == '英语' and grade <= 2:
                    continue
                for a, b in zip(rows(z, prefix + 'student/关联练习'),
                                rows(z, prefix + 'teacher/关联练习参考'), strict=True):
                    check(a[0] == b[0] and a[0] not in teacher and not a[-1], a[0])
                    check(index[b[1]][:2] == [subject, str(grade)] and b[10:] == index[b[1]][5:8], a[0])
                    student[a[0]], teacher[a[0]] = a, b
    check(len(all_ids) == 21967 and paired.keys() == index.keys() and len(teacher) == 1662, 'worksheets')
    check(Counter(r[4] for r in clauses.values()) == {
        '教材两题同条登记': 8821, '预备级课堂观察': 82}, 'worksheet evidence')
    check(not any(q.startswith('arts.') for q in all_ids), 'arts in core worksheets')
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
    # Beijing page 5 shares its pair with Shanghai page 15, the worksheet recommendation.
    check(paired[key][13:] == entry['diagnostic_questions'] and
          paired[key][6] == '沪教版（五四学制，2022课标）' and '第 15 页' in paired[key][10], key)
    check(clauses[key][5:] == [placement['section'], *entry['diagnostic_questions']] and
          standards[key][5:7] == ['22', placement['standard_reference']], key)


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
    check(len(set(by_url.values())) == 186, 'source lists')
    alternate = read('arts-alternate')
    art_files = {p['file']: p for p in read('arts-sources')}
    check(len(alternate) == len({p['url'] for p in alternate}) == 14 and len(art_files) == 69,
          'alternate sources')
    for p in alternate:
        original = art_files[p['paired_file']]
        check(p['identical'] and p['sha256'] == original['sha256'] and
              p['url'].split('.cn/')[1] == original['url'].split('.cn/')[1], p['url'])
        register(p['url'], p['sha256'])

    def art_standard(p):
        link, anchor = p['standard_transcription'].split('#')
        digest = p['standard_transcription_sha256']
        page = p['standard_pages'][0] + 3
        check(p['standard'] == 'moe-arts-2025' and p['standard_sha256'] is None and
              p['standard_reference'] == 'https://fxzx.qpedu.cn/wcm.files/upload/CMSfxzx/202603/'
              f'202603190908007.pdf#page={page}', p['section'])
        check(lists['arts'][link] == digest and link.endswith('/' + anchor.split('.')[0]), anchor)
        if directory:
            html = (Path(directory) / digest).read_text(encoding='utf-8')
            text = html.split(f'id="{anchor}"', 1)
            check(len(text) == 2 and f'课标第 {page} 页' in text[1].split('</li>', 1)[0], anchor)

    for change in read('changes'):
        check(change['previous']['reference'] in by_url, change['topic'])
    for p in arts:
        for r in [p, *p.get('supporting_pages', [])]:
            check(r['slide'] == r['printed'] + 7 and r['reference'].endswith(f"/{r['slide']}.jpg")
                  and lists['arts'][r['reference']] == r['sha256'], p['topic'])
        art_standard(p)
        if 'volume_standard' in p:
            art_standard(p['volume_standard'])

    subjects = {'数学': ('math', 'moe-math-2025'), '英语': ('english', 'en-comp-2025')}
    for p in new + reviewed + [read('placement-check')]:
        label, standard = subjects[p.get('subject', '数学')]
        start = p['standard_pages'][0] if 'standard_pages' in p else 22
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
    check(len(related) == 6, 'additional reference pages')
    for p in new + reviewed + audit + related:
        check(p['reference'].endswith(f"/{p['leaf']}.jpg") and 0 < p['printed'] < p['leaf'],
              p['reference'])
        register(p['reference'], p['sha256'])
    keys = set(by_url.values())
    check(len(keys) == 269, 'source count')
    if directory:
        for key in sorted(keys):
            with (Path(directory) / key).open('rb') as stream:
                check(hashlib.file_digest(stream, 'sha256').hexdigest() == key, key)
        print(f'{len(keys)} source files OK')


def arts_check(arts, volumes):
    totals = {'一年级下册': (16, 7), '三年级上册': (12, 1), '三年级下册': (11, 2),
              '五年级上册': (14, 2), '六年级上册': (16, 1), '三年级上册（简谱）': (25, 1)}
    check(len(volumes) == 6 and Counter(p['volume'] for p in arts) ==
          {v: n for v, (_, n) in totals.items()}, 'arts volumes')
    for volume, (total, _) in totals.items():
        row, = [r for r in volumes if r['volume'] == volume]
        name = '人教版小学艺术·' + ('音乐（简谱）' if '简谱' in volume else '美术')
        check(row['edition'] == name and row['subject'] == '艺术' and row['registered_topics'] ==
              row['with_page_anchored_practice'] == total and not row['missing_practice_topic_ids'], volume)
        check({p['name'] for p in arts if p['volume'] == volume} == {name}, name)
    by_topic = {p['topic']: p for p in arts}
    changes = read('changes')
    check(len(by_topic) == len(changes) == len({p['topic'] for p in changes}) == 14, 'arts additions')
    check(sum('previous_topic_unit' in p for p in changes) == 7, 'art unit changes')
    check(Counter(p['standard_action'] for p in arts) ==
          {'register': 9, 'register_prior_pair': 2, 'retain': 3}, 'art evidence')
    prior = {(2, 1): (34, 'pep-art2l-p43-basic', 'pep-art2l-p43-transfer'),
             (3, 5): (46, 'q1', 'q2'), (6, 5): (36, 'q1', 'q2'),
             (4, 6): (12, 'q1', 'q2'), (2, 3): (52, 'q1', 'q2')}
    for change in changes:
        key, current, old = change['topic'], change['current'], change['previous']
        p = by_topic[key]
        topic_grade, grade = p['topic_grade'], p['grade']
        check(change['action'] == 'append' and not old.get('diagnostic_questions') and
              all(current[k] == old[k] for k in ('name', 'volume', 'grade', 'reader', 'unit')) and
              current['chapter'] != old['chapter'], key)
        if 'previous_topic_unit' in change:
            check(change['current_topic_unit'] == '美术 · ' + change['previous_topic_unit'], key)
        check(all(current[k] == p[k] for k in PLACEMENT + ('grade', 'band'))
              and current['diagnostic_questions'] == p['questions'], key)
        check(p['questions'] == [f"{key}.r705-p{p['printed']}-{kind}" for kind in ('basic', 'transfer')], key)
        check(p['material_kind'] == '学生用书' and p['subject'] == '艺术' and
              p['band'] == '小学' and p['classroom_observation'] and p['standard_check'] and
              p['book'] in p['reader'] and p['book'] in p['reference'], key)
        check(1 <= grade <= 6 and p['volume'].startswith('一二三四五六'[grade - 1] + '年级')
              and 1 <= topic_grade <= 6 and str(topic_grade) in p['grade_note'], key)
        stage = '一' if topic_grade <= 2 else '二' if topic_grade <= 5 else '三'
        discipline = '音乐' if '简谱' in p['volume'] else '美术'
        check(p['section'].startswith(f'第{stage}学段 · {discipline} · ') and
              all(change[f] == p[f] for f in ('section', 'standard_action', 'standard_questions')), key)
        check(p['new_same'] and p['new_cross'] and p['same'].startswith('arts.')
              and not p['cross'].startswith('arts.'), key)
        pair = (topic_grade, grade)
        if pair in prior:
            printed, basic, transfer = prior.pop(pair)
            action = 'register_prior_pair' if pair in {(2, 1), (3, 5)} else 'retain'
            check(p['standard_action'] == action and p['printed'] == printed and
                  p['standard_questions'] == [key + '.' + basic, key + '.' + transfer], key)
            if pair == (2, 3):
                check(p['volume_standard']['standard_pages'] == [23] and
                      p['volume_standard']['section'].startswith('第二学段 · 音乐 · '), key)
        else:
            check(p['standard_action'] == 'register' and p['standard_questions'] == p['questions']
                  and (topic_grade == grade or pair == (4, 3)), key)
    check(not prior and not read('deferred'), 'art coverage')


def textbook_check(new, reviewed):
    check(Counter((p['subject'], p['volume']) for p in new) ==
          {('数学', '三年级上册'): 36, ('英语', '三年级上册'): 30}, 'Grade 3 new pairs')
    check(len({p['topic'] for p in new + reviewed}) == 98, 'distinct activity topics')
    check({p['activity'] for p in new + reviewed} == {
        f'{prefix}3-{group}{n:02d}' for prefix, count in [('MA', 36), ('EN', 30)]
        for group, size in [('C', count), ('E', 16)] for n in range(1, size + 1)}, 'activity set')
    for p in new + reviewed:
        check(p['grade'] == p['topic_grade'] == 3 and p['route_questions'] == p['questions']
              and p['route_section'] == p['section'], p['topic'])
        check(p['activity'].startswith('MA3-' if p['subject'] == '数学' else 'EN3-'), p['topic'])
    evidence = read('standard-evidence')
    clauses = {code: row for row in evidence for code in row['activities']}
    check(len(evidence) == 13 and len(clauses) == sum(len(p['activities']) for p in evidence) == 36,
          'math evidence')
    english = [p for p in new if p['subject'] == '英语']
    check(len({p['section'] for p in english}) == 18 and
          Counter(Counter(p['unit'] for p in english).values()) == {4: 6, 3: 2}, 'English units')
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
                '表5': [[14], [15]], '表8': [[18]], '表9': [[19]], '表11': [[21]],
                '表13': [[23]], '表15': [[25], [26]]}[table], key)
    audit = read('audit')
    check(len(audit) == len({(p['topic'], p['name'], p['reference']) for p in audit}) == 54 and
          len({p['topic'] for p in audit}) == 18 and len({p['sha256'] for p in audit}) == 49, 'audit size')
    check(Counter((p['subject'], p['volume']) for p in audit) ==
          {('数学', '三年级上册'): 6, ('英语', '三年级上册'): 48}, 'edition review')
    check(all(p['grade'] == 3 and p['reason'] and p['previous_reference'] == p['reference']
              and p['previous_sha256'] == p['sha256'] and p['pair_evidence'] for p in audit),
          'retained references')
    for key, (suffix, count) in EXTRA_PAIRS.items():
        group = [p for p in audit if p['topic'] == key]
        check(len(group) == count and all(p['questions'] == [
            key + '.' + suffix + '-' + kind for kind in ('basic', 'transfer')] for p in group), key)
    placement = read('placement-check')
    original, = [p for p in audit if p['topic'] == placement['topic']]
    check(placement['printed'] == 5 and placement['leaf'] == 10 and all(
        placement[k] == original[k] for k in ('printed', 'leaf', 'sha256'))
        and placement['edition']['reference'] == original['reference']
        and placement['edition']['diagnostic_questions'] == original['questions']
        and any(e['section'] == placement['section'] and e['printed_pages'] == [22]
                for e in original['pair_evidence']), 'Beijing math page 5')
    editions = read('english-original')
    names = {p['reference']: p['questions'] for p in audit if p['name'] == BOOKS['英语'][0] and
             p['topic'] == 'english.keep-names-with-speakers-in-a-first-meeting'}
    expected = {'390a6cd9-fb09-74d9-f4d3-b137a45431c8': 'Make and act',
                '9a9d9088-481d-9ffa-6092-e9a75e59deeb': 'Show and tell',
                BOOKS['英语'][1]: 'Show and tell'}
    for e in editions:
        book, = [key for key in expected if key in e['reader']]
        label = expected.pop(book)
        check(book in e['reference'] and e['reference'].endswith('/10.jpg') and
              names[e['reference']] == e['diagnostic_questions'] and
              e['location'].startswith('印刷第 3 页') and label in e['unit'] and
              label in e['location'] and label in e['chapter'], book)
    check(not expected, 'three printings of Beijing English')
    index = {p['topic']: p for p in reviewed}
    check(len(index) == 32, 'reviewed pairs')
    for key, p in index.items():
        other = index[p['cross']]
        check(other['cross'] == key and other['subject'] != p['subject']
              and p['activity'][2:] == other['activity'][2:], key)
        check(p['route'] == key + ' → ' + p['cross'] and p['previous_route'].count(' → ') == 2, key)
    repairs = read('corrections')
    check(len(repairs) == len({p['topic'] for p in repairs}) == 5 and
          Counter(index[p['topic']]['subject'] for p in repairs) == {'数学': 3, '英语': 2}, 'corrections')
    for change in repairs:
        before, after = change['previous'], change['current']
        p = index[change['topic']]
        check(before['location'] != after['location'] and dict(before, location=after['location']) == after,
              p['topic'])
        check(all(p[k] == after[k] for k in PLACEMENT) and p['questions'] == after['diagnostic_questions'],
              p['topic'])


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    new, reviewed, arts = read('new'), read('review'), read('others')
    state = read('state')
    check(state['page_pairs'] == {'数学': 36, '英语': 30, '艺术': 14}
          and state['new_review_tasks'] == 98 and not read('pending'), 'practice inventory')
    check(state['new_topics'] == 66 and state['new_questions'] == 132 and
          state['supplement']['questions'] == 28, 'new question counts')
    check(state['grade_1_9_topics'] == 8903 and state['grade_1_9_questions'] == 21967
          and state['five_four_placements'] == 22237 and state['shorter_paths'] ==
          {'math': 16, 'english': 17}, 'grade counts')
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
    print('R705 OK: 80 new pairs, 160 questions, 98 activities, 5 art pairs using prior evidence')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for field in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + field)
    main(**vars(parser.parse_args()))
