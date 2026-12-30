"""Build and replay the R844 study space, source pages and evidence tables."""

import argparse
import csv
import io
import json
import re
import runpy
import sys
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PREVIOUS = HERE.parent / 'R843'
BASE = PREVIOUS / 'Knowhow-R843.zip'
BUNDLE = HERE / 'Knowhow-R844.zip'
SHA = '1c8e402bba67ed87aee3a18841910d87085aa3ba88ce6e01b9abd4c193cd640e'
sys.path.insert(0, str(PREVIOUS))
previous = runpy.run_path(str(PREVIOUS / 'build.py'))
audit, check, raw = (previous[k] for k in ('audit', 'check', 'raw'))
TABLES = previous['TABLES'] | {'books': '科学教材原页', 'practice': '文科新编练习'}


def books(base, review):
    sources = json.loads(raw('r844-books'))
    check(sources.keys() == review.keys(), 'Science textbook evidence')
    tasks = audit.reader(base, 'science')['tasks']
    result = [
        [
            '原题编号',
            '主年级',
            '原任务编号',
            '题干',
            '资料范围',
            '教材',
            '原登记位置',
            '印刷页',
            '文件页或平台图号',
            '教材原页',
            '文件或单图SHA-256',
            '教材核对说明',
        ]
    ]
    digests = {}
    for qid, record in review.items():
        key = record['topic']
        t = tasks[key]
        title, position, link = t['book']
        prompt = next(q['prompt'] for q in t['pair'] if q['id'] == qid)
        printed = int(re.search(r'印刷第\s*(\d+)', position)[1])
        first = int(re.search(r'(?:#page=|/)(\d+)(?:\.jpg)?$', link)[1])
        pages = sources[qid]
        check(pages and len({x['printed'] for x in pages}) == len(pages), qid)
        for x in pages:
            n, leaf, url, digest = (x[k] for k in ('printed', 'leaf', 'url', 'sha256'))
            doc = url.split('#')[0]
            if url.endswith('.jpg'):
                # A platform scan can refer to the original volume by the same asset UUID.
                same = url == link or ('/assets/' + link.split('#')[0].split('/')[-1] + '.t/') in url
                check(same and url.endswith('/' + str(leaf) + '.jpg'), qid)
            else:
                check(doc == link.split('#')[0] and url == doc + '#page=' + str(leaf), qid)
            check(
                leaf - n == first - printed
                and n > 0
                and re.fullmatch('[0-9a-f]{64}', digest)
                and digests.setdefault(doc, digest) == digest
                and x['reason'].strip(),
                qid,
            )
            result.append(
                [
                    qid,
                    t['grade'],
                    key,
                    prompt,
                    t['scope'],
                    title,
                    position,
                    n,
                    leaf,
                    url,
                    digest,
                    x['reason'],
                ]
            )
    return result


def authored(base, data, lessons, *, version='R844', earlier=()):
    questions = [
        [
            '学科',
            '主年级',
            '知识卡',
            '要点',
            '题组编号',
            '题型',
            '题号',
            '题干',
            'A',
            'B',
            'C',
            '正确选项',
            '提示',
            '解析',
            '对应条款',
            '印刷页',
            '原页',
            '核对说明',
        ]
    ]
    for name, (subject, edition, _, _) in audit.EDITIONS.items():
        d = audit.reader(base, name)
        ts = d['tasks'] | d['more']
        cards = {x['card'] for x in ts.values() if x['card']}
        for layer in [json.loads(raw('r843-humanities'))[name], *(r[name] for r in earlier), data[name]]:
            cards.update(subject + '/' + item['title'] for item in layer['cards'])
        prompts = {q['prompt'] for t in ts.values() for q in t['pair']}
        prompts.update(q['prompt'] for r in earlier for x in r[name]['practice'] for q in x['pair'])
        titles = {r[3] for r in lessons if r[0] == subject}
        clauses = audit.read('standards/' + name)[edition]
        for i, item in enumerate(data[name]['practice'], 1):
            tid = f'{name}.{version.lower()}.{i:03d}'
            g, card, title, rule, ref, page, why = (
                item[k] for k in ('grade', 'card', 'title', 'rule', 'ref', 'page', 'why')
            )
            section, url, *_ = d['standards'][ref]
            low, high = audit.stage(name, section)
            check(
                low <= g <= high
                and card in cards
                and title not in titles
                and all(t.strip() for t in [title, rule, why])
                and tid not in ts
                and page in clauses[int(ref.split('/')[-1])]['printed_pages'],
                tid,
            )
            titles.add(title)
            link = url.split('#')[0] + '#page=' + str(page + 3)
            ids = [tid + '.basic', tid + '.transfer']
            lessons.append([subject, g, card, title, rule, tid, *ids, ref, page, link, version + '新编'])
            for qid, role, q in zip(ids, ['基础题', '迁移题'], item['pair'], strict=True):
                prompt, opts, answer, hint, feedback = (
                    q[k] for k in ('prompt', 'options', 'answer', 'hint', 'feedback')
                )
                check(
                    prompt not in prompts
                    and len(opts) == len(set(opts)) == 3
                    and type(answer) is int
                    and 0 <= answer < 3
                    and all(t.strip() for t in [prompt, *opts, hint, feedback]),
                    qid,
                )
                prompts.add(prompt)
                questions.append(
                    [
                        subject,
                        g,
                        card,
                        title,
                        tid,
                        role,
                        qid,
                        prompt,
                        *opts,
                        'ABC'[answer],
                        hint,
                        feedback,
                        ref,
                        page,
                        link,
                        why,
                    ]
                )
    return questions


def build(write, originals):
    def save(name, body):
        file = HERE / name
        if write:
            file.write_bytes(body)
        check(file.read_bytes() == body, name)

    check(sha256(BASE.read_bytes()).hexdigest() == SHA, 'R843 digest')
    with ZipFile(BASE) as base:
        page = base.read('index.html')
        js = (HERE / 'register.js').read_bytes()
        inputs = [raw(k) for k in ('r844', 'r844-humanities')]
        review, humanities = map(json.loads, inputs)
        start, call, end = b'\nstartStudy(', b', false, registerR843(', raw('r843-humanities') + b')'
        check(
            all(page.count(token) == 1 for token in (start, call, end))
            and b'</script' not in (js + b''.join(inputs)).lower(),
            'Script boundary',
        )
        page = page.replace(start, b'\n' + js + start).replace(call, b', false, registerR844(registerR843(')
        page = page.replace(end, end + b', ' + b', '.join(inputs) + b')')
        result = previous['science'](base, review, originals, prior='R843', current='r844', expected=58)
        result['books'] = books(base, review['review'])
        result['lessons'], result['humanities'] = audit.humanities(
            base, json.loads(raw('r843-humanities')), originals, expansion=humanities
        )
        result['practice'] = authored(base, humanities, result['lessons'])
        package(base, page, result, write, save, BUNDLE, 'R844')


def package(base, page, result, write, save, bundle, version, *, labels=TABLES):
    """Keep all earlier files and append this round's UTF-8 evidence reports."""
    reports = {}
    for key, rows in result.items():
        out = io.StringIO(newline='')
        csv.writer(out, lineterminator='\n').writerows(rows)
        body = out.getvalue().encode('utf-8-sig')
        save(key + '.csv', body)
        reports['核验/' + version + labels[key] + '.csv'] = body

    def members():
        for name in base.namelist():
            yield name, page if name == 'index.html' else base.read(name)
        yield from reports.items()

    if write:
        with ZipFile(bundle, 'w') as z:
            for name, body in members():
                info = ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                z.writestr(info, body, compress_type=ZIP_DEFLATED, compresslevel=7)
    with ZipFile(bundle) as z:
        check(z.namelist() == base.namelist() + list(reports), 'ZIP inventory')
        for name, body in members():
            check(z.read(name) == body, name)
    digest = sha256(bundle.read_bytes()).hexdigest()
    save('SHA256SUMS.txt', f'{digest}  {bundle.name}\n'.encode())
    print(bundle.name, digest, {k: len(v) - 1 for k, v in result.items()})


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--originals', type=Path)
    options = parser.parse_args()
    build(options.write, options.originals)
