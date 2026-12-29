"""Rebuild the two R828 online editions from verified R744 archives and the current bank."""
import argparse
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R744'
CONTENT = HERE.parents[1] / 'content'
WORKBOOK = 'handoff'
GRADES = 'grades-1-9'
DIGESTS = {
    WORKBOOK: 'a3915f8c46236602697cd2d78aa4f4fb8c60164f331a98bfba1612a4ffe764af',
    GRADES: '522dfe2a4355bc9d23cdb162b07de89737a742c2a28d5b8afd9faa32c5d7a7ae',
}
EDITS = {
    'Q04732': ('grade-6/英语', 'english.festival-feature-compare-one-shared-dimension.jijiao6-upper-p083-email-transfer'),
    'Q07584': ('grade-5/英语', 'english.jieli5b-plans-use-to-after-the-intended-action-under-going-to-learn.jieli-five-lower-r299-p56-basic'),
    'Q15050': ('grade-8/数学', 'math.bnu-eight-lower-shrink.r340-p12-transfer'),
    'Q19916': ('grade-1/数学', 'math.ordinal-start-side-reference.q2'),
    'Q21216': ('grade-9/数学', 'math.quadratic-zero-product.q2'),
}
FRACTION = 'english.read-an-english-fraction-and-mixed-number'
PRISM = 'math.identify-prism-parts-from-bases'
ADVICE = '结合数量语境判断词形。附录第 139 页列出基数词和序数词，分数读写来自教材，课标未单列八年级分数要求。'

# The original four edges were removed. There is no in-scope replacement among
# the existing review targets. Keep their exercises separately labelled in both views.
EXTRA = {
    'M6-0066': ('E5-0648', '数学题按可用容量和复制进度计算。英语题另练读懂电脑室规则、保护登录口令。'),
    'E6-0194': ('E6-0709', '本课用 Why not 提出具体建议。另练选取贺卡用语和排列制作步骤。'),
    'M8-0113': ('E6-0125', '数学题用等腰三角形的对称性说明两条中线等长。英语题另练用 faster 比较同程跑步的速度。'),
    'M8-0161': ('E6-0125', '数学题检查不等式两边同乘负数后的符号方向。英语题另练在同一路程下比较用时和速度。'),
}
# Some current graph notes refer to examples outside the release. Use only the
# examples in the two pinned groups when explaining those relationships here.
LOCAL = {
    'E3-0116': '配对大小写能帮你认出字母卡。选 Apple 和 Bag 的起始字母还要听词首音，听辨时可先直接比较声音。',
    'E4-0128': '练短元音能帮助关注实际读音。选冠词要听紧随其后的词首音，uniform 以 /j/ 开头，hour 的 h 不发音。',
    'E5-0120': '用 Leo rides 复习第三人称单数。问 Lee 的游泳频率时，主语也是第三人称单数，用 does，后面的 swim 用原形。',
    'E5-0605': 'Leo 作主语时陈述习惯用 rides。换到询问 Lee 游泳频率的问句里，第三人称单数由 does 表示，后面用 swim。',
    'M6-0070': '扇形交错重排后的长边接近圆周长的一半，高接近半径。用半径或直径求周长能解释长边从哪里来。',
    'E6-0090': '比较 teacher 和 begin 中哪一拍突出，再听动物名的词重音。纠正整句话中听错的动物时，还要让 cat 比其他词更突出。',
    'E7-0267': '对照进馆必须签到与可自带球拍的区别。再看海报要求中，标题是必需的，配图说明可以选择添加。',
    'E7-0567': '邀请中具体到周日用 on Sunday，行程只说八月用 in August。回复邀请还须明确说明能否参加。',
    'E7-0882': '代词附近有多个候选对象时，要用上下文判断。长椅和树都是复数，sit on 能帮你选出长椅。线索不足时要保留疑问。',
    'E8-0058': '请人写指引和请人关门都要让听者明白要做的动作。Could you 后面说的是希望对方做的事。',
    'E8-0137': '先分清必须做、允许做和禁止做。老师允许交电子版也允许打印，因此可以用 needn’t 说明不必打印。',
}


def check(ok, detail):
    if not ok:
        raise ValueError(detail)


def read_base(kind):
    path = BASE / f'Knowhow-R744-{kind}.zip'
    check(sha256(path.read_bytes()).hexdigest() == DIGESTS[kind], path)
    with ZipFile(path) as z:
        return {k: z.read(k) for k in z.namelist()}


def manifest(files):
    hashes = {k: sha256(v).hexdigest() for k, v in files.items() if k != 'sha256.json'}
    return json.dumps(hashes, ensure_ascii=False, indent=2).encode()


def script(name, obj):
    text = json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return f'window.{name}={text};\n'.encode()


def parse(raw, name):
    obj = json.loads(raw.split(b'=', 1)[1].strip()[:-1])
    check(raw == script(name, obj), name)
    return obj


def edit_csv(files, name, update):
    rows = list(csv.reader(io.StringIO(files[name].decode('utf-8-sig'), newline='')))
    header = rows[0]
    result = io.StringIO(newline='')
    writer = csv.writer(result)
    writer.writerow(header)
    for cells in rows[1:]:
        check(len(cells) == len(header), name)
        row = dict(zip(header, cells))
        update(row)
        check(list(row) == header, name)
        writer.writerow(row.values())
    files[name] = result.getvalue().encode('utf-8-sig')


def source():
    ids = {qid for _, qid in EDITS.values()}
    bank, reasons, goals = {}, {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = json.loads(path.read_bytes())
        for t in data['topics']:
            if t['subject'] in ('英语', '数学') and 1 <= t['grade'] <= 9:
                goals[t['id']] = t['goal']
        bank.update((q['id'], q) for q in data['questions'] if q['id'] in ids)
        for e in data['links']:
            reasons[frozenset((e['prerequisite'], e['unlocks']))] = e['reason']
    check(bank.keys() == ids, 'missing question')
    clauses = json.loads((CONTENT / 'standards/english.json').read_bytes())['en-comp-2025']
    clause = clauses[153]
    check(FRACTION in clause['topics'] and FRACTION not in clauses[177]['topics']
          and clause['section'] == '三级 表11 语法知识 3' and clause['printed_pages'] == [21]
          and clause['reference'].endswith('#page=24'), FRACTION)
    check(len(goals) == 9601 and all(g.strip() for g in goals.values()), 'Grade task goals')
    return bank, reasons, clause, goals


def questions(sheets, student, guide, bank):
    for code, (folder, qid) in EDITS.items():
        q = bank[qid]
        page, answer = student['questions'][code], guide['solutions'][code]
        check(qid == answer['id'], code)
        student_fields = {'题干': q['prompt']}
        answer_fields = {'提示': q['hint'], '解析': q['feedback']}
        if q['type'] == 'choice':
            letter = 'ABCD'[q['correct']]
            check(page['options'] == q['options'] and
                  answer['answer'] == letter + ' · ' + q['options'][q['correct']], code)
        else:
            check(q['type'] == 'number' and q['unit'] == '' and not q['tolerance']
                  and float(answer['answer'].split()[0]) == q['value'], code)
            page['unit'] = student_fields['单位'] = answer_fields['单位'] = q['unit']
            answer['answer'] = answer_fields['参考答案'] = format(q['value'], 'g')
        page['prompt'] = q['prompt']
        answer.update(hint=q['hint'], feedback=q['feedback'])
        for file, fields in [('student/题目.csv', student_fields), ('teacher/答案.csv', answer_fields)]:
            found = []

            def patch(row):
                if row['题号'] == qid:
                    check(row['知识点编号'] == q['topic'], qid)
                    if q['type'] == 'number':
                        check('参考答案' not in row or float(row['参考答案']) == q['value'], code)
                    elif '正确选项' in row:
                        check(row['正确选项'] == letter and row['参考答案'] == q['options'][q['correct']], code)
                    else:
                        check(all(row[k] == v for k, v in zip('ABCD', q['options'])), code)
                    row.update(fields)
                    found.append(qid)

            edit_csv(sheets, f'{folder}/{file}', patch)
            check(found == [qid], (file, qid))


def reviews(web, sheets, cards, info, reasons):
    changed, pending, tabs = {}, {}, {}
    for code, card in cards.items():
        key = info[code]['key']
        for slot, target in enumerate(card.get('peers', [])):
            dest = info[target]['key']
            old = info[code]['reasons'][slot]
            value = reasons.get(frozenset((key, dest)))
            if value == old:
                continue
            if value is None:
                peer, text = EXTRA[code]
                check(target == peer, (code, target))
                value = '独立拓展。' + text
                tabs[code] = slot + 1
            else:
                value = LOCAL.get(code, value)
            info[code]['reasons'][slot] = value
            changed[code] = (slot, value)
            pending[key] = (slot, dest, old, value)
    check(tabs.keys() == EXTRA.keys() and len(changed) == len(pending) == 24
          and LOCAL.keys() <= changed.keys(), 'review scope')

    def routes(row):
        if row['本课'] in changed:
            slot, note = changed[row['本课']]
            row[('同科理由', '跨科理由')[slot]] = note

    def selections(row):
        key = row['知识点编号']
        if key in pending:
            slot, dest, old, note = pending.pop(key)
            field = ('同科关联理由', '逐步关联理由')[slot]
            check(row[field] == old and (row['同科编号'] == dest if slot == 0 else
                  row['跨科查阅路径'] == key + ' → ' + dest), key)
            row[field] = note

    edit_csv(web, 'teacher/复习.csv', routes)
    for name in sheets:
        if name.endswith('/teacher/选练.csv'):
            edit_csv(sheets, name, selections)
    check(not pending, pending)
    raw = web['student/practice.js'].decode()
    where = '    if (roles.length) {'
    check(raw.count(where) == 1, 'tab switch')
    mark = json.dumps(tabs, sort_keys=True)
    web['student/practice.js'] = raw.replace(where,
        f"    const extra = {mark}[current];\n    if (extra) roles[extra] = '独立拓展';\n" + where).encode()


def standards(web, sheets, info, clause, goals):
    prism = json.loads((CONTENT / 'practice/math-stage-notes.json').read_bytes())[PRISM]
    section, url = clause['section'], clause['reference']
    page = clause['printed_pages'][0]
    # A curriculum outcome can summarise dozens of unrelated applications.
    # Keep the exact citation, but describe the exercise using its own objective.
    selected = {}
    matched = set()
    for row in info.values():
        if 'reasons' in row and row['use'] != '课堂观察':
            selected[row['key']] = row['goal'] = goals[row['key']]
        if row['key'] == PRISM:
            row['advice'] = prism
        if row['key'] == FRACTION:
            check(set(row['ids']) <= set(clause['questions']), FRACTION)
            row.update(section=section, standardUrl=url, use='同级选练', advice=ADVICE)
        if row.get('section') == section:
            matched.add(row['key'])
    check(len(selected) == 9519, 'Paired task goals')
    check(FRACTION in matched and len(matched) == 74, 'English grammar groups')

    def sources(row):
        if row['知识点编号'] == PRISM:
            row['教学建议'] = prism
        if row['知识点编号'] == FRACTION:
            row.update({'课标条目或参照': section, '课标原文': url, '适用范围': '同级选练', '教学建议': ADVICE})

    def guide(row):
        if row['知识点编号'] == PRISM:
            row['同页教学建议'] = row['选练教学建议'] = prism
        if row['知识点编号'] == FRACTION:
            for name in ('同页登记条目', '选练条目'):
                row[name] = section
            for prefix in ('同页', '选练'):
                check({row[prefix+'基础题'], row[prefix+'迁移题']} <= set(clause['questions']), FRACTION)
                row[prefix+'课标原文'] = url
                row[prefix+'用途'] = '同级选练'
                row[prefix+'教学建议'] = ADVICE

    def standard(row):
        if '考查内容（项目概括）' in row and row['知识点编号'] in selected:
            row['考查内容（项目概括）'] = selected.pop(row['知识点编号'])
        if row['知识点编号'] == FRACTION:
            field = '课标条目' if '课标条目' in row else '课标或活动条目'
            row[field] = section
        if row.get('课标或活动条目') == section and '课标原文' in row:
            row.update({'起始印刷页': str(page), '课标原文': url})
            matched.remove(row['知识点编号'])

    edit_csv(web, 'teacher/出处.csv', sources)
    edit_csv(sheets, 'grade-6/数学/teacher/年级与学段.csv', guide)
    prefix = 'grade-8/英语/teacher/'
    edit_csv(sheets, prefix + '年级与学段.csv', guide)
    for name in ('选练.csv', '同页课标.csv'):
        edit_csv(sheets, prefix + name, standard)
    for grade in range(1, 10):
        for subject in ('英语', '数学'):
            edit_csv(sheets, f'grade-{grade}/{subject}/teacher/课标查阅.csv', standard)
    check(not selected, 'Missing worksheet goals')
    check(not matched, matched)


def updated():
    bank, reasons, clause, goals = source()
    web, sheets = read_base(WORKBOOK), read_base(GRADES)
    check(web['sha256.json'] == manifest(web), 'R744 manifest')
    student = parse(web['student/data.js'], 'PRACTICE')
    guide = parse(web['teacher/guide.js'], 'GUIDE')
    questions(sheets, student, guide, bank)
    reviews(web, sheets, student['cards'], guide['info'], reasons)
    standards(web, sheets, guide['info'], clause, goals)
    web['student/data.js'] = script('PRACTICE', student)
    web['teacher/guide.js'] = script('GUIDE', guide)
    for key in ('index.html', 'student/练习.html', '使用说明.txt'):
        check(web[key].count(b'R744') == 1, key)
        web[key] = web[key].replace(b'R744', b'R828')
    web['sha256.json'] = manifest(web)
    sheets['README.txt'] = ('Knowhow R828　一至九年级数学与英语（在线录音版）\n\n' +
                            sheets['README.txt'].decode('utf-8-sig')).encode('utf-8-sig')
    return {WORKBOOK: web, GRADES: sheets}


def package(files):
    out = io.BytesIO()
    with ZipFile(out, 'w') as z:
        for name, data in files.items():
            item = ZipInfo(name)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, data, compress_type=ZIP_DEFLATED, compresslevel=6)
    return out.getvalue()


def build(write=False):
    for kind, files in updated().items():
        path = HERE / f'Knowhow-R828-{kind}.zip'
        if write:
            path.write_bytes(package(files))
        with ZipFile(path) as rebuilt:
            check(rebuilt.namelist() == list(files), path)
            for name, data in files.items():
                check(rebuilt.read(name) == data, (path, name))
        print(sha256(path.read_bytes()).hexdigest(), path.name, len(files), 'files')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='regenerate the R828 online editions')
    build(parser.parse_args().write)
