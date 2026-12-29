"""Cross-check the R828 online workbook and grade sheets independently of their builder."""
import csv
from hashlib import sha256
import io
from itertools import zip_longest
import json
from pathlib import Path
from urllib.parse import unquote
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
CHANGES = {'Q04732', 'Q07584', 'Q15050', 'Q19916', 'Q21216'}
EXTRA = {'M6-0066', 'E6-0194', 'M8-0113', 'M8-0161'}
FRACTION = 'english.read-an-english-fraction-and-mixed-number'
PRISM = 'math.identify-prism-parts-from-bases'


def check(ok, detail):
    if not ok:
        raise AssertionError(detail)


def load(version, kind):
    return ZipFile(ROOT / f'handoff/R{version}/Knowhow-R{version}-{kind}.zip')


def script(z, file):
    text = z.read(file).decode()
    return json.loads(text.split('=', 1)[1].rstrip(';\n'))


def table(z, file):
    return csv.DictReader(io.StringIO(z.read(file).decode('utf-8-sig'), newline=''))


def together(*tables):
    for rows in zip_longest(*tables):
        check(None not in rows, 'tables have different lengths')
        yield rows


def package_changes(old, new, count):
    check(old.namelist() == new.namelist() and len(set(new.namelist())) == count, 'archive inventory')
    for file in old.namelist():
        if file.endswith('.svg') or file in ('student/media.js', 'summary.csv', 'teacher/听力对照.csv'):
            check(old.read(file) == new.read(file), file)
        if not file.endswith('.csv') or old.read(file) == new.read(file):
            continue
        before, after = table(old, file), table(new, file)
        check(before.fieldnames == after.fieldnames, file)
        for a, b in together(before, after):
            allowed = {'题干', '单位', '解析', '参考答案', '同科理由', '跨科理由', '同科关联理由', '逐步关联理由',
                       '考查内容（项目概括）', '教学建议', '同页教学建议', '选练教学建议'}
            if a.get('知识点编号') == FRACTION:
                allowed.update(['课标条目或参照', '课标原文', '适用范围', '课标条目', '课标或活动条目',
                                '起始印刷页', '同页用途', '选练用途', '同页登记条目', '选练条目', '同页课标原文', '选练课标原文'])
            check({k for k in a if a[k] != b[k]} <= allowed, file)


def workbook(old, new):
    package_changes(old, new, 388)
    hashes = json.loads(new.read('sha256.json'))
    check(len(hashes) == 387 and all(sha256(new.read(k)).hexdigest() == v for k, v in hashes.items()), 'manifest')
    for name in ('index.html', 'student/练习.html', '使用说明.txt'):
        check(b'R828' in new.read(name) and b'R744' not in new.read(name), name)
    old_s, old_t = script(old, 'student/data.js'), script(old, 'teacher/guide.js')
    s, t = script(new, 'student/data.js'), script(new, 'teacher/guide.js')
    check(s['cards'] == old_s['cards'], 'selected cards, review paths and pairs')
    questions, answers = s['questions'], t['solutions']
    check(len(questions) == 23646 and questions.keys() == answers.keys() == old_s['questions'].keys(), 'questions')
    media = script(new, 'student/media.js')
    check(len(media) == 787, 'audio URLs')
    for target, url in media.items():
        clip = ROOT / 'content/audio' / unquote(url.split('/')[-1])
        check(sha256(clip.read_bytes()).hexdigest()[:16] == Path(target).stem, target)
    updated = set()
    for code, answer in answers.items():
        check(answer['id'] == old_t['solutions'][code]['id'], code)
        if answer != old_t['solutions'][code] or questions[code] != old_s['questions'][code]:
            updated.add(code)
    check(updated == CHANGES, updated)
    check('in January last year' in questions['Q04732']['prompt'] and '去年在一月' in answers['Q04732']['feedback'], 'Q04732')
    check('学习打鼓' in questions['Q07584']['prompt'], 'Q07584')
    check('第四个外角' in answers['Q15050']['feedback'], 'Q15050')
    check(not questions['Q19916']['unit'] and answers['Q19916']['answer'] == '5', 'Q19916')
    check('x(5−x)＝4' in questions['Q21216']['prompt'] and answers['Q21216']['answer'] == 'B · 4'
          and '长小于宽' in answers['Q21216']['feedback'], 'Q21216')
    extras, changed = set(), {}
    for row in table(new, 'teacher/复习.csv'):
        code = row['本课']
        meta = t['info'][code]
        for index, subject in enumerate(('同科', '跨科')):
            reason = row[subject+'理由']
            check(s['cards'][code]['peers'][index] == row[subject+'组号']
                  and meta['reasons'][index] == reason, code)
            if reason.startswith('独立拓展'):
                extras.add(code)
            if old_t['info'][code]['reasons'][index] != reason:
                changed[meta['key'], index] = reason
    check(extras == EXTRA and len(changed) == 24, (extras, len(changed)))
    ui = new.read('student/practice.js').decode()
    check(all(code in ui for code in EXTRA) and '独立拓展' in ui, 'student tabs')
    for row in table(new, 'teacher/出处.csv'):
        info = t['info'][row['组号']]
        check(row['教学建议'] == info.get('advice', '') and row['课标条目或参照'] == info['section']
              and row['课标原文'] == info['standardUrl'], row['组号'])
    return t, questions, changed


def worksheets(old, new, t, questions, changed):
    package_changes(old, new, 643)
    check(b'R828' in new.read('README.txt'), 'README')
    source = json.loads((ROOT/'content/standards/english.json').read_bytes())['en-comp-2025'][153]
    prism = json.loads((ROOT/'content/practice/math-stage-notes.json').read_bytes())[PRISM]
    groups = {v['key']: v for v in t['info'].values() if 'reasons' in v}
    goals = {}
    for file in [ROOT/'content/curriculum.json', *(ROOT/'content/subjects').glob('*.json')]:
        for topic in json.loads(file.read_bytes())['topics']:
            if topic['id'] in groups:
                goals[topic['id']] = topic['goal']
    check(groups.keys() == goals.keys(), 'Missing task goals')
    codes = {t['solutions'][code]['id']: code for code in CHANGES}
    ids, seen, multiple, grammar = set(), set(), 0, 0
    for year in range(1, 10):
        for subject in ('英语', '数学'):
            prefix = f'grade-{year}/{subject}/'
            for extra in ('', '分册补充'):
                path = prefix + 'student/' + (extra + '题' if extra else '题目') + '.csv'
                if path not in new.namelist():
                    check(extra, path)
                    continue
                answer = prefix + f'teacher/{extra}答案.csv'
                for row, key in together(table(new, path), table(new, answer)):
                    qid = row['题号']
                    check(qid == key['题号'] and row['知识点编号'] == key['知识点编号'] and qid not in ids, qid)
                    ids.add(qid)
                    if qid in codes:
                        code = codes.pop(qid)
                        check(row['题干'] == questions[code]['prompt'] and key['解析'] == t['solutions'][code]['feedback'], code)
                        if code == 'Q19916':
                            check(not row['单位'] and not key['单位'] and key['参考答案'] == '5', code)
            sheets = [table(new, prefix+'teacher/'+name+'.csv') for name in
                      ('年级与学段', '选练', '同页选练', '同页课标', '课标查阅')]
            for stage, lesson, page, standard, lookup in together(*sheets):
                tid = stage['知识点编号']
                check(tid not in seen and all(r['知识点编号'] == tid for r in (lesson, page, standard, lookup)), tid)
                seen.add(tid)
                info = groups[tid]
                if subject != '英语' or year > 2:
                    check(lookup['考查内容（项目概括）'] == info['goal'] == goals[tid], tid)
                for index, mode in enumerate(('基础题', '迁移题')):
                    check(stage['同页'+mode] == page[mode] == standard['教材'+mode] == info['ids'][index], tid)
                    check(stage['选练'+mode] == lesson[mode], tid)
                    check(all(lesson[k+mode] in ids for k in ('', '普通')) and page[mode] in ids, tid)
                    if (tid, index) in changed:
                        check(lesson[('同科关联理由', '逐步关联理由')[index]] == changed.pop((tid, index)), tid)
                multiple += stage['同页登记条目'] != stage['选练条目']
                if tid == PRISM:
                    check(stage['同页教学建议'] == stage['选练教学建议'] == info['advice'] == prism, tid)
                if tid == FRACTION:
                    check(stage['同页用途'] == stage['选练用途'] == info['use'] == '同级选练', tid)
                    check(stage['同页教学建议'] == stage['选练教学建议'] == info['advice'] and '未单列' in info['advice'], tid)
                    check(stage['同页登记条目'] == stage['选练条目'] == lesson['课标条目'] == standard['课标或活动条目']
                          == lookup['课标或活动条目'] == info['section'] == source['section'], tid)
                    check(stage['同页课标原文'] == stage['选练课标原文'] == info['standardUrl'] == source['reference'], tid)
                if lookup['课标或活动条目'] == source['section']:
                    check(lookup['课标原文'] == source['reference'] and lookup['起始印刷页'] == '21'
                          and ('分数和带分数' in info['goal']) == (tid == FRACTION), tid)
                    grammar += 1
    check(not changed and not codes and len(ids) == 24413 and seen == groups.keys() and
          len(seen) == 9601 and multiple == 235 and grammar == 74, (len(ids), len(seen), multiple, grammar))


if __name__ == '__main__':
    with load(744, 'handoff') as before, load(828, 'handoff') as after:
        data = workbook(before, after)
    with load(744, 'grades-1-9') as before, load(828, 'grades-1-9') as after:
        worksheets(before, after, *data)
    print('R828 online: 23,646 workbook questions, 24,413 worksheet questions, 9,601 groups, 235 separate clauses, 24 revised review notes.')
