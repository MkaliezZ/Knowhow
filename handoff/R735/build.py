"""Rebuild the Shanghai five-four workbook, classroom reading and grade archive."""
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import csv
import io
import json
import runpy

HERE = Path(__file__).resolve().parent
LIB = runpy.run_path(str(HERE.parent / 'R730/build.py'))
BASE = '224b539e441f90dff8063e80f81ac9763a543004'
PACK = HERE / 'Knowhow-R735-handoff.zip'
GRADES = HERE / 'Knowhow-R735-grades-1-9.zip'
read, table, valid = (LIB[k] for k in ('read', 'table', 'valid'))


def routes(key, topics, ordinary, links):
    """Choose an ordinary pair at grade 6 or earlier, allowing one same-subject stop."""
    def options(k, same):
        return [p for p in links[k] if (topics[p][0] == '数学') == same
                and 1 <= topics[p][1] <= 6 and len(ordinary[p]) == 2]

    def rank(p):
        return (topics[p][0] not in ('数学', '英语', '语文'), -topics[p][1], p)

    same = sorted(options(key, True), key=rank)
    direct = options(key, False)
    if direct:
        return same[0], '', min(direct, key=rank)
    choices = [(via, p) for via in same for p in options(via, False)]
    valid(choices, ('无适龄复习路径', key))
    via, peer = min(choices, key=lambda x: (rank(x[1]), rank(x[0])))
    return via, via, peer


def earlier_reviews():
    """Record why a previous recommendation still needs a teacher's decision."""
    rows = [['选练编号', '教材年级', '知识点主年级', '知识点', '单元', '栏目', '参考条目', '基础题', '迁移题', '待核原因']]
    source = HERE.parent / 'R729/Knowhow-R729-handoff.zip'
    valid(sha256(source.read_bytes()).hexdigest() == read(source.parent / 'state.json')['sha256'], source)
    with ZipFile(source) as z:
        for year in range(1, 10):
            for subject in ['english', 'math']:
                for p in LIB['payload'](z, f'{subject}-{year}.html')['rows']:
                    if p['status'] != '备课参考':
                        continue
                    code = p['id']
                    if subject == 'math':
                        why = '复习卡按算式用途分类，不能仅凭栏目登记为统计图选择或正比例题。'
                    elif year <= 5:
                        why = '此页复用低年级预备级题。需另核本册年级的语言表现要求。'
                    elif code == 'E8-6804':
                        why = '辨认词类和在语境中理解感叹词需要分开核对。'
                    elif code == 'E8-10369':
                        why = '需核对术语辨认与实际听辨或运用同音词的差别。'
                    elif code == 'E9-8733':
                        why = '核对词语搭配与宾语从句的考查目标。'
                    elif int(code[3:]) < 10000:
                        why = '分开核查理解定语从句与选择或补写关系词的要求。'
                    else:
                        why = '逐题核实非谓语形式和理解、运用要求，不能整组推定。'
                    rows.append([code, year, p['main'], p['topic'], p['unit'], p['chapter'], p['section'],
                                 '、'.join(p['basic']), '、'.join(p['transfer']), why])
    valid(len(rows) == 59, '原备课参考记录不全')
    return table(rows)


def math_workbook(folder, size, template, data=None):
    topics, books, bank, ordinary, links = data or LIB['collect']()
    sections = LIB['curriculum_entries']()
    direct = LIB['prior']['common_sections'](bank)
    files = {}
    with (LIB['CONTENT'] / 'audio/english-listening-notes.csv').open(encoding='utf-8-sig') as stream:
        notes = {r['文件']: (r['SHA256'], r['文本']) for r in csv.DictReader(stream)}
    original, questions, answers, sheets, keys, clips = LIB['question_pack'](
        files, {}, bank, topics, direct, transcripts=notes)
    source = read(folder / 'sources.json')
    cards, public, main, review = [], [], set(), set()
    paths = [['组号', '路径', '学科', '主年级', '复习点编号', '复习点', '经由', '关联理由', '第二步', '基础题', '迁移题']]
    catalog = [['组号', '印刷页', '图号', '单元', '知识点', '编号', '教材年级', '主年级', '使用建议',
                '课标条目', '目标', '课标印刷页', '课标原页', '教材原页', '原图 SHA-256', '定位', '基础题', '迁移题']]
    for row in read(folder / 'lessons.json'):
        code, key, sec = row['code'], row['topic'], row['section']
        book = books[key][row['index']]
        valid(book == row['edition'], code)
        page = source[book['reference']]
        ids = book['diagnostic_questions']
        valid(len(ids) == 2 and all(bank[q]['topic'] == key and bool(bank[q].get('transfer')) == bool(i)
                                    and sec in direct[q] for i, q in enumerate(ids)), code)
        subject, grade, title = topics[key]
        outcome, number, url = sections[subject, sec]
        note = ('选学，不作考试要求' if row['optional'] else '本册提前选练' if grade > 6 else
                '复习前面年级的内容' if grade < 6 else '本册练习')
        main.update(ids)
        same, via, cross = routes(key, topics, ordinary, links)

        def peer(k):
            return [k, topics[k][2], topics[k][1]] if k else []

        pair = dict(topic=key, same=peer(same), via=peer(via), cross=peer(cross))
        extra = LIB['related'](code, pair, 6, topics, links, ordinary, paths)
        card = dict(id=code, page=page['printed'] or page['sequence'], unit=book['unit'], title=title, note=note,
                    pair=list(map(original, ids)), links=[])
        for p in extra:
            review.update(p['pair'])
            card['links'].append(dict(title=p['name'], grade=p['grade'], subject=p['subject'],
                                      pair=list(map(original, p['pair']))))
        token = ['page', 6, *(book[f] for f in ('name', 'volume', 'unit', 'chapter', 'reference', 'location')),
                 sorted(ids)]
        cards.append(dict(card, topic=key, grade=grade, token=token, section=sec, outcome=outcome, url=url,
                          image=page['image'], location=book['location'], reference=book['reference'], paths=extra))
        public.append(card)
        catalog.append([code, page['printed'], page['image'], book['unit'], title, key, 6, grade, note, sec,
                        outcome, number, url, book['reference'], page['sha256'], book['location'], *ids])
    valid(len(cards) == size and len(main) == 2*size and len(paths) == 2*size+1, '题组或复习路径缺失')
    files['index.html'] = LIB['render'](template, dict(rows=cards, questions=questions, solutions=answers))
    files['student/数学.html'] = LIB['render'](template, dict(rows=public, questions=questions))
    for name, rows in [('student/数学题', sheets), ('teacher/答案解析', keys), ('teacher/录音', clips),
                       ('teacher/教材与课标', catalog), ('teacher/关联练习', paths)]:
        files[name + '.csv'] = table(rows)
    files['teacher/原件索引.json'] = (folder / 'sources.json').read_bytes()
    return files, dict(groups=len(cards), pages=len({p['page'] for p in cards}), main=len(main), review=len(review),
                questions=len(questions), recordings=len({p[2] for p in clips[1:]}), paths=len(paths)-1,
                grades=Counter(p['grade'] for p in cards), topics=len({p['topic'] for p in cards}))


def workbook():
    template = (HERE / 'workbook.html.in').read_text(encoding='utf-8')
    files, counts = math_workbook(HERE, 85, template)
    english = (HERE / 'reading.md').read_text(encoding='utf-8')
    files['student/英语阅读.md'] = english.split('## 教师页')[0].rstrip().encode() + b'\n'
    files['teacher/英语阅读与评分.md'] = english.encode()
    files['teacher/访谈核查.md'] = (HERE / 'note.md').read_bytes()
    files['teacher/备课参考复核.csv'] = earlier_reviews()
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
    state = dict(revision='R735', baseline=BASE, sha256=sha256(PACK.read_bytes()).hexdigest(),
                 grades_sha256=sha256(GRADES.read_bytes()).hexdigest(), **counts,
                 grade_topics=sum(int(r[2]) for r in groups), grade_questions=sum(int(r[3]) for r in groups))
    (HERE / 'state.json').write_text(json.dumps(state, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
