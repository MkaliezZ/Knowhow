"""Check the R817 source register against the editions actually used by the app."""
import argparse
import csv
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'


def read(path):
    return json.loads(path.read_bytes())


def book(name):
    return read(CONTENT / 'textbooks' / (name + '.json'))


def rows(name):
    with (HERE / (name + '.csv')).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def registrations(name, topics):
    seen = set()
    for row in rows(name):
        key, index = row['知识点编号'], row['登记下标']
        assert (key, index) not in seen and index.isdecimal(), row
        seen.add((key, index))
        topic = topics[key]
        edition = topic['editions'][int(index)]
        assert row['知识点'] == topic['title'] and row['册次'] == edition['volume'], row
        yield row, key, index, edition


def lessons(topics):
    spans, extras = book('book-spans'), book('lesson-readings')
    context = book('reading-pages')['science.control-variables']['0']
    used, counts, questions = set(), Counter(), set()
    for row, key, i, e in registrations('pages', topics):
        subject, url = row['学科'], row['原件']
        assert subject == topics[key]['subject'] and row['核查说明'], row
        assert row['题号'].split() == e.get('diagnostic_questions', []), row
        questions.update(row['题号'].split())
        counts[subject, bool(row['题号'])] += 1
        printed = [int(p) if p != '—' else None for p in row['印刷页'].split()]
        pdf = list(map(int, row['PDF页'].split()))
        pages = [[p, n] for p, n in zip(printed, pdf, strict=True)]
        offset = 5 if subject == '物理' else 2 if e['grade'] == 3 else 7
        for p, n in pages:
            if p is None:
                assert subject == '物理' and n in (30, 41), row
            else:
                assert p + offset == n, row
        if key == 'science.control-variables':
            assert context['previous'] == e and context['scope'] == 'context' and not row['题号']
            items = [context, *context['supplements']]
            assert sorted([v['printed'], v['pdf']] for v in items) == pages, row
            assert all(v['url'] == url + '#page=' + str(v['pdf']) for v in items), row
            continue
        if key == 'science.population-community-and-ecosystem-boundaries':
            pages.insert(0, [162, 169])  # Unnumbered chapter opener, book position only.
        if '#page=' in e['reference']:
            assert e['reference'] in [url + '#page=' + str(n) for _, n in pages], row
        else:
            assert '/assets/' + url.split('/')[-1] + '.t/' in e['reference'], row
            assert e['reference'].endswith(f'/image/{pdf[0]}.jpg'), row
        if subject == '物理':
            if len(pages) == 1:
                continue
            assert e['reference'].endswith((f'#page={pdf[0]}', f'/image/{pdf[0]}.jpg')), row
            span = extras[key][i]
            used.add((key, i))
            pages = pages[1:]
            assert len(span['labels']) == len(pages) and all(span['labels']), row
        elif i in spans.get(key, {}):
            span = spans[key][i]
        else:
            assert key == 'science.junior-food-web-alternatives' and i == '3'
            continue
        assert span['subject'] == subject and span['previous'] == e, row
        assert span['base'] == url and span['pages'] == pages, row
    assert used == {(key, i) for key in extras for i in extras[key]} and len(used) == 7
    assert sum(len(extras[key][i]['pages']) for key, i in used) == 9
    assert counts == {('物理', True): 7, ('物理', False): 3, ('科学', True): 5, ('科学', False): 5}
    assert len(questions) == 22



def geography(topics):
    scans = book('geography-pages') | book('geography-senior-pages')
    reasons, seen = Counter(), set()
    for row, key, _, e in registrations('geography', topics):
        ref = e['reference']
        page = scans[ref]
        assert row['书影'] == (page['scan'] if '#page=' in ref else ref), row
        assert int(row['书中页序']) == page['printed'], row
        reason = row['页码依据']
        assert {'未印页码': '未印页码', '页脚不可辨': '图面上不可辨'}[reason] in page['note'], row
        seen.add(row['书影SHA-256'])
        reasons[reason] += 1
    assert reasons == {'未印页码': 13, '页脚不可辨': 16} and len(seen) == 24


def other_editions():
    images = set()
    for row in rows('english'):
        n = int(row['2013年审定本图号'])
        assert n not in images and row['旧版内容']
        assert row['书影'].endswith(f'/image/{n}.jpg') and '/1417c7bc-52d9-4c4d-92fd-796a92a6d275.t/' in row['书影']
        assert row['旧版印刷页'] == ('' if n < 6 else str(n - 5))
        expected = {31: 'V225', 33: 'V225', 34: 'V225', 43: 'V230', 51: 'V230', 52: 'V230'}
        assert row['核对编号'] == ('V231 V238' if 35 <= n <= 38 else expected.get(n, ''))
        images.add(n)
    assert images == {1, 3, 5, 31, 33, 34, 35, 36, 37, 38, 43, 51, 52}
    ratio = read(HERE.parent / 'R754/ratio.json')
    assert ratio['id'] == 'V109' and not ratio['counts_as_original_page']
    assert ratio['printed'] is None and ratio['pdf'] is None
    return ratio['sources'][0]['sha256']


def relations(topics, links, focus):
    assert len(focus) == 39 and len(links) == 556
    actual = {(v['prerequisite'], v['unlocks']): v for v in links}
    assert len(actual) == len(links)
    seen, counts = set(), Counter()
    for row in rows('relations'):
        a, b = key = row['起点'], row['终点']
        assert key not in seen and (a in focus or b in focus), row
        seen.add(key)
        entry = actual[key]
        assert (topics[a]['title'], topics[b]['title']) == (row['先学内容'], row['后续任务']), row
        scope = '同科' if topics[a]['subject'] == topics[b]['subject'] else '跨科'
        assert row['范围'] == scope and row['原关系'] == 'required', row
        assert row['现关系'] == entry['strength'] and row['复核依据'].endswith('。'), row
        if entry['strength'] == 'helpful':
            assert row['复核依据'] == entry['reason'], row
        counts[scope, row['现关系']] += 1
    assert counts == {('同科', 'required'): 19, ('同科', 'helpful'): 15,
                      ('跨科', 'required'): 46, ('跨科', 'helpful'): 2}, counts
    assert all(v['strength'] != 'required' or k in seen for k, v in actual.items())
    print('39 topics, 556 adjacent links, 82 reviewed prerequisites, 17 moved to helpful')


def verify(directory):
    focus = {r['知识点编号'] for name in ('pages', 'geography') for r in rows(name)}
    topics, links = {}, []
    for source in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        data = read(source)
        for t in data['topics']:
            topics[t['id']] = t if t['id'] in focus else {k: t[k] for k in ('title', 'subject')}
        links.extend(v for v in data['links'] if focus.intersection((v['prerequisite'], v['unlocks'])))
    relations(topics, links, focus)
    lessons(topics)
    geography(topics)
    files = {(other_editions(), 'html')}
    for table, column, suffix in [('pages', '原件', 'pdf'), ('geography', '书影', 'jpg'), ('english', '书影', 'jpg')]:
        for row in rows(table):
            digest = row[column + 'SHA-256']
            assert re.fullmatch('[0-9a-f]{64}', digest), row
            files.add((digest, suffix))
    assert len(files) == 42
    print('R817 · 20 lesson entries, 9 companion pages, 29 geography entries, 13 older-edition scans, V109')
    if directory:
        for digest, suffix in sorted(files):
            path = directory / f'{digest[:8]}.{suffix}'
            assert hashlib.sha256(path.read_bytes()).hexdigest() == digest, path
        print('42 original files verified')


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit('Run without -O to enable checks.')
    parser = argparse.ArgumentParser()
    parser.add_argument('--originals', type=Path)
    verify(parser.parse_args().originals)
