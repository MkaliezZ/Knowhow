"""Check every question, edition and page in the 12-entry review against the source catalog."""
import argparse
import csv
from hashlib import sha256
from io import TextIOWrapper
import json
from pathlib import Path
from zipfile import ZipFile

from check_r824 import BOOKS, CONTENT, ROOT, WEATHER, require, span

HERE = ROOT / 'handoff/R826'
SHADOW = 'science.shadow-blocking-path-start'
# Only these exact questions have direct references. Task-only mappings do not add questions.
WUSHU = 'pe.read-the-labels-of-a-traditional-wushu-exhibition'
DIRECT = {
    (WUSHU, '基础题'): ('moe-pe-health-2025', '73–74'),
    (WEATHER, '基础题'): ('science-2017', '48'),
    (WEATHER, '迁移题'): ('science-2017', '51–52'),
    ('science.lunar-calendar-and-phase-cycle', '基础题'): ('science-2017', '46'),
    ('pe.distinguish-a-sports-history-illustration-from-a-documented-object', '迁移题'):
        ('moe-pe-health-2025', '131'),
}


def rows(archive, name):
    with TextIOWrapper(archive.open('核验/' + name + '.csv'), encoding='utf-8-sig') as stream:
        yield from csv.DictReader(stream, strict=True)


def verify(folder):
    db = json.loads((CONTENT / 'standards/r824.json').read_bytes())
    patch = json.loads((CONTENT / 'practice/concept-supplement.json').read_bytes())
    scoped = {k: r for k, r in patch['review'].items() if r.get('revision') == 826}
    topics = {}
    for name in ('science', 'physical-education', 'russian', 'spanish'):
        data = json.loads((CONTENT / 'subjects' / (name + '.json')).read_bytes())
        topics.update({t['id']: t for t in data['topics'] if t['id'] in scoped})
    with ZipFile(HERE / 'Knowhow-R826.zip') as archive:
        require(len(archive.namelist()) == 18 and archive.testzip() is None, 'Reader package')
        for file, label in [('review', '十二项复核'), ('questions', '逐题定位')]:
            require(archive.read('核验/' + label + '.csv') == (HERE / (file + '.csv')).read_bytes(), file)
        tasks = {r['原编号']: r for r in rows(archive, '条目') if r['原编号'] in scoped}
        decisions = {r['原任务编号']: r for r in rows(archive, '十二项复核')}
        pairs = list(rows(archive, '逐题定位'))
    require(topics.keys() == tasks.keys() == decisions.keys() == scoped.keys() and len(tasks) == 12, 'Scope')
    require(len(pairs) == len({q['核对题号'] for q in pairs}) == 24, 'Question inventory')
    hashes, visited = set(), set()
    for row in pairs:
        tid, kind, qid = row['原任务编号'], row['题型'], row['核对题号']
        task, topic, record = tasks[tid], topics[tid], scoped[tid]
        decision = decisions[tid]
        require(kind in ('基础题', '迁移题') and task[kind] == qid, qid)
        require(task['主年级'] == row['主年级'] == decision['主年级'] == str(topic['grade']), tid)
        original = [task['基础题'], task['迁移题']]
        editions = [e for e in topic['editions'] if e.get('diagnostic_questions') == original]
        require(editions and {e.get('grade', topic['grade']) for e in editions} ==
                {4 if tid == SHADOW else topic['grade']}, tid)
        if tid == SHADOW:
            require(record['edition_questions'] == original and record['edition_grade'] == 4
                    and topic['grade'] == 1 and '仅供4年级' in row['登记范围'], qid)
        if 'book' in record:
            hashes.add(record['book'][2])
            require(record['book'][:2] == [decision['教材定位'], decision['教材原页']], tid)
        ref = row['直接登记编号']
        if 'judgements' in record:
            require(row['判断依据'] == record['judgements'][0 if kind == '基础题' else 1], qid)
        expected = DIRECT.get((tid, kind))
        require(bool(ref) == bool(expected) and decision['登记' + kind + '号'] == (qid if ref else ''), qid)
        if ref:
            visited.add((tid, kind))
            file, key, index = ref.split('/')
            clause = db[key][int(index)]
            require(file == 'r824' and clause['topics'] == [tid] and clause['questions'] == [qid], ref)
            require((key, row['印刷页']) == expected and clause['printed_pages'] == row['印刷页']
                    and clause['section'] == row['条目']
                    and clause['outcome'] == row['条目概述'], ref)
            # A split pair has a separate reason on each question. R827 records both
            # an overall clause rationale and the narrower question decision.
            why = decision['适用范围与限制'] if 'judgements' in record else row['判断依据']
            require(clause['reasons'][tid] == why, ref)
            if key == 'science-2017':
                require(all('2017课标' in e['name'] for e in editions) and '2017' in row['登记范围'], ref)
            elif tid == WUSHU:
                require(row['登记范围'] == '沪教五四学制二年级 · 水平二内容要求' and
                        all('五四学制' in e['name'] for e in editions), ref)
            else:
                require(row['登记范围'] == '课程实施建议', ref)
        else:
            require('未登记' in row['登记范围'], qid)
            if tid in db['_pending']:
                key, section, printed, pdf, goal = record['comparison']
                require([section, printed, pdf, goal] == [row[c] for c in ('条目', '印刷页', 'PDF页', '条目概述')]
                        and db['_pending'][tid] == dict(category='依据不足', reason=decision['适用范围与限制']), qid)
            else:
                key = patch['notes'][tid][-1]
                if record['scope'] == 'K':
                    require(row['登记范围'] == '仅登记部分任务目标，此题未登记', qid)
        source = db['_sources'][key]
        hashes.add(source['sha256'])
        require(row['查阅的课标'] == source['label'] and
                list(span(row['PDF页'])) == [p + BOOKS[key][3] for p in span(row['印刷页'])] and
                row['课标原页'] == source['url'] + '#page=' + str(span(row['PDF页']).start), qid)
    require(visited == DIRECT.keys() and len(hashes) == 13, 'Originals or registrations')
    if folder:
        for path in folder.rglob('*'):
            if path.is_file() and path.suffix.lower() in {'.jpg', '.pdf', '.png', '.jpeg'}:
                hashes.discard(sha256(path.read_bytes()).hexdigest())
        require(not hashes, ('Missing originals', hashes))
        print('Verified 6 standards and 7 textbook files')
    print('R826 through R827 verified 12 entries, 24 questions, 5 scoped registrations and 19 comparison rows')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Local folder with the 13 distinct originals')
    verify(parser.parse_args().sources)
