"""Select the five R774 chapters, reject a wrong grade, and resume all five after restart."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page
from r761_placements import R774_BOOKS, R774_DATA, before_r774, before_r777


HERE = ROOT / 'handoff/R774'
SUBJECTS = {'思想政治': 'politics', '化学': 'chemistry', '地理': 'geography'}
ANSWERS = {'V033': (1, 2), 'V039': (0, 1), 'V045': (2, 0), 'V076': (1, 2), 'V077': (0, 1)}
# PDF leaf, curriculum section and printed page(s), SHA-256 of the full R773 edition list.
DETAILS = {
    'V077': (4, '选修1 财经与生活 · 内容要求 2.1', [33],
             'ad3086746fc8b4f664098d0bbdfff7edfedbb34ba9f6acae3a608aa33c8e7d06'),
    'V076': (None, '选修1 财经与生活 · 内容要求 4.1', [34],
             '00e7964735b4a1d9d2a203cf987d6055cd6c972f004afb4d0e47e91421dc1ce4'),
    'V033': (12, '选修系列3 发展中的化学科学 · 内容建议主题2 作为交叉学科的化学（第 59–60 页）', [59, 60],
             'e29499ede8eab1a02a6f17b54d533e044840f34c612a9b697a8ae4fc5b0052bc'),
    'V039': (2, '高中选修2 · 海洋地理 · 2.5', [19],
             '6c4f0c31a445750b39e22be26587db84cd0b16f3b9ad9997b968070ec1f4140e'),
    'V045': (56, '高中选修3 · 自然灾害与防治 · 3.9', [20],
             '80e531d176143f4caae304f978dee2919aaefceededb43a5cd6115a35ca75e27'),
}


def check_source(row, book, note, gap, leaf):
    code, url = row['id'], row['reference']
    source = note['pdf' if code == 'V077' else 'book']
    if (gap['reference'] != note['web']['url'] or url.partition('#')[0] != source['url']
            or not any((s['url'], s['sha256'], s['printed'], s['pdf'])
                       == (url, source['sha256'], row['printed'], leaf) for s in row['sources'])):
        raise ValueError(f'{code}: wrong original reading or source file')
    if code in ('V076', 'V077') and (row['reader'] != gap['reference'] or row['topic'] != note['topic']
                                     or note['printed'] is not None):
        raise ValueError(f'{code}: incorrect statistical source or original reader')
    if leaf is None:
        if code != 'V076' or url != R774_DATA or has_page(book):
            raise ValueError('The original spreadsheet cannot supply a page reference')
    elif row['format'] != 'PDF' or not url.endswith(f'#page={leaf}'):
        raise ValueError(f'{code}: wrong PDF leaf or printed folio')
    if code == 'V077' and not book['location'].startswith('PDF文件第4页（原件无印刷页号）'):
        raise ValueError('V077 must distinguish the PDF leaf from the absent printed folio')


def records():
    prior, pages, other, remaining = partition_books('R774', read(HERE.parent / 'R773/remaining.json'))
    if (len(remaining) != 150 or len({r['topic'] for r in remaining}) != 142
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 81):
        raise ValueError('Unexpected R774 outstanding placements')
    data, = read(HERE / 'data.json')
    notes = read(HERE / 'statistics.json') | read(HERE / 'geography.json')
    notes['V033'] = read(HERE / 'energy.json')
    books = prior.copy()
    for code, (name, volume) in R774_BOOKS.items():
        books[code] = dict(prior[code], edition=name, volume=volume)
    # A numbered PDF leaf is sufficient for the original V077. XLSX is checked separately.
    printed = {'V077': None, 'V033': 11, 'V039': 24, 'V045': 48}
    cases, bank = page_records(pages + other, books, printed, SUBJECTS, set(), 4)
    for subject, stem in SUBJECTS.items():
        rows = [r for r in pages + other + [data] if r['subject'] == subject]
        pack = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in pack['topics']}
        standard = f'moe-senior-{stem}-2025'
        rules = read(ROOT / f'content/standards/{stem}.json')[standard]
        added = [q for q in pack['questions'] if '.r774-' in q['id']]
        links = Counter(k for t in topics.values() for b in t['editions']
                        for k in b.get('diagnostic_questions', []) if '.r774-' in k)
        mapped = Counter(k for rule in rules for k in rule['questions'] if '.r774-' in k)
        ids = {key for row in rows for key in row['questions']}
        if (len(added) != len(ids) or len(ids) != 2 * len(rows) or {q['id'] for q in added} != ids
                or not links == mapped == Counter(ids)):
            raise ValueError(f'{subject}: duplicated or missing R774 questions or links')
        for row in rows:
            code = row['id']
            leaf, section, folios, digest = DETAILS[code]
            topic = topics[row['topic']]
            gap = prior[code]
            earlier = before_r774(code, topic)
            snapshot = json.dumps(earlier, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
            if (len(earlier) != row['index'] or earlier != before_r777(topic)[:row['index']]
                    or sha256(snapshot.encode()).hexdigest() != digest
                    or not any(b['reference'] == gap['reference'] and not has_page(b) for b in earlier)):
                raise ValueError(f'{code}: original readings or their previous question links changed')
            pair = [f"{topic['id']}.r774-{code.lower()}-{role}" for role in ('basic', 'transfer')]
            book = topic['editions'][row['index']]
            if (row['leaf'] != leaf or row['questions'] != pair or row['new'] is not True
                    or (topic['subject'], topic['title']) != (subject, row['title'])
                    or (topic['grade'], row['topic_grade'], row['grade'], row['end_grade']) != (12,) * 4):
                raise ValueError(f'{code}: wrong question pair, grade or source')
            check_source(row, book, notes[code], gap, leaf)
            rule, = [r for r in rules if r['section'] == section]
            if ((topic['source'], row['standard'], row['section']) != (standard, standard, section)
                    or topic['id'] not in rule['topics'] or not set(pair) <= set(rule['questions'])
                    or [(s['printed'], s['pdf']) for s in row['standard_sources']] != [(p, p + 3) for p in folios]
                    or any(not s['url'].endswith(f"#page={s['pdf']}") for s in row['standard_sources'])):
                raise ValueError(f'{code}: incorrect curriculum clause or folios')
            if code == 'V033':
                if standard not in rule['evidence_sources']:
                    raise ValueError('V033: expected a direct chemistry curriculum source')
            elif rule['printed_pages'] != folios or rule['reference'] != row['standard_sources'][0]['url']:
                raise ValueError(f'{code}: wrong curriculum page')
            for i, qid in enumerate(pair):
                q, = [q for q in added if q['id'] == qid]
                if (q['topic'] != topic['id'] or q['type'] != 'choice' or q['transfer'] is not bool(i)
                        or q.get('textbook_only') is not True or q.get('preview')
                        or type(q['correct']) is not int or q['correct'] != ANSWERS[code][i]
                        or len(q['options']) != 3
                        or len({s.strip() for s in q['options']}) != len(q['options'])
                        or not all(s.strip() for s in (*q['options'], q['prompt'], q['hint'], q['feedback']))):
                    raise ValueError(f'{qid}: invalid chapter-only question')
                bank[qid] = q
            if code == 'V076':
                cases.append((dict(row, edition=book), 12, 11))
    if {r['id'] for r, _, _ in cases} != DETAILS.keys() or len(cases) != 5 or len(bank) != 10:
        raise ValueError('Expected five chapters and ten distinct questions')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R774', *records())
