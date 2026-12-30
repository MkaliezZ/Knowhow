"""Package grades 1–9 science details and reproduce their coverage and source tables."""
import argparse
import csv
import io
import json
from collections import defaultdict
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SOURCE = ROOT / 'content'
PREVIOUS = HERE.parent / 'R833'
BASE = PREVIOUS / 'Knowhow-R833.zip'
BUNDLE = HERE / 'Knowhow-R834.zip'
SUBJECTS = ('physics', 'chemistry', 'biology', 'science')
TABLES = {'subjects': '分科', 'grades': '年级', 'details': '新增要点', 'catalogue': '知识卡',
          'standards': '课标对照', 'links': '学段内关联', 'exceptions': '登记差异'}
PREFIX = b'window.studyData=window.studyData||[];window.studyData.push('
START = b'\nstartStudy('


def check(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_bytes())


def csv_rows(archive, name):
    return csv.DictReader(io.StringIO(archive.read(f'核验/{name}.csv').decode('utf-8-sig')))


def joined(values):
    return '；'.join(dict.fromkeys(str(v) for v in values if v))


def rules():
    # The R829 review revises only cards in the first two layers, as in ui/review.js.
    review = read(SOURCE / 'standards/r829.json')['review']
    paths = [SOURCE / 'concepts.json', SOURCE / 'practice/concept-supplement.json',
             SOURCE / 'practice/grade-concepts.json', HERE.parent / 'R831/cards.json',
             HERE.parent / 'R832/cards.json']
    result = {}
    for i, path in enumerate(paths):
        layer = read(path)
        for c in layer['cards']:
            rule = c['rule']
            if i < 2:
                rule = next((review[e[0]]['rule'] for e in c['examples']
                             if review.get(e[0], {}).get('rule')), rule)
            result[c['subject'] + '/' + c['title']] = rule
        for key in layer.get('retired', []):
            del result[key]
    return result


def publication(topic, pair):
    # A standard can be a teaching resource too. Search for a distinct textbook record.
    for edition in sorted(topic['editions'], key=lambda e: '读物' in e['name']):
        name = edition['name'].split('（', 1)[0]
        if '课标' in name or '课程标准' in name or not edition.get('reference'):
            continue
        if any(edition.get(k, topic[k]) != topic[k] for k in ('grade', 'band')):
            continue
        if set(pair) <= set(edition.get('diagnostic_questions', [])):
            return [edition['name'], edition['volume'], edition.get('location', ''), edition['reference']]
    return ['', '', '', '']


def grade(task):
    return task['grade']


def group(data, new, topics, cards, links, tables):
    subject = data['subject']
    pool = data['tasks'] | data['more']
    entries = {key: t for key, t in pool.items() if 1 <= grade(t) <= 9}
    for c in data['cards']:
        cards[subject + '/' + c['title']] = c['rule']
    old = {v['topic']: v['title'] for v in data['details'] if v['topic'] in entries}
    added = {v['topic']: v['title'] for v in new}
    check(len(added) == len(new) and not old.keys() & added.keys(), subject)
    details = old | added
    by_card = defaultdict(list)
    for key, t in entries.items():
        if t['card']:
            by_card[t['card']].append(key)
        if not t['card'] or t['status'] != '同条直引两题' or t['scope'] != '同年级资料列两题':
            tables['exceptions'].append([subject, grade(t), key, t['title'], t['card'], t['status'],
                                         t['scope'], joined(ref for ref, _ in t['refs'])])
    standards = data['standards']
    new_refs = defaultdict(list)
    books, readers = set(), set()
    for v in sorted(new, key=lambda r: (grade(entries[r['topic']]), entries[r['topic']]['card'], r['title'])):
        key = v['topic']
        t = entries[key]
        origin = t.get('origin', key)
        ids = [q['id'] for q in t['pair']]
        refs = [ref for ref, role in t['refs'] if role == '两题']
        check(t['card'] and refs and t['status'] == '同条直引两题'
              and t['scope'] == '同年级资料列两题', key)
        for ref in refs:
            check(origin in standards[ref][3], (ref, key))
            new_refs[ref].append(v['title'])
        book = publication(topics[origin], ids)
        kind = '仅课标资料列两题'
        if '读物' in book[0]:
            kind = '科普读物列两题'
            readers.add(key)
        elif book[0]:
            kind = '教材列两题'
            books.add(key)
        tables['details'].append([subject, grade(t), t['band'], t['card'], v['title'], v['rule'],
                                  key, origin, *ids, '；'.join(refs), '；'.join(standards[r][0] for r in refs),
                                  '；'.join(standards[r][1] for r in refs), *t['book'],
                                  kind, *book])
    for card, keys in sorted(by_card.items()):
        refs = sorted({ref for k in keys for ref, role in entries[k]['refs'] if role == '两题'})
        tables['catalogue'].append([
            subject, card.split('/', 1)[1], cards[card], joined(sorted({grade(entries[k]) for k in keys})),
            len(keys), joined(old.get(k) for k in keys), joined(added.get(k) for k in keys), joined(refs),
            joined(x for x in links[card] if x.startswith(subject + '/')),
            joined(x for x in links[card] if not x.startswith(subject + '/'))])
    scoped = pairs = 0
    for ref, (section, url, outcome, ids, selected) in standards.items():
        relevant = sorted(entries.keys() & set(ids))
        if not relevant:
            continue
        scoped += 1
        related = sorted({entries[k]['card'] for k in relevant if entries[k]['card']})
        check(related, (ref, 'no assigned card'))
        primary = entries.get(selected)
        if primary:
            check([ref, '两题'] in primary['refs'], (selected, ref))
            pairs += 1
        tables['standards'].append([
            subject, ref, section, outcome, url, joined(related),
            selected if primary else '', joined(q['id'] for q in primary['pair']) if primary else '',
            joined(new_refs.get(ref, ()))])
    for year in sorted({grade(t) for t in entries.values()}):
        ids = {k for k, t in entries.items() if grade(t) == year}
        tables['grades'].append([
            subject, year, len({entries[k]['card'] for k in ids} - {''}), len(ids),
            len(ids & old.keys()), len(ids & added.keys()), len(ids & books), len(ids & readers),
            len(ids & (added.keys() - books - readers))])
    total = [subject, len(by_card), len(entries), len(old), len(new), len(details),
             len({entries[k]['card'] for k in added}), 2 * len(new), len(books), len(readers),
             len(new) - len(books) - len(readers),
             scoped, pairs, len(new_refs)]
    tables['subjects'].append(total)
    print(*total)


def update(base):
    tables = {
        'subjects': [['学科', '知识卡', '题组', '原有要点', '新增要点', '现有要点', '本次涉及卡',
                      '本次配题', '新增有同年级教材双题', '新增同年级科普读物双题', '新增仅同年级课标资料双题', '在库课标',
                      '有同条题组的课标', '本次要点关联课标']],
        'grades': [['学科', '主年级', '知识卡', '题组', '原有要点', '新增要点', '新增有教材双题',
                    '新增科普读物双题', '新增仅课标资料双题']],
        'details': [['学科', '主年级', '学段', '知识卡', '新增要点', '讲解', '题组编号', '原任务编号',
                     '基础题', '迁移题', '直引两题的登记编号', '条款', '课标原件', '页面资料', '资料位置',
                     '资料链接', '同年级资料类型', '教材或读物', '册次', '书页定位', '书籍原件']],
        'catalogue': [['学科', '知识卡', '核心规律', '题组主年级', '题组数', '原有要点', '新增要点',
                       '同条双题课标', '同科推荐', '跨科推荐']],
        'standards': [['学科', '登记编号', '条款', '学习要求', '课标原件', '关联知识卡',
                       '同条双题主例', '主例题号', '本次直引要点']],
        'links': [['起点', '起点主年级', '终点', '终点主年级', '同科或跨科', '说明', '依据起点', '依据终点', '版本']],
        'exceptions': [['学科', '主年级', '题组编号', '原任务', '知识卡', '课标范围', '资料范围', '关联条目']],
    }
    cards = rules()
    links = defaultdict(list)
    years = {row['原编号']: int(row['主年级']) for row in csv_rows(base, '条目')}
    for row in csv_rows(base, 'R833补充题组'):
        years[row['题组编号']] = years[row['原任务编号']]
    for row in csv_rows(base, '推荐关联'):
        start, end = row['起点'], row['终点']
        subject = start.split('/', 1)[0]
        a, b = row['依据起点'], row['依据终点']
        if subject in ('物理', '化学', '生物', '科学') and 1 <= years[a] <= 9 and 1 <= years[b] <= 9:
            kind = '同科' if end.startswith(subject + '/') else '跨科'
            tables['links'].append([start, years[a], end, years[b], kind, row['说明'], a, b, row['版本']])
            links[start].append(end)
    common = read(SOURCE / 'curriculum.json')['topics']
    raw = {}
    for name in SUBJECTS:
        src = base.read(f'study/{name}.js')
        check(src.startswith(PREFIX) and src.endswith(b');\n'), name)
        data = json.loads(src[len(PREFIX):-3])
        topics = {t['id']: t for t in common + read(SOURCE / f'subjects/{name}.json')['topics']}
        body = (SOURCE / f'standards/r834-{name}-details.json').read_bytes()
        check(b'</script' not in body.lower(), name)
        raw[name] = body
        group(data, json.loads(body), topics, cards, links, tables)
    page = base.read('index.html')
    check(page.count(START) == 1, 'Reader entry point')
    insertion = (b'\nfor (const [name, rows] of Object.entries({' +
                 b','.join(k.encode() + b':' + v for k, v in raw.items()) +
                 b'})) window.studyData.find(d=>d.name===name).details.push(...rows);')
    return page.replace(START, insertion + START), tables


def build(write):
    def save(name, content):
        path = HERE / name
        if write and (not path.exists() or path.read_bytes() != content):
            path.write_bytes(content)
        check(path.read_bytes() == content, path)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          'e2bc22c0f292710e7be1380e8a1f0b767792cfbe134c226a191f90e9c2399a24', BASE)
    with ZipFile(BASE) as base:
        page, tables = update(base)
        reports = {}
        for name, rows in tables.items():
            buffer = io.StringIO(newline='')
            csv.writer(buffer, lineterminator='\n').writerows(rows)
            raw = buffer.getvalue().encode('utf-8-sig')
            save(name + '.csv', raw)
            reports['核验/R834' + TABLES[name] + '.csv'] = raw

        def members():
            for name in base.namelist():
                yield name, page if name == 'index.html' else base.read(name)
            yield from reports.items()

        if write:
            with ZipFile(BUNDLE, 'w') as archive:
                for name, content in members():
                    info = ZipInfo(name)
                    info.create_system = 3
                    info.external_attr = 0o100644 << 16
                    archive.writestr(info, content, compress_type=ZIP_DEFLATED, compresslevel=7)
        with ZipFile(BUNDLE) as archive:
            check(archive.namelist() == base.namelist() + list(reports), 'Archive inventory')
            for name, content in members():
                check(archive.read(name) == content, name)
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {BUNDLE.name}\n'.encode())
    print(digest, BUNDLE.stat().st_size)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='Regenerate CSV tables and offline ZIP')
    build(parser.parse_args().write)
