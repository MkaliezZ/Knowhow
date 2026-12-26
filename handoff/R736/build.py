"""Build the Shanghai Grade 6 upper math workbook and Grades 8–9 English reading sets."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import csv
import io
import json
import runpy

HERE = Path(__file__).resolve().parent
PREV = runpy.run_path(str(HERE.parent / 'R735/build.py'))
LIB = PREV['LIB']
BASE = '1e856f536af60768dca44ff4fb1b034db7def3ed'
PACK = HERE / 'Knowhow-R736-handoff.zip'
GRADES = HERE / 'Knowhow-R736-grades-1-9.zip'
read, table, valid = (LIB[k] for k in ('read', 'table', 'valid'))

# Each exercise revisits two directly connected topics with ordinary question pairs.
PEERS = {
    'english.conversation-attitude-change-compare-before-and-after-evidence': (
        'english.spoken-intonation-and-context-check-or-confirm',
        'chinese.retell-a-mood-reversal-without-changing-the-story-outcome'),
    'english.choose-homophone-spelling-from-syntax-and-meaning': (
        'english.use-illustrated-dictionary-find-context-sense', 'math.interpret-equal-addends-in-team-arrays'),
    'english.read-a-fixed-phrase-as-one-vocabulary-entry': (
        'english.fltrp-seven-upper-distinct-thankful-for', 'chinese.sentence-verb-object-fit'),
    'english.relative-pronoun-role-and-omission-in-defining-clause': (
        'english.sh9-twain-attach-a-relative-clause-to-the-right-noun-and-read-its-restriction',
        'chinese.keep-pronoun-reference-with-the-speaker'),
    'english.nonfinite-ing-ed-recognize-role-in-context': (
        'english.simple-sentence-core-and-verb-complements', 'chinese.restore-sentence-core')
}


def readings(files, data):
    topics, _, _, ordinary, links = data
    sections = LIB['curriculum_entries']()
    pages = read(HERE / 'english-sources.json')
    tasks = read(HERE / 'english.json')
    valid(len({r['id'] for r in tasks}) == len(tasks) == 32, '英语组号异常')
    valid(set(pages) == {r[k] for r in tasks for k in ('reference', 'direct')}, '英语书影清单不匹配')
    routes = [['组号', '路径', '学科', '主年级', '复习点编号', '复习点', '经由', '关联理由', '第二步', '基础题', '迁移题']]
    catalog = [['组号', '教材年级', '教材', '册次', '栏目', '原页', '原页链接', '核对页', '核对页链接', '教材依据',
                '编号', '知识点', '主年级', '课标条目', '目标', '课标印刷页', '课标原页', '基础题', '迁移题']]
    student = ['# 八、九年级英语阅读', '阅读每组的两个情境，写出判断和原文依据。可以用中文回答。']
    teacher = ['# 八、九年级英语阅读与评分', '每题 2 分，判断正确得 1 分，能用文中信息说明理由再得 1 分。'
               '接受同义表达。标为“仅理解”的条目只评价学生能否读懂语境，不要求补写或仿造句子。',
               '沿用 R729 组号便于查找原栏目。这里的题干和评分依据为独立编写的纸笔任务，关联题编号另见英语关联练习表。']
    for r in tasks:
        code, key, year, sec = (r[k] for k in ('id', 'topic', 'grade', 'section'))
        subject, grade, title = topics[key]
        outcome, first, url = sections[subject, sec]
        ref, direct = r['reference'], r['direct']
        page = pages[direct]['printed']
        valid(pages[ref]['printed'] == r['printed'] and subject == '英语' and grade <= year, code)
        same, cross = PEERS[key]

        def peer(k):
            return [k, topics[k][2], topics[k][1]]

        pair = dict(topic=key, same=peer(same), cross=peer(cross), via=[])
        LIB['related'](code, pair, year, topics, links, ordinary, routes)
        catalog.append([code, year, r['edition'], r['volume'], r['chapter'], r['printed'], ref, page, direct,
                        r['evidence'], key, title, grade, sec, outcome, first, url, code+'-B', code+'-T'])
        heading = f'## {code} · {year} 年级'
        student.append(heading)
        teacher.extend([heading + ' · ' + title, f"{r['edition']} {r['volume']} · {r['chapter']}",
                        f"[教材第 {r['printed']} 页]({ref})" +
                        (f" · [核对第 {page} 页]({direct})" if ref != direct else ''),
                        r['evidence'], f'[{sec}，课标第 {first} 页]({url}) · {outcome}'])
        for kind, label in [('basic', '基础题'), ('transfer', '迁移题')]:
            prompt, answer = r[kind]
            line = f'**{label}**　{prompt}'
            student.append(line)
            teacher.extend([line, '评分参考　' + answer])
    for name, lines in [('student/英语阅读.md', student), ('teacher/英语阅读与评分.md', teacher)]:
        files[name] = ('\n\n'.join(lines) + '\n').encode('utf-8')
    files['teacher/英语原件索引.json'] = (HERE / 'english-sources.json').read_bytes()
    files['teacher/英语教材与课标.csv'] = table(catalog)
    files['teacher/英语关联练习.csv'] = table(routes)
    return dict(english_groups=len(tasks), english_tasks=2*len(tasks), english_paths=len(routes)-1)


def workbook():
    template = (HERE.parent / 'R735/workbook.html.in').read_text(encoding='utf-8')
    template = template.replace('六年级下册', '六年级上册').replace('六下', '六上').replace('R735', 'R736')
    template = template.replace('如 133、H120、转速', '如 149、A054、算筹')
    data = LIB['collect']()
    files, counts = PREV['math_workbook'](HERE, 147, template, data)
    counts.update(readings(files, data))
    files['使用说明.txt'] = (HERE / '使用说明.txt').read_bytes()
    LIB['archive'](files, PACK)
    return counts


def build():
    counts = workbook()
    temp = GRADES.with_suffix('.tmp')
    temp.unlink(missing_ok=True)
    LIB['build_grades'](temp, BASE, include_pages=True)
    temp.replace(GRADES)
    with ZipFile(GRADES) as z:
        groups = list(csv.reader(io.StringIO(z.read('summary.csv').decode('utf-8-sig'))))[1:]
    state = dict(revision='R736', baseline=BASE, sha256=sha256(PACK.read_bytes()).hexdigest(),
                 grades_sha256=sha256(GRADES.read_bytes()).hexdigest(), **counts,
                 grade_topics=sum(int(r[2]) for r in groups), grade_questions=sum(int(r[3]) for r in groups))
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
