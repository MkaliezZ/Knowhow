"""Select each R771 philosophy chapter, reject stale scopes and resume after restart."""
import argparse
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page
from r761_placements import R771_WEB, before_r771, before_r788


HERE = ROOT / 'handoff/R771'
STANDARD = 'moe-senior-politics-2025'
SECTIONS = {'V066': '3.1', 'V067': '3.2', 'V087': '3.2', 'V104': '4.3', 'V108': '4.3'}
# Original web index, printed page, PDF leaf, and digest of the paginated edition.
BOOKS = {
    'V104': (2, 243, 250, '712d71f6dad2ea7a9c42258a939d91b700c9d84eabba30a26486141ca24cddb1'),
    'V108': (1, 68, 74, 'd3953f81f170867c991558bb62869a7cefc06bb6a68e0112aef2b93f167e9c4d'),
}


def records():
    prior, pages, _, remaining = partition_books('R771', read(HERE.parent / 'R769/remaining.json'))
    if (len(remaining) != 152 or len({r['topic'] for r in remaining}) != 144
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 83):
        raise ValueError('Unexpected R771 outstanding placements')
    rules = read(ROOT / 'content/standards/politics.json')[STANDARD]
    pack = read(ROOT / 'content/subjects/politics.json')
    topics = {t['id']: t for t in pack['topics']}
    entries = pages + read(HERE / 'web.json')
    if len(entries) != 5 or {p['id'] for p in entries} != SECTIONS.keys():
        raise ValueError('Expected two print and three web placements')
    cases, bank = page_records(pages, prior, {c: b[1] for c, b in BOOKS.items()},
                               {'思想政治': 'politics'}, set(), len(BOOKS), shared_topic=('V104', 'V108'))
    added = {q['id']: q for q in pack['questions'] if '.r771-' in q['id']}
    originals = []
    for code, number in SECTIONS.items():
        row, = [p for p in entries if p['id'] == code]
        gap = prior[code]
        topic = topics[gap['topic']]
        index = R771_WEB[code] if code in R771_WEB else BOOKS[code][0]
        earlier = before_r771(code, topic)
        web = earlier[index]
        originals.append(web)
        section = '选修3 历史上的哲学家 · 内容要求 ' + number
        clause, = [r for r in rules if r['section'] == section]
        pair = [f"{topic['id']}.r771-{code.lower()}-{mode}" for mode in ('basic', 'transfer')]
        if (topic['source'] != STANDARD or topic['grade'] != 12 or topic['subject'] != '思想政治'
                or clause['printed_pages'] != [35] or not clause['reference'].endswith('#page=38')
                or topic['id'] not in clause['topics'] or any(clause['questions'].count(q) != 1 for q in pair)
                or row['questions'] != pair or row['new'] is not True
                or (row['standard'], row['section']) != (STANDARD, section)
                or not any((s['url'], s['printed'], s['pdf']) == (clause['reference'], 35, 38)
                           for s in row['standard_sources'])):
            raise ValueError(f'{code}: expected grade 12 and standard section {number}')
        if (has_page(web) or 'diagnostic_questions' in web
                or (web['name'], web['volume'], web['reference'], web['grade'])
                != (gap['edition'], gap['volume'], gap['reference'], 12)):
            raise ValueError(f'{code}: the original online reading must remain unpaginated')
        if code in R771_WEB:
            book = topic['editions'][index]
            src, = row['sources']
            if (gap not in remaining or before_r788(topic)[index] != dict(web, diagnostic_questions=pair)
                    or (row['topic'], row['subject'], row['title']) != (topic['id'], topic['subject'], topic['title'])
                    or (row['topic_grade'], row['end_grade'], row['index']) != (12, 12, index)
                    or any(row[k] != web[k] for k in web)
                    or (row['format'], row['printed'], row['leaf']) != ('HTML', None, None)
                    or (src['url'], src['printed'], src['pdf']) != (web['reference'], None, None)
                    or row['reader'] != web['reference'] + '#' + str(row['anchors'][0])):
                raise ValueError(f'{code}: adding a web practice must not close the gap')
            for i, qid in enumerate(pair):
                q = added[qid]
                if (q['topic'] != topic['id'] or q.get('textbook_only') is not True or q.get('preview')
                        or q['type'] != 'choice' or q['transfer'] is not bool(i)):
                    raise ValueError(f'{code}: wrong question or order')
                bank[qid] = q
            cases.append((dict(row, edition=book), 12, 11))
            continue
        _, printed, leaf, digest = BOOKS[code]
        if (len(earlier) != 9 or earlier != topic['editions'][:9] or earlier != before_r771('V082', topic)):
            raise ValueError(f'{code}: earlier Kant and web readings must remain in place')
        if ((row['format'], row['printed'], row['leaf']) != ('PDF', printed, leaf)
                or not row['reference'].endswith(f'#page={leaf}')
                or not any((s['url'], s['printed'], s['pdf'], s['sha256'])
                           == (row['reference'], printed, leaf, digest) for s in row['sources'])):
            raise ValueError(f'{code}: wrong printed source, page or PDF leaf')
    encoded = json.dumps(originals, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
    if sha256(encoded).hexdigest() != 'd8deba056e25c335eda83a1cad3253f1d637a1b1c136576f66605ae579262d08':
        raise ValueError('An original web chapter changed beyond the three new question links')
    if (len(cases) != 5 or len(bank) != 10 or bank != added
            or len({r['topic'] for r, _, _ in cases}) != 3 or prior['V067']['topic'] != prior['V087']['topic']):
        raise ValueError('Expected five distinct pairs for three topics')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R771', *records())
