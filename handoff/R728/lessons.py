"""Join classroom work to the actual textbook entry, without changing the bank's evidence."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R727'
shared = runpy.run_path(str(HERE.parent/'R723/build.py'))
collect, read, table, valid = (shared[k] for k in ('collect', 'read', 'table', 'valid'))
from export_core_practice import KEY, SHEET, question_rows
from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT
from grade_stage import edition_note, english_use, reference_level
from locator import locate

MARKER = '<script id="data" type="application/json">'
TITLES = {
    'M5-0535': ('根据要回答的问题选择统计图', 'math.bar-or-line-purpose'),
    'M6-0569': ('用对应量的比值检验正比例', 'math.direct-proportion-invariant-quotient'),
    'E8-6804': ('结合语境听出感叹词表达的心情',
                'english.conversation-attitude-change-compare-before-and-after-evidence'),
    'E9-8733': ('读懂 expect … of … 中的对象和要求', 'english.read-a-fixed-phrase-as-one-vocabulary-entry'),
}


def indexes():
    path = BASE/'Knowhow-R727-pages.zip'
    valid(sha256(path.read_bytes()).hexdigest() == read(BASE/'pages-state.json')['sha256'], path)
    with ZipFile(path) as archive:
        for name in archive.namelist():
            if name.endswith('.html') and name != 'index.html':
                raw = archive.read(name).decode().split(MARKER)[1].split('</script>')[0]
                yield name, json.loads(raw)


def update(row, corrections):
    if change := corrections.get(row['id']):
        valid(row['topic'] == change['topic'] and row['reference'] == change['reference'], row['id'])
        valid(all(row[k] == v for k, v in change['before'].items()), row['id'])
        row.update(change['after'])
    row.update(locate(row))
    return row


def sources():
    return {s['topic']: s for s in read(HERE.parent/'R691/english.json')}


def notes():
    result = {}
    for name, size in [('prep', 82), ('primary', 26), ('junior', 32)]:
        data = read(HERE/f'{name}.json')
        valid(len(data) == size and not result.keys() & data.keys(), name)
        result.update(data)
    return result


def compile_lessons(pages, files):
    topics, books, bank, ordinary, links = collect()
    curricula = curriculum_entries()
    direct = standard_rows(bank, topics)
    activities = {x['topic']: x for x in read(CONTENT/'practice/english-preparatory-topics.json')}
    originals = sources()
    notes_by_id = notes()
    extra = read(HERE/'extra.json')
    valid(extra.keys() <= pages.keys() and sum(map(len, extra.values())) == 8, 'Extra pages')
    valid(notes_by_id.keys() == pages.keys(), 'Unmatched activities')
    stored, prompts = {}, set()
    sheets, answers = [['练习号', *SHEET]], [['练习号', *KEY]]

    def bank_item(qid, mode, key):
        q = bank[qid]
        valid(q['topic'] == key and bool(q.get('transfer')) == (mode == '迁移'), qid)
        if qid not in stored:
            short = f'Q{len(stored)+1:04d}'
            audio = ''
            if source := q.get('audio'):
                valid(Path(source).name == source and source.endswith('.wav'), qid)
                audio = f'audio/{short}.wav'
                files['student/'+audio] = (CONTENT/'audio'/source).read_bytes()
            valid(not q.get('figure'), qid)
            task, answer = question_rows(q, topics[key][1], topics[key][2], '', audio)
            sheets.append([short, *task])
            answers.append([short, *answer])
            solution = answer[4]
            if q['type'] == 'text':
                solution = ' 或 '.join(q['accepted'])
            elif q['type'] == 'choice':
                solution = answer[3] + ' · ' + solution
            stored[qid] = dict(id=short, mode=mode, type=task[3], prompt=q['prompt'], answer=solution,
                               feedback=q['feedback'], options=q.get('options', []), audio=audio, bankId=qid,
                               registered=[s for _, s in sorted(direct[qid])])
        return stored[qid]

    rows = []
    for code, p in sorted(pages.items(), key=lambda item: (item[1]['grade'], item[0])):
        note = notes_by_id[code]
        key, subject, grade = p['topic'], p['subject'], p['grade']
        valid(topics[key] == (subject, p['main'], p['title']) and p['main'] <= grade <= 9, code)
        valid(any(b['name'] == p['edition'] and b['volume'] == p['volume']
                  and all(b.get(k) == p[k] for k in ('unit', 'chapter', 'location', 'reference'))
                  and set(b.get('diagnostic_questions', [])) == set(p['basic'] + p['transfer'])
                  and b.get('grade', p['main']) == grade for b in books[key]), code)
        section = note['section']
        summary, number, url = curricula[subject, section]
        if subject == '英语':
            use, hint = english_use(grade, section)
        else:
            valid(section.startswith(reference_level(subject, grade)), code)
            use, hint = '同学段', '先让学生选择本册学过的例子，再借回顾卡解释解决方法。'
        kind = '课堂观察' if grade <= 2 else '预备级复习' if key in activities else '另查题组'
        sha = note['sha256']
        if grade <= 2:
            old = originals[key]
            valid(old['reference'] == p['reference'] and old['section'] == activities[key]['section'] == section
                  and int(p['printed']) == old['page_number'] and int(p['pdf']) == old['leaf']
                  and all([old[k]] == p[k] for k in ('basic', 'transfer')), code)
            valid(sha == old['sha256'], code)
        valid(re.fullmatch('[a-f0-9]{64}', sha) and note['focus'].strip(), code)
        title, anchor = TITLES.get(code, (p['title'], key))
        valid(topics[anchor][0] == subject and topics[anchor][1] <= grade, code)

        def peer(same):
            path = shared['path_for'](anchor, grade, same, topics, ordinary, links)
            valid(len(path) == 1, (code, path))
            other = path[0]
            sub, year, name = topics[other]
            return [other, name, year, sub, links[anchor][other], ordinary[other][False], ordinary[other][True]]

        tasks, review = [], []
        for group, mode, suffix in [('basic', '基础', 'A'), ('transfer', '迁移', 'B')]:
            prompt, example, feedback = note[group]
            valid(all(t.strip() for t in note[group]) and prompt not in prompts, code)
            prompts.add(prompt)
            tasks.append(dict(id='N'+code+suffix, mode=mode, type='口头或动作' if grade <= 2 else '课堂任务',
                              prompt=prompt, answer=example, feedback=feedback, options=[], audio='', bankId='',
                              registered=[]))
            review.extend(bank_item(q, mode, key) for q in p[group])
        valid(not set.intersection(*(set(q['registered']) for q in review)), code)
        row = {k: p[k] for k in ('id', 'subject', 'grade', 'edition', 'volume', 'unit', 'chapter', 'printed',
                                  'location', 'reference', 'main', 'title', 'topic')}
        row.update(lesson=title, anchor=anchor, anchorTitle=topics[anchor][2], focus=note['focus'], kind=kind,
                   section=section, outcome=summary, standardPage=number, standardUrl=url, usage=use, hint=hint,
                   school=edition_note(subject, grade, p['edition']), same=peer(True), cross=peer(False),
                   questions=tasks, bank=review, sha256=sha,
                   extra=[[x['page'], x['reference']] for x in extra.get(code, [])])
        rows.append(row)
    valid(len(stored) == 266 and len(prompts) == 280, 'Question counts')
    files['student/原题.csv'] = table(sheets)
    files['teacher/原题答案.csv'] = table(answers)
    return rows
