"""Link the five R754 textbook pairs to existing graded practice."""
import argparse
import json
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']
PICKS = {
    ('V137', 'same'): ('biology.inheritance-homologous-chromosomes-versus-sister-chromatids', 20,
        '必修2 遗传与进化 · 内容要求3.2.1（第 17 页）', 'q1', 'q3'),
    ('V138', 'cross'): ('chinese.frugal-boundary', 156,
        '第四学段 · 表达与交流第6项', 'pep9-upper-r339-p156-basic', 'pep9-upper-r339-p156-transfer'),
    ('V139', 'same'): ('biology.inheritance-fertilization-restores-chromosome-sets', 27,
        '必修2 遗传与进化 · 内容要求3.2.2（第 17 页）', 'q1', 'q3'),
    ('V139', 'cross'): ('geography.hunan-s3-chart-branches', 111,
        '高中选修4 · 环境保护 · 4.12', 'hunan-s3-p111-basic', 'hunan-s3-p111-transfer'),
    ('V021', 'same'): ('it.senior-formalize-feasibility-and-objective', 89,
        '选修模块 1 算法初步 · 内容要求 1.1 · 印刷第33页', 'q1', 'q2'),
    ('V026', 'same'): ('it.senior-prune-a-search-using-bst-order', 119,
        '选修模块 1 算法初步 · 内容要求 1.4 · 印刷第33页', 'q1', 'q2'),
    ('V028', 'same'): ('it.trace-an-online-service-from-request-to-result', 110,
        '第二学段 · 在线学习与生活 · 内容要求（1） · 印刷第20页', 'q1', 'q2'),
}
# Keep the same review books as the earlier worksheets. Their main pairs used
# different publications, so only the adjacent topic and its own questions carry over.
PINNED = {}
for batch, code in [('R748', 'V179'), ('R750', 'V178')]:
    prior, = [r for r in read(HERE.parent / batch / 'routes.json') if r['id'] == code]
    for side in ('same', 'cross'):
        pick = prior[side]
        peer = pick['topic']
        suffixes = [qid.removeprefix(peer + '.') for qid in pick['questions']]
        PICKS[code, side] = (peer, pick['printed'], pick['section'], *suffixes)
        PINNED[peer] = pick['reference']


def build():
    rows = read(HERE / 'pages.json') + read(HERE / 'alternates.json')
    ENGINE['PICKS'].clear()
    ENGINE['PICKS'].update(PICKS)
    bank = ENGINE['load_bank'](rows)
    for key, url in PINNED.items():
        topic = bank[0][key]
        topic['editions'] = [b for b in topic['editions'] if b['reference'] == url]
    paths = []
    for row in rows:
        paths.append(dict(id=row['id'], topic=row['topic'], questions=row['questions'],
                          review_grade=max(row['grade'], row['topic_grade']),
                          same=ENGINE['select'](row, 'same', *bank),
                          cross=ENGINE['select'](row, 'cross', *bank)))
    return paths


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    dst = HERE / 'routes.json'
    data = (json.dumps(build(), ensure_ascii=False, indent=2) + '\n').encode()
    if parser.parse_args().check:
        if data != dst.read_bytes():
            raise SystemExit('Outdated R754 routes')
    else:
        dst.write_bytes(data)
    print('R754 review routes OK')
