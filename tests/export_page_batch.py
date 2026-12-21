"""Export a reviewed textbook supplement, including subjects outside the nine core subjects."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
from zipfile import ZipFile

from export_core_practice import KEY, SHEET, figure_svg, question_rows, table
from export_english_unit import write_english_unit
from export_grade_practice import entry
from export_handoff import put

CONTENT = Path(__file__).resolve().parents[1] / 'content'


def read(path):
    return json.loads(path.read_bytes())


def reviewed_pairs(pages):
    keys = {p[k] for p in pages for k in ('topic', 'same', 'cross')}
    topics, questions, edges = {}, {}, {}
    ids = {qid for p in pages for qid in p['questions']}
    if not pages or len(ids) != 2 * len(pages):
        raise ValueError('Expected distinct pairs')
    ids.update(qid for p in pages for qid in p.get('standard_questions', []))
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
        questions.update((q['id'], q) for q in data['questions'] if q['id'] in ids)
        for edge in data['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            if a in keys and b in keys and edge['reason'].strip():
                edges[a, b] = edge['reason']
    standards = {}
    for name in sorted({p['pack'] for p in pages}):
        if Path(name).name != name:
            raise ValueError(name)
        for source, rows in read(CONTENT / 'standards' / f'{name}.json').items():
            for row in rows:
                standards[source, row['section']] = row
    for p in pages:
        key, grade = p['topic'], p['grade']
        topic = topics[key]
        web = p.get('format') == 'HTML'
        if web and ('printed' in p or '#page=' in p['reference'] or not p.get('subsection')):
            raise ValueError(f'Expected a web section without a printed page for {key}')
        if topic['grade'] != p['topic_grade'] or any(topic[f] != p[f] for f in ('subject', 'title')):
            raise ValueError(f'Wrong main grade or topic for {key}')
        placement, = [e for e in topic['editions'] if e.get('diagnostic_questions') == p['questions']
                      and all(e.get(k) == p[k] for k in ('name', 'volume', 'unit', 'chapter', 'reference'))]
        span = placement.get('grade_range') or [placement.get('grade', topic['grade'])] * 2
        if (span != (p.get('grade_range') or [grade, grade]) or not span[0] <= grade <= span[1]
                or placement['location'] != p['location']):
            raise ValueError(f'Wrong teaching grade or location for {key}')
        evidence = standards.get((p['standard'], p['section']))
        mode = '课标题证' if evidence else '解读主题，正式条款待核'
        if evidence:
            registered = p.get('standard_questions', p['questions'])
            # A worksheet for a different grade may keep the original topic's
            # evidence. Show both pairs to teachers without registering the new
            # exercise as proof of an outcome from another grade.
            action = p.get('standard_action', 'register')
            if action in ('retain', 'register_prior_pair'):
                if (topic['grade'] == grade or len(registered) != 2
                        or set(registered) & set(p['questions'])
                        or not any(e.get('diagnostic_questions') == registered for e in topic['editions'])
                        or any(q not in questions or questions[q]['topic'] != key or questions[q].get('preview')
                               or bool(questions[q].get('transfer')) != bool(i)
                               for i, q in enumerate(registered))):
                    raise ValueError(f'Invalid cross-grade evidence for {key}')
                mode = '跨年级选练，沿用原知识点的课标题证 ' + '、'.join(registered)
            elif action != 'register' or registered != p['questions']:
                raise ValueError(f'Invalid question evidence for {key}')
            if key not in evidence['topics'] or not set(registered) <= set(evidence['questions']):
                raise ValueError(f'Missing question evidence for {key}')
            if (not p['standard_pages'] or evidence.get('reference', p['standard_reference']) != p['standard_reference']
                    or evidence.get('printed_pages', p['standard_pages']) != p['standard_pages']):
                raise ValueError(f'Wrong standard reference for {key}')
            if evidence.get('archive_member'):
                if (evidence['archive_member'] != p.get('standard_file')
                        or evidence['pdf_pages'] != p.get('standard_pdf_pages')):
                    raise ValueError(f'Wrong archived PDF or page for {key}')
        elif (p['standard'] != 'senior-technology-engineering-2025-commentary'
              or not p.get('standard_status') or p['standard_pages']):
            raise ValueError(f'Unverified curriculum citation for {key}')
        peers = []
        for role in ('same', 'cross'):
            peer = p[role]
            ref = topics[peer]
            if (ref['subject'] == topic['subject']) != (role == 'same') or ref['grade'] > span[0]:
                raise ValueError(f'Unsuitable {role} peer for {key}')
            reason = edges.get((peer, key)) or edges[key, peer]
            peers.extend([ref['subject'], ref['title'], peer, reason])
        pair = [questions[q] for q in p['questions']]
        for i, question in enumerate(pair):
            if (question['topic'] != key or bool(question.get('transfer')) != bool(i)
                    or (not web and bool(question.get('textbook_only')) != (p.get('scope') != '普通'))
                    or question.get('preview') or question.get('audio')):
                raise ValueError(f'Invalid or unsupported item {question["id"]}')
        label = str(span[0]) if span[0] == span[1] else f'{span[0]}–{span[1]}'
        yield p, pair, [
            key, topic['title'], topic['subject'], topic['grade'], label, p['name'], p['volume'],
            p['unit'], p['chapter'], p['subsection'] if web else p['printed'],
            p['reference'], p['observation'], *p['questions'],
            mode, p['section'],
            '、'.join(map(str, p['standard_pages'])), p['standard_reference'],
            p.get('standard_status') or p.get('standard_check', ''), *peers, p.get('classroom_observation', ''),
        ]


def write_math_web(archive, web):
    ids = {qid for r in web for qid in r['questions']}
    pack = read(CONTENT / 'subjects/math.json')
    bank = {q['id']: q for q in pack['questions'] if q['id'] in ids}
    topics = {t['id']: t for t in pack['topics']}
    guides = [['主年级', '知识点编号', '知识点', '资料', '栏目', '网页定位', '网址', '基础题', '迁移题', '选练提示']]
    groups = defaultdict(lambda: ([SHEET], [KEY]))
    for r in web:
        key = r['topic']
        topic = topics[key]
        if (r['grade'] != topic['grade'] or r['title'] != topic['title'] or not any(
                all(e.get(k) == r[k] for k in ('name', 'volume', 'chapter', 'reference'))
                and e.get('diagnostic_questions') == r['questions'] for e in topic['editions'])):
            raise ValueError(f'Wrong web placement for {key}')
        guides.append([r['grade'], key, r['title'], r['name'], r['volume'], r['chapter'],
                       r['reference'], *r['questions'], r['review']])
        student, teacher = groups[r['grade']]
        for transfer, qid in zip((False, True), r['questions'], strict=True):
            q = bank[qid]
            if (q['topic'] != key or bool(q.get('transfer')) != transfer
                    or q.get('preview') or q.get('audio') or q.get('figure')):
                raise ValueError(qid)
            task, answer = question_rows(q, r['grade'], r['title'], '', '')
            student.append(task)
            teacher.append(answer)
    for grade, (student, teacher) in sorted(groups.items()):
        table(archive, entry(f'student/数学拓展-{grade}年级.csv'), student)
        table(archive, entry(f'teacher/数学拓展-{grade}年级.csv'), teacher)
    table(archive, entry('teacher/数学网页与选练.csv'), guides)


def write_pairs(archive, pages, web=None):
    guides = [['知识点编号', '知识点', '学科', '主年级', '教材选练年级', '版本', '册次', '单元',
               '栏目', '印刷页', '原页', '原页与选练的关系', '基础题', '迁移题', '对应方式', '条目或主题',
               '课标印刷页', '课标或解读链接', '核查说明', '原学科', '同科知识点', '同科编号', '同科理由',
               '关联学科', '跨科知识点', '跨科编号', '跨科理由', '课堂观察']]
    groups = defaultdict(lambda: ([SHEET], [KEY]))
    details = bool(web) or any('material_kind' in p for p in pages)
    archived = any('standard_file' in p for p in pages)
    if details:
        guides[0].extend(['资料类型', '年级说明', '补充核验链接', '源稿行号'])
    if archived:
        guides[0].extend(['课标压缩包内文件', '课标电子页'])
    sections = [guides[0][:9] + ['网页小节'] + guides[0][10:]]
    for p, pair, guide in reviewed_pairs(pages + (web or [])):
        online = p.get('format') == 'HTML'
        label = p['subject'] + ('-网页拓展' if online else '')
        student, teacher = groups[label]
        if details:
            guide.extend([p['material_kind'], p.get('grade_note', ''),
                          p.get('source_reference') or p.get('standard_transcription', ''),
                          p.get('source_lines', '')])
        if archived:
            guide.extend([p.get('standard_file', ''), '、'.join(map(str, p.get('standard_pdf_pages', [])))])
        if online:
            guide[18] = p['source_status']
            sections.append(guide)
        else:
            guides.append(guide)
        for q in pair:
            image = ''
            if q.get('figure'):
                image = f'figures/{label}-{len(student):04}.svg'
                put(archive, 'student/' + image, figure_svg(q['figure']))
            item, answer = question_rows(q, p['topic_grade'], p['title'], image, '')
            student.append(item)
            teacher.append(answer)
    for name, (student, teacher) in sorted(groups.items()):
        table(archive, entry('student/' + name + '.csv'), student)
        table(archive, entry('teacher/' + name + '.csv'), teacher)
    table(archive, entry('teacher/原页与选练.csv'), guides)
    if web:
        table(archive, entry('teacher/网页与选练.csv'), sections)


def write_companion_tasks(archive, lessons):
    student = [['编号', '版本', '册次', '活动方式', '任务', '我的回答']]
    teacher = [['编号', '知识点编号', '教师准备', '参考回答', '关联学科', '关联年级', '关联知识点',
                '关联理由', '同册起始页', '起始页课标', '基础题', '迁移题', '同册补充页基础题', '同册补充页迁移题']]
    for lesson in lessons:
        book = lesson['textbook']
        for task in (lesson, lesson['related']):
            student.append([task['id'], book['name'], book['volume'], task['mode'], task['prompt'], ''])
            teacher.append([task['id'], task['topic'], task['teacher'], task['model'], task['peer_subject'],
                            task['peer_grade'], task['peer_title'], task['reason'], book['reference'],
                            lesson['section'], *book['diagnostic_questions'], *lesson['related']['questions']])
    table(archive, entry('student/九下数学关联练习.csv'), student)
    table(archive, entry('teacher/九下数学关联练习参考.csv'), teacher)


def write_review_activities(archive, lessons, pages):
    """Pair the activity with its textbook questions, even when the general route differs."""
    by_id = {p['activity']: p for p in pages}
    if len(by_id) != len(pages):
        raise ValueError('Repeated activity ID')
    tasks = {t['id']: t for t in read(CONTENT / 'practice/grade-review-tasks.json')}
    keys = {p[k] for p in pages for k in ('topic', 'cross', 'same')}
    topics, reasons = {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        topics.update((t['id'], t) for t in data['topics'] if t['id'] in keys)
        for edge in data['links']:
            a, b = edge['prerequisite'], edge['unlocks']
            if a in keys and b in keys:
                reasons[a, b] = edge['reason']
    student = [['编号', '学科', '年级', '活动方式', '任务', '我的回答']]
    teacher = [['编号', '知识点编号', '知识点', '教师准备', '参考回答', '关联学科', '关联年级',
                '关联编号', '关联知识点', '关联理由', '同页课标条目', '同页基础题', '同页迁移题',
                '同科编号', '同科知识点', '同科理由', '教材', '册次', '印刷页', '教材链接',
                '原页与练习的关系', '同页课标起始页', '同页课标链接', '选练索引课标', '索引基础题', '索引迁移题']]
    for task in lessons:
        code = task['id']
        p = by_id.pop(code)
        key, peer, same = p['topic'], p['cross'], p['same']
        source, target, prior = topics[key], topics[peer], topics[same]
        if (task != tasks[code] or (key, peer) != (task['topic'], task['peer'])
                or (source['subject'], source['grade']) != (p['subject'], p['grade'])
                or (task['subject'], task['grade']) != (p['subject'], p['grade'])
                or target['subject'] == p['subject'] or prior['subject'] != p['subject']
                or max(target['grade'], prior['grade']) > p['grade']):
            raise ValueError(code)
        student.append([code, p['subject'], p['grade'], task['mode'], task['prompt'], ''])
        teacher.append([code, key, source['title'], task['teacher'], task['model'], target['subject'],
                        target['grade'], peer, target['title'], reasons.get((peer, key)) or reasons[key, peer], p['section'],
                        *p['questions'], same, prior['title'], reasons.get((same, key)) or reasons[key, same],
                        p['name'], p['volume'], p['printed'], p['reference'], p['observation'],
                        p['standard_start'], p['standard_reference'], p['route_section'], *p['route_questions']])
    if by_id:
        raise ValueError('Missing classroom activities')
    table(archive, entry('student/数英关联练习.csv'), student)
    table(archive, entry('teacher/数英关联练习参考.csv'), teacher)


def build(directory, output):
    pages_file = directory / 'pages.json'
    unit_file = directory / 'english.json'
    unit = read(unit_file) if unit_file.is_file() else None
    # Older handoffs store a list of preparatory observations here.
    has_unit = isinstance(unit, dict) and unit.get('activities') and unit.get('pages')
    new_file = directory / 'new.json'
    if not pages_file.is_file() and not has_unit and not new_file.is_file():
        raise ValueError('Expected textbook pages or an English unit')
    with output.open('xb') as stream:
        try:
            with ZipFile(stream, 'w') as archive:
                for path in [*sorted(directory.glob('*.json')), directory / 'README.md', directory / 'verify.py',
                             CONTENT.parent / 'LICENSE', CONTENT.parent / 'NOTICE.md']:
                    put(archive, path.name, path.read_bytes())
                for path in sorted((directory / 'pep-check').glob('*')):
                    if path.name in ('README.md', 'checklist.csv'):
                        put(archive, path.relative_to(directory).as_posix(), path.read_bytes())
                if new_file.is_file():
                    additions = read(new_file)
                    if (directory / 'pep-check').is_dir():
                        for name in ('pep-check/SOURCE.md', 'pep-check/excluded.json'):
                            put(archive, name, (directory / name).read_bytes())
                    for note in sorted(directory.glob('*.md')):
                        if note.name != 'README.md':
                            put(archive, note.name, note.read_bytes())
                    review_file = directory / 'review.json'
                    reviewed = unit if isinstance(unit, list) else []
                    if review_file.is_file():
                        reviewed = read(review_file)
                    write_review_activities(archive, read(directory / 'lessons.json'), reviewed + additions)
                    write_pairs(archive, additions + read(directory / 'others.json'))
                elif (directory / 'lessons.json').exists():
                    for name in ('pe.md', 'it.md', 'pep-check/SOURCE.md', 'pep-check/teacher.csv',
                                 'pep-check/review.json', 'pep-check/sources.json', 'pep-check/excluded.json'):
                        put(archive, name, (directory / name).read_bytes())
                    write_companion_tasks(archive, read(directory / 'lessons.json'))
                if has_unit:
                    write_english_unit(archive, unit)
                web = directory / 'web.json'
                if pages_file.is_file() or web.is_file():
                    write_pairs(archive, read(pages_file), read(web) if web.is_file() else None)
                if (directory / 'math-web.json').is_file():
                    write_math_web(archive, read(directory / 'math-web.json'))
        except BaseException:
            stream.close()
            output.unlink(missing_ok=True)
            raise


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('directory', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    build(args.directory, args.output)
