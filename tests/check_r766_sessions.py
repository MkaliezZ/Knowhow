"""Exercise the three original-volume and one supplementary R766 pairs across a restart."""
import argparse
from pathlib import Path
from urllib.parse import unquote

from check_r745_sessions import ROOT, R766, R766_ALTERNATES, exercise, page_records, partition_books, read
from r761_placements import R766_BOOKS, before_r766


SUBJECTS = {'体育与健康': 'physical-education', '思想政治': 'politics', '生物': 'biology'}
# Digital image or PDF leaf, main topic grade, curriculum page and clause.
DETAILS = {
    'V008': (35, 6, 81, 'moe-pe-health-2025', '水平三 · 中华传统体育类运动 · 内容要求 · 长拳 · 规则与裁判方法'),
    'V093': (51, 12, 33, 'moe-senior-politics-2025', '选修1 财经与生活 · 内容要求 3.2'),
    'V096': (13, 12, 34, 'moe-senior-politics-2025', '选修1 财经与生活 · 内容要求 3.3'),
    'V134': (4, 11, 75, 'moe-senior-biology-2025', '附录1 · 科学思维水平1（第 75 页）'),
}


def records():
    pending = read(ROOT / 'handoff/R764/remaining.json')
    prior, pages, other, remaining = partition_books('R766', pending)
    if (len(remaining) != 167 or len({r['topic'] for r in remaining}) != 158
            or len({(r['subject'], r['edition'], r['volume']) for r in remaining}) != 92):
        raise ValueError('Unexpected R766 topic or volume gap count')
    books = prior.copy()
    for code, (name, volume) in R766_BOOKS.items():
        books[code] = dict(prior[code], edition=name, volume=volume)
    rows = pages + other
    printed = {code: info[1] for code, info in (R766 | R766_ALTERNATES).items()}
    for row in rows:
        code = row['id']
        leaf, main, page, standard, clause = DETAILS[code]
        src, = [s for s in row['sources'] if s['url'] == row['reference']]
        rule, = row['standard_sources']
        if code == 'V008':
            url = prior[code]['reference'].removesuffix('/28.jpg') + '/35.jpg'
            digest = '6b9c76054148f4d05854d1872558c28c42de70bbe7310410c93ab408b7c74622'
        elif code == 'V134':
            url = 'https://journals.plos.org/plosbiology/article/file?id=10.1371/journal.pbio.2001438&type=printable#page=4'
            digest = '237f0b42b08d4d5629986d59ba5a782fe767833b8ac663e85e4961d2694583ac'
        else:
            old, = [s for s in prior[code]['sources'] if s['pdf'] == leaf]
            url, digest = old['url'], old['sha256']
        image = code == 'V008'
        if (row['topic_grade'] != main or row['leaf'] != leaf
                or row['format'] != ('JPEG' if image else 'PDF') or src['printed'] != printed[code]
                or src.get('image') != (leaf if image else None) or src['pdf'] != (None if image else leaf)
                or unquote(src['url']) != url or src['sha256'] != digest
                or (row['standard'], row['section']) != (standard, clause)
                or (rule['printed'], rule['pdf']) != (page, page + 3)
                or not rule['url'].endswith(f'#page={page + 3}')):
            raise ValueError(f'{code}: unexpected material, grade or curriculum clause')

    # Reconstruct the preceding editions for all four topics, including the two
    # separate web entries that share a single new journal reading.
    for subject, stem in SUBJECTS.items():
        topics = {t['id']: t for t in read(ROOT / 'content/subjects' / (stem + '.json'))['topics']}
        for row in rows:
            if row['subject'] != subject:
                continue
            code = row['id']
            topic = topics[row['topic']]
            original = before_r766(code, topic)
            if code == 'V134' and before_r766('V143', topic) != original:
                raise ValueError('V143: shared reading must be removed exactly once')
            if code == 'V008' and (topic['band'], topic['editions'][row['index']]['band']) != ('小学', '初中'):
                raise ValueError('V008: preserve the grade-six topic and the 5+4 lower-secondary placement')
            for key in (('V134', 'V143') if code == 'V134' else (code,)):
                gap = prior[key]
                if not any((e['name'], e['volume'], e['reference']) ==
                           (gap['edition'], gap['volume'], gap['reference']) for e in original):
                    raise ValueError(f'{key}: lost original registration')
    return page_records(rows, books, printed, SUBJECTS, set(), 4)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R766', *records())
