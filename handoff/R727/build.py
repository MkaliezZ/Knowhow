"""Build the two-mode R727 workbook from reviewed activities and R726 question IDs."""
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import runpy
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R726'
BASELINE = 'f234c24ef8ed83e312d738834767234eccbdf4b6'
NAME = 'Knowhow-R727-handoff.zip'
FILES = ('math', 'primary', 'junior')
SOURCE_KINDS = {'同册参照', '同名参照', '同章参照'}
PAIRED = {'M1566', 'P0256'}
shared = runpy.run_path(str(HERE.parent / 'R723/build.py'))
from export_grade_practice import curriculum_entries, entry
from grade_stage import english_use, reference_level

read, table, valid = (shared[name] for name in ('read', 'table', 'valid'))


def records(z, name):
    with z.open(name + '.csv') as stream:
        rows = csv.reader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''))
        header = next(rows)
        return header, {row[0]: row for row in rows}


def lessons():
    result = {}
    for filename, prefix, count in zip(FILES, 'MPJ', (46, 79, 38)):
        data = read(HERE / (filename + '.json'))
        sections = read(HERE / (filename + '-standards.json'))
        valid(data.keys() == sections.keys() and len(data) == count, filename)
        for code, exercise in data.items():
            valid(code.startswith(prefix), code)
            result[code] = exercise, sections[code]
    return result


def evidence(code, item):
    url = item['source']
    if not url:
        valid(not item['printed'] and not item['sha256'] and code.startswith('P'), code)
        return '正文待核'
    valid(url.startswith('https://') and re.fullmatch('[0-9a-f]{64}', item['sha256']), code)
    if 'mathsisfun.com/' in url:
        valid(not item['printed'], code)
        return '网页拓展'
    valid(item['printed'], code)
    if '.itc.cn/' in url:
        return '公开书影，正式版待核'
    if 'figshare.com/' in url:
        return '研究资料'
    return '教材页'


def build():
    reviews = lessons()
    topics, _, _, ordinary, links = shared['collect']()
    curriculum = curriculum_entries()
    files, cards, questions, bank_ids = {}, [], {}, set()
    digest = sha256
    previous = PREVIOUS / 'Knowhow-R726-handoff.zip'
    valid(digest(previous.read_bytes()).hexdigest() == read(PREVIOUS / 'state.json')['archives'][previous.name],
          'Unexpected R726 archive')
    student = [['组号', '练习号', '年级', '学科', '课堂主题', '任务', '题干', '我的答案']]
    answers = [['组号', '练习号', '参考答案', '解析']]
    location = [['组号', '学科', '选练年级', '教材版本', '册次', '原单元', '原栏目', '原位置', '原入口地址',
                 '课堂主题', '课堂关联知识点编号', '课堂关联知识点', '主年级', '核对范围', '课堂参考印刷页',
                 '课堂参考出处', '原件SHA256', '课堂提示', 'R726选题依据', '复习知识点编号', '复习知识点',
                 '复习单元', '复习栏目', '复习题组地址', '基础题号', '迁移题号', '学制说明']]
    standards = [['组号', '学科', '选练年级', '课堂题备课参照', '内容概括', '起始印刷页', '课标原文',
                  '使用方式', '教学提示', 'R726复习题登记条目', '复习题使用方式', '复习题使用提示', '复习题课标原文']]
    routes = [['组号', '课堂关联知识点编号', '关联', '学科', '年级', '知识点编号', '知识点', '经由知识点编号',
               '经由知识点', '第一步理由', '第二步理由', '关联点基础题号', '关联点迁移题号']]
    kinds, pathways = Counter(), Counter()
    with ZipFile(previous) as z:
        _, pages = records(z, 'teacher/选练对照')
        _, sources = records(z, 'teacher/题目出处')
        sheet_header, sheet = records(z, 'student/题目')
        key_header, keys = records(z, 'teacher/答案')
        valid(reviews.keys() == {k for k, row in pages.items() if row[14] in SOURCE_KINDS} | PAIRED,
              'Review scope')
        html = z.read('student/练习.html').decode()
        data = json.loads(html.split('<script id="data" type="application/json">')[1].split('</script>')[0])
        for code in sorted(reviews, key=lambda k: (int(pages[k][2]), pages[k][1], k)):
            item, section = reviews[code]
            page, source = pages[code], sources[code]
            key = item.get('topic', page[11])
            subject, main, topic = topics[key]
            grade = int(page[2])
            title = item.get('title', page[12])
            kind = evidence(code, item)
            kinds[kind] += 1
            valid(subject == page[1] and page[22] == '同条登记', code)
            location.append([code, *page[1:7], page[8], page[9], title, key, topic, main, kind,
                             item['printed'], item['source'], item['sha256'], item['focus'], page[14],
                             page[11], page[12], source[1], source[2], source[4], *source[5:7], page[26]])
            if subject == '英语':
                label, note = english_use(grade, section)
            else:
                valid(section.startswith(reference_level(subject, grade)), (code, section))
                label, note = '同学段', '先解释所用方法，再检查换情境后哪些条件改变了。'
            standards.append([code, subject, grade, section, *curriculum[subject, section], label, note,
                              *page[23:26], curriculum[subject, page[23]][2]])
            for same in (True, False):
                path = shared['path_for'](key, grade, same, topics, ordinary, links)
                peer = path[-1]
                via = path[0] if len(path) == 2 else ''
                if not same:
                    pathways['经同科' if via else '直接跨科'] += 1
                routes.append([code, key, '同科' if same else '跨科', *topics[peer][:2], peer, topics[peer][2],
                               via, topics[via][2] if via else '', links[key][path[0]], links[via][peer] if via else '',
                               ordinary[peer][False], ordinary[peer][True]])
            ids = []
            for mode, suffix, field in [('基础', 'A', 'basic'), ('迁移', 'B', 'transfer')]:
                prompt, answer, explanation = item[field]
                qid = 'N' + code + suffix
                ids.append(qid)
                valid(all(s.strip() for s in (prompt, answer, explanation, item['focus'])), qid)
                student.append([code, qid, grade, subject, title, mode, prompt, ''])
                answers.append([code, qid, answer, explanation])
                questions[qid] = dict(type='短答', mode=mode, prompt=prompt, options=[], unit='', caption='',
                                       figure='', audio='')
            old = [qid for field in page[19:21] for qid in field.split('、')]
            bank_ids.update(old)
            cards.append(dict(id=code, grade=grade, subject=subject, edition=page[3], volume=page[4], unit=page[5],
                              chapter=page[6], title=title, printed=item['printed'], questions=ids, bank=old,
                              reviewTitle=page[12], reviewUnit=source[1], review=source[2]))
        for qid in sorted(bank_ids):
            q = data['questions'][qid]
            questions[qid] = q
            for media in (q['audio'], q['figure']):
                if media:
                    name = 'student/' + media
                    files[name] = z.read(name)
        files['student/复习题.csv'] = table([sheet_header] + [sheet[k] for k in sorted(bank_ids)])
        files['teacher/复习答案.csv'] = table([key_header] + [keys[k] for k in sorted(bank_ids)])

    for name, rows in [('student/课堂题', student), ('teacher/课堂答案', answers), ('teacher/教材', location),
                       ('teacher/课标', standards), ('teacher/关联', routes)]:
        files[name + '.csv'] = table(rows)
    page = (HERE / 'worksheet.html.in').read_text(encoding='utf-8')
    payload = json.dumps(dict(rows=cards, questions=questions), ensure_ascii=False, separators=(',', ':'))
    files['student/练习.html'] = page.replace('<!--data-->', payload.replace('<', r'\u003c')).encode()
    files['使用说明.txt'] = (HERE / '使用说明.txt').read_bytes()
    hashes = {name: digest(value).hexdigest() for name, value in sorted(files.items())}
    files['sha256.json'] = (json.dumps(hashes, ensure_ascii=False, indent=2) + '\n').encode()
    dest = HERE / NAME
    temp = dest.with_suffix('.tmp')
    with ZipFile(temp, 'w') as z:
        for name, value in sorted(files.items()):
            z.writestr(entry(name), value)
    temp.replace(dest)
    state = dict(revision='R727', baseline=BASELINE, groups=len(cards), classroom=len(student)-1, bank=len(bank_ids),
                 topics=len({r[10] for r in location[1:]}), references=kinds,
                 originals=len({r[16] for r in location[1:] if r[16]}), paths=pathways,
                 sections=len({r[3] for r in standards[1:]}), distinct_section=sum(r[3]!=r[9] for r in standards[1:]),
                 changed_topic=sum(r[10]!=r[19] for r in location[1:]),
                 audio=sum(k.endswith('.wav') for k in files), figures=sum(k.endswith('.svg') for k in files),
                 archives={NAME: digest(dest.read_bytes()).hexdigest()})
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
