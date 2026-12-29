"""Check that the R798 reading links never create practice entries on the live API."""
import argparse
from collections import Counter, defaultdict
from pathlib import Path

from check_r689_sessions import serve
from check_r692_sessions import ROOT, read
from check_r727_sessions import selection
from check_r729_sessions import reject
from check_r739_sessions import senior_physics_readings


def records():
    doc = read(ROOT / 'handoff/R798/legacy.json')
    topics = {t['id']: t for t in read(ROOT / 'content/curriculum.json')['topics']
              if t['subject'] in ('物理', '科学')}
    groups = defaultdict(dict)
    refs = defaultdict(set)
    for row in doc['rows']:
        key, i = row['topic'], row['index']
        topic = topics[key]
        old, exercise = row['previous'], row['practice']
        entry = topic['editions'][exercise['index']]
        if (i in groups[key] or old != topic['editions'][i] or old.get('diagnostic_questions')
                or topic['subject'] != row['subject'] or topic['grade'] != row['topic_grade']
                or old.get('grade', topic['grade']) != row['grade']
                or exercise['questions'] != entry['diagnostic_questions']
                or exercise['reference'] != entry['reference'] or exercise['chapter'] != entry['chapter']
                or row['scope'] != ('context' if row['subject'] == '科学' else 'direct')):
            raise ValueError(f'{key}/{i}: reading and practice placements differ from the register')
        source = doc['sources'][row['book']]
        for page in [row, *row['supplements']]:
            if (not page['note'].strip() or not 0 < page['printed'] <= page['pdf'] <= source['pages']
                    or page['url'] != source['url'] + '#page=' + str(page['pdf'])):
                raise ValueError(f'{key}/{i}: invalid page or source')
        refs[old['reference']].add(row['url'])
        groups[key][i] = row
    if (len(groups) != 11 or len(doc['rows']) != 13
            or sorted(map(len, refs.values())) != [1, 1, 1, 2, 2, 6]
            or sum(len(r['supplements']) for r in doc['rows']) != 4
            or Counter(r['scope'] for r in doc['rows']) != {'direct': 12, 'context': 1}):
        raise ValueError('Wrong reading coverage or a shared landing page collapsed distinct readings')
    return topics, groups


def run(executable):
    topics, groups = records()
    core = read(ROOT / 'content/textbooks/core-pages.json')
    with serve(executable) as api:
        owner = api('learners', nickname='R798 同版正文与情境阅读')['id']
        base = f'learners/{owner}/diagnoses'
        for key, topic in topics.items():
            detail = api('topics/' + key)
            if key not in groups:
                if 'reading_pages' in detail:
                    raise ValueError(f'{key}: unrelated topic received reading links')
                continue
            fields = ('scope', 'printed', 'pdf', 'url', 'note', 'supplements')
            expected = {str(i): {f: row[f] for f in fields} for i, row in groups[key].items()}
            senior = senior_physics_readings(topic)
            active = [i for i, e in enumerate(topic['editions']) if e.get('diagnostic_questions')
                      and (e['reference'] in core[key.split('.')[0]] or str(i) in senior)]
            if (detail.get('reading_pages') != expected or detail['practice_pages'] != active
                    or detail['practice_sections'] or detail['topic']['editions'] != topic['editions']):
                raise ValueError(f'{key}: public links or practice changed')
            for i, row in groups[key].items():
                if (i in active or row['practice']['index'] not in active
                        or str(row['practice']['index']) in senior):
                    raise ValueError(f'{key}/{i}: reading and exercise conflated')
                old = row['previous']
                entry = dict(old, unit=old.get('unit', row['unit']), chapter=old.get('chapter', row['chapter']),
                             diagnostic_questions=[])
                choice = selection(key, row['grade'], entry)
                reject(api, base, key, page=choice)
                # Borrowing the exercise's question IDs must not activate the catalog link.
                forged = dict(choice, diagnostic_questions=row['practice']['questions'])
                reject(api, base, key, page=forged)
                reject(api, base, key, section=forged)
                if row['scope'] == 'context':
                    # The lesson 5 practice must not accept any of the lesson 19 PDF links.
                    practice = selection(key, row['grade'], topic['editions'][row['practice']['index']])
                    for page in [row, *row['supplements']]:
                        reject(api, base, key, page=dict(practice, reference=page['url']))
    print('R798 readings OK · 11 topics · 12 direct, 1 context, 4 supplements · 42 invalid requests rejected')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    run(parser.parse_args().executable.resolve())
