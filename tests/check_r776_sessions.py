"""Resume and grade all six R776 supplemental chapters while preserving every original web gap."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page
from r761_placements import R776_BOOKS, additions, before_r776, before_r777


HERE = ROOT / 'handoff/R776'
SUBJECTS = {'地理': 'geography', '生物': 'biology'}
PRINTED = {'V038': 1, 'V058': 3, 'V059': None, 'V060': None, 'V061': None, 'V142': None}
# File leaf, curriculum clause and page, answer indices, SHA-256 of all prior editions.
DETAILS = {
    'V038': (1, '2.11', 19, (0, 2), 'd36800ba30bec0e430f2bcfb72282100a39c26c87b9bb8527d8aba783d77bb6f'),
    'V058': (3, '9.4', 27, (0, 1), '9c93e4bba1d00a237c894dd41c535fe8afbc7691e9e298e237ca103f03f409d1'),
    'V059': (3, '9.5', 27, (1, 0), 'a177ed490d3567f5bb608c460e68863e044a16299676c3e768043d8c757d9f57'),
    'V060': (5, '9.4', 27, (2, 1), '2eeaaaa938c5387b055c210fe18911a97b46a160ffe64d3cac6f338d61673569'),
    'V061': (20, '9.1', 27, (2, 0), 'ec8a77e44299cc79c0871e2bbe23b369b7402732813d6556d454184602001e7d'),
    'V142': (2, '3.3.6', 18, (1, 2), 'b57580eef54affc8d44418af9d884519fb48e8a5978579044c16d42a24de080d'),
}


def sources():
    reading = read(HERE / 'cases.json')
    reading['V038'] = read(HERE / 'china.json')
    reading['V142'] = read(HERE / 'biology.json')
    field = read(HERE / 'field.json')
    out = {}
    for code, doc in reading.items():
        if doc['counts_as_original_page'] is not False:
            raise ValueError(f'{code}: cannot attribute a supplementary page to the original')
        out[code] = doc['book']
    for row in field['checks']:
        if row['counts_as_original_page'] is not False:
            raise ValueError('A fieldwork guide cannot close the original online article')
        out[row['id']] = dict(field['guide'], pdf=row['pdf'], reference=row['reference'])
    if out.keys() != DETAILS.keys():
        raise ValueError('Incomplete R776 source evidence')
    return out


def records():
    _, _, _, remaining = partition_books('R775', read(HERE.parent / 'R774/remaining.json'))
    gaps = {r['id']: r for r in remaining}
    rows = additions('R776')
    if (len(gaps) != 146 or list(rows) != list(DETAILS)
            or len({(r['subject'], r['name'], r['volume']) for r in rows.values()}) != 5):
        raise ValueError('Expected six supplementary chapters in five volumes and all 146 original gaps')
    books = {code: dict(gaps[code], edition=name, volume=volume) for code, (name, volume) in R776_BOOKS.items()}
    cases, bank = page_records(list(rows.values()), books, PRINTED, SUBJECTS, set(), 6)
    evidence = sources()
    for subject, stem in SUBJECTS.items():
        selected = [r for r in rows.values() if r['subject'] == subject]
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        standard = f'moe-senior-{stem}-2025'
        rules = read(ROOT / f'content/standards/{stem}.json')[standard]
        expected = Counter(k for r in selected for k in r['questions'])
        added = Counter(q['id'] for q in pack['questions'] if '.r776-' in q['id'])
        links = Counter(k for t in topics.values() for b in t['editions']
                        for k in b.get('diagnostic_questions', []) if '.r776-' in k)
        mapped = Counter(k for rule in rules for k in rule['questions'] if '.r776-' in k)
        if not expected == added == links == mapped:
            raise ValueError(f'{subject}: duplicated or missing R776 textbook or curriculum question')
        for row in selected:
            code, topic = row['id'], topics[row['topic']]
            leaf, number, folio, answers, digest = DETAILS[code]
            earlier = before_r776(code, topic)
            snapshot = json.dumps(earlier, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
            if (len(earlier) != row['index'] or earlier != before_r777(topic)[:row['index']]
                    or sha256(snapshot.encode()).hexdigest() != digest):
                raise ValueError(f'{code}: previous textbook registrations or question pools changed')
            for key in (('V038', 'V043') if code == 'V038' else (code,)):
                gap = gaps[key]
                if (gap['kind'] != 'web' or gap['topic'] != topic['id']
                        or not any(b['reference'] == gap['reference'] and not has_page(b)
                                   and b.get('diagnostic_questions') for b in earlier)):
                    raise ValueError(f'{key}: missing the original web reading and its independent exercises')
            src, = row['sources']
            doc = evidence[code]
            url = doc['url'] + f'#page={leaf}'
            if (row['reader'] != gaps[code]['reference'] or row['format'] != 'PDF'
                    or not row['reference'] == doc['reference'] == src['url'] == url
                    or not row['leaf'] == src['pdf'] == doc['pdf'] == leaf
                    or not PRINTED[code] == src['printed'] == doc['printed']
                    or src['sha256'] != doc['sha256']
                    or (row['printed'] is None and not row['location'].startswith(f'PDF文件第{leaf}页（原件无印刷页号）'))):
                raise ValueError(f'{code}: wrong original reader, supplementary edition or PDF leaf')
            section = {19: '高中选修2 · 海洋地理 · ', 27: '高中选修9 · 地理野外实习 · ',
                       18: '必修2 遗传与进化 · 内容要求'}[folio] + number
            if code == 'V142':
                section += '（第 18 页）'
            proof, = row['standard_sources']
            rule, = [r for r in rules if r['section'] == section]
            if ((topic['source'], row['standard'], row['section']) != (standard, standard, section)
                    or rule['printed_pages'] != [folio] or rule['reference'] != proof['url']
                    or (proof['printed'], proof['pdf']) != (folio, folio + 3)
                    or not proof['url'].endswith(f'#page={folio + 3}')):
                raise ValueError(f'{code}: wrong curriculum page or section')
            for i, qid in enumerate(row['questions']):
                q = bank[qid]
                if (q['type'] != 'choice' or q.get('textbook_only') is not True or q['transfer'] is not bool(i)
                        or type(q['correct']) is not int or q['correct'] != answers[i]
                        or len(q['options']) != 3 or len({s.strip() for s in q['options']}) != 3
                        or not all(s.strip() for s in (*q['options'], q['prompt'], q['hint'], q['feedback']))):
                    raise ValueError(f'{qid}: invalid chapter exercise')
    if any(grade != r['topic_grade'] or wrong != grade - 1 for r, grade, wrong in cases):
        raise ValueError('Expected five grade 12 and one grade 10 chapter with lower grade rejection')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R776', *records())
