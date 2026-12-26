"""Rebuild the five same-subject and five cross-subject R751 review pairs."""
import argparse
import json
from pathlib import Path
from runpy import run_path


HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']

# Pin the textbook topic, printed page, shared curriculum clause and question suffixes.
PICKS = {
    ('V132', 'same'): ('biology.ecology-resistance-resilience-separate-metrics', 75,
        '选择性必修2 生物与环境 · 内容要求2.3.1（第 25 页）', 'q1', 'q4'),
    ('V132', 'cross'): ('geography.ecosystem-beneficiaries', 6,
        '高中选择性必修3 · 资源、环境与国家安全 · 3.6', 'r686.basic', 'r686.transfer'),
    ('V031', 'same'): ('chemistry.calculate-equilibrium-conversion-with-an-initial-change-equilibrium-material-balance', 36,
        '选择性必修1 化学反应原理 · 主题2 学业要求1（第 32 页）', 'q1', 'q3'),
    ('V031', 'cross'): ('geography.regional-demand-reuse-and-ecological-flow-plan', 55,
        '高中选修4 · 环境保护 · 4.5', 'q1', 'q3'),
    ('V032', 'same'): ('chemistry.distinguish-single-pass-conversion-and-net-fresh-feed-utilization-in-a-recycle-simulation', 12,
        '选修系列1 实验化学 · 内容建议主题3 化工生产过程模拟实验（第 53 页）', 'q2', 'q3'),
    ('V032', 'cross'): ('geography.basin-allocation-upstream-downstream-seasonal-water-account', 60,
        '高中选择性必修2 · 区域发展 · 2.8', 'q1', 'q3'),
    ('V033', 'same'): ('chemistry.compare-chemical-cell-output-from-voltage-current-and-discharge-duration-under-a-common-load', 39,
        '必修 · 主题3 学业要求6（第 21 页）', 'q1', 'q3'),
    ('V033', 'cross'): ('physics.size-a-storage-energy-window-separately-from-output-power', 114,
        '能量 · 电磁能 · 3.4.5 电功、电功率与额定条件（印刷第24页）', 'q1', 'q3'),
    ('V057', 'same'): ('geography.grain-cropland-sown-area-multiple-cropping-and-yield', 39,
        '高中选择性必修3 · 资源、环境与国家安全 · 3.3', 'q1', 'q3'),
    ('V057', 'cross'): ('biology.ecology-community-membership-versus-habitat-factors', 22,
        '选择性必修2 生物与环境 · 内容要求2.2.1（第 25 页）', 'q1', 'q3'),
}
ENGINE['PICKS'].clear()
ENGINE['PICKS'].update(PICKS)


def build():
    rows = read(HERE / 'pages.json') + read(HERE / 'alternates.json')
    groups = ENGINE['build'](rows, unpaired=())
    ids = [qid for g in groups for side in ('same', 'cross') for qid in g[side]['questions']]
    if len(set(ids)) != 20:
        raise ValueError('Each of the ten review pairs must have two unique questions')
    return groups


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--check', action='store_true')
    args = cli.parse_args()
    dest = HERE / 'routes.json'
    text = json.dumps(build(), ensure_ascii=False, indent=2) + '\n'
    if args.check:
        if text.encode() != dest.read_bytes():
            raise SystemExit('Outdated R751 review table')
    else:
        dest.write_text(text, encoding='utf-8')
    print('R751 review routes OK')
