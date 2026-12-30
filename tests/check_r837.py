"""Check R837's five science decisions directly against the earlier content and original pairs."""
import argparse
import json
from pathlib import Path

from check_r833 import (
    ROOT,
    bank,
    check_book,
    check_question,
    digest,
    payload,
    read,
    require,
)
from check_r835 import check_stage, text

GRADES = {
    'science.locate-and-check-a-seat-by-row-and-number': 1,
    'science.inhaled-exhaled-gas-evidence': 3,
    'science.gear-drive-speed-count-mesh': 6,
    'science.gear-mesh-direction-sequence': 6,
    'science.mars-environment-and-settlement-plan': 6,
}
TRANSFER = {
    'science.inhaled-exhaled-gas-evidence': ('z-pep-3a-gas-02', 243, 113),
    'science.mars-environment-and-settlement-plan': ('z-pep-6b-mars-03', 247, 114),
}


def unique_object(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), 'Duplicate R837 key')
    return result


def verify(originals=None):
    review = json.loads((ROOT / 'content/standards/r837.json').read_bytes(), object_pairs_hook=unique_object)
    previous = read('standards/r836')
    require(isinstance(review, dict) and review.keys() == previous['_pending'].keys() == GRADES.keys(),
            'R836 pending science tasks')
    sources = read('standards/r824')['_sources']
    source = sources['stm-science']
    require(previous['_sources']['stm-science'] == source, 'R836 source')
    if originals:
        for name in ('stm-science', 'science-2017', 'science-2022'):
            path = originals / (name + '.pdf')
            require(digest(path) == sources[name]['sha256'], ('Original digest', path))
            print(path.name, sources[name]['sha256'])

    science = payload('science')
    topics, questions = bank('science', read('curriculum'))
    standards = read('standards/science')['moe-science-2025']
    pages = read('textbooks/standard-pages')['moe-science-2025']
    require((pages['url'], pages['sha256']) == (source['url'], source['sha256']), 'Science edition')
    seen = set()
    for key, grade in GRADES.items():
        item = review[key]
        require(isinstance(item, dict) and item.keys() == {'ref', 'question', 'reason'}
                and all(isinstance(v, str) for v in item.values()) and text(item['reason']), key)
        task, topic = science['tasks'][key], topics[key]
        require(task['grade'] == topic['grade'] == grade and task['band'] == topic['band'] == '小学'
                and not task['refs'] and task['status'] == '未见直接登记' and len(task['pair']) == 2, key)
        check_book(topic, task, [q['id'] for q in task['pair']])
        # Only the two original R833 questions qualify, even when R835 reuses this task.
        for i, q in enumerate(task['pair']):
            check_question(questions[q['id']], q, key, i, set())
            seen.add(q['id'])
        if key not in TRANSFER:
            require(item['ref'] == item['question'] == '', ('Held task', key))
            continue

        suffix, index, printed = TRANSFER[key]
        ref = f'science/moe-science-2025/{index}'
        require(item['ref'] == ref and item['question'] == task['pair'][1]['id'] == key + '.' + suffix, key)
        clause = standards[index]
        section = clause['section']
        check_stage(ref, section, grade)
        require(clause['printed_pages'] == pages['sections'][section] == [printed]
                and f'印刷第{printed}页' in section, ref)
        url = source['url'] + f'#page={printed + 3}'
        require(science['standards'][ref][:3] == [section, url, clause['outcome']], ref)
        # R836 reused 243. Clause 247 already existed in R833 without an R836 addition.
        require((ref in previous['entries']) == (index == 243), ('R836 clause', ref))
        if ref in previous['entries']:
            row = previous['entries'][ref]
            require(row['source'] == 'stm-science' and row['stage'] == (grade + 1) // 2
                    and (row['section'], row['outcome']) == (section, clause['outcome'])
                    and (row['printed_pages'], row['pdf_pages']) == (str(printed), str(printed + 3)), ref)

    require(len(seen) == 10, 'Original R833 questions')
    for row in previous['entries'].values():
        require(GRADES.keys().isdisjoint(row['topics']) and seen.isdisjoint(row['questions']), row['section'])
    print('R837 科学 5 个原任务、10 道原题，2 道迁移题直接登记，3 个任务暂缓')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='Directory containing the three PDFs named by R824 source ID')
    verify(parser.parse_args().originals)
