"""Build the R717 teaching download from its grade archive and the repository WAV files."""
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from verify import INFO, SHEETS, check, rows, selections, verify

HERE = Path(__file__).resolve().parent
GRADES = HERE / 'Knowhow-R717-grades-1-9.zip'
BUNDLE = HERE / 'Knowhow-R717-handoff.zip'
SOUND = HERE.parents[1] / 'content/audio'


def csv_data(records):
    out = io.StringIO(newline='')
    csv.writer(out).writerows(records)
    return out.getvalue().encode('utf-8-sig')


def worksheets(z, files):
    tasks = [['组号', '选练年级', '学科', '题号', '知识点编号', '任务', '题型', '题干',
              'A', 'B', 'C', 'D', '单位', '录音', '我的答案']]
    answers = [['组号', '题号', '知识点编号', '知识点', '正确选项', '参考答案', '单位',
                '绝对误差上限', '区分大小写', '提示', '解析']]
    guide = [['组号', '选练年级', '学科', '用途', '知识点', '教材版本', '册次', '印刷页',
              '教材原页', '课标条目', '课标原文', '基础题', '迁移题', '同科知识点', '同科关联理由',
              '跨科查阅路径', '关联说明', '观察建议']]
    cache = {}

    def sheet(name, index=0):
        if name not in cache:
            cache[name] = {r[index]: r for r in rows(z, name + '.csv')}
        return cache[name]

    def order(pair):
        item = pair[1]
        return (item['grade'], item['subject'], item['volume'], item['printed'])

    for n, (label, item) in enumerate(sorted(selections(files), key=order), 1):
        code = f'{n:02}'
        subject, grade, key = item['subject'], item['grade'], item['topic']
        root = f'grade-{grade}/{subject}/'
        ids = item['diagnostic_questions']
        if label == '分册选练':
            source = sheet(root + 'teacher/分册补充出处', 14)[ids[0]]
            check(source[14:16] == ids and source[9:11] == [item['reference'], item['section']], key)
            book, pdf = source[4], source[13]
            notes = [source[17], source[19], source[1] + ' → ' + source[21], source[23], source[8]]
            student = sheet(root + 'student/分册补充题', 1)
            teacher = sheet(root + 'teacher/分册补充答案')
        else:
            page = sheet(root + 'teacher/同页选练')[key]
            standard = sheet(root + 'teacher/课标查阅')[key]
            check(page[11] == item['reference'] and page[13:] == ids and standard[3] == item['section'], key)
            book, pdf = page[6], standard[6]
            notes = sheet(root + 'teacher/选练', 2)[key][13:17] + [item.get('strategy', page[10])]
            student = sheet(root + 'student/题目')
            teacher = sheet(root + 'teacher/答案')
        guide.append([code, grade, subject, label, item['title'], book, item['volume'],
                      item['printed'], item['reference'], item['section'], pdf, *ids, *notes])
        for qid in ids:
            q = student[qid][int(label == '分册选练'):]
            check(q[0:2] == [qid, key] and not any(q[12:14]), qid)
            audio = ''
            if q[14]:
                filename = Path(q[14]).name
                audio = 'audio/' + filename
                files['student/' + audio] = (SOUND / filename).read_bytes()
            tasks.append([code, grade, subject, qid, key, q[4], q[3], *q[6:12], audio, ''])
            answers.append([code, *teacher[qid]])
    for name, data in zip(SHEETS, (tasks, answers, guide), strict=True):
        files[name] = csv_data(data)


def main():
    files = {name: (HERE / name).read_bytes() for name in INFO}
    with ZipFile(GRADES) as grades:
        worksheets(grades, files)
    state = json.loads((HERE / 'state.json').read_bytes())
    state['archives'] = {f.name: sha256(f.read_bytes()).hexdigest() for f in sorted(HERE.glob('*.zip'))
                         if f != BUNDLE}
    state['sha256'] = {name: sha256(data).hexdigest() for name, data in sorted(files.items())}
    files['state.json'] = (json.dumps(state, ensure_ascii=False, indent=2) + '\n').encode()
    pending = BUNDLE.with_suffix('.tmp')
    with ZipFile(pending, 'w') as z:
        for name, data in sorted(files.items()):
            z.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED)
    verify(pending, GRADES, HERE.parent / 'R716/Knowhow-R716-grades-1-9.zip')
    (HERE / 'state.json').write_bytes(files['state.json'])
    pending.replace(BUNDLE)


if __name__ == '__main__':
    main()
