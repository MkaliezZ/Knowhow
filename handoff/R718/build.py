"""Rebuild the R718 student and teacher files using the repository questions."""
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from verify import INFO, SHEETS, check, groups, verify

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tests'))
from export_core_practice import question_rows, safe
from export_grade_practice import curriculum_entries

GRADES = HERE / 'Knowhow-R718-grades-1-9.zip'
BUNDLE = HERE / 'Knowhow-R718-handoff.zip'


def csv_data(records):
    out = io.StringIO(newline='')
    csv.writer(out).writerows([[safe(cell) for cell in row] for row in records])
    return out.getvalue().encode('utf-8-sig')


def read(name):
    return json.loads((ROOT / 'content' / name).read_bytes())


def worksheets(files):
    lessons, words = groups(files)
    needed = {qid for pair in [*lessons, *words] for qid in pair}
    tasks = [['练习号', '任务', '题型', '题干', 'A', 'B', 'C', 'D', '单位', '我的答案']]
    answers = [['练习号', '题号', '知识点编号', '知识点', '正确选项', '参考答案', '单位',
                '绝对误差上限', '区分大小写', '提示', '解析']]
    guide = [['组号', '选练年级', '学科', '用途', '知识点', '教材版本', '册次', '印刷页',
              '教材原页', '课标条目', '课标原文', '基础题', '迁移题', '同科知识点',
              '同科关联理由', '跨科知识点', '跨科关联理由', '课堂追问或选练说明']]
    lexicon = [['组号', '选练年级', '词目', '教材版本', '册次', '栏目', '印刷页', '词表原页',
                '语境页', '语境原页', '语境说明', '课标条目', '课标原文', '基础题', '迁移题']]
    bank, topics, standards = {}, {}, {}
    for name in ('math', 'english-primary', 'english-junior-grade7', 'chinese'):
        data = read(f'subjects/{name}.json')
        bank.update({q['id']: q for q in data['questions'] if q['id'] in needed})
        topics.update({t['id']: t for t in data['topics']})
    for file, source in (('math', 'moe-math-2025'), ('english', 'en-comp-2025')):
        standards.update({row['section']: row for row in read('standards/' + file + '.json')[source]})
    links = {frozenset((r['prerequisite'], r['unlocks'])): r['reason']
             for r in json.loads(files['links.json'])}
    check(bank.keys() == needed, 'question lookup')

    def add_pair(code, topic, pair):
        item = topics[topic]
        for part, qid in enumerate(pair, 1):
            q = bank[qid]
            check(q['topic'] == topic and not q.get('audio') and not q.get('figure'), qid)
            check(bool(q.get('transfer')) == (part == 2) and not q.get('preview'), qid)
            task, answer = question_rows(q, item['grade'], item['title'], '', '')
            number = f'{code}-{part}'
            # Source IDs can contain the answer to a vocabulary question.
            tasks.append([number, task[4], task[3], *task[6:12], ''])
            answers.append([number, *answer])

    entries_by_subject = curriculum_entries()

    def reference(row, pair):
        rule = standards[row['section']]
        check(row['topic'] in rule['topics'] and set(pair) <= set(rule['questions']), pair)
        return entries_by_subject[row.get('subject', '英语'), row['section']][2]

    for pair, (code, kind, row) in lessons.items():
        key = row['topic']
        add_pair(code, key, pair)
        book = '／'.join(row['editions']) if 'editions' in row else row['edition']
        peers = []
        for mode in ('same', 'cross'):
            peer = row[mode]
            peers.extend([topics[peer]['title'], links[frozenset((key, peer))]])
        guide.append([code, row['grade'], row['subject'], kind, row['title'], book, row['volume'],
                      row['printed'], row['reference'], row['section'], reference(row, pair),
                      *pair, *peers, row.get('follow_up', row['location'])])
    for pair, (code, entries) in words.items():
        add_pair(code, entries[0]['topic'], pair)
        for row in entries:
            e = row['edition']
            context = row.get('context') or {}
            lexicon.append([code, e['grade'], row['word'], e['name'], e['volume'], e['chapter'],
                            row['printed'], row['image'], context.get('printed', ''),
                            context.get('image', ''), context.get('note', ''),
                            row['section'], reference(row, pair), *pair])
    for name, data in zip(SHEETS, (tasks, answers, guide, lexicon), strict=True):
        files[name] = csv_data(data)


def main():
    files = {name: (HERE / name).read_bytes() for name in INFO}
    worksheets(files)
    state = json.loads((HERE / 'state.json').read_bytes())
    state['archives'] = {f.name: sha256(f.read_bytes()).hexdigest() for f in
                         (GRADES, HERE / 'Knowhow-R718-grade-routes.zip')}
    state['sha256'] = {name: sha256(data).hexdigest() for name, data in sorted(files.items())}
    files['state.json'] = (json.dumps(state, ensure_ascii=False, indent=2) + '\n').encode()
    pending = BUNDLE.with_suffix('.tmp')
    with ZipFile(pending, 'w') as z:
        for name, data in sorted(files.items()):
            z.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED)
    verify(pending, GRADES, HERE.parent / 'R717/Knowhow-R717-grades-1-9.zip')
    (HERE / 'state.json').write_bytes(files['state.json'])
    pending.replace(BUNDLE)


if __name__ == '__main__':
    main()
