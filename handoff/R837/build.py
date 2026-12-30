"""Build or verify the R837 reader and the decisions for the five R836 deferrals."""
import argparse
import csv
import io
import json
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R836/Knowhow-R836.zip'
BUNDLE = HERE / 'Knowhow-R837.zip'
DATA = HERE.parents[1] / 'content/standards/r837.json'
START = b'\nstartStudy('
TABLES = {'review': '五项复核', 'questions': '逐题登记', 'pending': '科学暂缓'}


def check(ok, label):
    if not ok:
        raise ValueError(label)


def decisions(base, changes):
    def read(table):
        return list(csv.reader(io.StringIO(base.read('核验/R836' + table + '.csv').decode('utf-8-sig'))))

    old = read('科学暂缓')
    tasks = read('原任务复核')
    questions = read('逐题登记')
    clauses = {r[0]: r for r in read('科学课标登记')[1:]}
    check(len(changes) == 5 and set(changes) == {r[1] for r in old[1:]}, 'R836 pending inventory')
    review, pairs, pending = [tasks[0]], [questions[0]], [old[0]]
    for grade, key, title, kind, _, basic, transfer in old[1:]:
        item = changes[key]
        ref, qid, reason = item['ref'], item['question'], item['reason']
        task, = (r for r in tasks[1:] if r[1] == key)
        pair = [r for r in questions[1:] if r[1] == key]
        check(task[4] == '暂缓' and [r[3] for r in pair] == [basic, transfer], key)
        check(reason.strip() and qid == (transfer if ref else ''), key)
        task[14] = reason
        if ref:
            _, section, outcome, url = clauses[ref][:4]
            page = int(url.split('#page=')[1])
            check((grade, page) in {('3', 116), ('6', 117)}, ref)
            task[4:14] = ['仅迁移题', ref, read('原件')[1][1], section, outcome, str(page - 3),
                          str(page), url, '', qid]
            pair[1][5:8] = ['是', ref, url]
        else:
            pending.append([grade, key, title, kind, reason, basic, transfer])
        for row in pair:
            row[8:] = [task[4], reason]
        review.append(task)
        pairs.extend(pair)
    check(len(pending) == 4 and sum(r[5] == '是' for r in pairs) == 2, 'Decisions')
    return {'review': review, 'questions': pairs, 'pending': pending}


def build(write):
    def save(name, content):
        path = HERE / name
        if write:
            path.write_bytes(content)
        check(path.read_bytes() == content, name)

    check(sha256(BASE.read_bytes()).hexdigest() ==
          '74ea0f943e72db6a84c190ba2b48caf185e84250039bd66abf845df074fdcbac', BASE)
    with ZipFile(BASE) as base:
        raw = DATA.read_bytes()
        code = b'\n' + (HERE / 'register.js').read_bytes() + b'\nregisterR837(' + raw + b');'
        page = base.read('index.html')
        check(page.count(START) == 1 and b'</script' not in code.lower(), 'Reader')
        page = page.replace(START, code + START)
        reports = {}
        for name, rows in decisions(base, json.loads(raw)).items():
            output = io.StringIO(newline='')
            csv.writer(output, lineterminator='\n').writerows(rows)
            data = output.getvalue().encode('utf-8-sig')
            save(name + '.csv', data)
            reports['核验/R837' + TABLES[name] + '.csv'] = data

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
    print(BUNDLE.name, digest, '5 tasks, 10 questions, 2 transfer links, 3 deferred')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    build(parser.parse_args().write)
