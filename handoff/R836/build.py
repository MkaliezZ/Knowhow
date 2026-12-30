"""Check the R836 science register and reproduce the reader and its six CSV reports."""
import argparse
import csv
import io
import json
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SOURCE = ROOT / 'content/standards/r836.json'
BASE = HERE.parent / 'R835/Knowhow-R835.zip'
BUNDLE = HERE / 'Knowhow-R836.zip'
TABLES = {'review': '原任务复核', 'questions': '逐题登记', 'grades': '分年级复核',
          'standards': '科学课标登记', 'pending': '科学暂缓', 'sources': '原件'}
START = b'\nstartStudy('
BOTH, FIRST, LAST, TASK, HOLD = ('同条直引两题', '仅基础题', '仅迁移题', '仅任务目标', '暂缓')


def check(ok, label):
    if not ok:
        raise ValueError(label)


def join(values):
    return '；'.join(values)


def link(source, row):
    return source['url'] + '#page=' + row['pdf_pages'].split('–')[0]


def update(base):
    page = base.read('index.html')
    js = base.read('study/science.js')
    data = json.loads(js.split(b'.push(', 1)[1][:-3])
    tasks = data['tasks']
    raw = SOURCE.read_bytes()
    register = json.loads(raw)
    sources, entries, pending = (register[k] for k in ('_sources', 'entries', '_pending'))
    previous = data['standards']
    scoped = {k for k, t in tasks.items() if t['status'] == '未见直接登记'}
    added = {}
    for ref, row in entries.items():
        url = link(sources[row['source']], row)
        if ref in previous:
            check(previous[ref][:3] == [row['section'], url, row['outcome']], ref)
        else:
            check(ref.startswith('r836/'), ref)
        for key in row['topics']:
            check(key in scoped and key not in added, key)
            added[key] = ref
    check(len(scoped) == 168 and set(pending).isdisjoint(added)
          and set(pending) | set(added) == scoped, 'Original task inventory')

    tables = {
        'review': [['主年级', '原任务编号', '原任务', '知识卡', '结论', '登记编号', '依据版本', '条款',
                    '学习要求', '印刷页', 'PDF页', '原件定位', '直引基础题', '直引迁移题', '核验说明',
                    '资料范围', '教材', '位置', '教材链接']],
        'questions': [['主年级', '原任务编号', '类型', '原题号', '题干', '课标直接登记', '直引条款编号',
                       '直引原件定位', '任务结论', '核验说明']],
        'grades': [['主年级', '复核任务', '补登任务', BOTH, FIRST, LAST, TASK, '直引原题', HOLD]],
        'standards': [['登记编号', '条款', '学习要求', '课标原件', '原登记任务数', '本轮补登任务数',
                       '本轮补登原任务', '本轮直引原题', '当前同条双题主例', '主例题号']],
        'pending': [['主年级', '原任务编号', '原任务', '类型', '暂缓原因', '原基础题号', '原迁移题号']],
        'sources': [['原件编号', '课标', '原件', 'SHA-256', '涉及条款数', '补登原任务', '直引原题']],
    }
    years = Counter()
    for key in sorted(scoped, key=lambda k: (tasks[k]['grade'], k)):
        t = tasks[key]
        grade = t['grade']
        ref = added.get(key, '')
        row = entries.get(ref, {})
        ids = [q['id'] for q in t['pair']]
        first, last = [qid if qid in row.get('questions', []) else '' for qid in ids]
        if ref:
            status = BOTH if first and last else FIRST if first else LAST if last else TASK
            book = sources[row['source']]
            url = link(book, row)
            info = [book['label'], row['section'], row['outcome'], row['printed_pages'], row['pdf_pages'], url]
            reason = row['reasons'][key]
        else:
            reason, status, url, info = pending[key], HOLD, '', [''] * 6
            kind = '缺原件' if reason.startswith('缺原件') else '依据不足'
            tables['pending'].append([grade, key, t['title'], kind, reason, *ids])
        years[grade, status] += 1
        tables['review'].append([grade, key, t['title'], t['card'], status, ref, *info, first, last,
                                 reason, t['scope'], *t['book']])
        for question, step, direct in zip(t['pair'], ('基础题', '迁移题'), (first, last), strict=True):
            tables['questions'].append([grade, key, step, question['id'], question['prompt'],
                                        '是' if direct else '否', ref if direct else '', url if direct else '',
                                        status, reason])

    for grade in sorted({k[0] for k in years}):
        both, first, last, goal, held = [years[grade, s] for s in (BOTH, FIRST, LAST, TASK, HOLD)]
        counted = both + first + last + goal
        tables['grades'].append([grade, counted + held, counted, both, first, last, goal,
                                 both * 2 + first + last, held])
    bank = tasks | data['more']
    for ref in [*previous, *(k for k in entries if k not in previous)]:
        row = entries.get(ref, {})
        if ref in previous:
            section, url, outcome, prior, main = previous[ref]
        else:
            section, url, outcome = row['section'], link(sources[row['source']], row), row['outcome']
            prior, main = [], None
        group, questions = row.get('topics', []), row.get('questions', [])
        if not main:
            main = next((k for k in group if all(q['id'] in questions for q in tasks[k]['pair'])), '')
        main_ids = join(q['id'] for q in bank[main]['pair']) if main else ''
        tables['standards'].append([ref, section, outcome, url, len(prior), len(group), join(group),
                                    join(questions), main, main_ids])

    for code, book in sources.items():
        matching = [v for v in entries.values() if v['source'] == code]
        tables['sources'].append([code, book['label'], book['url'], book['sha256'], len(matching),
                                  sum(len(v['topics']) for v in matching), sum(len(v['questions']) for v in matching)])
    insert = b'\n' + (HERE / 'register.js').read_bytes() + b'\nregisterR836(' + raw + b');'
    check(b'</script' not in insert.lower() and page.count(START) == 1, 'Reader data')
    print('补登', len(added), '暂缓', len(pending), '直引原题', sum(r[-2] for r in tables['grades'][1:]),
          '科学条款', len(tables['standards']) - 1)
    return page.replace(START, insert + START), tables


def build(write):
    def save(name, content):
        path = HERE / name
        if write and (not path.exists() or path.read_bytes() != content):
            path.write_bytes(content)
        check(path.read_bytes() == content, path)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '037f69041648b7899f56ef22ae51c1a3f7171bc7507abc0ec3f15b609f7ffa6d', BASE)
    with ZipFile(BASE) as base:
        page, tables = update(base)
        reports = {}
        for name, rows in tables.items():
            buffer = io.StringIO(newline='')
            csv.writer(buffer, lineterminator='\n').writerows(rows)
            raw = buffer.getvalue().encode('utf-8-sig')
            save(name + '.csv', raw)
            reports['核验/R836' + TABLES[name] + '.csv'] = raw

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
