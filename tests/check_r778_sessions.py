"""Reopen R778's IAS 7 and water bulletin chapter sessions and grade both pairs."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path

from check_r745_sessions import ROOT, exercise, page_records, partition_books, read
from page_reference import has_page, page_numbers
from r761_placements import additions, before_r778, before_r788


HERE = ROOT / 'handoff/R778'
# Each six-edition prefix is the full R777 list, including unpaginated readings,
# earlier annual/monthly exercises and the EU adoption of IAS 7.
DETAILS = {
    'V078': ('politics', '选修1 财经与生活 · 内容要求 3.3', 34, (2, 1),
             'c7fc99ca159321956875665272449cae6963fc21c26791c388ce5e3e22e4fb5f'),
    'V048': ('geography', '高中选修4 · 环境保护 · 4.3', 21, (1, 0),
             '9b210acf1970fa3f4166070003113a1e43a056abf71800b7edccb9aea213add0'),
}


def records():
    prior, pages, _, gaps = partition_books('R778', read(HERE.parent / 'R777/remaining.json'))
    if (len(gaps) != 145 or len({r['topic'] for r in gaps}) != 138
            or len({(r['subject'], r['edition'], r['volume']) for r in gaps}) != 80):
        raise ValueError('Unexpected R778 open registration counts')
    cases, bank = page_records(pages, prior, {'V078': 'A1042'}, {'思想政治': 'politics'}, set(), 1)
    for code, row in additions('R778').items():
        stem, section, printed, answers, digest = DETAILS[code]
        gap, pair = prior[code], row['questions']
        catalog = read(ROOT / f'content/subjects/{stem}.json')
        topic, = [t for t in catalog['topics'] if t['id'] == row['topic']]
        book = topic['editions'][row['index']]
        previous = before_r778(topic)
        encoded = json.dumps(previous, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
        if (previous != before_r788(topic)[:6] or sha256(encoded).hexdigest() != digest
                or topic['title'] != row['title'] or topic['subject'] != row['subject']
                or (topic['grade'], book['grade'], row['topic_grade']) != (12, 12, 12)
                or not any(b['reference'] == gap['reference'] and not has_page(b) for b in previous)):
            raise ValueError(f'{code}: original web source, grades or earlier chapter changed')
        standard = f'moe-senior-{stem}-2025'
        rules = read(ROOT / f'content/standards/{stem}.json')[standard]
        clause, = [c for c in rules if c['section'] == section]
        if (topic['source'] != standard or (row['standard'], row['section']) != (standard, section)
                or topic['id'] not in clause['topics'] or not set(pair) <= set(clause['questions'])
                or clause['printed_pages'] != [printed] or not clause['reference'].endswith(f'#page={printed + 3}')
                or not any((p['url'], p['printed'], p['pdf']) == (clause['reference'], printed, printed + 3)
                           for p in row['standard_sources'])):
            raise ValueError(f'{code}: wrong curriculum clause or source')
        questions = [q for q in catalog['questions'] if '.r778-' in q['id']]
        attached = Counter(q for t in catalog['topics'] for b in t['editions']
                           for q in b.get('diagnostic_questions', []) if '.r778-' in q)
        mapped = Counter(q for c in rules for q in c['questions'] if '.r778-' in q)
        if not Counter(pair) == Counter(q['id'] for q in questions) == attached == mapped:
            raise ValueError(f'{code}: expected one pair, each question linked and cited once')
        for i, qid in enumerate(pair):
            q, = [q for q in questions if q['id'] == qid]
            if (q['topic'] != topic['id'] or q.get('textbook_only') is not True or q.get('preview')
                    or q['type'] != 'choice' or q.get('transfer', False) is not bool(i)
                    or type(q['correct']) is not int or q['correct'] != answers[i]
                    or not 3 == len(q['options']) == len(set(q['options']))
                    or not all(s.strip() for s in (*q['options'], q['prompt'], q['hint'], q['feedback']))):
                raise ValueError(f'{qid}: wrong question, options or answer')
            bank[qid] = q
        if code == 'V078':
            source, = row['sources']
            if (gap in gaps or row['format'] != 'PDF' or book['reader'] + '#page=8' != book['reference']
                    or not book['location'].startswith('印刷第A1042页（PDF第8页）')
                    or (source['url'], source['printed'], source['pdf']) != (book['reference'], 'A1042', 8)
                    or source['sha256'] != 'a4c9fd097bf87f71875d868f23656d6dd5d9ce3941d0ce632028154f5c8c1893'
                    or page_numbers(book) != ('A1042', '')):
                raise ValueError('V078: preserve the lettered folio, distinct from the PDF leaf')
        else:
            proof = read(HERE / 'water.json')
            sources = [{k: f[k] for k in ('url', 'sha256', 'printed', 'pdf', 'locator')}
                       for f in proof['figures'] if f['label'] in ('图2', '表1')]
            if (gap not in gaps or has_page(book) or page_numbers(book) != ('', '')
                    or not book['reader'] == book['reference'] == gap['reference'] == proof['reference']
                    or row['format'] != '网页' or proof['counts_as_original_page'] is not False
                    or row['sources'] != sources or len(sources) != 2
                    or any(s['printed'] is not None or s['pdf'] is not None for s in sources)
                    or not any(b.get('diagnostic_questions') and b['reference'] == gap['reference']
                               for b in previous)):
                raise ValueError('V048: keep the earlier pair and do not count figure numbers as pages')
            cases.append((dict(row, edition=book), 12, 11))
    if len(cases) != 2 or len(bank) != 4 or any((grade, wrong) != (12, 11) for _, grade, wrong in cases):
        raise ValueError('Expected two grade-12 sessions with grade-11 rejection')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R778', *records())
