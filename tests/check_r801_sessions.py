"""Exercise the senior biology register and preserve the other chapter routes."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
import re
from urllib.parse import urlsplit

from check_r692_sessions import ROOT, read
from check_r800_sessions import BOOKS, PDF, exercise, indexes
from page_reference import has_page


def records():
    topics, placements, bank, refs = {}, defaultdict(dict), {}, {}
    counts, grades, outside, exclusions = Counter(), Counter(), Counter(), Counter()
    chapters = defaultdict(lambda: defaultdict(set))
    junior = read(BOOKS / 'biology-pages.json')
    cross, ordinary = set(), set()
    for name in ('curriculum', 'subjects/biology'):
        data = read(ROOT / 'content' / (name + '.json'))
        for t in data['topics']:
            if t['subject'] != '生物':
                continue
            key = t['id']
            for i, e in enumerate(t['editions']):
                # The API serializes an absent optional reference as null.
                ref = e.setdefault('reference', None)
                grade = e.get('grade', t['grade'])
                if grade < 10:
                    continue
                if (topics.setdefault(key, t) is not t or grade > 12 or e.get('grade_range')
                        or not e.get('unit') or not e.get('chapter')):
                    raise ValueError(f'{key}/{i}: ambiguous placement')
                ids = tuple(e.get('diagnostic_questions', ()))
                mirror = ref and (ref.startswith(PDF) or urlsplit(ref).hostname.endswith('.ykt.cbern.com.cn'))
                # A senior elective can cite a junior book or another subject.
                # Neither gains eligibility from its grade or an identical junior reference.
                if not mirror or '年级' in e['volume'] or '数学' in e['name']:
                    if mirror:
                        exclusions[e['name'], bool(ids), ref in junior] += 1
                    outside[bool(ids), has_page(e)] += 1
                    chapters['生物', grade, e['name'], e['volume'], e['chapter']][key].update(ids)
                    continue
                uid = re.search(r'[a-f0-9-]{36}', ref)[0]
                leaf = int(re.search(r'(?:/image/|#page=)(\d+)', ref)[1])
                if (not has_page(e) or refs.setdefault(ref, (uid, leaf)) != (uid, leaf)
                        or e.get('band', '高中') != '高中' or len(ids) not in (0, 2)):
                    raise ValueError(f'{key}/{i}: incomplete page or pool')
                elective = '跨册阅读' in e['name']
                (cross if elective else ordinary).add(ref)
                counts[name, elective, bool(ids)] += 1
                if ids:
                    placements[key][i] = grade
                    grades[grade] += 1
        for q in data['questions']:
            if q['topic'] in topics and not q.get('preview'):
                if q['id'] in bank:
                    raise ValueError(q['id'])
                bank[q['id']] = q

    pairs = set()
    for key, group in placements.items():
        for i in group:
            ids = topics[key]['editions'][i]['diagnostic_questions']
            if (any(bank[q]['topic'] != key for q in ids)
                    or [bool(bank[q].get('transfer')) for q in ids] != [False, True]):
                raise ValueError(f'{key}/{i}: topic mismatch or wrong order')
            pairs.add(tuple(ids))
    questions = {q for pair in pairs for q in pair}
    if (len(topics) != 773 or len(placements) != 712 or len(refs) != 889
            or len({u for u, _ in refs.values()}) != 30 or len(set(refs.values())) != 774
            or len(cross & ordinary) != 18 or grades != {10: 321, 11: 579, 12: 18}
            or counts != {('curriculum', False, True): 1, ('subjects/biology', False, True): 897,
                          ('subjects/biology', False, False): 258, ('subjects/biology', True, True): 20,
                          ('subjects/biology', True, False): 16}
            or len(pairs) != 879 or len(questions) != 1751
            or Counter(bank[q]['type'] for q in questions) != {'choice': 1659, 'number': 92}
            or sum(bool(bank[q].get('figure')) for q in questions) != 30):
        raise ValueError(f'Unexpected biology pages or pairs: {counts}, {grades}')
    routes = {scope: pools for scope, pools in chapters.items() if any(pools.values())}
    cross_book = '人教版（高中选修跨册阅读）'
    if (outside != {(True, True): 245, (True, False): 42, (False, True): 66, (False, False): 41}
            or len(routes) != 277 or sum(sum(map(bool, pools.values())) for pools in routes.values()) != 285
            or exclusions != {(cross_book, False, True): 4, (cross_book, True, True): 3,
                              (cross_book, False, False): 2, (cross_book, True, False): 3,
                              ('人教A版数学（生物统计拓展）', True, False): 2}):
        raise ValueError(f'Unexpected chapter or cross-book coverage: {outside}, {exclusions}')
    return topics, placements, bank, {'生物': refs}, routes


def run(executable):
    topics, placements, bank, refs, routes = records()
    books = indexes(refs, set(), {})
    _, pages = books['生物']
    for ref, (uid, leaf) in refs['生物'].items():
        page = pages[ref]
        image = page.get('scan', ref)
        if (page['pdf'] != leaf or uid not in image or not image.endswith(f'/image/{leaf}.jpg')
                or bool(page.get('scan')) != ref.startswith(PDF)):
            raise ValueError(f'{ref}: missing full PDF or platform image')
    sessions, aliases = exercise(executable, 'R801 高中生物学按页选练', topics, placements, bank, books, routes)
    if (sessions, aliases) != (918, 5):
        raise ValueError(f'Unexpected placement or shared-selector total: {sessions}, {aliases}')
    print(f'R801 biology OK · 712 topics · 274 readings · {sessions} resumed sessions, '
          f'{2 * sessions} graded answers and {len(routes)} external chapters')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
