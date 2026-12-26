"""Link the seventeen R756 reading and textbook pairs to existing graded practice."""
import argparse
import json
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']
# Use only existing direct edges and pairs from a single eligible page.
PICKS = {
    ('V153', 'same'): ('science.sensory-observation-tool-match', 19,
        '第一学段 · 印刷第9页 · 学段目标：科学思维（1）', 'q1', 'q2'),
    ('V150', 'same'): ('science.magnet-decoy-color-size', 39,
        '第一学段 · 印刷第35页 · 物质的运动与相互作用：隔空吸引', 'q1', 'q2'),
    ('V152', 'cross'): ('chinese.read-and-follow-a-kept-order-in-a-spoken-task', 17,
        '第一学段 · 表达与交流第2项', 'pep1-upper-basic', 'pep1-upper-transfer'),
    ('V152', 'same'): ('science.bib-number-object-record-check', 10,
        '第一学段 · 印刷第11页 · 学段目标：探究实践（3）', 'r699-p10-basic', 'r699-p10-transfer'),
    ('V154', 'cross'): ('chinese.picture-and-words-check', 81,
        '第一学段 · 阅读与鉴赏第2项', 'z-stage-01', 'z-stage-03'),
    ('V155', 'cross'): ('labor.observe-and-handover-plant-or-animal-care', 15,
        '第一学段 · 任务群 4 农业生产劳动 · 内容要求', 'k9-2022-basic', 'q2'),
    ('V155', 'same'): ('science.plant-root-anchorage', 53,
        '第一学段 · 印刷第9–10页 · 学段目标：科学思维', 'dx-roots-branch-soil', 'q4'),
    ('V156', 'same'): ('science.liquid-oil-water-layering', 25,
        '第一学段 · 印刷第29页 · 物质变化：溶解', 'q1', 'q2'),
    ('V158', 'same'): ('science.light-aligned-hole-card-test', 73,
        '第三学段 · 印刷第36页 · 物质的运动与相互作用：用小孔排布实验或针孔成像验证直线光路', 'q1', 'q2'),
    ('V157', 'same'): ('science.lever-support-effort-load-locate', 44,
        '第三学段 · 印刷第43页 · 能的转化与能量守恒：辨认杠杆、滑轮、轮轴和斜面在生活器具中如何改变力的方向、大小或作用距离', 'q1', 'q2'),
    ('V065', 'cross'): ('history.founding-significance-sovereignty-and-world-context', 6,
        '中国现代史 1.1', 'q1', 'q3'),
    ('V065', 'same'): ('politics.ownership-transition-versus-output', 26,
        '必修1 中国特色社会主义 · 内容要求 2.2', 'course-b1-2-2-basic', 'course-b1-2-2-transfer'),
    ('V074', 'same'): ('politics.compare-policy-text-and-local-outcomes', 57,
        '必修1 中国特色社会主义 · 内容要求 2.4', 'course-b1-2-4-basic', 'course-b1-2-4-transfer'),
    ('V079', 'cross'): ('chemistry.beijing-nine-upper-bj-trade', 155,
        '物质的性质与应用 · 2.4 物质性质的广泛应用及化学品的合理使用（印刷第19–20页）', 'beijing-nine-upper-page-guide-p155-basic', 'beijing-nine-upper-page-guide-p155-transfer'),
    ('V036', 'same'): ('geography.orographic-rainfall-proposal-moisture-and-counterfactual', 62,
        '选择性必修1 · 自然地理基础 · 学业要求第1句（第 14 页）', 'q1', 'q3'),
    ('V036', 'cross'): ('science.weather-time-location-record', 5,
        '第一学段 · 印刷第11页 · 学段目标：探究实践（3）', 'r700-p5-basic', 'r700-p5-transfer'),
    ('V039', 'same'): ('geography.strategic-resource-security-access-stability-and-buffer', 23,
        '选择性必修3 · 资源、环境与国家安全 · 学业要求第1句（第 17 页）', 'q1', 'q3'),
    ('V055', 'cross'): ('biology.species-richness-count-and-sampling-effort', 79,
        '学业质量·真实情境 · 生物与环境（第34页）', 'q1', 'q3'),
    ('V055', 'same'): ('geography.junior-climate-trend-baseline-and-spatial-coverage', 90,
        '附录2 · 跨学科活动3（印刷第57页）', 'q1', 'q3'),
    ('V061', 'cross'): ('civics.link-a-safety-rule-to-its-protective-purpose', 68,
        '第四学段（7–9年级） · 课程总目标（4）生命、自我认识与人际沟通（印刷第9页）', 'g7a9-basic', 'g7a9-transfer'),
    ('V061', 'same'): ('geography.china-hazard-warning-route-and-school-safe-response', 115,
        '认识中国 · 中国全貌第10项（印刷第17页）', 'q1', 'q3'),
    ('V078', 'same'): ('politics.read-public-revenue-and-expenditure', 24,
        '选修1 财经与生活 · 内容要求 2.3', 'r711-n2-f29-basic', 'r711-n2-f29-transfer'),
    ('V081', 'same'): ('politics.market-price-and-public-coordination', 24,
        '必修2 经济与社会 · 内容要求 1.3', 'course-b2-1-3-basic', 'course-b2-1-3-transfer'),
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
            raise SystemExit('Outdated R756 routes')
    else:
        dst.write_bytes(data)
    print('R756 review routes OK')
