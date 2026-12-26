"""Link the ten R755 reading and textbook pairs to existing graded practice."""
import argparse
import json
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']
# Use only existing direct edges and pairs from a single eligible page.
# V020 and V161 have no neighbouring pair meeting all grade, page and clause checks.
PICKS = {
    ('V149', 'same'): ('science.material-flex-fit-purpose', 12,
        '第一学段 · 印刷第19页 · 物质的结构与性质：常见材料', 'sj-wire-flex', 'q2'),
    ('V201', 'same'): ('science.direction-arrow-source-to-destination', 58,
        '第二学段 · 印刷第10页 · 学段目标：科学思维（1）', 'q1', 'q2'),
    ('V027', 'same'): ('it.distinguish-a-data-file-snapshot-from-a-later-retrieval', 86,
        '第四学段 · 物联网实践与探索 · 内容要求（3） · 印刷第38页', 'it8-l18-p086-basic', 'it8-l18-p086-transfer'),
    ('V027', 'cross'): ('civics.minimal-data-example', 24,
        '第四学段（7–9年级） · 课程内容 · 法治教育 · 学段顺序18（印刷第37页）', 'r383-ci-p24-basic', 'r383-ci-p24-transfer'),
    ('V142', 'same'): ('biology.public-health-counts-denominator', 39,
        '人体生理与健康 · 学业要求（10）（第23页）', 'q1', 'q3'),
    ('V022', 'same'): ('it.senior-trace-a-stable-merge-of-two-ordered-runs', 57,
        '选择性必修模块 1 数据与数据结构 · 内容要求 1.7 · 印刷第18页', 'gd-sd057-basic', 'gd-sd057-transfer'),
    ('V022', 'cross'): ('chemistry.synthesis-tree', 118,
        '选择性必修3 有机化学基础 · 内容要求2.3 有机反应类型与有机合成（第 46 页）', 'luke-organic-r337-p118-basic', 'luke-organic-r337-p118-transfer'),
    ('V030', 'same'): ('chemistry.design-a-chemical-experiment-record-with-linked-sample-identities-raw-readings-and-stated-units', 2,
        '选修系列1 实验化学 · 系列学业要求3（第 54 页）', 'q1', 'q3'),
    ('V046', 'same'): ('geography.transboundary-air-pollution-upwind-evidence-and-coordination', 65,
        '高中选择性必修3 · 资源、环境与国家安全 · 3.7', 'q1', 'q3'),
    ('V047', 'same'): ('geography.resource-environment-policy-instruments-and-evidence-chain', 99,
        '高中选择性必修3 · 资源、环境与国家安全 · 3.8', 'q1', 'q3'),
}


def build():
    rows = read(HERE / 'alternates.json')
    ENGINE['PICKS'].clear()
    ENGINE['PICKS'].update(PICKS)
    bank = ENGINE['load_bank'](rows)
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
            raise SystemExit('Outdated R755 routes')
    else:
        dst.write_bytes(data)
    print('R755 review routes OK')
