"""Verify the page practice and grade-appropriate review paths packaged for R689."""
import argparse
from collections import Counter
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent


def check(condition, context):
    if not condition:
        raise ValueError(context)


def rows(z, name):
    with z.open(name + '.csv') as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
        next(reader)
        yield from reader


def archive(z, pages):
    check(z.testzip() is None, 'bad ZIP checksum')
    for name in ('README.md', 'pages.json', 'routes.json', 'state.json', 'verify.py',
                 'math-web.json', 'pep-check/README.md', 'pep-check/checklist.csv'):
        check(z.read(name) == (HERE / name).read_bytes(), name)
    index = list(rows(z, 'teacher/原页与选练'))
    check(len(index) == len(pages) == len({r[0] for r in index}), 'teaching guide')
    for r, page in zip(index, pages, strict=True):
        key = page['topic']
        span = page.get('grade_range')
        label = '–'.join(map(str, span)) if span else str(page['grade'])
        check(r[:5] == [key, page['title'], page['subject'], str(page['topic_grade']), label], key)
        check(r[5:11] == [page['name'], page['volume'], page['unit'], page['chapter'],
                          str(page['printed']), page['reference']], key)
        check(r[12:14] == page['questions'] and r[15] == page['section'], key)
        check((r[14] == '课标题证') == bool(page['standard_pages']), key)
        check(r[17] == page['standard_reference'] and r[21] == page['same'] and r[25] == page['cross'], key)
        check(r[19] == page['subject'] != r[23] and r[22] and r[26], key)
        check(r[27] == page.get('classroom_observation', ''), key)
        if page['subject'] == '体育与健康':
            check(r[27].strip(), key)
    web = json.loads(z.read('math-web.json'))
    for r, page in zip(rows(z, 'teacher/数学网页与选练'), web, strict=True):
        check(r == [str(page['grade']), page['topic'], page['title'], page['name'], page['volume'],
                    page['chapter'], page['reference'], *page['questions'], page['review']], page['topic'])
    pages = pages + [dict(p, subject=f"数学拓展-{p['grade']}年级") for p in web]
    seen = set()
    for subject in sorted({p['subject'] for p in pages}):
        wanted = [(q, p['topic'], kind) for p in pages if p['subject'] == subject
                  for q, kind in zip(p['questions'], ['基础', '迁移'], strict=True)]
        for q, answer, (qid, topic, kind) in zip(
                rows(z, 'student/' + subject), rows(z, 'teacher/' + subject), wanted, strict=True):
            check(qid not in seen and q[:2] == answer[:2] == [qid, topic], qid)
            seen.add(qid)
            check(q[4] == kind and q[6] and not q[-1] and answer[4] and all(answer[-2:]), qid)
            if q[3] == '单选':
                options = dict(zip('ABCD', q[7:11], strict=True))
                check(options.get(answer[3]) == answer[4], qid)
            if q[13]:
                check(q[12] and 'student/' + q[13] in z.namelist(), qid)
    check(len(seen) == 2 * len(pages), 'questions')


def grade_index(path):
    with ZipFile(path) as z:
        data = list(rows(z, 'grade-routes'))
    result = {r[2]: r for r in data}
    check(len(result) == len(data), 'repeated topic')
    return result


def review(routes, grades, old, changes):
    index = grade_index(routes)
    check(len(index) == 8472, 'Grades 1–9')
    check(Counter(len(r[9].split(' → ')) - 1 for r in index.values()) == {1: 5662, 2: 1898, 3: 912},
          'path lengths')
    altered = {r['topic']: r for r in changes}
    check(len(altered) == len(changes) == 131, 'updated links')
    for k, r in altered.items():
        row = index[k]
        chain = row[9].split(' → ')
        check(row[3] == r['title'] and r['lookup'] == chain and chain[:2] == [k, r['peer']], k)
        check(1 <= len(chain) - 1 <= 2 and r['cross'] == (len(chain) == 2), k)
        check(r['reason'].strip() and row[10] != row[0], k)
    if old:
        before = grade_index(old)
        check(set(altered) == {k for k, r in before.items() if r[9].count(' → ') == 4}, 'previous paths')
        for k, r in before.items():
            check(index[k][:8] == r[:8] and index[k][11:] == r[11:], k)
            check(index[k][9].count(' → ') <= r[9].count(' → '), k)
    if grades:
        with ZipFile(grades) as z:
            check(z.testzip() is None, 'worksheet CRC')
            topics = set()
            for name in z.namelist():
                if not name.endswith('/teacher/选练.csv'):
                    continue
                for row in rows(z, name[:-4]):
                    k = row[2]
                    check(k not in topics and row[:13] == index[k], k)
                    topics.add(k)
                    if k in altered:
                        check(altered[k]['reason'] in row[16], k)
            check(topics == index.keys(), 'worksheet index')


def main(bundle, routes=None, grades=None, previous=None, sources=None):
    pages = json.loads((HERE / 'pages.json').read_bytes())
    changes = json.loads((HERE / 'routes.json').read_bytes())
    state = json.loads((HERE / 'state.json').read_bytes())
    check(Counter(p['subject'] for p in pages) == state['page_pairs'], 'subjects')
    with ZipFile(bundle) as z:
        archive(z, pages)
    web = json.loads((HERE / 'math-web.json').read_bytes())
    check(len(web) == len({r['topic'] for r in web}) == 15, 'math web sections')
    check(Counter(r['grade'] for r in web) == {6: 1, 12: 14}, 'math web grades')
    check(len({q for r in web for q in r['questions']}) == 30, 'math web questions')
    if sources:
        digests = {p[field] for p in pages for field in
                   ('sha256', 'first_sha256', 'standard_sha256', 'standard_transcription_sha256') if p.get(field)}
        digests.update(r['sha256'] for r in web)
        for digest in digests:
            check(len(digest) == 64 and all(c in '0123456789abcdef' for c in digest), 'SHA-256')
            with (Path(sources) / digest).open('rb') as f:
                check(hashlib.file_digest(f, 'sha256').hexdigest() == digest, digest)
    check(routes or not (grades or previous), 'Expected --routes')
    if routes:
        review(routes, grades, previous, changes)
    print(f'R689 OK: {len(pages)} pairs, {len(changes)} paths')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('bundle')
    for name in ('routes', 'grades', 'previous', 'sources'):
        parser.add_argument('--' + name)
    main(**vars(parser.parse_args()))
