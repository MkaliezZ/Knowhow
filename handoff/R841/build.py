"""Reproduce R841 from R839 and the intervening seat-number decision."""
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
BASE = HERE.parent / 'R839/Knowhow-R839.zip'
BUNDLE = HERE / 'Knowhow-R841.zip'
TABLES = {'review': '未登记原题复核', 'questions': '逐题登记', 'tasks': '任务登记',
          'practice': '补充练习', 'grades': '六科分年级', 'sample': '六科主题核对', 'sources': '核对原件',
          'humanities': '文科原题', 'lessons': '文科要点', 'register': '文科课标', 'pending': '科学全库未直引原题'}
SEAT = 'science.locate-and-check-a-seat-by-row-and-number'


def check(ok, label):
    if not ok:
        raise ValueError(label)


def raw(name):
    return (ROOT / 'content/standards' / (name + '.json')).read_bytes()


def inventory(table, key, stop):
    rows = {}
    for n in range(836, stop + 1):
        with (HERE.parent / f'R{n}/{table}.csv').open(encoding='utf-8-sig', newline='') as f:
            for row in csv.DictReader(f):
                rows[row[key]] = row
    return rows


def study(base, name):
    js = base.read(f'study/{name}.js')
    return json.loads(js[js.index(b'{'):js.rindex(b'}') + 1])


def decisions(base, data):
    bank = study(base, 'science')['tasks']
    old = inventory('questions', '原题号', 840)
    topics = inventory('review', '原任务编号', 839)
    review = data['review']
    remaining = {qid for qid, q in old.items() if q['课标直接登记'] == '否'}
    frozen = {q['id'] for q in bank[SEAT]['pair']}
    check(len(topics) == 168 and len(old) == 336 and len(remaining) == 75
          and remaining - frozen == set(review) and frozen <= remaining, 'Review inventory')
    register = json.loads(raw('r836'))
    source = register['_sources']['stm-science']['url']
    standards = json.loads(raw('science'))['moe-science-2025']
    reports = {
        'review': [['主年级','原任务编号','类型','原题号','题干','复核结果','直引条款编号','印刷页','对照页（含未采纳）','核验说明']],
        'questions': [list(next(iter(old.values())))],
        'tasks': [['主年级','原任务编号','原任务','知识卡','原任务登记','基础题编号','基础题登记','迁移题编号','迁移题登记','任务结论']]
    }
    used = set()
    for tid, original in topics.items():
        task = bank[tid]
        grade = task['grade']
        stage = min(4, (grade + 1) // 2)
        ids = [q['id'] for q in task['pair']]
        pair = [old[qid] for qid in ids]
        for q, role, row in zip(task['pair'], ('基础题', '迁移题'), pair, strict=True):
            qid = q['id']
            check((row['原任务编号'], row['题干'], row['类型'], int(row['主年级'])) ==
                  (tid, q['prompt'], role, grade), qid)
            if qid not in remaining:
                continue
            ref, page, url = '', '', ''
            if tid != SEAT:
                decision = review[qid]
                ref, page = decision['ref'], decision['page']
                check(decision['topic'] == tid and 1 <= page <= 185 and decision['reason'].strip(), qid)
                url = source + '#page=' + str(page + 3)
                row['核验说明'] = decision['reason']
            if ref:
                if ref in data['clauses']:
                    item = data['clauses'][ref]
                    check(item['stage'] == stage and item['printed'] == page, ref)
                    used.add(ref)
                elif ref.startswith('r836/stm-science/'):
                    item = register['entries'][ref]
                    check(item['stage'] == stage and str(page) in item['printed_pages'].split('–'), ref)
                else:
                    file, edition, index = ref.split('/')
                    clause = standards[int(index)]
                    check((file, edition) == ('science', 'moe-science-2025') and
                          clause['section'].startswith('第'+'一二三四'[stage-1]+'学段')
                          and page in clause['printed_pages'], ref)
                row.update(课标直接登记='是', 直引条款编号=ref, 直引原件定位=url)
            result = '按要求搁置' if tid == SEAT else '新增直引' if ref else '依据不足'
            reports['review'].append([grade, tid, role, qid, q['prompt'], result, ref, page, url, row['核验说明']])
        a, b = [row['直引条款编号'] for row in pair]
        if a and b:
            kind = '同条直引两题' if a == b else '分条直引'
        else:
            kind = '仅基础题' if a else '仅迁移题' if b else '暂缓' if tid == SEAT else '仅任务目标'
        for row in pair:
            row['任务结论'] = kind
            reports['questions'].append(list(row.values()))
        reports['tasks'].append([grade, tid, task['title'], task['card'], original['登记编号'],
                                 ids[0], a, ids[1], b, kind])
    check(used == set(data['clauses']), 'Unused science entries')
    check(Counter(r[5] for r in reports['review'][1:]) ==
          {'按要求搁置': 2, '新增直引': 33, '依据不足': 40}, 'Science decisions')
    check(Counter(r[-1] for r in reports['tasks'][1:]) ==
          {'同条直引两题': 108, '分条直引': 25, '仅基础题': 8, '仅迁移题': 20,
           '仅任务目标': 6, '暂缓': 1}, 'Original tasks')
    return reports


def practice_table(base, practice):
    rows = [['学科','主年级','补充编号','主题','所在知识卡','同卡原任务','课标登记','核对原件','讲解','编题依据','基础题','迁移题']]
    seen, used = set(), set()
    check(set(practice['subjects']) == {'science','physics','chemistry','biology'}, 'Subjects')
    for name, items in practice['subjects'].items():
        d = study(base, name)
        for n, item in enumerate(items, 1):
            code = f'{name}.r841.{n:03d}'
            ref, origin, grade = item['ref'], item['origin'], item['grade']
            task = d['tasks'][origin]
            check(task['card'] and 1 <= grade <= 9 and task['grade'] == grade, code)
            if ref in practice['clauses']:
                new = practice['clauses'][ref]
                check(name == 'science' and new['stage'] == min(4, (grade+1)//2)
                      and new['url'].endswith('#page=' + str(new['printed'] + 3)), ref)
                url = new['url']
                used.add(ref)
            else:
                section, url, *_ = d['standards'][ref]
                check(ref.startswith(name + '/moe-') and '2025' in ref, ref)
                if name == 'science':
                    check(section.startswith('第'+'一二三四'[min(3, (grade-1)//2)]+'学段'), ref)
            pair = item['pair']
            check(len(pair) == 2 and item['rule'].strip() and item['why'].strip(), code)
            for q in pair:
                check(q['prompt'] not in seen and q['hint'] and q['feedback'] and q['answer'] in range(3)
                      and len(q['options']) == len(set(q['options'])) == 3 and all(q['options']), code)
                seen.add(q['prompt'])
            rows.append([d['subject'], grade, code, item['title'], task['card'], origin, ref, url,
                         item['rule'], item['why'], *(q['prompt'] for q in pair)])
    check(used == set(practice['clauses']), 'Unused practice clauses')
    return rows


def build(write, originals):
    def save(name, raw):
        path = HERE / name
        if write and (not path.exists() or path.read_bytes() != raw):
            path.write_bytes(raw)
        check(path.read_bytes() == raw, name)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '524da5b150f63b8b68bb6b7f9382a4c35a59b94cbb11ad2fe41403f9bd45cbf2', BASE)
    with ZipFile(BASE) as base:
        from coverage import tables
        from humanities import collect
        review, practice = raw('r841'), raw('r841-practice')
        code = (HERE / 'register.js').read_bytes()
        page = base.read('index.html')
        start = b'\nstartStudy('
        previous = raw('r839') + b')'
        call = b', false, registerR839('
        check(all(page.count(token) == 1 for token in (start, previous, call))
              and b'</script' not in (code + review + practice).lower(), 'Reader')
        page = page.replace(start, b'\n' + code + start)
        page = page.replace(call, b', false, registerR841(registerR839(')
        page = page.replace(previous, previous + b', ' + review + b', ' + practice + b')')
        results = decisions(base, json.loads(review))
        results['practice'] = practice_table(base, json.loads(practice))
        results.update(tables(originals))
        assets, humanities = collect(base, originals)
        results.update(humanities)
        for name, script in assets.items():
            save(name, script)
        old = b'<script src="study/science.js"></script>'
        check(page.count(old) == 1, 'Six subjects')
        page = page.replace(old, old + b''.join(f'<script src="{k}"></script>'.encode() for k in assets))
        i = page.index(b'// Both the service and the self-contained download')
        j = page.index(b'\n// Apply the six source checks', i)
        check(sha256(page[i:j]).hexdigest() ==
              '642f17f167b05b9b8062e3b37886f2d8a123063841d3081ae9534d5310140682', 'R839 study')
        page = page[:i] + (ROOT / 'ui/study.js').read_bytes() + page[j:]
        reports = assets.copy()
        for name, rows in results.items():
            output = io.StringIO(newline='')
            csv.writer(output, lineterminator='\n').writerows(rows)
            data = output.getvalue().encode('utf-8-sig')
            save(name + '.csv', data)
            reports['核验/R841' + TABLES[name] + '.csv'] = data

        def members():
            for name in base.namelist():
                yield name, page if name == 'index.html' else base.read(name)
            yield from reports.items()

        if write:
            with ZipFile(BUNDLE, 'w') as archive:
                for name, data in members():
                    info = ZipInfo(name)
                    info.create_system = 3
                    info.external_attr = 0o100644 << 16
                    archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=7)
        with ZipFile(BUNDLE) as archive:
            check(archive.namelist() == base.namelist() + list(reports), 'ZIP inventory')
            for name, data in members():
                check(archive.read(name) == data, name)
    digest = sha256(BUNDLE.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {BUNDLE.name}\n'.encode())
    print(BUNDLE.name, digest, {k:len(v)-1 for k,v in results.items()})


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path, help='Directory containing the nine official PDFs')
    args = parser.parse_args()
    build(args.write, args.originals)
