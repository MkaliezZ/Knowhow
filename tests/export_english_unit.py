"""Build a textbook unit with all its placements, including review from earlier years."""

from export_core_practice import KEY, SHEET, question_rows, table
from export_grade_practice import curriculum_entries, entry, recording
from grade_nine_routes import CONTENT, read


def unit_materials(activities, grade, ids):
    """Collect book questions and verify both links of each classroom activity in one pass."""
    wanted = {task[k] for task in activities for k in ('topic', 'same', 'cross')}
    topics, links, questions = {}, {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
        for q in data['questions']:
            if q['id'] in ids:
                if q['id'] in questions:
                    raise ValueError(f"Duplicate question {q['id']}")
                questions[q['id']] = q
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
            if (peer['grade'] > min(grade, topics[key]['grade']) or peer['title'] != a[role + '_title']
                    or (peer['subject'] == '英语') != (role == 'same')
                    or links.get(frozenset([key, peer['id']])) != a[role + '_reason']
                    or (role == 'cross' and (peer['subject'], peer['grade']) !=
                        (a['cross_subject'], a['cross_grade']))):
                raise ValueError(f'Invalid {role} link for {key}')
    return topics, questions


def placements(unit):
    """Resolve alternate textbook headings without duplicating the question bank."""
    primary = {tuple(p['questions']): p for p in unit['pages']}
    seen = {(p['topic'], p['chapter']) for p in unit['pages']}
    if (len(primary) != len(unit['pages']) or len(seen) != len(primary)
            or any('source_page' in p for p in unit['pages'])):
        raise ValueError('Duplicate or ambiguous primary placement')
    yield from unit['pages']
    for other in unit.get('also_in', []):
        page = primary[tuple(other['questions'])]
        key = other['topic'], other['chapter']
        if (key in seen or other['source_page'] != page['printed']
                or any(other[k] != page[k] for k in ('topic', 'activity'))):
            raise ValueError(f'Wrong alternate placement for {key}')
        seen.add(key)
        yield dict(page, **other)


def matches_outcome(saved, current):
    """Archived guides can predate examples appended to a complete outcome."""
    return bool(saved) and (saved == current or (
        saved.endswith('。') and current.startswith(saved) and current.endswith('。')))


def unit_questions(unit):
    grade, = {p['grade'] for p in unit['pages']}
    wanted = {qid for p in unit['pages'] for qid in p['questions']}
    topics, questions = unit_materials(unit['activities'], grade, wanted)
    by_id = {a['id']: a for a in unit['activities']}
    outcomes = {(source, r['section']): r for source, rows in read('standards/english.json').items()
                for r in rows}
    entries = curriculum_entries()
    inventory = read('standards/english-inventory.json')
    ranges = {(source, item['section']): item['grade_range']
              for source, book in inventory.items() for item in book['items'] if 'grade_range' in item}
    seen = set()
    for page in placements(unit):
        key = page['topic']
        topic = topics[key]
        task = by_id[page['activity']]
        source = page.get('standard', 'en-comp-2025')
        extension = source == 'en-senior-2025'
        if (topic['subject'] != '英语' or (topic['grade'] > grade) != extension
                or (extension and (grade != 9 or topic['source'] != source or topic['grade'] < 10))
                or (topic['title'], topic['grade']) != (page['title'], page['topic_grade'])
                or any(task[k] != page[k] for k in ('topic', 'title', 'topic_grade'))):
            raise ValueError(f'Wrong topic or grade for {key}')
        fields = ('name', 'volume', 'unit', 'grade', 'chapter', 'reference', 'location')
        pair = page['questions']
        if not any(e.get('diagnostic_questions') == pair and all(e.get(k) == page[k] for k in fields)
                   for e in topic['editions']):
            raise ValueError(f'Wrong placement for {key}')
        if 'source_page' in page:
            continue
        evidence = outcomes[source, page['section']]
        if limits := ranges.get((source, page['section'])):
            low, high = limits
            if not low <= topic['grade'] <= high:
                if extension or not low <= grade <= high or topic['source'] != source or not all(
                        questions[q].get('textbook_only') for q in pair):
                    raise ValueError(f'Curriculum grade mismatch for {key}')
        reference = ([evidence['outcome'], evidence['printed_pages'][0], evidence['reference']]
                     if extension else entries['英语', page['section']])
        if (key not in evidence['topics'] or not set(pair) <= set(evidence['questions'])
                or not matches_outcome(page['outcome'], reference[0])
                or reference[1:] != [page['standard_start'], page['standard_reference']]):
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
                          '复习' if p['topic_grade'] < p['grade'] else
                          '拓展（高中条目，给出提示后选做）' if p['topic_grade'] > p['grade'] else '同年级',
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
    if unit.get('also_in'):
        write_alternate_pages(archive, unit)
    grade = unit['pages'][0]['grade']
    label = {6: '英语六下', 9: '英语九下'}[grade]
    for name, rows in [(f'student/{label}', student), (f'teacher/{label}', teacher),
                       (f'student/{label}活动', tasks), (f'teacher/{label}活动参考', notes),
                       (f'teacher/{label}原页与课标', guide)]:
        table(archive, entry(name + '.csv'), rows)


def write_alternate_pages(archive, unit):
    guide = [['印刷页', '单元', '栏目', '教材原页', '知识点编号', '题组所在页', '基础题', '迁移题', '活动编号', '补练编号']]
    tasks = [['补练编号', '印刷页', '基础任务', '我的回答', '迁移任务', '我的回答']]
    keys = [['补练编号', '印刷页', '教材依据与延伸', '基础参考与朗读提示', '迁移参考', '关联活动']]
    for p in unit['also_in']:
        task = p.get('practice')
        number = task['id'] if task else ''
        guide.append([p['printed'], p['unit'], p['chapter'], p['reference'], p['topic'], p['source_page'],
                      *p['questions'], p['activity'], number])
        if task:
            tasks.append([number, p['printed'], task['basic'], '', task['transfer'], ''])
            keys.append([number, p['printed'], task['basis'], task['basic_answer'],
                         task['transfer_answer'], p['activity']])
    table(archive, entry('teacher/英语复用题组.csv'), guide)
    table(archive, entry('student/英语按页补练.csv'), tasks)
    table(archive, entry('teacher/英语按页补练参考.csv'), keys)
