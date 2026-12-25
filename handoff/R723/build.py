"""Export the R723 textbook selections, keeping the teaching grade separate from the topic grade."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import sys
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import KEY, SHEET, figure_svg, question_rows, safe
from export_grade_practice import curriculum_entries, entry, standard_rows
from grade_nine_routes import CONTENT, SOURCES
from grade_stage import edition_note, english_use, reference_level
from page_reference import page_numbers

PREFIX = {'数学': 'M', '英语': 'E'}


def read(path):
    return json.loads(path.read_bytes())


def table(rows):
    stream = io.StringIO(newline='')
    csv.writer(stream).writerows([[safe(value) for value in row] for row in rows])
    return stream.getvalue().encode('utf-8-sig')


def valid(condition, message):
    if not condition:
        raise ValueError(message)


def collect():
    topics, book, questions = {}, {}, {}
    ordinary, links = defaultdict(dict), defaultdict(dict)
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(path)
        for t in data['topics']:
            k = t['id']
            topics[k] = (t['subject'], t['grade'], t['title'])
            if t['subject'] in PREFIX:
                book[k] = t['editions']
        for q in data['questions']:
            if not q.get('preview'):
                questions[q['id']] = q
                if not q.get('textbook_only'):
                    ordinary[q['topic']].setdefault(bool(q.get('transfer')), q['id'])
        for e in data['links']:
            if e['reason'].strip():
                a, b = e['prerequisite'], e['unlocks']
                links[a][b] = links[b][a] = e['reason']
    return topics, book, questions, ordinary, links


def select(topics, book):
    reviewed = []
    for name in ('math', 'english'):
        for r in read(HERE / f'{name}.json'):
            k = r.get('lesson', r)['topic']
            page = r['current']
            grade = page.get('grade', topics[k][1])
            reviewed.append((k, book[k].index(page), grade))
    valid(len(reviewed) == len(set(reviewed)) == 89, 'Reviewed pages')
    found = dict.fromkeys(reviewed, '本批核对')
    for key, pages in book.items():
        main = topics[key][1]
        for index, page in enumerate(pages):
            if not page.get('diagnostic_questions'):
                continue
            level = page.get('grade', main)
            lo, hi = page.get('grade_range', (level, level))
            for grade in range(max(1, lo), min(main - 1, 9, hi) + 1):
                found.setdefault((key, index, grade), '提前选练')
    for (key, index, grade), kind in found.items():
        yield key, grade, book[key][index], kind


def path_for(key, grade, same, topics, ordinary, links):
    """Use the chosen grade, even when a later grade holds the ordinary pair."""
    subject = topics[key][0]

    def eligible(k):
        return k != key and 1 <= topics[k][1] <= grade and len(ordinary[k]) == 2

    candidates = [k for k in links[key] if eligible(k)]
    for peer in candidates:
        if (topics[peer][0] == subject) == same:
            return [peer]
    if not same and topics[key][1] <= grade:
        for mid in candidates:
            for peer in links[mid]:
                if eligible(peer) and topics[peer][0] != subject:
                    return [mid, peer]
    raise ValueError((key, grade, same))


def alignment(subject, grade, section):
    target = reference_level(subject, grade)
    if subject == '英语':
        try:
            label, note = english_use(grade, section)
        except ValueError:
            return 2, '跨级查阅', '对照条目标注的年级或级别，不作为本册统一达标要求。'
        return (1 if section.startswith('附录') else 0), label, note
    if section.startswith(target):
        return 0, '同学段', '按本册进度选练，观察学生能否解释做法。'
    return 2, '跨学段查阅', '仅取本册涉及的步骤，不按另一学段考查全题。'


def build(*, output=HERE, revision='R723', baseline='d9e85f377c616efcb9a78a84236a7cefb3c7fffe',
          supplement=None):
    pack = output / f'Knowhow-{revision}-handoff.zip'
    topics, book, bank, ordinary, links = collect()
    selection = list(select(topics, book))
    ids = {q for _, _, page, _ in selection for q in page['diagnostic_questions']}
    evidence = standard_rows({q: bank[q] for q in ids}, topics)
    entries = curriculum_entries()
    by_topic, reference = defaultdict(list), {}
    for subject, (filename, source) in SOURCES.items():
        for index, row in enumerate(read(CONTENT / f'standards/{filename}.json')[source]):
            code = PREFIX[subject] + f'S{index+1:04d}'
            for k in row['topics']:
                by_topic[k].append(code)
            reference[code] = (subject, row['section'], *entries[subject, row['section']])

    files, cards, exercises, codes = {}, [], {}, {}
    names = Counter()
    totals = Counter()
    used_refs = set()
    materials = [['练习号', *SHEET]]
    keys = [['练习号', *KEY]]
    pages = [['组号', '类别', '选练年级', '学科', '版本', '册次', '单元', '栏目', '印刷页', '教材位置',
              '教材原页', '阅读入口', '知识点编号', '知识点', '主年级', '早于主年级', '基础练习号',
              '迁移练习号', '课标对应', '查阅编号', '课标条目', '使用方式', '教学提示', '学制说明']]
    paths = [['组号', '关联', '学科', '年级', '知识点编号', '知识点', '经由知识点', '第一步理由', '第二步理由',
              '关联点普通基础题号', '关联点普通迁移题号']]
    index = [['练习号', '题库题号', '直接登记的课标编号']]
    notes = [['组号', '教材核查或延伸说明', '课堂追问']]
    refs = [['查阅编号', '学科', '课标条目', '考查内容概括', '起始印刷页', '课标原文']]

    def add_task(q, title, main, classroom=False):
        qid = q['id']
        if qid in codes:
            return codes[qid]
        code = f'Q{len(codes)+1:04d}'
        codes[qid] = code
        figure = audio = ''
        if q.get('figure'):
            figure = f'figures/{code}.svg'
            files['student/' + figure] = figure_svg(q['figure'])
        if q.get('audio'):
            raw = q['audio']
            valid(Path(raw).name == raw and raw.endswith('.wav'), raw)
            # Keep descriptive recording names and answer clues out of the student directory.
            sound = (CONTENT / 'audio' / raw).read_bytes()
            audio = f'audio/{sha256(sound).hexdigest()[:16]}.wav'
            files['student/' + audio] = sound
        task, solution = question_rows(q, main, title, figure, audio)
        exercises[code] = dict(mode=task[4], type=task[3], prompt=q['prompt'], options=q.get('options', []),
                               unit=task[11], caption=task[12], figure=figure, audio=audio)
        materials.append([code, *task])
        keys.append([code, *solution])
        subject = topics[q['topic']][0]
        listed = [PREFIX[subject] + f'S{i+1:04d}' for i, _ in sorted(evidence[qid])]
        index.append([code, qid, '、'.join(listed) or ('课堂延伸' if classroom else '无题号登记')])
        used_refs.update(listed)
        return code

    def add_row(k, grade, page, kind, tasks, lesson=None):
        subject, main, title = topics[k]
        names[subject] += 1
        group = PREFIX[subject] + f'{names[subject]:04d}'
        parts = [[], []]
        for q in tasks:
            valid(q['topic'] == k and not q.get('preview'), q['id'])
            parts[bool(q.get('transfer'))].append(add_task(q, title, main, bool(lesson)))
        valid(all(parts), group)
        cards.append(dict(id=group, grade=grade, subject=subject, edition=page['name'], volume=page['volume'],
                          unit=page['unit'], chapter=page['chapter'], kind=kind, questions=parts[0]+parts[1]))
        common = set.intersection(*(set(evidence[q['id']]) for q in tasks))
        if lesson:
            label = '课堂参考'
            refs_for_row = [c for c in by_topic[k] if reference[c][1] == lesson['section']]
            valid(refs_for_row, group)
        elif common:
            label = '同条登记'
            refs_for_row = [PREFIX[subject] + f'S{i+1:04d}' for i, _ in common]
        elif by_topic[k]:
            label = '按知识点查阅'
            refs_for_row = by_topic[k]
        else:
            label, refs_for_row = '无义教条目', []
        totals[label] += 1
        if grade < main and not lesson:
            totals['提前' + label] += 1
        if kind == '本批核对':
            valid(common, group)
        if refs_for_row:
            def rank(c):
                return alignment(subject, grade, reference[c][1])[0], c
            ref = min(refs_for_row, key=rank)
            used_refs.add(ref)
            section = reference[ref][1]
            _, use, tip = alignment(subject, grade, section)
        else:
            ref = section = ''
            use, tip = '教材拓展', '仅按本册活动选用，不据高年级知识点推定义务教育达标要求。'
        printed = page_numbers(page)[0] if page.get('reference') else ''
        pages.append([group, kind, grade, subject, page['name'], page['volume'], page['unit'], page['chapter'],
                      printed, page['location'], page.get('reference', ''), page.get('reader', ''), k, title, main,
                      '是' if grade < main else '否', *['、'.join(v) for v in parts], label, ref, section, use,
                      tip, edition_note(subject, grade, page['name'])])
        for same in (True, False):
            path = path_for(k, grade, same, topics, ordinary, links)
            target = path[-1]
            second = len(path) == 2
            paths.append([group, '同科' if same else '跨科', *topics[target][:2], target, topics[target][2],
                          path[0] if second else '', links[k][path[0]], links[path[0]][target] if second else '',
                          ordinary[target][False], ordinary[target][True]])
        return group

    early = Counter()
    for k, grade, page, kind in selection:
        group = add_row(k, grade, page, kind, [bank[q] for q in page['diagnostic_questions']])
        if grade < topics[k][1]:
            early[topics[k][0]] += 1
    valid(early == {'英语': 7289, '数学': 283}, early)
    diagnostic = len(codes)
    for r, card in zip(read(HERE / 'math.json') + read(HERE / 'english.json'), cards):
        notes.append([card['id'], r['lesson']['note'] if 'lesson' in r else r['evidence'], r.get('follow_up', '')])
    for r in read(HERE / 'math.json') + read(HERE / 'english-activities.json'):
        lesson = r['lesson']
        k = lesson['topic']
        if 'current' in r:
            page = r['current']
        else:
            page = dict(r['original'], location=f"印刷第{r['printed']}页 · " + r['evidence'],
                        chapter=r['chapter'], reference=r['reference'])
        tasks = []
        for mode, key in enumerate(('basic', 'transfer')):
            task = lesson[key]
            tasks.append(dict(id=f"R723-{PREFIX[topics[k][0]]}-{lesson.get('id', r.get('index'))}-{key}",
                              type='text', topic=k, transfer=bool(mode), prompt=task['prompt'],
                              accepted=[task['answer']], hint='请说说自己的依据。', feedback=task['explanation']))
        code = add_row(k, page['grade'], page, '课堂延伸', tasks, r)
        notes.append([code, lesson['note'], '简答题可接受有依据的等义回答。'])
    if supplement:
        supplement(topics, pages, notes, files, add_row)
    for ref in sorted(used_refs):
        refs.append([ref, *reference[ref]])
    for name, data in [('student/题目', materials), ('teacher/答案', keys), ('teacher/分册选练', pages),
                       ('teacher/关联', paths), ('teacher/逐题课标', index), ('teacher/课标查阅', refs),
                       ('teacher/课堂提示', notes)]:
        files[name + '.csv'] = table(data)
    data = json.dumps(dict(rows=cards, questions=exercises), ensure_ascii=False, separators=(',', ':'))
    layout = (HERE / 'worksheet.html.in').read_text(encoding='utf-8')
    valid(layout.count('<!--data-->') == 1, 'Worksheet template')
    files['student/练习.html'] = layout.replace('R723', revision).replace('<!--data-->', data.replace('<', r'\u003c')).encode()
    files['使用说明.txt'] = (output / '使用说明.txt').read_bytes()
    files['teacher/拓展选练.md'] = (HERE / 'extensions.md').read_bytes()
    counts = dict(groups=len(cards), diagnostics=diagnostic, classroom=len(codes)-diagnostic,
                  audio=sum(p.endswith('.wav') for p in files), figures=sum(p.endswith('.svg') for p in files),
                  references=len(refs)-1, early=early, alignment=totals)
    manifest = dict(revision=revision, baseline=baseline, counts=counts,
                    sha256={path: sha256(data).hexdigest() for path, data in sorted(files.items())},
                    archives={p.name: sha256(p.read_bytes()).hexdigest()
                              for p in sorted(output.glob('*.zip')) if p != pack})
    files['state.json'] = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode()
    tmp = pack.with_suffix('.tmp')
    with ZipFile(tmp, 'w') as archive:
        for name, data in sorted(files.items()):
            archive.writestr(entry(name), data)
    tmp.replace(pack)
    (output / 'state.json').write_bytes(files['state.json'])
    print(counts)


if __name__ == '__main__':
    build()
