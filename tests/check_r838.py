"""Audit the three remaining science tasks without loading a release or a builder."""
import argparse
import json
from pathlib import Path
from urllib.parse import unquote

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
from check_r835 import STAGES, text
from check_r837 import GRADES, TRANSFER, unique_object

SEAT = 'science.locate-and-check-a-seat-by-row-and-number'
TURNS = 'science.gear-drive-speed-count-mesh'
DIRECTION = 'science.gear-mesh-direction-sequence'
REF = 'r838/stm-science/1'
YUE = ('https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/'
       'e2b3f62213c77bb8c33c5be355f97625ea1b8b61/小学/科学/粤教粤科版/义务教育教科书·科学六年级上册.pdf')
# Printed page numbers and the corresponding PDF offsets for these editions.
CHECKS = {
    SEAT: {'stm-science': 42, 'directory': 8},
    TURNS: {'stm-science': 106, 'yue-old': 29},
    DIRECTION: {'yue-old': 30, 'directions': 39, 'science-2017': 57, 'science-2022': 115},
}
OFFSETS = {'stm-science': 3, 'directory': 3, 'yue-old': 5, 'directions': 7, 'science-2017': 3, 'science-2022': 7}

# The R837 baseline keeps the original six subject banks independent of all later registrations.
BANKS = {
    'biology': '4192c3756524acf2a2b1f17b80155c1ed37673ff29c6a08a542d62640f4b69b8',
    'chemistry': 'd9047cd3e54ea95b42df1d2d4ec2ad2ca833427096207d29a17f4045f05b254e',
    'english': '1aa1287c080d3c8f11af599d7ff6e1fde3cae5551f20b37371849cd66f94b555',
    'math': '69096425431ac88b4fe998c455e032caae8421ce6d24f7ccaea72dfc3d3b2c84',
    'physics': 'd7371d7f30a5af548f473cd383f74bec7a6b128c0f8f4e000c88afee0ea6ac48',
    'science': '662c98f4e9a6629e054984b8e2acc223973a265da46d853d587394c40eab3bf1',
}


def check_sources(sources, tasks, originals):
    history = read('standards/r824')['_sources']
    expected = {key: history[key] for key in ('stm-science', 'science-2017', 'science-2022')}
    expected['directory'] = read('standards/r830')['_sources']['labs']
    expected['yue-old'] = {'url': YUE, 'sha256': '8c8c1b29a05a4aaed008788cceb6aceffcede2cafeff55e11d72809595772627'}
    expected['directions'] = {
        'url': tasks[DIRECTION]['book'][2].removesuffix('#page=46'),
        'sha256': 'c81f747c0b71491cb6311dac63ad7d20aeb82cc5d7b12cdd15c04a8386e989cf',
    }
    require(sources.keys() == expected.keys(), 'Source inventory')
    for key, src in sources.items():
        require(key in expected and src.keys() == {'url', 'label', 'sha256'} and text(src['label']), key)
        require(unquote(src['url']) == unquote(expected[key]['url']) and src['sha256'] == expected[key]['sha256'],
                ('Original source', key))
        if originals:
            path = originals / (key + '.pdf')
            require(digest(path) == src['sha256'], ('Original digest', path))
            print(path.name, src['sha256'])


def verify(originals=None):
    data = json.loads((ROOT / 'content/standards/r838.json').read_bytes(), object_pairs_hook=unique_object)
    require(data.keys() == {'sources', 'clause', 'review'}, 'R838 fields')
    sources, clause, review = data['sources'], data['clause'], data['review']
    pending = {k for k, row in read('standards/r837').items() if row['ref'] == row['question'] == ''}
    require(review.keys() == pending == GRADES.keys() - TRANSFER.keys() == {SEAT, TURNS, DIRECTION}, 'Scope')
    for name, sha in BANKS.items():
        require(digest(ROOT / f'handoff/R833/study/{name}.js') == sha, ('Changed subject', name))
    tasks = payload('science')['tasks']
    topics, questions = bank('science', read('curriculum'))
    check_sources(sources, tasks, originals)
    require(clause.keys() == {'ref', 'section', 'outcome', 'source', 'printed', 'page'}
            and (clause['ref'], clause['source'], clause['printed'], clause['page']) == (REF, 'stm-science', 115, 118)
            and '演绎推理' in clause['section'] and '印刷第115页' in clause['section']
            and text(clause['outcome']), 'Grade 5–6 clause')
    require(STAGES[clause['section'].split(' · ', 1)[0]] == (5, 6), 'Grade 5–6 alignment')

    seen = set()
    for key, row in review.items():
        direction = key == DIRECTION
        fields = {'ref', 'questions', 'reason', 'checks'}
        require(row.keys() == (fields | {'book'} if direction else fields) and text(row['reason']), key)
        require(row['ref'] == (REF if direction else '') and row['questions'] == [], ('Task only', key))
        task, topic = tasks[key], topics[key]
        require(task['grade'] == topic['grade'] == GRADES[key] and len(task['pair']) == 2 and not task['refs'], key)
        check_book(topic, task, [q['id'] for q in task['pair']])
        for i, q in enumerate(task['pair']):
            check_question(questions[q['id']], q, key, i, set())
            seen.add(q['id'])
        evidence = CHECKS[key]
        require(isinstance(row['checks'], list) and len(row['checks']) == len(evidence)
                and {entry[0] for entry in row['checks']} == evidence.keys(), ('Evidence', key))
        for source, page, label, why in row['checks']:
            printed = evidence[source]
            require(type(page) is int and page == printed + OFFSETS[source] and text(label)
                    and f'第{printed}页' in label and text(why), (key, source, page))
        if direction:
            require(task['goal'] == topic['goal']
                    and '转向相反' in task['goal'] and '预测增加中间轮后的输出方向' in task['goal'],
                    'The original goal must supply the rule and ask for its application')
            source, page, label, location = row['book']
            require(source == 'yue-old' and type(page) is int and page == 34 and '六年级上册' in label
                    and '2017课标' in label and '印刷第29–30页' in location, ('Revised textbook', key))
    require(len(seen) == 6, 'Original R833 questions')
    print('R838 科学 3 个原任务、6 道原题，1 项仅登记任务，0 道题新增直引，2 项暂缓')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='Directory containing the PDFs named by R838 source ID')
    verify(parser.parse_args().originals)
