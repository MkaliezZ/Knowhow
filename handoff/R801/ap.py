"""Verify the separate OpenStax AP Biology page register and optionally its source."""
import argparse
from collections import Counter
import csv
from hashlib import file_digest
import io
import json
from pathlib import Path
import re


HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
BOOK = json.loads((HERE / 'ap.json').read_bytes())
FOLIOS = {h['pdf']: h for h in BOOK['headers']}
NAME = 'OpenStax 高中 AP Biology 配套读本'
LOCATION = re.compile(r'印刷第\s*(\d+)\s*页[（，](?:PDF\s*(?:文件)?|文件)第\s*(\d+)\s*页')


def register():
    rows, bank = [], {}
    pairs, leaves, topics = set(), set(), set()
    main_pairs, main_topics = set(), set()
    for filename in ('curriculum.json', 'subjects/biology.json'):
        data = json.loads((CONTENT / filename).read_bytes())
        bank.update((q['id'], (q['topic'], bool(q.get('transfer')))) for q in data['questions']
                    if not q.get('preview'))
        for t in data['topics']:
            if t['subject'] != '生物':
                continue
            key = t['id']
            for index, e in enumerate(t['editions']):
                ref = e.get('reference') or ''
                grade = e.get('grade', t['grade'])
                ids = tuple(e.get('diagnostic_questions', ()))
                if e['name'] != NAME and ref.partition('#')[0] != BOOK['url']:
                    if (grade >= 10 and '年级' not in e['volume'] and '数学' not in e['name'] and ids
                            and ('.ykt.cbern.com.cn/' in ref or ref.startswith('https://jks-ai.bdfz.net/pdf/'))):
                        main_topics.add(key)
                        main_pairs.add(ids)
                    continue
                loc = LOCATION.match(e['location'])
                if not loc or e['name'] != NAME:
                    raise ValueError(f'{key}/{index}: unexpected AP book or location')
                p, n = map(int, loc.groups())
                page = FOLIOS[n]
                if p != page['printed'] or ref != BOOK['url'] + f'#page={n}':
                    raise ValueError(f'{key}/{index}: wrong printed or file page')
                if ids:
                    if [bank[q] for q in ids] != [(key, False), (key, True)]:
                        raise ValueError(f'{key}/{index}: wrong topic or pair')
                    pairs.add(ids)
                leaves.add(n)
                topics.add(key)
                rows.append([p, n, page['where'], page['chapter'], page['title'], grade, t['grade'],
                             key, index, ref, *(ids or ('', ''))])
    distinct = {q for pair in pairs for q in pair}
    paired = sum(bool(row[-1]) for row in rows)
    counts = dict(topics=len(topics), placements=len(rows), paired=paired, readonly=len(rows) - paired,
                  leaves=len(leaves), pairs=len(pairs), questions=len(distinct))
    common = (len(topics & main_topics), len(pairs & main_pairs),
              len(distinct & {q for pair in main_pairs for q in pair}))
    if (leaves != FOLIOS.keys() or len(BOOK['headers']) != 24 or counts != BOOK['counts']
            or common != (21, 8, 25) or Counter(row[5] for row in rows) != {10: 36, 11: 38}):
        raise ValueError(f'Unexpected AP totals {counts} or overlap {common}')
    out = io.StringIO()
    writer = csv.writer(out, lineterminator='\n')
    writer.writerow('印刷页,PDF页,页码位置,章号,原书章名,用书年级,知识点主年级,知识点编号,登记索引,原页地址,基础题号,迁移题号'.split(','))
    writer.writerows(sorted(rows, key=lambda row: (row[1], row[7], row[8])))
    return out.getvalue().encode('utf-8-sig')


def check_pdf(directory):
    import pypdfium2

    path = directory / BOOK['file']
    with path.open('rb') as f:
        if path.stat().st_size != BOOK['size'] or file_digest(f, 'sha256').hexdigest() != BOOK['sha256']:
            raise ValueError('Wrong OpenStax PDF version')
    with pypdfium2.PdfDocument(path) as doc:
        if len(doc) != BOOK['pages'] or doc.get_metadata_dict()['Title'] != BOOK['title']:
            raise ValueError('Wrong page count or book title')
        copyright_page = doc[BOOK['copyright_pdf'] - 1]
        info = copyright_page.get_textpage().get_text_bounded()
        copyright_page.close()
        for field in ('isbn_pdf', 'isbn_print', 'revision', 'year', 'license'):
            if str(BOOK[field]) not in info:
                raise ValueError(f'Missing copyright-page field: {field}')
        for n, h in FOLIOS.items():
            page = doc[n - 1]
            width, height = page.get_size()
            text = page.get_textpage().get_text_bounded(0, .935 * height, width, height)
            page.close()
            title = f"Chapter {h['chapter']} | {h['title']}"
            p = h['printed']
            expected = {'左上': f'{p} {title}', '右上': f'{title} {p}'}[h['where']]
            if ' '.join(text.split()) != expected:
                raise ValueError(f'Unexpected page header on PDF page {n}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--sources', type=Path, help='directory containing ap/APBiology-LR.pdf')
    args = parser.parse_args()
    table = register()
    if args.sources:
        check_pdf(args.sources)
    path = HERE / 'ap.csv'
    if args.write:
        path.write_bytes(table)
    if table != path.read_bytes():
        raise ValueError('ap.csv does not match the verified AP placements')
    print('OpenStax AP · 74 placements, 24 pages, 29 pairs, 57 questions' +
          (' · original PDF checked' if args.sources else ''))


if __name__ == '__main__':
    main()
