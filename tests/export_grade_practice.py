"""Build Grades 1–9 math and English worksheets, keys and teacher review guides."""
import argparse
from collections import defaultdict
import hashlib
from itertools import product
from pathlib import Path
import re
import subprocess
from urllib.parse import quote
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from export_core_practice import KEY, SHEET, figure_svg, question_rows, table
from grade_stage import stage_guide
from page_reference import has_page, page_numbers
from grade_nine_routes import CONTENT, HEADER, SOURCES, collect, edition_evidence, read


def entry(name):
    info = ZipInfo(name)
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    info.compress_type = ZIP_DEFLATED
    return info


def audio_files(commit):
    if not commit:
        return {}
    if not re.fullmatch('[0-9a-f]{40}', commit):
        raise ValueError('Expected the full Git commit for linked recordings')
    tree = subprocess.check_output(['git', 'ls-tree', '-z', commit + ':content/audio'], cwd=CONTENT.parent)
    return {name: meta.split()[-1] for meta, name in (
        line.split('\t', 1) for line in tree.decode().split('\0') if line)}


def recording(archive, folder, name, number, commit, files):
    if Path(name).name != name or not name.endswith('.wav'):
        raise ValueError(name)
    data = (CONTENT / 'audio' / name).read_bytes()
    if commit:
        blob = hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()
        if files.get(name) != blob:
            raise ValueError(f'Audio differs from {commit}: {name}')
        return f'https://raw.githubusercontent.com/MkaliezZ/Knowhow/{commit}/content/audio/{quote(name)}'
    path = f'audio/{number:04}.wav'
    archive.writestr(entry(folder + path), data)
    return path


def senior(entry):
    return entry.get('band') == '高中' or '高中' in entry['name']


def source_type(entry):
    name = entry['name']
    if '课程标准' in name or '课标补充' in name:
        return '课标资料'
    if '拓展' in name or '补充' in name or '版' not in name:
        return '补充资料'
    return '教材'


def standard_rows(questions, routes, *, exclude=()):
    """Index the exact outcome rows that name both the question and its topic."""
    evidence = defaultdict(set)
    for subject, (file, source) in SOURCES.items():
        for index, outcome in enumerate(read(f'standards/{file}.json')[source]):
            listed = set(outcome['topics'])
            for qid in outcome['questions']:
                if qid not in questions or (qid, outcome['section']) in exclude:
                    continue
                key = questions[qid]['topic']
                if key in listed and routes[key][0] == subject:
                    evidence[qid].add((index, outcome['section']))
    return evidence


def shared_rows(evidence, basic, transfer):
    return sorted(evidence.get(basic, set()) & evidence.get(transfer, set()))


def curriculum_entries():
    """Resolve the printed page of each entry in the two revised compulsory standards."""
    english = read('standards/english-inventory.json')['en-comp-2025']
    sources = read('curriculum.json')['sources']
    entries = {}
    for subject, (file, source) in SOURCES.items():
        pdf = english['reference'] if subject == '英语' else sources[source]['url']
        rows = read(f'standards/{file}.json')[source]
        if subject == '英语':
            rows += [r for r in english['items'] if r['section'].startswith('预备级 表21 ')]
        for row in rows:
            section = row['section']
            if 'printed_pages' in row:
                first = row['printed_pages'][0]
            elif 'printed_page' in row:
                first = row['printed_page']
            else:
                # Math and the English appendix word lists carry page numbers in the heading.
                match = re.search(r'第 *(\d+)(?:–\d+)? *页', section)
                if not match:
                    raise ValueError(f'No printed page for {section}')
                first = int(match[1])
            # Both pinned PDFs have three leaves before printed page 1.
            # Use one PDF per subject even where an entry cites another copy of this edition.
            reference = f'{pdf}#page={first + 3}'
            if (subject, section) in entries or not row.get('reference', reference).endswith(
                    f'#page={first + 3}'):
                raise ValueError(f'Ambiguous entry or mismatched page for {section}')
            entries[subject, section] = [row['outcome'], first, reference]
    return entries


def curriculum_guide(subject, standards, entries, activities):
    yield ['知识点编号', '知识点', '对应方式', '课标或活动条目', '考查内容（项目概括）',
           '起始印刷页', '课标原文', '登记基础题或课前题', '登记迁移题或课前题', '课堂观察要点']
    for key, title, _, _, kind, section, basic, transfer in standards[1:]:
        observation = activities[key]['observable'] if kind == '预备级课堂观察' else ''
        yield [key, title, kind, section, *entries[subject, section], basic, transfer, observation]


def page_pair(topic, questions, row, evidence=None, preferred=None, reviewed=None, excluded=()):
    """Choose both modes from one placement. Never borrow a later grade's exercise."""
    grade = topic['grade']
    included = set(row[6:8] + row[11:13])
    candidates = []
    for entry in topic['editions']:
        level = entry.get('grade', grade)
        if not 1 <= level <= grade or senior(entry) or not has_page(entry):
            continue
        modes = {False: [], True: []}
        for qid in entry.get('diagnostic_questions', []):
            if qid in excluded:
                continue
            question = questions.get(qid)
            if not question or question.get('preview') or question['topic'] != topic['id']:
                continue
            mode = question.get('transfer', False)
            modes[mode].append(qid)
        kind = source_type(entry)
        # Preserve the grade and material priorities before looking at standards.
        for basic, transfer in product(modes[False], modes[True]):
            ids = [basic, transfer]
            linked = evidence is not None and shared_rows(evidence, basic, transfer)
            # Prefer a separately reviewed exercise to reusing the ordinary pair.
            # It must still pass the grade, source and shared-outcome ranking.
            selected = (reviewed and entry.get('reference') == reviewed['reference']
                        and ids == reviewed['questions']
                        and ('chapter' not in reviewed or entry.get('chapter') == reviewed['chapter']))
            rank = (kind != '教材', grade - level, kind == '补充资料', not linked,
                    bool(reviewed and not selected), len(set(ids) - included), ids != row[6:8], ids != row[11:13],
                    bool(preferred and entry.get('reference') != preferred))
            candidates.append((rank, entry, ids))
    if not candidates:
        raise ValueError(f"No page pair at or below Grade {grade}: {topic['id']}")
    _, entry, ids = min(candidates, key=lambda item: item[0])
    if reviewed and (entry.get('reference') != reviewed['reference'] or ids != reviewed['questions']
                     or ('chapter' in reviewed and entry.get('chapter') != reviewed['chapter'])
                     or not shared_rows(evidence, *ids)):
        raise ValueError(f"Invalid reviewed question pair: {topic['id']}")
    if preferred and entry.get('reference') != preferred:
        raise ValueError(f"Reviewed placement no longer matches: {topic['id']}")
    return entry, ids


def volume_page(item, topic, questions, evidence):
    """Require one page and one registered pair, allowing two names for the same printing."""
    key, grade, ids = item['topic'], item['grade'], item['diagnostic_questions']
    pages = [e for e in topic['editions'] if e.get('grade', topic['grade']) == grade
             and e.get('diagnostic_questions') == ids and has_page(e) and not senior(e)]
    if (topic['subject'] != item['subject'] or not 1 <= grade <= 9 or not pages
            or len(ids) != 2 or len(set(ids)) != 2
            or any(questions[q]['topic'] != key or bool(questions[q].get('transfer')) != bool(i)
                   for i, q in enumerate(ids))
            or item['section'] not in {section for _, section in shared_rows(evidence, *ids)}):
        raise ValueError(f'Invalid grade-specific question pair for {key}')
    if item.get('aliases'):
        # Two headings can describe one activity. Export its primary heading
        # after verifying that each alternate label points to the same sheet.
        def canonical(page):
            return re.sub(r'^https://r[1-3]-ndr[.]ykt[.]cbern[.]com[.]cn/', 'https://r1-ndr.ykt.cbern.com.cn/',
                          page['reference'])

        primary, = [p for p in pages if p['chapter'] == item['chapter']]
        aliases = [p for p in pages if p is not primary]
        if sorted(p['chapter'] for p in aliases) != sorted(item['aliases']):
            raise ValueError(f'Unexpected headings for {key}')
        for other in aliases:
            for field in ('name', 'volume', 'unit', 'band', 'grade', 'reader'):
                default = ('小学' if grade <= 6 else '初中') if field == 'band' else None
                if primary.get(field, default) != other.get(field, default):
                    raise ValueError(f'Different textbook for {key}')
            # A short label may name only the opening page of a spread.
            first = page_numbers(primary)[0].split('–')[0]
            if not first or first != page_numbers(other)[0].split('–')[0] or canonical(primary) != canonical(other):
                raise ValueError(f'Different source pages for {key}')
        return primary
    names = [page['name'] for page in pages]
    if len(set(names)) != len(names) or any(dict(page, name=names[0]) != pages[0] for page in pages):
        raise ValueError(f'Ambiguous textbook page for {key}')
    return dict(pages[0], name='／'.join(names))


def materials(groups, page_pairs=None, volume_pairs=None):
    routes = {r[2]: r for rows in groups.values() for r in rows}
    wanted = {qid for row in routes.values() for qid in row[6:8] + row[11:13]}
    supplement = read('practice/volume-pairs.json') if volume_pairs is not None else []
    if not {item['topic'] for item in supplement} <= routes.keys():
        raise ValueError('Supplement outside grade routes')
    placements = {}
    questions, topics, links, levels = {}, {}, {}, {}
    editions = defaultdict(list)
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        pack = read(path)
        for q in pack['questions']:
            if q['id'] in wanted or (page_pairs is not None and q['topic'] in routes and not q.get('preview')):
                if q['id'] in questions or q.get('preview'):
                    raise ValueError(q['id'])
                questions[q['id']] = q
        for t in pack['topics']:
            topics[t['id']] = t['title']
            levels[t['id']] = (t['subject'], t['grade'])
            if t['id'] in routes:
                placements[t['id']] = t
        for link in pack['links']:
            if link['reason'].strip():
                links.setdefault(frozenset((link['prerequisite'], link['unlocks'])), link['reason'])
    preferred = {t['topic']: t['preferred_reference'] for t in read('practice/grade-review-tasks.json')
                 if 'preferred_reference' in t} if page_pairs is not None else {}
    reviewed = read('practice/grade-page-pairs.json') if page_pairs is not None else {}
    if not reviewed.keys() <= routes.keys():
        raise ValueError('Reviewed pair outside grade routes')
    evidence = standard_rows(questions, routes, exclude=edition_evidence()) if page_pairs is not None else None
    excluded = {q for item in supplement if item.get('supplement_only') for q in item['diagnostic_questions']}
    for key, topic in placements.items():
        grade = topic['grade']
        if page_pairs is not None:
            edition, pair = page_pair(topic, questions, routes[key], evidence, preferred.get(key),
                                      reviewed.get(key), excluded)
            page_pairs[key] = edition, pair, shared_rows(evidence, *pair)
            wanted.update(pair)
        for e in topic.get('editions', []):
            if e.get('grade', grade) != grade or (page_pairs is not None and senior(e)):
                continue
            for qid in e.get('diagnostic_questions', []):
                if qid in wanted:
                    editions[qid].append([qid, key, grade, e['name'], e['volume'], e['unit'],
                                          e['location'], e.get('reference', ''), e.get('reader', '')])
    for item in supplement:
        key = item['topic']
        page = volume_page(item, placements[key], questions, evidence)
        ids = item['diagnostic_questions']
        if wanted.intersection(ids):
            raise ValueError(f'Duplicate worksheet question for {key}')
        volume_pairs.append((item, page, item['section']))
        wanted.update(ids)
    questions = {k: q for k, q in questions.items() if k in wanted}
    if questions.keys() != wanted:
        raise ValueError(f'Missing questions: {wanted - questions.keys()}')
    return questions, topics, links, editions, levels


def write_english_cards(z, data):
    """Keep the self-contained sixth-grade tasks separate from textbook evidence."""
    _, titles, links, _, levels = data
    cards = read('practice/english-six-lower-activities.json')
    follow = read('practice/english-six-lower-transfer.json')
    tasks = {item['topic']: item for item in follow}
    if len(tasks) != len(follow) or len(cards) != len(tasks):
        raise ValueError('Expected one transfer task per English card')
    student = [['编号', '英语材料', '课堂任务', '我的回答', '跨科任务', '我的迁移回答']]
    teacher = [['编号', '英语知识点', '课堂示例', '观察要点', '关联学科', '关联知识点', '关联理由',
                '跨科示例', '核答要点', '使用说明']]
    for number, card in enumerate(cards, 1):
        key = card['topic']
        task = tasks.pop(key)
        peer = task['peer']
        subject, grade = levels[peer]
        if levels[key][0] != '英语' or subject == '英语' or grade > 6:
            raise ValueError(key)
        code = f'EN6B-{number:02d}'
        note = '本卡为原创任务，接受等义表达。'
        if levels[key][1] > 6:
            note += '仅用本卡所给词库，不调用高年级题。'
        student.append([code, card['material'], card['prompt'], '', task['prompt'], ''])
        teacher.append([code, titles[key], card['model'], card['rubric'], subject, titles[peer],
                        links[frozenset((key, peer))], task['model'], task['rubric'], note])
    table(z, entry('grade-6/英语/student/原创任务.csv'), student)
    table(z, entry('grade-6/英语/teacher/原创任务参考.csv'), teacher)


def edition_practice(cards, originals, data, entries):
    """Resolve the Grade 6 classroom links without placing these tasks in the scored bank."""
    _, titles, links, _, levels = data
    topics = {f'EN6X-{n:02d}': c['topic'] for n, c in enumerate(originals, 1)}
    topics['MA6X-01'] = 'math.ratio-allocation'
    if len(originals) != 20 or len(cards) != len(topics) or {c['id'] for c in cards} != topics.keys():
        raise ValueError('Expected the 20 English tasks and one ratio task')
    prompts = set()
    for card in sorted(cards, key=lambda c: c['id']):
        code, key, page = card['id'], card['topic'], card['page']
        subject = '英语' if code.startswith('EN') else '数学'
        grade = {'EN6X-15': 7, 'EN6X-18': 5}.get(code, 6)
        if (topics[code] != key or levels[key] != (subject, grade) or card['topic_grade'] != grade
                or card['grade'] != 6 or page['volume'] not in ('六年级上册', '六年级下册')
                or (page['edition'] == '人教版 PEP（三年级起点·新教材）' and page['volume'] == '六年级下册')
                or page['printed'] < 1 or not re.fullmatch('[a-f0-9]{64}', page['sha256'])
                or not page['reference'].startswith('https://') or not page['reader'].startswith('https://')
                or ('review_reference' in card) != (code == 'EN6X-18')
                or ('web_reference' in card) != (code == 'MA6X-01')):
            raise ValueError(f'Invalid Grade 6 classroom source: {code}')
        section = card['section']
        if not section.startswith('二级 ' if subject == '英语' else '第三学段 '):
            raise ValueError(f'Invalid curriculum level: {code}')
        outcome, printed, reference = entries[subject, section]
        neighbours = []
        for relation in ('same', 'cross'):
            peer = card[relation]
            name, level = levels[peer]
            reason = links.get(frozenset((key, peer)))
            if (not reason or (name == subject) != (relation == 'same')
                    or not 1 <= level <= 6 or key == peer):
                raise ValueError(f'Invalid {relation} link: {code}')
            neighbours.extend([name, level, peer, titles[peer], reason])
        for field in ('basic', 'transfer'):
            prompt = card[field].strip()
            if not prompt or prompt in prompts or not card[field + '_model'].strip():
                raise ValueError(f'Missing or repeated classroom question: {code}')
            prompts.add(prompt)
        if not card['observation'].strip() or not card['rubric'].strip():
            raise ValueError(f'Missing teacher notes: {code}')
        student = [code, card['basic'], '', card['transfer'], '']
        teacher = [code, card['basic_model'], card['transfer_model'], card['rubric'], key,
                   titles[key], grade, card['grade'], page['edition'], page['volume'], page['printed'],
                   page['reference'], page['reader'], card['observation'], card.get('review_reference', ''),
                   card.get('web_reference', ''), section, outcome, printed, reference, *neighbours]
        yield subject, student, teacher


def write_edition_practice(z, data, entries):
    rows = list(edition_practice(read('practice/grade-six-edition-practice.json'),
                                 read('practice/english-six-lower-activities.json'), data, entries))
    for subject in ('英语', '数学'):
        folder = f'grade-6/{subject}/'
        student = [['编号', '基础题', '我的回答', '迁移题', '我的迁移回答']]
        teacher = [['编号', '基础参考', '迁移参考', '核答要点', '知识点编号', '知识点', '主年级', '活动年级',
                    '选用版本', '册次', '教材印刷页', '教材原页', '阅读入口', '取材与改编', '复习页', '网页拓展',
                    '课标对照', '考查内容（项目概括）', '课标起始印刷页', '课标原文',
                    '本学科', '同科年级', '同科编号', '同科知识点', '同科关联理由',
                    '关联学科', '跨科年级', '跨科编号', '跨科知识点', '跨科关联理由']]
        for name, task, key in rows:
            if name == subject:
                student.append(task)
                teacher.append(key)
        table(z, entry(folder + 'student/跨版选练.csv'), student)
        table(z, entry(folder + 'teacher/跨版选练参考.csv'), teacher)


def write_performance_tasks(z, groups):
    """Keep classroom work and teacher-only listening cues out of the scored question pool."""
    by_grade = defaultdict(list)
    seen = set()
    for task in read('practice/english-grade-performance.json'):
        if task['id'] in seen or not 3 <= task['grade'] <= 9:
            raise ValueError(task['id'])
        seen.add(task['id'])
        by_grade[task['grade']].append(task)
    for grade, tasks in by_grade.items():
        routes = {r[2]: r for r in groups[grade, '英语']}
        student = [['编号', '活动', '任务', '我的回答']]
        teacher = [['编号', '知识点编号', '知识点', '教师准备', '参考表现', '观察要点', '再次观察',
                    '课标登记基础题', '课标登记迁移题']]
        for t in tasks:
            row = routes[t['topic']]
            student.append([t['id'], t['title'], t['prompt'], ''])
            teacher.append([t['id'], t['topic'], row[3], t['teacher'], t['example'],
                            t['observe'], t['recheck'], *row[6:8]])
        folder = f'grade-{grade}/英语/'
        table(z, entry(folder + 'student/课堂活动.csv'), student)
        table(z, entry(folder + 'teacher/课堂活动参考.csv'), teacher)


def write_review_tasks(z, groups, data):
    """Provide tasks on individual links, even if another path later becomes shorter."""
    _, titles, links, _, levels = data
    routes = {row[2]: row for rows in groups.values() for row in rows}
    sheets = defaultdict(lambda: (
        [['编号', '活动方式', '任务', '我的回答']],
        [['编号', '知识点编号', '知识点', '教师准备', '参考回答', '关联学科', '关联年级',
          '关联编号', '关联知识点', '关联理由', '课标或活动条目', '基础题', '迁移题']]))
    seen = set()
    for task in read('practice/grade-review-tasks.json'):
        code, key, peer = task['id'], task['topic'], task['peer']
        subject, grade = levels[key]
        other_subject, other_grade = levels[peer]
        if (code in seen or key == peer or not 1 <= other_grade <= grade <= 9
                or (subject, grade) != (task['subject'], task['grade'])
                or not all(task[field].strip() for field in ('id', 'prompt', 'teacher', 'model', 'mode'))):
            raise ValueError(f'Invalid review task {code}')
        seen.add(code)
        student, teacher = sheets[grade, subject]
        student.append([code, task['mode'], task['prompt'], ''])
        teacher.append([code, key, titles[key], task['teacher'], task['model'], other_subject,
                        other_grade, peer, titles[peer], links[frozenset((key, peer))], *routes[key][5:8]])
    for (grade, subject), (student, teacher) in sorted(sheets.items()):
        folder = f'grade-{grade}/{subject}/'
        table(z, entry(folder + 'student/关联练习.csv'), student)
        table(z, entry(folder + 'teacher/关联练习参考.csv'), teacher)


def write_volume_pairs(z, pairs, data, entries):
    """Retain the topic's main grade while delivering both exercises to the textbook grade."""
    questions, titles, links, _, levels = data
    groups = defaultdict(lambda: (
        [['选练年级'] + SHEET], [KEY],
        [['知识点编号', '知识点', '主年级', '选练年级', '版本', '册次', '单元', '栏目', '位置', '教材原页',
          '课标条目', '考查内容概括', '课标起始印刷页', '课标原文', '基础题', '迁移题',
          '同科编号', '同科知识点', '同科年级', '同科关联理由', '跨科编号', '跨科知识点', '跨科年级', '跨科关联理由']]))
    seen = set()
    for item, page, section in pairs:
        grade, key = item['grade'], item['topic']
        subject = item['subject']
        student, answers, sources = groups[grade, subject]
        ids = item['diagnostic_questions']
        for qid in ids:
            q = questions[qid]
            if qid in seen or q.get('audio') or q.get('figure'):
                raise ValueError(qid)
            seen.add(qid)
            task, answer = question_rows(q, levels[key][1], titles[key], '', '')
            student.append([grade, *task])
            answers.append(answer)
        peers = []
        for kind in ('same', 'cross'):
            peer = item[kind]
            peer_subject, year = levels[peer]
            if (peer_subject == subject) != (kind == 'same') or not 1 <= year <= grade:
                raise ValueError(f'Check {kind} link for {key}')
            peers.extend([peer, titles[peer], year, links[frozenset((key, peer))]])
        sources.append([key, titles[key], levels[key][1], grade, page['name'], page['volume'], page['unit'],
                        page['chapter'], page['location'], page['reference'], section,
                        *entries[subject, section], *ids, *peers])
    for (grade, subject), (student, answers, sources) in sorted(groups.items()):
        root = f'grade-{grade}/{subject}/'
        table(z, entry(root + 'student/分册补充题.csv'), student)
        table(z, entry(root + 'teacher/分册补充答案.csv'), answers)
        table(z, entry(root + 'teacher/分册补充出处.csv'), sources)


def write_listening(z, groups, page_pairs, entries, activities):
    routes = {r[2]: r for r in groups[2, '英语']}
    student = [['编号', '练习', '任务']]
    teacher = [['编号', '练习', '准备', '教师朗读', '可接受的表现', '观察要点', '实际表现', '知识点编号', '知识点',
                '版本', '册次', '教材位置', '原页', '预备级活动', '课标原文', '同科编号', '跨科查阅路径']]
    seen = set()
    for card in read('practice/grade-two-listening.json'):
        key = card['topic']
        route = routes[key]
        page = page_pairs[key][0]
        if (key in seen or activities[key]['section'] != route[5] or page.get('grade', 2) != 2
                or page['volume'] != '二年级下册'):
            raise ValueError(key)
        seen.add(key)
        for mode, label in [('basic', '基础'), ('transfer', '迁移')]:
            task = card[mode]
            student.append([card['id'], label, task['prompt']])
            teacher.append([card['id'], label, task['teacher'], task['script'], task['model'], card['rubric'],
                            '', key, route[3], page['name'], page['volume'], page['location'], page['reference'],
                            route[5], entries['英语', route[5]][2], route[8], route[9]])
    root = 'grade-2/英语/'
    table(z, entry(root + 'student/听说任务.csv'), student)
    table(z, entry(root + 'teacher/听说任务参考.csv'), teacher)


def write_group(z, grade, subject, rows, data, activities, commit, files, page_pairs=None, entries=None, notes=None):
    questions, titles, links, editions, _ = data
    folder = f'grade-{grade}/{subject}/'
    student, teacher = [SHEET], [KEY]
    guide = [HEADER + ['同科知识点', '同科关联理由', '跨科路径名称', '逐步关联理由',
                       '课堂任务', '观察要点', '再次观察']]
    sources = [['题号', '知识点编号', '主年级', '版本', '册次', '单元', '教材位置', '参考来源', '阅读入口']]
    pages = [['知识点编号', '知识点', '主年级', '选练年级', '用途', '资料类型', '版本', '册次',
              '单元', '栏目', '位置', '原页', '阅读入口', '基础题', '迁移题']]
    audio = {}
    standards = [['知识点编号', '知识点', '教材基础题', '教材迁移题', '对应方式', '课标或活动条目',
                  '登记基础题', '登记迁移题']]
    observations = [['知识点编号', '知识点', '课标活动', '课堂任务', '首次用语与准备', '首次观察要点',
                     '首次表现', '再次观察', '再次观察要点', '再次表现', '提示或条件变化', '课前基础题', '课前迁移题']]
    figures = observed = 0
    for row in rows:
        key, peer = row[2], row[8]
        chain = row[9].split(' → ')
        reasons = [links[frozenset(pair)] for pair in zip(chain, chain[1:])]
        activity = activities.get(key, {})
        if activity:
            observations.append([key, titles[key], activity['section'], activity['action'], activity['cue'],
                                 activity['first_look'], '', activity['recheck'], activity['observable'],
                                 '', '', activity['basic'], activity['transfer']])
        observed += bool(activity)
        guide.append(row + [titles[peer], links[frozenset((key, peer))],
                            ' → '.join(titles[k] for k in chain), ' / '.join(reasons),
                            *(activity.get(k, '') for k in ('action', 'observable', 'recheck'))])
        seen = set()
        ids = row[6:8] + row[11:13]
        if page_pairs is not None:
            e, pair, matches = page_pairs[key]
            if activity:
                kind, section, registered = '预备级课堂观察', row[5], row[6:8]
            elif matches:
                kind, section, registered = '教材两题同条登记', matches[0][1], pair
            else:
                kind, section, registered = '另用登记题组', row[5], row[6:8]
            standards.append([key, row[3], *pair, kind, section, *registered])
            level = e.get('grade', grade)
            pages.append([key, row[3], grade, level, '同年级' if level == grade else '低年级复习',
                          source_type(e), e['name'], e['volume'], e['unit'], e['chapter'],
                          e['location'], e['reference'], e.get('reader', ''), *pair])
            ids += pair
        for i, qid in enumerate(ids):
            item = questions[qid]
            if (item['topic'] != key or bool(item.get('transfer')) != bool(i % 2)
                    or (2 <= i < 4 and item.get('textbook_only'))):
                raise ValueError(qid)
            if qid in seen:
                continue
            seen.add(qid)
            if item.get('textbook_only') and not editions[qid] and not (
                    page_pairs is not None and qid in page_pairs[key][1]):
                raise ValueError(f'No matching edition in Grade {grade}: {qid}')
            sources.extend(editions[qid])
            image = sound = ''
            if fig := item.get('figure'):
                figures += 1
                image = f'figures/{figures:04}.svg'
                z.writestr(entry(folder + 'student/' + image), figure_svg(fig))
            if name := item.get('audio'):
                if name not in audio:
                    audio[name] = recording(z, folder + 'student/', name, len(audio) + 1, commit, files)
                sound = audio[name]
            task, solution = question_rows(item, grade, row[3], image, sound)
            student.append(task)
            teacher.append(solution)
    table(z, entry(folder + 'student/题目.csv'), student)
    table(z, entry(folder + 'teacher/答案.csv'), teacher)
    table(z, entry(folder + 'teacher/选练.csv'), guide)
    table(z, entry(folder + 'teacher/教材.csv'), sources)
    if observed:
        table(z, entry(folder + 'teacher/预备级观察记录.csv'), observations)
    if page_pairs is not None:
        table(z, entry(folder + 'teacher/同页选练.csv'), pages)
        table(z, entry(folder + 'teacher/同页课标.csv'), standards)
        table(z, entry(folder + 'teacher/年级与学段.csv'),
              stage_guide(rows, pages, standards, entries, notes))
        table(z, entry(folder + 'teacher/课标查阅.csv'),
              curriculum_guide(subject, standards, entries, activities))
    return [grade, subject, len(rows), len(student) - 1, figures, len(audio), observed]


def build(output, commit=None, *, include_pages=False, prepare_archive=None):
    files = audio_files(commit)
    groups = defaultdict(list)
    for row in collect():
        groups[row[1], row[0]].append(row)
    page_pairs = {} if include_pages else None
    entries = curriculum_entries() if include_pages else None
    notes = None
    if include_pages:
        # The first guidance file is also embedded verbatim in the R715 release.
        notes = read('practice/math-stage-notes.json')
        additions = read('practice/math-stage-additions.json')
        if notes.keys() & additions.keys():
            raise ValueError('Duplicate cross-stage guidance')
        notes.update(additions)
    volume_pairs = [] if include_pages else None
    data = materials(groups, page_pairs, volume_pairs)
    if prepare_archive is not None:
        prepare_archive(data[0], data[2])
    activities = {t['topic']: t for t in read('practice/english-preparatory-topics.json')}
    cues = read('practice/english-preparatory-cues.json')
    if len(cues) != len(activities) or {c['topic'] for c in cues} != activities.keys():
        raise ValueError('Expected one initial observation per preparatory activity')
    for cue in cues:
        if not cue['cue'].strip() or not cue['first_look'].strip():
            raise ValueError(f"Missing initial observation for {cue['topic']}")
        activities[cue['topic']].update(cue=cue['cue'], first_look=cue['first_look'])
    summary = [['年级', '学科', '知识点', '去重题数', '配图', '录音', '课堂观察']]
    with output.open('xb') as stream:
        try:
            with ZipFile(stream, 'w') as z:
                for (grade, subject), rows in sorted(groups.items()):
                    summary.append(write_group(z, grade, subject, rows, data, activities, commit, files,
                                               page_pairs, entries, notes))
                if include_pages:
                    write_volume_pairs(z, volume_pairs, data, entries)
                    write_listening(z, groups, page_pairs, entries, activities)
                write_english_cards(z, data)
                write_edition_practice(z, data, entries if entries is not None else curriculum_entries())
                write_performance_tasks(z, groups)
                write_review_tasks(z, groups, data)
                table(z, entry('summary.csv'), summary)
                media = '录音列链接到 GitHub，需要联网播放。' if commit else '录音列指向 student 目录下的 WAV 文件。'
                pages_note = (
                    '数学和英语的分册补充题按选练年级使用，在教师目录查答案与出处。补充题单列，不计入主表汇总。\n'
                    '二年级英语听说任务由教师朗读，按编号和练习栏查对应脚本。学生只看任务，教师记录实际表现。\n'
                    '同页选练表的两道题指向同一条原页记录。优先使用教材，其次使用课标或补充资料。按题号查题目表与答案表。\n'
                    '在本地服务按选练年级、版本、册次和栏目选题。栏目下如有多题，按表中题号查指定题。\n'
                    '先看资料类型和用途。低年级复习沿用所列年级的题组。课标资料与补充资料单独标明。\n'
                    '年级与学段表对照同页选练和选练两组题。分条查阅时分别看两处课标原文。学段按六三学制对照，五四教材另有说明，教学建议供选练参考。\n'
                    '同页课标表核对教材两题是否在同一条课标下登记。标为“另用登记题组”时，按最后两列题号查课标题。\n'
                    '课标查阅表按同页课标表的顺序列出考查内容概括、起始印刷页和原文链接。概括适用于整条，单题可能只涉及其中一项。\n'
                    '预备级课堂观察的最后两列是课前题，课堂任务及观察要点见选练表。\n'
                ) if include_pages else ''
                z.writestr(entry('README.txt'), (
                    '解压后按年级和学科选择目录。CSV 请按文本导入，公式符号前的保护性单引号可略去。\n'
                    '学生只需 student 目录。配图路径相对题目表。' + media + '\n'
                    '教师按选练表的知识点和题号选择基础题与迁移题，再到答案表核对。教材表只列在该年级明确关联题号的版本。教材专项题请按对应教材使用，'
                    '不限教材时选“普通基础题”和“普通迁移题”两列。相同题号只收录一次。\n' + pages_note +
                    '三至九年级英语课堂活动按编号查教师参考。课标登记题号供另行选练，课堂任务接受等义表达。\n'
                    '六年级数英另附跨版选练与教师参考。按选用版本查原页，课堂题为自编，不计入诊断题量。英语 EN6X 与 EN6B 按同号搭配。\n'
                    '六年级英语另有原创任务与教师参考。两类活动均独立于教材原页题和题量统计。\n'
                    '一至九年级数学和三至九年级英语另附关联练习。听辨任务请教师按参考表朗读。活动按编号查阅，不计入诊断题数。\n'
                    '一、二年级英语请先读预备级观察记录中的首次用语，记录第一次观察，再变换情境复查。记录实际表现和提示，未观察到的项目留空。\n'
                    '跨科箭头表示查阅顺序。预备级英语需另做课堂活动，课前作答不能代替课堂观察。\n'
                ).encode('utf-8-sig'))
        except BaseException:
            stream.close()
            output.unlink(missing_ok=True)
            raise
    print(sum(len(rows) for rows in groups.values()), len(data[0]), len(groups))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('--audio-commit', help='Use GitHub links to recordings at this full commit instead of embedding WAV files')
    parser.add_argument('--page-pairs', action='store_true', help='Add a pair from one page placement per topic')
    args = parser.parse_args()
    build(args.output, args.audio_commit, include_pages=args.page_pairs)
