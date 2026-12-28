"""Check the R808 information-technology register. Never fetch or reprint a document."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def require(ok, where):
    if not ok:
        raise ValueError(where)


def check_file(doc, base):
    import pypdfium2 as pdfium
    path = base / doc['file']
    require(path.stat().st_size == doc['bytes'] and sha256(path.read_bytes()).hexdigest() == doc['sha256'], path)
    with pdfium.PdfDocument(path) as pdf:
        require(len(pdf) == doc['length'], path)
        for page in doc['pages']:
            leaf, number = page['pdf'], page['printed']
            source = pdf[leaf - 1]
            try:
                text = source.get_textpage().get_text_bounded()
                marker = page['marker']
                if marker is None:
                    # The numerical analysis sample is a scan. Its folio was checked by eye.
                    require((doc['key'], leaf, number) == ('numerical', 13, 13), path)
                    continue
                require(''.join(marker.split()) in ''.join(text.split()), (path, leaf, marker))
                if number is not None:
                    require(re.search(rf'(?<!\d){number}(?!\d)', text), (path, leaf, number))
            finally:
                source.close()


def verify(sources=None):
    report = json.loads((HERE / 'it.json').read_bytes())
    pack = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
    topics = {t['id']: t for t in pack['topics']}
    bank = {q['id']: q for q in pack['questions']}
    docs, leaves = {}, {}
    for doc in report['documents']:
        key = doc['key']
        require(key not in docs and doc['file'] == f'it/{key}.pdf', key)
        docs[key] = doc
        previous = (HERE.parent / doc['matches']).read_text(encoding='utf-8')
        require(doc['sha256'] in previous and doc['url'] in previous, key)
        for p in doc['pages']:
            k = key, p['pdf']
            require(k not in leaves and 1 <= p['pdf'] <= doc['length'] and p['locator'], k)
            require((p['printed'] is None) == (doc['number_position'] == '未印页码'), k)
            leaves[k] = p['printed']
        if sources is not None:
            check_file(doc, sources)

    entries, covered, refs, ids = set(), set(), set(), set()
    paired = 0
    for r in report['entries']:
        key, leaf = r['document'], r['pdf']
        doc = docs[key]
        t = topics[r['topic']]
        pair = t['id'], r['index']
        e = t['editions'][r['index']]
        require(pair not in entries and e['name'] == doc['name'] and e['volume'] == doc['volume'], pair)
        require(t['grade'] == r['topic_grade'] and e.get('grade_range', [e.get('grade', t['grade'])]) == r['grades'], pair)
        require(e['chapter'] == r['chapter'] and e['reference'] == r['reference'] == doc['url'] + f'#page={leaf}', pair)
        require(r['printed'] == leaves[key, leaf] and leaf in r['source_pages'], pair)
        for page in r['source_pages']:
            require((key, page) in leaves, pair)
            covered.add((key, page))
        questions = r['questions']
        require(questions == e.get('diagnostic_questions', []) and len(questions) in (0, 2), pair)
        if questions:
            require(r['source_pages'] == [leaf], pair)
            paired += 1
        for n, qid in enumerate(questions):
            q = bank[qid]
            require(q['topic'] == t['id'] and not q.get('preview') and bool(q.get('transfer')) == bool(n), qid)
            ids.add(qid)
        refs.add(r['reference'])
        entries.add(pair)
    require(set(leaves) == covered and len(leaves) == 27 and list(leaves.values()).count(None) == 3, '正文范围')
    require((len(docs), len(entries), len({t for t, _ in entries}), len(refs), paired, len(ids))
            == (14, 27, 13, 21, 20, 40), '信息科技登记数')
    print('14 份 PDF，27 处登记，21 个直达页，另核 6 个相关页。20 处配 40 题，7 处只读。')
    if sources:
        print('原件字节、摘要、文件页数、可提取正文和页码数字核对通过。')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Parent of the it/ folder containing the original PDFs')
    verify(parser.parse_args().sources)
