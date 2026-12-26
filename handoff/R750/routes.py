"""Build R750 one-hop review pairs from the local catalogue, or verify with --check."""
import argparse
import json
from pathlib import Path
from runpy import run_path


HERE = Path(__file__).resolve().parent
# A private instance keeps the R749 selector and its archived choices independent.
ENGINE = run_path(str(HERE.parent / 'R749' / 'routes.py'))
read = ENGINE['read']

# Each choice fixes the neighbour, printed page, joint clause and two question
# suffixes. V166's soil neighbours do not address the irrigation and reuse task.
# For V044 use the chemistry water accounts instead of reusing V166's main pair.
PICKS = {
    ('V041', 'same'): ('geography.typhoon-track-envelope-and-hazard-footprints', 103,
        '高中选修3 · 自然灾害与防治 · 3.3', 'q1', 'q3'),
    ('V041', 'cross'): ('science.interval-rain-depth-after-a-gauge-reset', 10,
        '第二学段 · 印刷第79页 · 地球系统：读取温度、风向、风力及降水量的记录',
        'pep-hubei-g4l-2017-p10-basic', 'pep-hubei-g4l-2017-p10-transfer'),
    ('V042', 'same'): ('geography.debris-flow-catchment-channel-fan-and-blockage', 13,
        '高中选修3 · 自然灾害与防治 · 3.2', 'q1', 'q3'),
    ('V042', 'cross'): ('science.sediment-deposition-current-model', 56,
        '第三学段 · 印刷第79页 · 地球系统：根据冲刷、搬运和沉积等记录描述水怎样改变河岸或地表', 'r708-p56-basic', 'r708-p56-transfer'),
    ('V044', 'same'): ('geography.basin-allocation-upstream-downstream-seasonal-water-account', 60,
        '高中选择性必修2 · 区域发展 · 2.8', 'q1', 'q3'),
    ('V044', 'cross'): ('chemistry.hujiao-nine-upper-folio-66', 66,
        '化学与社会·跨学科实践 · 5.4.1 科学伦理及法律规范（印刷第32页）',
        'hujiao-nine-upper-page-66-basic', 'hujiao-nine-upper-page-66-transfer'),
    ('V048', 'same'): ('geography.coastal-nutrient-input-bloom-hypoxia-and-catchment-control', 77,
        '高中选修2 · 海洋地理 · 2.8', 'q1', 'q3'),
    ('V048', 'cross'): ('chemistry.limit-a-water-quality-summary-to-the-independently-recorded-indicators', 85,
        '化学与社会·跨学科实践 · 5.4.1 科学伦理及法律规范（印刷第32页）', 'pep9u-r224-p85-basic', 'pep9u-r224-p85-transfer'),
    ('V049', 'same'): ('geography.china-winter-regional-smog-process-emissions-weather-and-transport', 43,
        '高中选修4 · 环境保护 · 4.8', 'q2', 'air-p43-transfer'),
    ('V049', 'cross'): ('chemistry.compare-same-month-air-pollutant-records-before-attributing-an-emission-change', 114,
        '学业质量描述 · 第4项 生产生活与社会情境（印刷第38–39页）', 'chem9-p114-basic', 'chem9-p114-transfer'),
    ('V147', 'same'): ('science.material-object-multiple-parts', 35,
        '第一学段 · 印刷第19页 · 物质的结构与性质：常见材料', 'q1', 'q2'),
    ('V147', 'cross'): ('chinese.metal-in-an-old-mirror', 34,
        '第一学段 · 梳理与探究第1项', 'pep2-lower-r344-p34-basic', 'pep2-lower-r344-p34-transfer'),
    ('V148', 'same'): ('science.find-consecutive-suitable-days-in-a-local-weather-record', 14,
        '第一学段 · 学业要求 · 地球系统（印刷第80页）', 'pep-2b-unit-1-review-basic', 'pep-2b-unit-1-review-transfer'),
    ('V148', 'cross'): ('chinese.two-homes-in-one-wind', 57,
        '第一学段 · 阅读与鉴赏第3项', 'pep2-upper-r343-p57-basic', 'pep2-upper-r343-p57-transfer'),
    ('V151', 'same'): ('science.sky-view-safe-day-evening', 59,
        '第一学段 · 印刷第11页 · 学段目标：探究实践（3）', 'dx-daytime-moon-log', 'q4'),
    ('V151', 'cross'): ('chinese.the-moons-changing-coat', 99,
        '第一学段 · 阅读与鉴赏第3项', 'pep2-lower-r344-p99-basic', 'pep2-lower-r344-p99-transfer'),
    ('V166', 'cross'): ('civics.match-water-waste-and-pollution-to-different-actions', 26,
        '第一学段（1–2年级） · 课程内容 · 道德教育 · 学段顺序15（印刷第19页）', 'r99-basic', 'r99-transfer'),
    ('V170', 'cross'): ('civics.read-a-water-area-signage-map-by-its-provided-labels', 84,
        '第二学段（3–4年级） · 课程内容 · 生命安全与健康教育 · 学段顺序16（印刷第24页）', 'r257-p84-basic', 'r257-p84-transfer'),
    ('V175', 'same'): ('science.waterbody-by-observed-location-and-flow', 61,
        '第二学段 · 印刷第79页 · 地球系统：用海陆和地下的相对位置区分多种水体', 'z-2025-01', 'z-2025-02'),
    ('V176', 'cross'): ('civics.global-classroom-clean-loop', 33,
        '第三学段（5–6年级） · 学段目标 · 责任意识 · 学段顺序26（印刷第16页）', 'six-people-p33-basic', 'six-people-p33-transfer'),
    ('V177', 'same'): ('science.space-observation-surface-orbit-method', 57,
        '第三学段 · 印刷第74页 · 宇宙中的地球：从轨道图像、地面或采样资料区分观测和探测', 'hubei6l-p57-basic', 'q4'),
    ('V177', 'cross'): ('chinese.match-each-revised-explanation-to-the-new-observation-that-changed-it', 38,
        '第三学段 · 思辨性阅读与表达第3项', 'pep6-upper-p038-basic', 'pep6-upper-p038-transfer'),
    ('V178', 'same'): ('science.reusable-package-label-evidence', 40,
        '第一学段 · 印刷第84页 · 人类活动与环境：从身边的纸或包装举例', 'r699-p40-basic', 'r699-p40-transfer'),
    ('V178', 'cross'): ('civics.handle-waste-away-from-a-bin', 55,
        '第一学段（1–2年级） · 学段目标 · 道德修养 · 学段顺序09（印刷第12页）', 'q1', 'q2'),
}
ENGINE['PICKS'].clear()
ENGINE['PICKS'].update(PICKS)


# Several routes share question IDs with five-four editions.
# Select the intended volume explicitly. The other two records use older
# location spellings, normalised only while checking their page references.
REFERENCES = {
    ('V048', 'cross'):
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8c419b19-b3a9-4dbf-a8b4-546b7d337528.t/zh-CN/1787023121026/transcode/image/92.jpg',
    ('V049', 'cross'):
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1998204c-f017-4f49-9000-0ba0b93d2a4d.t/zh-CN/1772437569761/transcode/image/119.jpg',
    ('V148', 'same'):
        'https://jks-ai.bdfz.net/pdf/3908f76e-f017-4002-b675-3007005d3b9a#page=19',
    ('V148', 'cross'):
        'https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/2ce8f153-7bff-4c97-b6db-9aac414fea19.t/zh-CN/1787022982823/transcode/image/62.jpg',
    ('V166', 'cross'):
        'https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9d7e48c5-1d0c-4bad-99b6-d30f6f6d5d07.t/zh-CN/1772437269831/transcode/image/31.jpg',
    ('V176', 'cross'):
        'https://jks-ai.bdfz.net/pdf/4c7f4f5d-ff5a-47db-98be-92d38009172a#page=36',
    ('V178', 'cross'):
        'https://jks-ai.bdfz.net/pdf/bdc00134-465d-454b-a541-dcd0cec4d86e#page=60',
}


def select(row, side, topics, *bank):
    key = row['id'], side
    if key not in REFERENCES:
        return ENGINE['select'](row, side, topics, *bank)
    peer = PICKS[key][0]
    topic = topics[peer]
    ids = {f'{peer}.{suffix}' for suffix in PICKS[key][-2:]}
    editions = [e for e in topic['editions'] if e['reference'] == REFERENCES[key]
                and ids <= set(e.get('diagnostic_questions', []))]
    # The detailed and short filters on the same book page can use the same pair.
    if key not in {('V148', 'same'), ('V176', 'cross')}:
        pinned = dict(topic, editions=editions)
        return ENGINE['select'](row, side, {**topics, peer: pinned}, *bank)
    book, = editions
    location = book['location']
    if key == ('V148', 'same'):
        location = location.removeprefix('教材')
    if key == ('V176', 'cross'):
        # The catalogue's platform image number also matches the PDF fragment.
        location = location.replace('（国家平台第36图）', '（国家平台图36）', 1)
    pinned = dict(topic, editions=[dict(book, location=location)])
    result = ENGINE['select'](row, side, {**topics, peer: pinned}, *bank)
    result['location'] = book['location']
    return result


def build(rows):
    expected = {code for code, _ in PICKS}
    if len(rows) != len(expected) or {r['id'] for r in rows} != expected:
        raise ValueError('Unexpected R750 groups')
    bank = ENGINE['load_bank'](rows)
    result = []
    used = {qid for r in rows for qid in r['questions']}
    if len(used) != 2 * len(rows):
        raise ValueError('Repeated or missing R750 main question')
    for row in rows:
        topic = bank[0][row['topic']]
        if (topic['grade'], topic['subject']) != (row['topic_grade'], row['subject']):
            raise ValueError(f"Incorrect topic grade or subject for {row['id']}")
        route = dict(id=row['id'], topic=row['topic'], questions=row['questions'],
                     review_grade=max(row['grade'], row['topic_grade']))
        for side in ('same', 'cross'):
            peer = route[side] = select(row, side, *bank)
            if peer:
                if not used.isdisjoint(peer['questions']):
                    raise ValueError(f"Reused {side} question for {row['id']}")
                used.update(peer['questions'])
        result.append(route)
    return result


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--output', type=Path, default=HERE / 'routes.json')
    cli.add_argument('--check', action='store_true', help='compare without writing')
    args = cli.parse_args()
    routes = build(read(HERE / 'alternates.json'))
    data = (json.dumps(routes, ensure_ascii=False, indent=2) + '\n').encode()
    if args.check:
        if args.output.read_bytes() != data:
            raise SystemExit(f'Route mismatch in {args.output}')
    else:
        args.output.write_bytes(data)
    same, cross = (sum(bool(r[k]) for r in routes) for k in ('same', 'cross'))
    print(f'{len(routes)} groups, {same} same-subject, {cross} cross-subject')


if __name__ == '__main__':
    main()
