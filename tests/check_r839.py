"""Check the two R838 deferrals against the original science tasks and the R829 rule."""
import argparse
import json
from pathlib import Path
from urllib.parse import unquote

from check_r833 import ROOT, digest, payload, read, require
from check_r835 import text
from check_r837 import unique_object
from check_r838 import REF, SEAT, TURNS
from check_r838 import verify as verify_r838

JI = ('https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/'
      'e2b3f62213c77bb8c33c5be355f97625ea1b8b61/小学/科学/冀人版/义务教育教科书·科学五年级下册.pdf')
CHECKS = {
    SEAT: {'seat': (20, '第15页'), 'stm-science': (105, '第102页')},
    TURNS: {'stm-science': (13, '第10页'), 'ji': (69, '第64–65页')},
}


def check_sources(sources, seat_url, originals):
    standard = read('standards/r838')['sources']['stm-science']
    expected = {
        'stm-science': (standard['url'], standard['sha256']),
        'seat': (seat_url.removesuffix('#page=9'), 'a9d747716783c89766f4e22da9582865af6c4587f07e442a9481226104a80def'),
        'ji': (JI, 'a16e5868f1404b39a03d4616af738b5d99471ff924f1edf901c0a15f51eba722'),
    }
    require(sources.keys() == expected.keys(), 'Source inventory')
    for key, src in sources.items():
        require(src.keys() == {'url', 'sha256', 'label'} and text(src['label'])
                and (unquote(src['url']), src['sha256']) == expected[key], ('Original', key))
        if originals:
            path = originals / (key + '.pdf')
            require(digest(path) == src['sha256'], ('Original digest', path))
            print(path.name, src['sha256'])


def verify(originals=None):
    # Includes R833 bank hashes, original question content and ownership, textbook links and the grade 5–6 clause.
    verify_r838()
    data = json.loads((ROOT / 'content/standards/r839.json').read_bytes(), object_pairs_hook=unique_object)
    require(data.keys() == {'sources', 'review'}, 'R839 fields')
    previous = read('standards/r838')
    pending = {k for k, row in previous['review'].items() if row['ref'] == '' and row['questions'] == []}
    require(data['review'].keys() == pending == CHECKS.keys(), 'R838 deferrals')
    tasks = payload('science')['tasks']
    check_sources(data['sources'], tasks[SEAT]['book'][2], originals)
    source = read('subjects/science')
    topics = {t['id']: t for t in source['topics'] if t['id'] in pending}
    for key, row in data['review'].items():
        require(row.keys() == {'ref', 'questions', 'reason', 'checks'} and text(row['reason']), key)
        require(row['ref'] == (REF if key == TURNS else '') and row['questions'] == [], ('Task only', key))
        require(tasks[key]['goal'] == topics[key]['goal'], ('Original goal', key))
        stem = 'original-records-grade-6-p44' if key == TURNS else 'pep-science-g1-lower-p4'
        ids = [f'{key}.{stem}-{suffix}' for suffix in ('basic', 'transfer')]
        require([q['id'] for q in tasks[key]['pair']] == ids, ('Original pair', key))
        checks = CHECKS[key]
        require(isinstance(row['checks'], list) and len(row['checks']) == len(checks)
                and {entry[0] for entry in row['checks']} == checks.keys(), ('Checks', key))
        for book, page, label, why in row['checks']:
            pdf, printed = checks[book]
            require(type(page) is int and page == pdf and text(label) and printed in label and text(why),
                    (key, book, page))

    # The task supplies the premise. The two standalone prompts do not.
    gear = topics[TURNS]
    prior = read('standards/r829')['review'][TURNS]
    require(gear['goal'] == '以齿数与每转交接的齿量推算直接啮合齿轮的圈数'
            and '连续啮合且不跳齿时，一个送过多少齿，另一个就接过多少齿' in gear['explanation']
            and '没有跳齿时，两轮通过的齿数相等' in prior['rule']
            and '用一个轮的齿数乘圈数，再除以另一个轮的齿数' in prior['rule'], 'Given rule and deduction')
    pair = {q['id']: q for q in source['questions'] if q['topic'] == TURNS}
    require([q['id'] for q in prior['pair']] == [q['id'] for q in tasks[TURNS]['pair']], 'R829 pair')
    for q in prior['pair']:
        require(q == {k: pair[q['id']][k] for k in ('id', 'prompt', 'options', 'correct', 'feedback')}, q['id'])
    print('R839 科学 2 个原任务、4 道原题，齿轮仅登记任务，0 道题新增直引，座号暂缓')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='Directory containing stm-science.pdf, seat.pdf and ji.pdf')
    verify(parser.parse_args().originals)
