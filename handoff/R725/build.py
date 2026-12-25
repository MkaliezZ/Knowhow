"""Build the R725 grade/volume lookup and three self-contained offline workbooks."""
from collections import Counter, defaultdict
from hashlib import sha256
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
TEMPLATE = HERE.parent / 'R723'
shared = runpy.run_path(str(TEMPLATE / 'build.py'))
from export_core_practice import KEY, SHEET, figure_svg, question_rows
from export_grade_practice import build as grade_pack, curriculum_entries, entry
from grade_nine_routes import CONTENT, SOURCES
from grade_stage import edition_note
from page_reference import page_numbers

read, table, valid, alignment = (shared[key] for key in ('read', 'table', 'valid', 'alignment'))
SUBJECTS = {'数学': 'math', '英语': 'english'}
PACKS = {'M': 'math', 'P': 'english-1-6', 'J': 'english-7-9', 'I': 'index'}
BASELINE = '0dfbe5fcf146a1469de44461d4825033bf730e41'


def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(',', ':'))


def name(prefix):
    return 'Knowhow-R725-' + PACKS[prefix] + '.zip'


def bundle(prefix, files):
    files['使用说明.txt'] = (HERE / '使用说明.txt').read_bytes()
    hashes = {n: sha256(v).hexdigest() for n, v in sorted(files.items())}
    files['sha256.json'] = (json.dumps(hashes, ensure_ascii=False, indent=2) + '\n').encode()
    path = HERE / name(prefix)
    tmp = path.with_suffix('.tmp')
    with ZipFile(tmp, 'w') as z:
        for n, v in sorted(files.items()):
            z.writestr(entry(n), v)
    tmp.replace(path)
    return sha256(path.read_bytes()).hexdigest()


def category(subject, grade):
    return 'M' if subject == '数学' else 'P' if grade <= 6 else 'J'


def build_book(prefix, records, bank, topics, review, entries, prep, links_for, lessons):
    files, exercises, codes, groups = {}, {}, {}, []
    questions, keys = [['练习号', *SHEET]], [['练习号', *KEY]]
    selected = [['组号', '学科', '选练年级', '版本', '册次', '单元', '栏目', '印刷页', '教材位置', '教材出处',
                 '阅读入口', '知识点编号', '知识点', '主年级', '基础练习号', '迁移练习号', '课堂组号', '对应方式',
                 '课标条目或备课参照', '条目起始页', '课标原文', '使用方式', '使用提示', '学制说明']]
    routes = [['组号', '关联', '学科', '年级', '知识点编号', '知识点', '经由知识点', '第一步理由', '第二步理由',
               '关联点基础题号', '关联点迁移题号']]
    tips = [['组号', '核对依据', '课堂提示', '备课参照基础题号', '备课参照迁移题号', '观察活动', '观察要点']]
    extra = [['课堂组号', '配套组号', '年级', '知识点', '基础练习号', '迁移练习号', '备课条目', '原页观察与课堂建议']]
    curriculum = [['学科', '条目', '考查内容概括', '起始印刷页', '课标原文']]
    used = set()

    def task(q):
        key = q['id']
        if key in codes:
            return codes[key]
        code = f'Q{prefix}{len(codes)+1:04d}'
        codes[key] = code
        _, grade, title = topics[q['topic']]
        audio = figure = ''
        if q.get('figure'):
            figure = f'figures/{code}.svg'
            files['student/' + figure] = figure_svg(q['figure'])
        if q.get('audio'):
            source = q['audio']
            valid(source == Path(source).name and source.endswith('.wav'), source)
            data = (CONTENT / 'audio' / source).read_bytes()
            audio = f'audio/{sha256(data).hexdigest()[:16]}.wav'
            files['student/' + audio] = data
        sheet, answer = question_rows(q, grade, title, figure, audio)
        questions.append([code, *sheet])
        keys.append([code, *answer])
        exercises[code] = dict(mode=sheet[4], type=sheet[3], prompt=q['prompt'], options=q.get('options', []),
                               unit=sheet[11], caption=sheet[12], figure=figure, audio=audio)
        return code

    classroom = []
    for group, key, grade, page, kind, section, label, instruction in records:
        subject, main, title = topics[key]
        ids = page['diagnostic_questions']
        pair = [[], []]
        for qid in ids:
            q = bank[qid]
            valid(q['topic'] == key and not q.get('preview'), qid)
            pair[bool(q.get('transfer'))].append(task(q))
        valid(all(pair), group)
        card = dict(id=group, grade=grade, subject=subject, edition=page['name'], volume=page['volume'],
                    unit=page['unit'], chapter=page['chapter'], kind=kind, questions=pair[0]+pair[1])
        groups.append(card)
        check = review[group]
        activity = prep.get(key, {})
        tips.append([group, check['reason'], check['tip'], *check['peer'],
                     activity.get('action', ''), activity.get('observable', '')])
        for path in links_for(key, grade):
            routes.append([group, *path])
        activity_id = ''
        if group in lessons:
            activity_id = 'T' + group
            classroom.append((card, key, lessons[group]))
        used.add((subject, section))
        selected.append([group, subject, grade, page['name'], page['volume'], page['unit'], page['chapter'],
                         page_numbers(page)[0] if page.get('reference') else '', page['location'],
                         page.get('reference', ''), page.get('reader', ''), key, title, main,
                         *['、'.join(a) for a in pair], activity_id, kind, section, *entries[subject, section][1:],
                         label, instruction, edition_note(subject, grade, page['name'])])

    diagnostics = len(codes)
    for card, key, lesson in classroom:
        group = card['id']
        valid(lesson['topic'] == key and lesson['grade'] == card['grade'], group)
        ids = []
        for mode in ('basic', 'transfer'):
            q = lesson[mode]
            ids.append(task(dict(id=f'R725-{group}-{mode}', topic=key, type='text', transfer=mode == 'transfer',
                                 prompt=q['prompt'], accepted=[q['answer']], hint='用材料中的线索或计算说明理由。',
                                 feedback=q['explanation'])))
        groups.append(dict(card, id='T'+group, kind='原创课堂题', questions=ids,
                           chapter=group + ' · ' + topics[key][2]))
        used.add((card['subject'], lesson['section']))
        extra.append(['T'+group, group, card['grade'], topics[key][2], *ids, lesson['section'], lesson['note']])
    for subject, section in sorted(used):
        curriculum.append([subject, section, *entries[subject, section]])
    for n, rows in [('student/题目', questions), ('teacher/答案', keys), ('teacher/分册选练', selected),
                    ('teacher/关联', routes), ('teacher/课堂提示', tips), ('teacher/课标查阅', curriculum),
                    ('teacher/课堂题', extra)]:
        files[n+'.csv'] = table(rows)
    page = (HERE / 'worksheet.html.in').read_text()
    valid(page.count('<!--data-->') == 1, 'Missing worksheet data marker')
    data = compact(dict(rows=groups, questions=exercises)).replace('<', r'\u003c')
    files['student/练习.html'] = page.replace('<!--data-->', data).encode()
    counts = dict(entries=len(records), diagnostics=diagnostics, lessons=len(classroom),
                  audio=sum(n.endswith('.wav') for n in files), figures=sum(n.endswith('.svg') for n in files),
                  sections=len(used), status=Counter(r[4] for r in records))
    return counts, bundle(prefix, files), {k for k in codes if k in bank}


def build():
    grade_path = HERE / 'Knowhow-R725-grades-1-9.zip'
    temp = grade_path.with_suffix('.tmp')
    grade_pack(temp, '6b4817cf7362d942be2cf125a872ba5b126ea394', include_pages=True)
    temp.replace(grade_path)
    topics, books, bank, ordinary, links = shared['collect']()
    entries = curriculum_entries()
    prep = {r['topic']: r for r in read(CONTENT / 'practice/english-preparatory-topics.json')}
    # Use the previously released main-grade lookup to distinguish review material
    # from registration of an entire textbook set. The main routes are unchanged.
    with ZipFile(TEMPLATE / 'Knowhow-R723-grade-routes.zip') as z:
        rows = shared['csv'].reader(shared['io'].TextIOWrapper(z.open('grade-routes.csv'), encoding='utf-8-sig'))
        next(rows)
        main = {r[2]: r[5:8] for r in rows}
    direct = defaultdict(set)
    for subject, (filename, src) in SOURCES.items():
        for row in read(CONTENT / f'standards/{filename}.json')[src]:
            listed = set(row['topics'])
            for qid in row['questions']:
                if qid in bank and bank[qid]['topic'] in listed:
                    direct[qid].add(row['section'])

    def links_for(key, grade):
        for same in (True, False):
            path = shared['path_for'](key, grade, same, topics, ordinary, links)
            end = path[-1]
            mid = path[0] if len(path) == 2 else ''
            yield ['同科' if same else '跨科', *topics[end][:2], end, topics[end][2], mid,
                   links[key][path[0]], links[mid][end] if mid else '', ordinary[end][False], ordinary[end][True]]

    claimed = {}
    for file in SUBJECTS.values():
        for row in read(HERE / f'{file}.json'):
            key = row['topic']
            for grade, n in row['records']:
                sig = key, grade, n
                valid(sig not in claimed and topics[key][1] <= grade <= 9, sig)
                valid(books[key][n]['diagnostic_questions'] == row['questions'], sig)
                claimed[sig] = row
    lesson_list = read(HERE / 'lessons.json')
    activities = {(r['topic'], r['grade'], r['n']): r for r in lesson_list}
    valid(len(activities) == len(lesson_list) and activities.keys() <= claimed.keys(), 'Lesson origins')

    counts, links_count = Counter(), Counter()
    heading = ['学科', '选练年级', '版本', '册次', '单元', '栏目', '印刷页', '教材位置', '教材出处', '阅读入口',
               '知识点编号', '知识点', '主年级', '年级关系']
    fields = ['本批组号', '基础题库题号', '迁移题库题号', '对应方式', '条目或备课参照', '课标原文',
              '使用方式', '同科复习', '跨科经由', '跨科复习']
    files = {}
    book_data = defaultdict(list)
    lessons, review = {}, {}
    lookup, unassigned = {}, {}
    for key, pages in books.items():
        subject, main_grade, title = topics[key]
        for n, page in enumerate(pages):
            level = page.get('grade', main_grade)
            lo, hi = page.get('grade_range', (level, level))
            for grade in range(max(1, lo), min(9, hi) + 1):
                sig = key, grade, n
                relation = '提前选练' if grade < main_grade else '同年级' if grade == main_grade else '后续复习'
                prefix = category(subject, grade)
                meta = [subject, grade, page['name'], page['volume'], page.get('unit', ''), page.get('chapter', ''),
                        page_numbers(page)[0] if page.get('reference') else '', page.get('location', ''),
                        page.get('reference', ''), page.get('reader', ''), key, title, main_grade, relation]
                ids = page.get('diagnostic_questions')
                if not ids:
                    unassigned.setdefault(prefix, [heading]).append(meta)
                    continue
                common = set.intersection(*(direct[q] for q in ids))
                valid(all(bank[q]['topic'] == key for q in ids), sig)
                modes = [[q for q in ids if bool(bank[q].get('transfer')) == mode] for mode in (False, True)]
                valid(all(modes), sig)
                check = claimed.pop(sig, None)
                group = ''
                if common:
                    def rank(section):
                        return alignment(subject, grade, section)[0], section
                    section = check['section'] if check else min(common, key=rank)
                    valid(section in common and main_grade <= 9, sig)
                    kind = '同条登记'
                elif main_grade > 9:
                    kind, section = '高中拓展', ''
                elif key in prep:
                    section = prep[key]['section']
                    kind = '课堂观察' if grade == main_grade else '预备级复习'
                else:
                    valid(check and not check['section'], sig)
                    kind, section = '另查题组', main[key][0]
                label, instruction = alignment(subject, grade, section)[1:] if section else ('教材拓展', '')
                if kind == '另查题组':
                    label, instruction = '备课参照', '本组未作整组登记。按课堂提示中的备课题号另查主年级题组。'
                elif kind == '预备级复习':
                    label, instruction = '复习参考', '本组另有教材任务。观察活动只供回顾，不用作本册达标线。'
                if check:
                    group = f'{prefix}{len(book_data[prefix])+1:04d}'
                    review[group] = dict(check, peer=main[key][1:])
                    book_data[prefix].append((group, key, grade, page, kind, section, label, instruction))
                    if sig in activities:
                        activity = activities[sig]
                        valid(page['reference'] == activity['reference'] and activity['section'] == section, sig)
                        lessons[group] = activity
                same, cross = links_for(key, grade)
                counts[kind] += 1
                links_count['经同科' if cross[5] else '直接跨科'] += 1
                lookup.setdefault(prefix, [heading + fields]).append([
                    *meta, group, *['、'.join(part) for part in modes], kind, section,
                    entries[subject, section][-1] if section else '', label, same[3], cross[5], cross[3]])
    valid(not claimed and len(lessons) == len(activities), 'Unmatched teaching records')
    for prefix, rows in lookup.items():
        files[PACKS[prefix] + '/有题号.csv'] = table(rows)
    for prefix, rows in unassigned.items():
        files[PACKS[prefix] + '/未单列题号.csv'] = table(rows)
    hashes = {name('I'): bundle('I', files)}
    hashes[grade_path.name] = sha256(grade_path.read_bytes()).hexdigest()
    stats, ids = {}, set()
    for prefix in ('M', 'P', 'J'):
        info, digest, bank_ids = build_book(prefix, book_data[prefix], bank, topics, review,
                                             entries, prep, links_for, lessons)
        hashes[name(prefix)] = digest
        stats[prefix] = info
        ids.update(bank_ids)
        print(prefix, info, flush=True)
    state = dict(revision='R725', baseline=BASELINE, index=counts, paths=links_count,
                 unassigned=sum(len(rows)-1 for rows in unassigned.values()), entries=len(review),
                 topics=len({r['topic'] for r in review.values()}), diagnostics=len(ids),
                 lessons=len(lessons), workbooks=stats, archives=hashes)
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state['index'], state['paths'], 'unassigned', state['unassigned'], 'unique', len(ids))


if __name__ == '__main__':
    build()
