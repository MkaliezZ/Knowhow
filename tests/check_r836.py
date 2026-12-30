"""Audit the science decisions independently against the source bank, editions, reports and reader."""
import argparse
import csv
import re
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile

from check_r833 import (
    ROOT,
    bank,
    check_book,
    check_question,
    clauses,
    digest,
    payload,
    read,
    require,
    unique,
)
from check_r835 import check_stage

HERE = ROOT / 'handoff/R836'
YEARS = {'stm-science': 2025, 'science-2022': 2022, 'science-2017': 2017}
OFFSETS = {2025: 3, 2022: 7, 2017: 3}


def rows(path):
    with path.open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source, strict=True))


def span(token):
    require(re.fullmatch('[1-9][0-9]*(?:–[1-9][0-9]*)?', token), token)
    values = [int(v) for v in token.split('–')]
    require(len(values) == 1 or values[0] < values[-1], token)
    return values


def verify(originals):
    science = payload('science')
    main = read('curriculum')
    topics, questions = bank('science', main)
    old = clauses('science', questions, main['sources'])
    assigned = {k for row, _ in old.values() for k in row[3]}
    ids = {r['题组编号'] for r in rows(HERE.parent / 'R834/exceptions.csv')
           if r['学科'] == '科学' and r['课标范围'] == '未见直接登记'}
    require(ids == topics.keys() - assigned and len(ids) == 168, 'Unregistered science inventory')
    register = read('standards/r836')
    sources, entries, pending = register['_sources'], register['entries'], register['_pending']
    require(sources.keys() == {r['source'] for r in entries.values()}, 'Edition inventory')
    history = read('standards/r824')['_sources']
    for name, src in sources.items():
        require(name in YEARS and src == history[name], ('Edition', name))
        if originals:
            file = originals / (str(YEARS[name]) + '.pdf')
            require(digest(file) == src['sha256'], ('Original digest', file))
            print(file.name, src['sha256'])

    refs, cited, new, labels = {}, {}, defaultdict(list), set()
    for ref, record in entries.items():
        version, stage = record['source'], record['stage']
        year = YEARS[version]
        printed, pages = span(record['printed_pages']), span(record['pdf_pages'])
        require(pages == [n + OFFSETS[year] for n in printed], ('Page offset', ref))
        url = sources[version]['url'] + '#page=' + str(pages[0])
        desc = [record['section'], url, record['outcome']]
        if ref in old:
            require(desc == old[ref][0][:3] and desc == science['standards'][ref][:3], ('Changed clause', ref))
            for k in record['topics']:
                check_stage(ref, desc[0], topics[k]['grade'])
        else:
            file, source, pos = ref.split('/')
            require(file == 'r836' and version == source and desc[0].strip() and desc[2].strip(), ref)
            require(record['printed_pages'] in desc[0] and (version, desc[0]) not in labels, ('Locator', ref))
            labels.add((version, desc[0]))
            new[version].append(int(pos))
            # The section itself must name the grade band, independently of the assigned task.
            check_stage('science/moe-science-2025/0' if year == 2025 else 'r824/science-2017/0',
                        desc[0], topics[record['topics'][0]]['grade'])
        require(set(record['topics']) == record['reasons'].keys() and record['topics'], ref)
        for key in record['topics']:
            require(key in ids and key not in refs and key not in pending and record['reasons'][key].strip(), key)
            require(stage == min(4, (topics[key]['grade'] + 1) // 2), ('Grade band', key))
            refs[key] = ref
        for qid in record['questions']:
            require(qid in questions and qid not in cited and not questions[qid].get('preview')
                    and questions[qid]['topic'] in record['topics'], ('Incorrect question ID', ref, qid))
            cited[qid] = ref

    for positions in new.values():
        require(sorted(positions) == list(range(len(positions))), 'New reference numbers')
    require(refs.keys() | pending.keys() == ids and all(why.strip() for why in pending.values()), 'Decisions')
    decisions = unique(rows(HERE / 'review.csv'), '原任务编号')
    held = unique(rows(HERE / 'pending.csv'), '原任务编号')
    sheet = unique(rows(HERE / 'questions.csv'), '原题号')
    active = unique(rows(HERE / 'standards.csv'), '登记编号')
    require(decisions.keys() == ids and held.keys() == pending.keys(), 'Review inventory')
    require(active.keys() == old.keys() | entries.keys(), 'Clause inventory')
    counts = Counter()
    for key in ids:
        t, topic = science['tasks'][key], topics[key]
        item, ref = decisions[key], refs.get(key, '')
        require(not t['refs'] and t['status'] == '未见直接登记' and len(t['pair']) == 2, key)
        require(item['登记编号'] == ref and item['原任务'] == topic['title']
                and int(item['主年级']) == topic['grade'] == t['grade'] and item['知识卡'] == t['card']
                and [item['教材'], item['位置'], item['教材链接']] == t['book'] and item['资料范围'] == t['scope'], key)
        check_book(topic, t, [q['id'] for q in t['pair']])
        flags = []
        if ref:
            e = entries[ref]
            require(item['核验说明'] == e['reasons'][key] and item['原件定位'] == active[ref]['课标原件']
                    and key in active[ref]['本轮补登原任务'].split('；'), ref)
        else:
            require(item['核验说明'] == held[key]['暂缓原因'] == pending[key] and not item['原件定位'], key)
        for i, q in enumerate(t['pair']):
            qid = q['id']
            check_question(questions[qid], q, key, i, set())
            direct = qid in cited
            flags.append(direct)
            row = sheet[qid]
            tag = '迁移题' if i else '基础题'
            require(row['类型'] == tag and row['原任务编号'] == key and row['题干'] == q['prompt']
                    and row['课标直接登记'] == ('是' if direct else '否')
                    and row['直引条款编号'] == cited.get(qid, '')
                    and row['直引原件定位'] == (item['原件定位'] if direct else '')
                    and item['直引' + tag] == (qid if direct else ''), qid)
            if direct:
                require(ref == cited[qid] and qid in active[ref]['本轮直引原题'].split('；'), qid)
        label = ('同条直引两题' if all(flags) else '仅基础题' if flags[0] else '仅迁移题' if flags[1]
                 else '仅任务目标' if ref else '暂缓')
        require(item['结论'] == label, key)
        counts[label] += 1
    require(len(sheet) == 336 and cited.keys() <= sheet.keys(), 'All original questions')
    require(counts == {'同条直引两题': 106, '仅基础题': 26, '仅迁移题': 21, '仅任务目标': 10, '暂缓': 5}
            and (len(refs), len(cited), len(entries)) == (163, 259, 128), 'Published R836 totals')
    require(len(active) == 601 and sum(bool(r['当前同条双题主例']) for r in active.values()) == 565,
            'Original and additional clause coverage')
    for code, row in active.items():
        record = entries.get(code, {})
        direct = set(record.get('questions', []))
        require(row['本轮直引原题'] == '；'.join(record.get('questions', [])), ('Clause questions', code))
        if code in old:
            direct.update(old[code][1])
        primary = row['当前同条双题主例']
        if primary:
            task = science['tasks'].get(primary) or science['more'][primary]
            pair = [q['id'] for q in task['pair']]
            require(row['主例题号'] == '；'.join(pair) and direct.issuperset(pair), ('Default pair', code))
        else:
            require(not row['主例题号'], ('Unpaired entry', code))
    for key, ref in refs.items():
        if entries[ref]['source'] == 'science-2017':
            require('2017' in science['tasks'][key]['book'][0], ('Legacy textbook', key))
    require(sum(int(r['直引原题']) for r in rows(HERE / 'grades.csv')) == len(cited), 'Grade totals')
    archive = HERE / 'Knowhow-R836.zip'
    require((HERE / 'SHA256SUMS.txt').read_text() == f'{digest(archive)}  {archive.name}\n', 'ZIP digest')
    with ZipFile(archive) as z:
        page = z.read('index.html')
        require(page.count((ROOT / 'content/standards/r836.json').read_bytes()) == 1
                and page.index(b'\nregisterR836(') < page.index(b'\nstartStudy('), 'Active register')
        require(z.read('study/science.js') == (HERE.parent / 'R833/study/science.js').read_bytes(), 'Question bank')
    print('R836', len(ids), '原任务', len(sheet), '原题', len(cited), '直接登记题号', dict(counts))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='Directory with the source PDFs named by edition year')
    verify(parser.parse_args().originals)
