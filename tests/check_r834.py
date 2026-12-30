"""Check R834 grades 1–9 science details against the question bank and offline reader.

Run python3.13 tests/check_r834.py, or add --sources before packaging.
"""
import argparse
import json
from collections import Counter, defaultdict
from zipfile import ZipFile

# These readers inspect the original repository files. Neither builder is imported.
from check_r833 import ARCHIVE as BASE
from check_r833 import (
    FILES,
    HERE,
    PAIR,
    ROOT,
    bank,
    check_book,
    check_question,
    check_refs,
    clauses,
    payload,
    read,
    require,
    rows,
    unique,
)

SUBJECTS = ('physics', 'chemistry', 'biology', 'science')
ARCHIVE = ROOT / 'handoff/R834/Knowhow-R834.zip'


def detail_file(name):
    path = ROOT / f'content/standards/r834-{name}-details.json'
    raw = path.read_text(encoding='utf-8').strip()
    items = json.loads(raw)
    require(isinstance(items, list) and items and '</script' not in raw.lower(), path)
    for item in items:
        require(isinstance(item, dict) and set(item) == {'title', 'rule', 'topic'}
                and all(isinstance(v, str) and v.strip() == v and v for v in item.values()),
                (path, item))
    return raw, items


def register(detail, tasks, used, label):
    uid = detail['topic']
    require(uid in tasks, ('Unknown task', label, uid))
    pair = tasks[uid]['pair']
    require(len(pair) == 2, ('Expected a basic and a transfer question', uid))
    for key in [uid, *(q['id'] for q in pair)]:
        require(key and key not in used, ('Reused task or question', key, used.get(key), label))
        used[key] = label


def non_curriculum(name):
    # Publisher names may mention the curriculum inside the edition suffix.
    base = name.split('（', 1)[0]
    return '课程标准' not in base and '课标' not in base


def has_book(topic, ids, reading=False):
    # A curriculum page can itself be an edition. Check all editions, since the
    # reader may display the curriculum even when a textbook cites the same pair.
    return any(e.get('reference') and non_curriculum(e['name'])
               and ('读物' in e['name']) == reading
               and e.get('grade', topic['grade']) == topic['grade']
               and e.get('band', topic['band']) == topic['band']
               and set(ids).issubset(e.get('diagnostic_questions', []))
               for e in topic['editions'])


def check_subject(name, additions, main, records, extra, used, old, expectations):
    subject = FILES[name]
    member = f'study/{name}.js'
    require(old.read(member) == (HERE / member).read_bytes(), ('R833 task file', member))
    data = payload(name)
    tasks = data['tasks'] | data['more']
    topics, questions = bank(name, main)
    evidence = clauses(name, questions, main['sources'])
    available = defaultdict(set)
    for ref, (source, _) in evidence.items():
        for tid in source[3]:
            available[tid].add(ref)

    titles = {item['card'] for item in tasks.values() if item['card']}
    for detail in data['details']:
        register(detail, tasks, used, ('R833', subject, detail['title']))
        titles.add(subject + '/' + detail['title'])

    grades, only_standard, shown_standard, readers = Counter(), [], [], []
    for detail in additions:
        uid, title = detail['topic'], subject + '/' + detail['title']
        require(title not in titles, ('Duplicate concept', title))
        titles.add(title)
        register(detail, tasks, used, ('R834', title))
        item = tasks[uid]
        tid = item.get('origin', uid)
        topic, row = topics[tid], records[tid]
        grade, band = topic['grade'], topic['band']
        require(topic['subject'] == row['学科'] == subject and 1 <= grade <= 9
                and band in ('小学', '初中') and int(row['主年级']) == grade and row['学段'] == band
                and all(item[key] == topic[key] for key in ('title', 'goal', 'grade', 'band')),
                ('Subject, grade or task mismatch', uid, grade, band))
        require(item['card'] == row['知识点'] and item['card'].startswith(subject + '/'),
                ('Unassigned or different card', uid, item['card']))
        expected = row
        if uid in data['more']:
            expected = extra[uid]
            require(expected['原任务编号'] == tid and expected['知识点'] == item['card'], uid)
        ids = tuple(q['id'] for q in item['pair'])
        require(ids == tuple(expected[k] for k in PAIR), ('Question IDs', uid, ids))
        for i, q in enumerate(item['pair']):
            check_question(questions[q['id']], q, tid, i, set())

        require(item['status'] == '同条直引两题' and item['scope'] == '同年级资料列两题',
                ('Pair coverage', uid, item['status'], item['scope']))
        check_refs(item, tid, ids, available, evidence, row['课标匹配'] == '课堂观察')
        for ref, role in item['refs']:
            if role == '两题':
                require(data['standards'][ref][:4] == evidence[ref][0], ('Clause', uid, ref))
        check_book(topic, item, ids)
        if not non_curriculum(item['book'][0]):
            shown_standard.append(detail['title'])
        if not has_book(topic, ids):
            if has_book(topic, ids, reading=True):
                readers.append(detail['title'])
            else:
                only_standard.append(detail['title'])
        kind = ('仅课标资料列两题' if detail['title'] in only_standard else
                '科普读物列两题' if detail['title'] in readers else '教材列两题')
        refs = [ref for ref, role in item['refs'] if role == '两题']
        expectations[uid] = {
            '知识卡': item['card'], '主年级': str(grade), '新增要点': detail['title'],
            '讲解': detail['rule'], '基础题': ids[0], '迁移题': ids[1], '同年级资料类型': kind,
            '直引两题的登记编号': '；'.join(refs),
            '条款': '；'.join(evidence[ref][0][0] for ref in refs),
            '课标原件': '；'.join(evidence[ref][0][1] for ref in refs),
        }
        grades[grade] += 1
    print(f'{subject} {len(additions)} 项，年级分布 {dict(sorted(grades.items()))}，'
          f'同年级教材列两题 {len(additions) - len(only_standard) - len(readers)} 项')
    if readers:
        print('同年级科普读物列两题', '、'.join(readers))
    if shown_standard:
        print('资料入口指向课标页', '、'.join(shown_standard))
    if only_standard:
        print('仅同年级课标资料列两题', '、'.join(only_standard))


def check_archive(archive, sources, expectations, records, extra):
    names = archive.namelist()
    require(len(names) == len(set(names)), 'Duplicate ZIP member')
    report = unique(rows(archive, 'R834新增要点'), '题组编号')
    require(report.keys() == expectations.keys(), 'Missing or extra detail in report')
    for uid, fields in expectations.items():
        require(all(report[uid][key] == value for key, value in fields.items()), ('Detail report', uid))
    years = {uid: int(row['主年级']) for uid, row in records.items()}
    for uid, row in extra.items():
        years[uid] = years[row['原任务编号']]
    allowed = {FILES[s] for s in SUBJECTS}
    links = {(row['依据起点'], row['依据终点']): (row['起点'], row['终点'], row['说明'])
             for row in rows(archive, '推荐关联') if row['起点'].split('/')[0] in allowed
             and all(1 <= years[row[field]] <= 9 for field in ('依据起点', '依据终点'))}
    for row in rows(archive, 'R834学段内关联'):
        a, b = row['依据起点'], row['依据终点']
        require(links.pop((a, b), None) == (row['起点'], row['终点'], row['说明'])
                and (years[a], years[b]) == (int(row['起点主年级']), int(row['终点主年级'])),
                ('Invalid grade or link', a, b))
    require(not links, 'Missing grade 1–9 links')
    page = archive.read('index.html')
    require(page.count(b'\nstartStudy(') == 1, 'Expected one startStudy call')
    before = page.split(b'\nstartStudy(', 1)[0]
    for name, raw in sources.items():
        member = f'study/{name}.js'
        require(archive.read(member) == (HERE / member).read_bytes(), ('Changed task data', member))
        block = raw.encode('utf-8')
        require(page.count(block) == 1 and block in before,
                ('Missing, duplicate or late details in index.html', name))


def verify(sources_only=False):
    main = read('curriculum')
    used, sources, expectations, total = {}, {}, {}, 0
    with ZipFile(BASE) as old:
        records = unique(rows(old, '条目'), '原编号')
        extra = unique(rows(old, 'R833补充题组'), '题组编号')
        for name in SUBJECTS:
            sources[name], additions = detail_file(name)
            check_subject(name, additions, main, records, extra, used, old, expectations)
            total += len(additions)
    if not sources_only:
        with ZipFile(ARCHIVE) as archive:
            check_archive(archive, sources, expectations, records, extra)
    print(f'R834 核验通过，共 {total} 个新增考点、{total * 2} 道题，'
          + ('仅核验源数据' if sources_only else '已核验压缩包首页和题组'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', action='store_true', help='Check only sources before packaging')
    verify(parser.parse_args().sources)
