"""Build graded page pairs, paper activities and worksheets for the R729 review entries."""
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import csv
import io
import json
import runpy

HERE = Path(__file__).resolve().parent
PREV = runpy.run_path(str(HERE.parent / 'R736/build.py'))
LIB = PREV['LIB']
REVIEW = runpy.run_path(str(HERE / 'review.py'))
BASE = '28b146f9795007496784e1765cbe74daf3123eae'
PACK = HERE / 'Knowhow-R737-handoff.zip'
GRADES = HERE / 'Knowhow-R737-grades-1-9.zip'
read, table, valid = (LIB[k] for k in ('read', 'table', 'valid'))


def earlier():
    path = HERE.parent / 'R729/Knowhow-R729-handoff.zip'
    valid(sha256(path.read_bytes()).hexdigest() == read(path.parent/'state.json')['sha256'], path)
    with ZipFile(path) as z:
        return {r['id']: r for year in range(1, 10) for subject in ['english', 'math']
                for r in LIB['payload'](z, f'{subject}-{year}.html')['rows'] if r['status'] == '备课参考'}


def review(key, year, topics, ordinary, links):
    subject = topics[key][0]

    def options(same):
        eligible = [k for k in links[key] if (topics[k][0] == subject) == same and
                    1 <= topics[k][1] <= year and len(ordinary[k]) == 2]
        valid(eligible, (key, same))
        return min(eligible, key=lambda k: (k not in PREV['PEERS'].get(key, ()),
                                          topics[k][0] not in ('数学', '英语', '语文'), -topics[k][1], k))

    def peer(k):
        return [k, topics[k][2], topics[k][1]]

    return dict(topic=key, same=peer(options(True)), cross=peer(options(False)), via=[])


def workbook():
    data = LIB['collect']()
    topics, books, bank, ordinary, links = data
    sections = LIB['curriculum_entries']()
    direct = LIB['prior']['common_sections'](bank)
    old = earlier()
    files = {}
    with (LIB['CONTENT'] / 'audio/english-listening-notes.csv').open(encoding='utf-8-sig') as stream:
        notes = {r['文件']: (r['SHA256'], r['文本']) for r in csv.DictReader(stream)}
    original, questions, answers, sheets, keys, clips = LIB['question_pack'](
        files, {}, bank, topics, direct, transcripts=notes)
    sources = read(HERE / 'sources.json')
    tasks = read(HERE / 'tasks.json')
    lessons = read(HERE / 'lessons.json')
    valid({r['code'] for r in lessons} == tasks.keys() == old.keys() and len(lessons) == 58, '原组号不匹配')
    cards, public, main, extra = [], [], set(), set()
    paths = [['组号', '路径', '学科', '主年级', '复习点编号', '复习点', '经由', '关联理由', '第二步', '基础题', '迁移题']]
    catalog = [['组号', '印刷页', '图号', 'PDF 文件页', '推定页位', '学科', '教材年级', '主年级', '教材', '册次',
                '栏目', '知识点', '编号', '课标条目', '目标', '课标印刷页', '课标原页', '教学依据', '原件 SHA-256',
                '定位', '原组定位', '原组教材页', '辅助页', '基础题', '迁移题']]
    activity = [['组号', '开放任务', '评分依据', '活动课标条目', '活动目标', '课标印刷页', '课标原页', '任务来源']]
    for row in lessons:
        code, key, sec = row['code'], row['topic'], row['section']
        book, origin, task = books[key][row['index']], row['origin'], tasks[code]
        valid(book == row['edition'] and old[code]['reference'] == origin['reference'] and
              old[code]['basic'] + old[code]['transfer'] == origin['questions'], code)
        ref, ids, year = book['reference'], book['diagnostic_questions'], book['grade']
        source = sources[ref]
        valid(len(ids) == 2 and all(bank[q]['topic'] == key and bool(bank[q].get('transfer')) == bool(i)
                                    and sec in direct[q] for i, q in enumerate(ids)), code)
        subject, grade, title = topics[key]
        valid(grade <= year == int(code[1]), code)
        outcome, first, url = sections[subject, sec]
        act = task['activity_section']
        goal, start, guide = sections[subject, act]
        inferred = source['printed'] is None
        page = source['sequence'] if inferred else source['printed']
        main.update(ids)
        related = LIB['related'](code, review(key, year, topics, ordinary, links), year, topics, links, ordinary, paths)
        note = ('按目录和相邻页定位' if inferred else '回顾与归纳' if subject == '数学' else
                '仅理解' if '仅理解' in sec else '复习前面年级的内容' if grade < year else '本册练习')
        card = dict(id=code, title=title, subject=subject, year=year, volume=book['volume'], page=page,
                    inferred=inferred, unit=book['unit'], note=note, pair=list(map(original, ids)),
                    links=[], activity=task['activity'])
        for p in related:
            extra.update(p['pair'])
            card['links'].append(dict(title=p['name'], grade=p['grade'], subject=p['subject'],
                                      pair=list(map(original, p['pair']))))
        token = ['page', year, *(book[f] for f in ('name', 'volume', 'unit', 'chapter', 'reference', 'location')),
                 sorted(ids)]
        evidence = ' '.join(p['evidence'] for p in row['support'])
        if not evidence:
            evidence = ('原组定位与本次教学依据不同，按教学依据选题。' if ref != origin['reference']
                        else '同一教材页另配新题，原组保留原来的题号。')
        cards.append(dict(card, topic=key, grade=grade, token=token, section=sec, outcome=outcome, url=url,
                          location=book['location'], reference=ref, paths=related, rubric=task['rubric'],
                          activitySection=act, activityUrl=guide, originalUrl=origin['reference'],
                          originalPage=origin['page'], evidence=evidence))
        public.append(card)
        catalog.append([code, source['printed'], source.get('image'), source.get('pdf'), source.get('sequence'),
                        subject, year, grade, book['name'], book['volume'], book['chapter'], title, key, sec, outcome,
                        first, url, ref, source['sha256'], book['location'], origin['page'], origin['reference'],
                        ' '.join(p['url'] for p in row['support']), *ids])
        activity.append([code, task['activity'], task['rubric'], act, goal, start, guide,
                         'R736 迁移阅读' if year >= 8 else 'R737 新编'])
    valid(len(main) == 116 and len(paths) == 117 and len(main | extra) == len(questions), '选练或题号异常')
    template = (HERE / 'workbook.html.in').read_text('utf-8')
    files['index.html'] = LIB['render'](template, dict(rows=cards, questions=questions, solutions=answers))
    files['student/练习.html'] = LIB['render'](template, dict(rows=public, questions=questions))
    for name, rows in [('student/题目', sheets), ('teacher/答案解析', keys), ('teacher/录音', clips),
                       ('teacher/教材与课标', catalog), ('teacher/关联练习', paths), ('teacher/开放任务与评分', activity)]:
        files[name + '.csv'] = table(rows)
    files['teacher/原件索引.json'] = (HERE / 'sources.json').read_bytes()
    files['使用说明.txt'] = (HERE / '使用说明.txt').read_bytes()
    rows = REVIEW['index'](GRADES, data, direct, sections)
    summary, detail = REVIEW['tables'](rows)
    template = (HERE / 'review.html.in').read_text('utf-8')
    files['teacher/全年级复习.html'] = LIB['render'](template, dict(rows=rows))
    files['teacher/全年级复习题号.csv'] = table(detail)
    files['teacher/分年级核对.csv'] = table(summary).replace(b'\r\n', b'\n')
    (HERE / 'grades.csv').write_bytes(files['teacher/分年级核对.csv'])
    LIB['archive'](files, PACK)
    return dict(direct_routes=sum(r[-2] for r in summary[1:]), via_routes=sum(r[-1] for r in summary[1:]),
                groups=len(cards), main=len(main), review=len(extra), questions=len(questions),
                activities=len(tasks), new_activities=len([c for c in cards if c['year'] < 8]),
                recordings=len({p[2] for p in clips[1:]}), paths=len(paths)-1, grades=Counter(c['year'] for c in cards),
                topics=len({c['topic'] for c in cards}), new_topics=sum(r['new'] for r in lessons),
                new_links=len(read(HERE / 'links.json')), inferred=sum(c['inferred'] for c in cards))


def build():
    temp = GRADES.with_suffix('.tmp')
    temp.unlink(missing_ok=True)
    LIB['build_grades'](temp, BASE, include_pages=True)
    temp.replace(GRADES)
    counts = workbook()
    with ZipFile(GRADES) as z:
        groups = list(csv.reader(io.StringIO(z.read('summary.csv').decode('utf-8-sig'))))[1:]
    state = dict(revision='R737', baseline=BASE, sha256=sha256(PACK.read_bytes()).hexdigest(),
                 grades_sha256=sha256(GRADES.read_bytes()).hexdigest(), **counts,
                 grade_topics=sum(int(r[2]) for r in groups), grade_questions=sum(int(r[3]) for r in groups))
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
