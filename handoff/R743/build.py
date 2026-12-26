"""Export the direct cross-subject activities and the Grades 1–9 review index from live course data."""
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import csv
import io
import json
import runpy
import re

HERE = Path(__file__).resolve().parent
PREV = runpy.run_path(str(HERE.parent / 'R737/build.py'))
LIB, REVIEW = PREV['LIB'], PREV['REVIEW']
read, table, valid = (LIB[key] for key in ('read', 'table', 'valid'))

BASE = 'e1911f81367823ecf9dff9c9189713b88b4f019b'
PACK = HERE / 'Knowhow-R743-handoff.zip'
GRADES = HERE / 'Knowhow-R743-grades-1-9.zip'


def page_info(book, evidence, code):
    """Distinguish a printed folio from a platform scan, PDF leaf or chapter opening."""
    location = book['location']
    printed = evidence['printed']
    number = re.search(r'第\s*(\d+)(?:[–—、-](\d+))?\s*页', location)
    image, pdf = evidence.get('image', ''), evidence.get('pdf', '')
    if printed is None:
        if 'sequence' in evidence:
            sequence = evidence['sequence']
            valid(image and (location.startswith(f'章首页序 {sequence}（') or
                             (location.startswith(f'书中第{sequence}页') and '推定' in location)), code)
        else:
            valid(location.startswith('编者寄语') and pdf == 3, code)
    else:
        valid(number and int(number[1]) == printed, code)
        if number[2]:
            valid(int(number[2]) == evidence['end'], code)
    if pdf:
        valid(book['reference'].endswith('#page=' + str(pdf)), code)
        note = f'PDF 文件第 {pdf} 页'
    elif image:
        valid(f'/image/{image}.jpg' in book['reference'], code)
        note = f'国家平台第 {image} 图'
    else:
        valid(code == 'E0181', code)
        note = '教材书影'
    return printed, image, pdf, note


def earlier():
    """Keep the original groups stable even if new, shorter paths are added later."""
    archive = HERE.parent / 'R742/Knowhow-R742-handoff.zip'
    valid(sha256(archive.read_bytes()).hexdigest() == read(archive.parent/'state.json')['sha256'], archive)
    with ZipFile(archive) as z:
        rows = LIB['payload'](z, 'teacher/全年级复习.html')['rows']
    result = {}
    for subject, prefix in [('数学', 'M'), ('英语', 'E')]:
        old = [r for r in rows if r['subject'] == subject and len(r['route']) == 2]
        result.update((f'{prefix}{i:04d}', row) for i, row in enumerate(old, 1))
    return result


def position(books, row, code):
    options = [(i, b) for i, b in enumerate(books[row['key']])
               if (b.get('grade', row['grade']) == row['grade'] and
                   b['name'] + ' · ' + b['volume'] == row['book'] and
                   b.get('reference') == row['source'] and b['location'] == row['location'] and
                   set(b.get('diagnostic_questions', [])) >= set(row['ids']))]
    # Multiple chapter labels may point to the same scan and the same pair.
    matches = [(i, b) for i, b in options if len(b['diagnostic_questions']) == 2]
    valid(matches, (code, row['key']))
    return matches[0]


def workbook():
    data = LIB['collect']()
    topics, books, bank, ordinary, links = data
    sections = LIB['curriculum_entries']()
    direct = LIB['prior']['common_sections'](bank)
    rows = REVIEW['index'](GRADES, data, direct, sections)
    current = {row['key']: row for row in rows}
    tasks = read(HERE / 'tasks.json')
    guidance = {}
    with ZipFile(GRADES) as z:
        for grade in (3, 4, 5, 7, 8):
            for subject in ('数学', '英语'):
                for item in REVIEW['read_rows'](z, f'grade-{grade}/{subject}', '年级与学段'):
                    guidance[item['知识点编号']] = dict(use=item['同页用途'], advice=item['同页教学建议'])
    old = earlier()
    for record in read(HERE / 'topics.json'):
        old[record['code']] = current[record['topic']['id']]
    valid(len(old) == len(tasks) == 1238 and old.keys() == tasks.keys(), '原组号与新增组号')
    files, cards, public = {}, [], []
    with (LIB['CONTENT'] / 'audio/english-listening-notes.csv').open(encoding='utf-8-sig') as stream:
        notes = {r['文件']: (r['SHA256'], r['文本']) for r in csv.DictReader(stream)}
    original, questions, answers, sheets, keys, clips = LIB['question_pack'](
        files, {}, bank, topics, direct, transcripts=notes)
    sources = read(HERE / 'sources.json')
    standards = read(HERE / 'standards.json')
    catalog = [['组号', '学科', '主年级', '教材版本', '册次', '栏目', '印刷页', '平台图号', 'PDF 文件页',
                '教学依据', '教材原页', '原件 SHA-256', '知识点编号', '知识点', '课标条目', '课标目标',
                '课标印刷页', '课标原页', '基础题', '迁移题', '教材入口下标']]
    paths = [['组号', '路径', '学科', '主年级', '复习点编号', '复习点', '经由', '关联理由', '第二步', '基础题', '迁移题']]
    activities = [['组号', '本课知识点', '跨科学科', '复习年级', '跨科知识点', '关联理由', '跨科追问', '参考答案与依据']]
    main, peers = set(), set()
    for code, task in tasks.items():
        previous = old[code]
        key = task['topic']
        row = current[key]
        valid(row['grade'] in (3, 4, 5, 7, 8) and all(row[k] == previous[k] for k in
              ('key', 'ids', 'section', 'source', 'book', 'location', 'subject', 'grade')), code)
        index, book = position(books, row, code)
        reference = row['source']
        evidence = sources[reference]
        valid(code in evidence['codes'] and row['book'] == evidence['book'], code)
        printed, image, pdf, note = page_info(book, evidence, code)
        ids = row['ids']
        subject, grade, title = topics[key]
        section = row['section']
        goal, start, url = sections[subject, section]
        valid(len(ids) == 2 and all(section in direct[q] for q in ids), code)
        reference_entry = standards[url]
        valid(code in reference_entry['codes'] and int(start) == reference_entry['printed'], (code, start))
        same = row['same']
        target = task['peer']
        cross_subject, year, target_title = topics[target]
        valid(len(row['route']) == 1 and row['route'][0]['key'] == target and target in links[key] and cross_subject != subject, code)
        selection = dict(topic=key, same=(same['key'], same['title'], same['grade']),
                         cross=(target, target_title, year), via=[])
        related = LIB['related'](code, selection, grade, topics, links, ordinary, paths)
        main.update(ids)
        card = dict(id=code, title=title, subject=subject, year=grade, edition=book['name'], volume=book['volume'],
                    unit=book['unit'], page=printed, note=subject+' × '+cross_subject,
                    pair=list(map(original, ids)), links=[], activity=task['activity'])
        if printed is None:
            card['locator'] = note
        for p in related:
            peers.update(p['pair'])
            card['links'].append(dict(title=p['name'], subject=p['subject'], grade=p['grade'],
                                      pair=list(map(original, p['pair']))))
        token = ['page', grade, *(book[f] for f in ('name', 'volume', 'unit', 'chapter', 'reference', 'location')),
                 sorted(book['diagnostic_questions'])]
        public.append(card)
        cards.append(dict(card, topic=key, token=token, index=index, location=book['location'], reference=reference,
                          evidence=note, section=section, outcome=goal, url=url, guidance=guidance[key],
                          paths=related, rubric=task['rubric']))
        catalog.append([code, subject, grade, book['name'], book['volume'], book['chapter'], printed, image, pdf,
                        book['location'], reference, evidence['sha256'], key, title, section, goal, start, url, *ids, index])
        activities.append([code, title, cross_subject, year, target_title, links[key][target], task['activity'], task['rubric']])
        row['code'] = code
    valid(len(main) == 2476 and len(paths) == 2477 and len(main | peers) == len(questions), '题号')
    valid(len(rows) == 9601 and all(len(r['route']) == 1 for r in rows), '一至九年级跨科路径')
    template = (HERE / 'workbook.html.in').read_text('utf-8')
    files['index.html'] = LIB['render'](template, dict(rows=cards, questions=questions, solutions=answers))
    files['student/练习.html'] = LIB['render'](template, dict(rows=public, questions=questions))
    for name, grid in [('student/题目', sheets), ('teacher/答案解析', keys), ('teacher/录音', clips),
                       ('teacher/教材与课标', catalog), ('teacher/关联练习', paths), ('teacher/跨科追问与解析', activities)]:
        files[name + '.csv'] = table(grid)
    files['teacher/原件索引.json'] = (HERE / 'sources.json').read_bytes()
    files['teacher/课标原件.json'] = (HERE/'standards.json').read_bytes()
    files['teacher/听力题核对.json'] = (HERE/'listening.json').read_bytes()
    files['使用说明.txt'] = (HERE / '使用说明.txt').read_bytes()
    summary, detail = REVIEW['tables'](rows)
    files['teacher/全年级复习.html'] = LIB['render']((HERE / 'review.html.in').read_text('utf-8'), dict(rows=rows))
    files['teacher/全年级复习题号.csv'] = table([['选练组号', *detail[0]], *(
        [row.get('code', ''), *line] for row, line in zip(rows, detail[1:], strict=True))])
    files['teacher/分年级核对.csv'] = table(summary).replace(b'\r\n', b'\n')
    (HERE / 'grades.csv').write_bytes(files['teacher/分年级核对.csv'])
    figures = sum(k.endswith('.svg') for k in files)
    recordings = sum(k.endswith('.wav') for k in files)
    LIB['archive'](files, PACK)
    return dict(groups=len(cards), main=len(main), review=len(peers-main), questions=len(questions),
                activities=len(tasks), paths=len(paths)-1, sections=len({r['section'] for r in cards}),
                pages=len(sources), images=figures,
                recordings=recordings,
                direct_routes=sum(r[-2] for r in summary[1:]), via_routes=sum(r[-1] for r in summary[1:]),
                by_subject=Counter(row[2] for row in activities[1:]))


def build():
    temp = GRADES.with_suffix('.tmp')
    temp.unlink(missing_ok=True)
    LIB['build_grades'](temp, BASE, include_pages=True)
    temp.replace(GRADES)
    counts = workbook()
    with ZipFile(GRADES) as z:
        groups = list(csv.reader(io.StringIO(z.read('summary.csv').decode('utf-8-sig'))))[1:]
        def answer_ids(filename):
            return [r[0] for name in z.namelist() if name.endswith('/teacher/' + filename)
                    for r in LIB['rows'](z, name)]
        main = answer_ids('答案.csv')
        supplementary = answer_ids('分册补充答案.csv')
        total = len(set(main) | set(supplementary))
        valid(len(main) == sum(int(r[3]) for r in groups) and total == len(main) + len(supplementary),
              '主表与补充题号重复或缺失')
    state = dict(revision='R743', baseline=BASE, sha256=sha256(PACK.read_bytes()).hexdigest(),
                 grades_sha256=sha256(GRADES.read_bytes()).hexdigest(), **counts,
                 grade_topics=sum(int(r[2]) for r in groups), grade_questions=len(main),
                 grade_supplementary=len(supplementary), grade_total=total)
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
