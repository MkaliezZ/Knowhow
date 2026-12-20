"""Build a textbook unit with all its placements, including review from earlier years."""

from export_core_practice import KEY, SHEET, question_rows, table
from export_grade_practice import curriculum_entries, entry, recording
from grade_nine_routes import CONTENT, read


def check_activities(activities):
    wanted = {task[k] for task in activities for k in ('topic', 'same', 'cross')}
    topics, links = {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        for edge in data['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            if a in wanted and b in wanted:
                links[frozenset([a, b])] = edge['reason']
    if len({a['id'] for a in activities}) != len(activities):
        raise ValueError('Repeated activity')
    for a in activities:
        key = a['topic']
        for role in ('same', 'cross'):
            peer = topics[a[role]]
            if (peer['grade'] > topics[key]['grade'] or peer['title'] != a[role + '_title']
                    or (peer['subject'] == '英语') != (role == 'same')
                    or links.get(frozenset([key, peer['id']])) != a[role + '_reason']
                    or (role == 'cross' and (peer['subject'], peer['grade']) !=
                        (a['cross_subject'], a['cross_grade']))):
                raise ValueError(f'Invalid {role} link for {key}')
    return topics


def unit_questions(unit):
    topics = check_activities(unit['activities'])
    by_id = {a['id']: a for a in unit['activities']}
    pack = read('subjects/english-primary.json')
    questions = {q['id']: q for q in pack['questions']}
    outcomes = {r['section']: r for r in read('standards/english.json')['en-comp-2025']}
    entries = curriculum_entries()
    seen = set()
    for page in unit['pages']:
        key = page['topic']
        topic = topics[key]
        task = by_id[page['activity']]
        if (topic['subject'] != '英语' or topic['grade'] > page['grade']
                or (topic['title'], topic['grade']) != (page['title'], page['topic_grade'])
                or any(task[k] != page[k] for k in ('topic', 'title', 'topic_grade'))):
            raise ValueError(f'Wrong topic or grade for {key}')
        fields = ('name', 'volume', 'unit', 'grade', 'chapter', 'reference', 'location')
        pair = page['questions']
        if not any(e.get('diagnostic_questions') == pair and all(e.get(k) == page[k] for k in fields)
                   for e in topic['editions']):
            raise ValueError(f'Wrong placement for {key}')
        evidence = outcomes[page['section']]
        if (key not in evidence['topics'] or not set(pair) <= set(evidence['questions'])
                or entries['英语', page['section']] !=
                [page['outcome'], page['standard_start'], page['standard_reference']]):
            raise ValueError(f'Unverified curriculum entry for {key}')
        for transfer, qid, audio in zip((False, True), pair, page['audio'], strict=True):
            q = questions[qid]
            if (q['topic'] != key or bool(q.get('transfer')) != transfer or q.get('preview')
                    or q.get('audio', '') != audio or qid in seen or q.get('figure')):
                raise ValueError(f'Invalid question {qid}')
            seen.add(qid)
            yield page, q


def write_english_unit(archive, unit):
    tasks = [['活动编号', '任务', '我的回答']]
    notes = [['活动编号', '知识点编号', '知识点', '教师准备', '参考回答', '同科知识点', '同科编号', '同科关联理由',
              '跨科知识点', '跨科编号', '学科', '年级', '跨科关联理由']]
    for a in unit['activities']:
        tasks.append([a['id'], a['prompt'], ''])
        notes.append([a[k] for k in ('id', 'topic', 'title', 'teacher', 'model', 'same_title', 'same',
                                     'same_reason', 'cross_title', 'cross', 'cross_subject', 'cross_grade',
                                     'cross_reason')])
    guide = [['版本', '册次', '选练年级', '单元', '印刷页', '栏目', '知识点编号', '知识点', '主年级',
              '用途', '原页说明', '原页', '基础题', '迁移题', '课标条目或案例', '考查内容', '课标起始页',
              '课标原文', '活动编号']]
    student, teacher, audio = [SHEET], [KEY], {}
    for p, q in unit_questions(unit):
        if not q.get('transfer'):
            guide.append([p['name'], p['volume'], p['grade'], p['unit'], p['printed'], p['chapter'],
                          p['topic'], p['title'], p['topic_grade'],
                          '复习' if p['topic_grade'] < p['grade'] else '同年级',
                          p['location'], p['reference'], *p['questions'], p['section'], p['outcome'],
                          p['standard_start'], p['standard_reference'], p['activity']])
        sound = ''
        if name := q.get('audio'):
            if name not in audio:
                audio[name] = recording(archive, 'student/', name, len(audio) + 1, None, {})
            sound = audio[name]
        item, answer = question_rows(q, p['topic_grade'], p['title'], '', sound)
        student.append(item)
        teacher.append(answer)
    for name, rows in [('student/英语六下', student), ('teacher/英语六下', teacher),
                       ('student/英语六下活动', tasks), ('teacher/英语六下活动参考', notes),
                       ('teacher/英语六下原页与课标', guide)]:
        table(archive, entry(name + '.csv'), rows)
