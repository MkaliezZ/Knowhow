"""Link the thirty-one R757 reading and textbook pairs to existing graded practice."""
import argparse
import json
from pathlib import Path
from runpy import run_path

HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']
# Use only existing direct edges and pairs from a single eligible page.
PICKS = {
    ('V163', 'same'): ('science.sketch-location-assembly-annotation', 94,
        '第二学段 · 印刷第10页 · 学段目标：科学思维（2）', 'q1', 'q2'),
    ('V167', 'cross'): ('civics.tell-prevention-apart-from-later-sorting', 106,
        '第二学段（3–4年级） · 课程内容 · 道德教育 · 学段顺序10（印刷第23页）', 'pep-54-four-lower-environment-and-homeland-p106-basic', 'pep-54-four-lower-environment-and-homeland-p106-transfer'),
    ('V167', 'same'): ('science.paper-fiber-water-reform', 14,
        '第一学段 · 印刷第84页 · 人类活动与环境：从身边的纸或包装举例', 'r750-p14-basic', 'r750-p14-transfer'),
    ('V168', 'cross'): ('civics.trace-the-resource-and-work-behind-a-small-discard', 81,
        '第二学段（3–4年级） · 课程内容 · 道德教育 · 学段顺序02（印刷第22页）', 'four-upper-r316-p81-basic', 'four-upper-r316-p81-transfer'),
    ('V168', 'same'): ('science.building-materials-natural-and-manufactured', 85,
        '第二学段 · 学业要求 · 技术、工程与社会（印刷第93页）', 'z-pep-3a-build-01', 'z-pep-3a-build-03'),
    ('V169', 'cross'): ('chinese.distinguish-observation-and-conjecture-in-notes', 66,
        '第二学段 · 思辨性阅读与表达第1项', 'pep3-lower-basic', 'pep3-lower-transfer'),
    ('V169', 'same'): ('science.solid-liquid-gas-shape-volume', 34,
        '第二学段 · 印刷第29页 · 物质的变化与化学反应：比较固体、液体和气体的形状与体积', 'r698-p34-basic', 'r698-p34-transfer'),
    ('V159', 'cross'): ('civics.distinguish-a-school-proposal-s-initial-reply-from-completion-and-follow-up', 60,
        '第二学段（3–4年级） · 学段目标 · 责任意识 · 学段顺序21（印刷第15页）', 'r255-p60-basic', 'r255-p60-transfer'),
    ('V159', 'same'): ('science.plan-one-small-science-task-with-a-teacher', 8,
        '第一学段 · 印刷第11页 · 学段目标：探究实践（5）', 'dx-plan-and-check', 'z-stage-goal-02'),
    ('V162', 'cross'): ('chinese.wall-contact-fork', 37,
        '第二学段 · 思辨性阅读与表达第1项', 'pep4-upper-r346-p37-basic', 'pep4-upper-r346-p37-transfer'),
    ('V162', 'same'): ('science.habitat-shelter-resource-map', 36,
        '第二学段 · 印刷第49页 · 生命系统的构成层次：从遮蔽和植物分布的资料说明部分动物把植物附近当作庇护场所', 'q1', 'q2'),
    ('V165', 'same'): ('science.insulation-sound-box-controlled', 53,
        '第二学段 · 印刷第12页 · 学段目标：探究实践（1）', 'r701-p53-basic', 'r701-p53-transfer'),
    ('V172', 'same'): ('science.air-occupies-space-model', 21,
        '第二学段 · 印刷第8页 · 学段目标：科学观念（3）', 'q1', 'q2'),
    ('V173', 'same'): ('science.compare-designs-two-criteria', 101,
        '第三学段 · 印刷第8页 · 学段目标：科学观念（4）', 'q1', 'q2'),
    ('V174', 'cross'): ('chinese.separate-a-characters-planned-action-from-their-verification-step', 79,
        '第三学段 · 表达与交流第4项', 'pep6u-r201-p79-basic', 'pep6u-r201-p79-transfer'),
    ('V174', 'same'): ('science.space-history-mission-tools-and-human-health', 45,
        '第三学段 · 印刷第74页 · 宇宙中的地球：区分卫星观测与载人任务', 'hubei6l-p45-basic', 'z-2025-02'),
    ('V135', 'same'): ('biology.conservation-recovery-evidence-across-generations', 91,
        '学业质量·真实情境 · 生物与环境（第34页）', 'q1', 'q3'),
    ('V045', 'cross'): ('civics.read-school-evacuation-map-for-an-assigned-route', 40,
        '第三学段（5–6年级） · 课程总目标（4）生命、自我认识与人际沟通（印刷第9页）', 'q1', 'q2'),
    ('V045', 'same'): ('geography.china-hazard-warning-route-and-school-safe-response', 115,
        '认识中国 · 中国全貌第10项（印刷第17页）', 'q1', 'q3'),
    ('V014', 'same'): ('it.senior-decode-binary-fields-with-a-shared-format', 15,
        '必修模块 1 数据与计算 · 内容要求 1.1 · 印刷第12页', 'r712-b10-f22-basic', 'r712-b10-f22-transfer'),
    ('V015', 'same'): ('it.senior-check-mobile-privacy-across-permission-storage-and-export', 126,
        '选修模块 2 移动应用设计 · 内容要求 2.8 · 印刷第35页', 'r712-b4-f133-basic', 'r712-b4-f133-transfer'),
    ('V124', 'same'): ('biology.biotech-health-data-purpose-limits-and-identification-risk', 86,
        '地方选修 · 学业发展基础 · 2 生物信息学与人类基因组', 'q1', 'q4'),
    ('V124', 'cross'): ('chinese.preserve-time-bounds-and-record-coverage-in-exposition', 111,
        '第四学段 · 表达与交流第3项', 'pep8-upper-unit5-p111-basic', 'pep8-upper-unit5-p111-transfer'),
    ('V125', 'cross'): ('civics.separate-availability-and-actual-use-of-a-community-service', 69,
        '第四学段（7–9年级） · 课程内容 · 法治教育 · 学段顺序09（印刷第36页）', 'pep8u-p69-basic', 'pep8u-p69-transfer'),
    ('V013', 'same'): ('it.senior-bind-a-mobile-interface-event-to-the-right-state-change', 103,
        '选修模块 2 移动应用设计 · 内容要求 2.3 · 印刷第34–35页', 'r690.basic', 'r690.transfer'),
    ('V016', 'same'): ('it.senior-preserve-message-meaning-across-mobile-output-modes', 103,
        '选修模块 2 移动应用设计 · 内容要求 2.5 · 印刷第35页', 'r690.basic', 'r690.transfer'),
    ('V024', 'same'): ('it.senior-preserve-old-state-in-two-term-recurrence', 112,
        '选修模块 1 算法初步 · 内容要求 1.3 · 印刷第33页', 'q1', 'gd-sd112-transfer'),
    ('V025', 'same'): ('it.senior-formalize-feasibility-and-objective', 89,
        '选修模块 1 算法初步 · 内容要求 1.1 · 印刷第33页', 'q1', 'q2'),
    ('V034', 'cross'): ('chinese.citation-context-boundary', 71,
        '学业质量水平二 · 思维发展与提升', 'q1', 'q2'),
    ('V034', 'same'): ('history.historical-research-question-and-literature-gap-plan', 203,
        '史学入门 1.7', 'q1', 'q3'),
    ('V035', 'cross'): ('civics.private-info', 23,
        '第三学段（5–6年级） · 课程内容 · 法治教育 · 学段顺序17（印刷第30页）', 'q1', 'q2'),
    ('V040', 'same'): ('geography.marine-mineral-stock-types-accessible-yield-and-ecosystem-cost', 57,
        '高中选修2 · 海洋地理 · 2.5', 'q2', 'q3'),
    ('V040', 'cross'): ('physics.separate-using-an-echo-to-infer-an-object-from-using-sound-to-transfer-energy', 48,
        '运动和相互作用 · 声和光 · 2.3.2 声音特性、利用与降噪（印刷第17页）', 'q1', 'q3'),
    ('V130', 'same'): ('biology.vaccine-memory-and-immunization-program', 48,
        '人体生理与健康 · 6.1.4（第22页）', 'q1', 'q3'),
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
    review = [q for r in paths for side in ('same', 'cross') if r[side]
              for q in r[side]['questions']]
    if len(set(review)) != 2 * len(PICKS) or set(review) & {q for r in rows for q in r['questions']}:
        raise ValueError('Missing or repeated review pair')
    return paths


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    dst = HERE / 'routes.json'
    data = (json.dumps(build(), ensure_ascii=False, indent=2) + '\n').encode()
    if parser.parse_args().check:
        if data != dst.read_bytes():
            raise SystemExit('Outdated R757 routes')
    else:
        dst.write_bytes(data)
    print('R757 review routes OK')
