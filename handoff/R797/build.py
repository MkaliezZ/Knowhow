"""Build the two R797 offline readers from live question IDs and checked sources."""
import argparse
import json
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
V = run_path(str(HERE / 'verify.py'))
BASE = V['ALIGN']['R789']['BASE']
align, sheet, exercise = V['ALIGN']['align'], BASE['sheet'], BASE['exercise']
PACK = HERE / 'Knowhow-R797-handoff.zip'
TABLES = ('review.csv', 'readings.csv', 'standards.csv')
PROOFS = ('proof.json', 'cloud.json', 'cloud.md', 'hazards.json', 'hazards.md',
          'chronicle.json', 'chronicle.md')


def collect():
    review = [['登记号', '学科', '知识点编号', '知识点', '原登记状态', '原登记题号一', '原登记题号二',
               '另册题号一', '另册题号二', '对读追问']]
    sources = [['登记号', '学科', '材料', '用书年级', '知识点主年级', '知识点编号', '教材或来源', '位置',
                '原登记索引', '原登记链接', '阅读入口', '核验文件', 'SHA-256', '另册印刷页', '另册PDF文件页',
                '原版页码已核', '说明']]
    rules = [['登记号', '学科', '材料', '课标编号', '条款', '印刷起页', '课标网址', '关联范围', '基础题', '迁移题']]
    key = [['题号', '答案', '解析']]
    rows, answered = [], set()
    proofs = V['read'](HERE / 'proof.json')
    for item, gap, topic, (first, locator, link), (second, place), bank in V['verified'](proofs):
        code, subject, tid = gap['id'], gap['subject'], gap['topic']
        group = dict(id=code, subject=subject, title=topic['title'], status=gap['status'],
                     discussion=item['discussion'])
        record = [code, subject, tid, topic['title'], gap['status']]
        for side, label, e in [('registered', '原登记', first), ('parallel', '另册', second)]:
            evidence = item[side] or {}
            if not e:
                # V065 is blocked by a verification page. Keep the original link and no questions.
                e, = [b for b in topic['editions'] if b['reference'] == gap['reference']]
                if e.get('diagnostic_questions'):
                    raise ValueError('原站资料状态已变化')
            ids = e.get('diagnostic_questions', [])
            questions = [exercise(bank[i]) for i in ids]
            for q in questions:
                if q['id'] not in answered:
                    key.append([q['id'], chr(65 + q['correct']), q['feedback']])
                    answered.add(q['id'])
            record.extend(ids or ['', ''])
            matches = align(subject, tid, ids)
            for match in matches:
                kind = match['kind']
                rules.append([code, subject, label, match['standard'], match['section'], match['printed'],
                              match['reference'], kind, ids[0] if kind in ('题组', '基础题') else '',
                              ids[1] if kind in ('题组', '迁移题') else ''])
            title = e['name'] + ' · ' + e['volume']
            grade = e.get('grade_range', e.get('grade', topic['grade']))
            grade_label = '–'.join(map(str, grade)) if isinstance(grade, list) else grade
            if side == 'registered':
                url, position, printed, pdf = link, locator, None, None
                note = gap['reason']
                if code == 'V076':
                    note += ('配题使用 2024 年三张可见附表。附表 1 与附表 3 第 6 行的总计相同，'
                             '用利润总额除以营业收入，保留两位小数后与附表 2 的 B6（5.39%）相符。'
                             '隐藏的“12月用1”至“12月用3”表头年份为 2021，不纳入本次统计。')
                if code == 'V143':
                    note += '词条网页需要脚本，阅读入口直接打开发布机构的词条数据。'
            else:
                url = evidence['url']
                position, printed, pdf = place
                note = e['location']
                if code == 'V086':
                    note += '核对第 13–15 页的相邻版心，右半为第五叶背，左半为第六叶正。'
                if code == 'V053':
                    note += '原登记与另册使用相同题号，作答一次。'
            group[side] = dict(title=title, grade=grade, position=position, url=url, note=note,
                               questions=questions, standards=matches)
            if side == 'registered' and code == 'V065':
                group[side]['extra'] = dict(title='阅读新华社通稿', url=V['read'](HERE / 'chronicle.json')['wire']['url'])
            if side == 'registered' and code == 'V076':
                group[side]['extra'] = dict(title='下载原表（XLSX）', url=evidence['attachment']['url'])
            sources.append([code, subject, label, grade_label, topic['grade'], tid, title, position,
                            topic['editions'].index(e), gap['reference'] if side == 'registered' else e['reference'],
                            url, evidence.get('url', ''), evidence.get('sha256', ''), printed, pdf, '否', note])
        review.append([*record, item['discussion']])
        rows.append(group)
    return rows, dict(zip((*TABLES, 'teacher/answers.csv'), map(sheet, (review, sources, rules, key))))


def student(group):
    clean = dict(group)
    for side in ('registered', 'parallel'):
        entry = group[side]
        public = {k: entry[k] for k in ('title', 'grade', 'position', 'url')}
        if 'extra' in entry:
            public['extra'] = entry['extra']
        clean[side] = dict(public, questions=[
            {k: q[k] for k in ('id', 'type', 'prompt', 'options', 'figureHtml') if k in q}
            for q in entry['questions']])
    return clean


def documents():
    rows, files = collect()
    template = (HERE / 'reader.html.in').read_text(encoding='utf-8')
    if template.count('@@DATA@@') != 1:
        raise ValueError('缺少唯一的读本数据入口')
    for name, teacher in (('index.html', False), ('teacher.html', True)):
        groups = rows if teacher else [student(g) for g in rows]
        payload = json.dumps(dict(teacher=teacher, rows=groups), ensure_ascii=False, separators=(',', ':'))
        files[name] = template.replace('@@DATA@@', payload.replace('<', r'\u003c')).encode()
    for filename in ('reader.js', 'reader.css'):
        files[filename] = (HERE / filename).read_bytes()
    for filename in PROOFS:
        files['teacher/' + filename] = (HERE / filename).read_bytes()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    files = documents()
    if args.write:
        for name in TABLES:
            (HERE / name).write_bytes(files[name])
        with ZipFile(PACK, 'w') as out:
            for name, data in sorted(files.items()):
                entry = ZipInfo(name)
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                out.writestr(entry, data, compress_type=ZIP_DEFLATED)
    with ZipFile(PACK) as archive:
        if archive.namelist() != sorted(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError('压缩包与原题或证据不符')
    if any((HERE / name).read_bytes() != files[name] for name in TABLES):
        raise ValueError('对照表与原题不符')
    print('R797 · 76 处双读、151 个配题入口、144 组、288 道不同题目')


if __name__ == '__main__':
    main()
