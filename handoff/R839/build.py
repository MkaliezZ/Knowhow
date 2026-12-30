"""Verify the two science reviews and produce the R839 reader without changing original pairs."""
import argparse
import csv
import io
import json
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent / 'R838/Knowhow-R838.zip'
BUNDLE = HERE / 'Knowhow-R839.zip'
TABLES = {'review': '两项复核', 'questions': '逐题登记', 'pending': '科学暂缓', 'sources': '核对原页'}


def check(ok, label):
    if not ok:
        raise ValueError(label)


def decisions(base, data):
    def read(table):
        return list(csv.reader(io.StringIO(base.read('核验/R838' + table + '.csv').decode('utf-8-sig'))))

    def source(key, page, label, use):
        book = data['sources'][key]
        link = book['url'] + '#page=' + str(page)
        sources.append([topic, use, label, book['label'], page, link, book['sha256']])
        return link

    old = read('科学暂缓')
    tasks = read('三项复核')
    questions = read('逐题登记')
    clause = json.loads((ROOT / 'content/standards/r838.json').read_bytes())['clause']
    review = data['review']
    check(len(review) == 2 and set(review) == {r[1] for r in old[1:]}, 'R838 pending inventory')
    rows, pairs, pending = [tasks[0]], [questions[0]], [old[0]]
    sources = [['原任务编号', '用途', '查阅位置', '原件', 'PDF页', '原页链接', 'SHA-256']]
    for grade, topic, title, kind, _, basic, transfer in old[1:]:
        item = review[topic]
        ref, reason = item['ref'], item['reason']
        task, = (r for r in tasks[1:] if r[1] == topic)
        pair = [r for r in questions[1:] if r[1] == topic]
        check(task[4] == '暂缓' and [r[3] for r in pair] == [basic, transfer], topic)
        check(reason.strip() and item['questions'] == [] and all(r[5:8] == ['否', '', ''] for r in pair), topic)
        task[14] = reason
        if ref:
            check(topic == 'science.gear-drive-speed-count-mesh' and ref == clause['ref'] and grade == '6', ref)
            key, page = clause['source'], clause['page']
            url = source(key, page, clause['section'], '仅任务目标')
            task[4:14] = ['仅任务目标', ref, data['sources'][key]['label'], clause['section'],
                          clause['outcome'], clause['printed'], page, url, '', '']
        else:
            pending.append([grade, topic, title, kind, reason, basic, transfer])
        for key, page, label, why in item['checks']:
            source(key, page, label, '对照 · ' + why)
        for row in pair:
            row[8:] = [task[4], reason]
        rows.append(task)
        pairs.extend(pair)
    check(len(pending) == 2 and pending[1][0] == '1', 'Expected one deferred task')
    return {'review': rows, 'questions': pairs, 'pending': pending, 'sources': sources}


def build(write):
    def save(name, raw):
        path = HERE / name
        if write:
            path.write_bytes(raw)
        check(path.read_bytes() == raw, name)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '3f2f9f5321c4c190b6c8cc54914b261f66b5340985e74cfbd800b28aa094a7fb', BASE)
    with ZipFile(BASE) as base:
        raw = (ROOT / 'content/standards/r839.json').read_bytes()
        code = (HERE / 'register.js').read_bytes()
        academy = (ROOT / 'ui/academy.js').read_bytes()
        page = base.read('index.html')
        start = b'\nstartStudy('
        previous = (ROOT / 'content/standards/r838.json').read_bytes()
        call = b', false, registerR838('
        check(all(page.count(token) == 1 for token in (start, previous, call))
              and b'</script' not in (code + raw + academy).lower(), 'Reader')
        # Update the lesson selector, leaving the old question bank and all audio intact.
        i = page.index(b'// A lesson is assembled from the registered card')
        j = page.index(b'\n// The drawing and the written result', i)
        check(sha256(page[i:j]).hexdigest() ==
              '783b76d794b07ca8deaecbb040de928df3b98d2f2bbdf16fadef1dc4d0668a44', 'R838 academy')
        page = page[:i] + academy + page[j:]
        page = page.replace(start, b'\n' + code + start)
        page = page.replace(call, b', false, registerR839(registerR838(')
        page = page.replace(previous + b')', previous + b'), ' + raw + b')')
        check(page.count(raw) == 1, 'R839 review')
        reports = {}
        for name, rows in decisions(base, json.loads(raw)).items():
            output = io.StringIO(newline='')
            csv.writer(output, lineterminator='\n').writerows(rows)
            data = output.getvalue().encode('utf-8-sig')
            save(name + '.csv', data)
            reports['核验/R839' + TABLES[name] + '.csv'] = data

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
    print(BUNDLE.name, digest, '2 tasks, 4 questions, 1 goal only, 1 deferred')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
