"""Rebuild six same-subject and five cross-subject R753 review pairs."""
import argparse
import json
from pathlib import Path
from runpy import run_path


HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']

# Pin the textbook topic, printed page, shared curriculum clause and question suffixes.
PICKS = {
    ('V037', 'same'): ('geography.night-sky-chart-time-place-and-facing', 14, '高中选修1 · 天文学基础 · 1.1', 'q1', 'q3'),
    ('V037', 'cross'): ('science.read-planisphere-date-time-and-facing-direction', 42, '第三学段 · 印刷第73页 · 宇宙中的地球：在星图上认出星群图案、图上方位及北极星方向', 'hubei6l-p42-basic', 'hubei6l-p42-transfer'),
    ('V050', 'same'): ('geography.gnss-signal-flight-time-pseudorange-and-receiver-clock', 48, '高中选修8 · 地理信息技术应用 · 8.9', 'q1', 'q3'),
    ('V050', 'cross'): ('physics.infer-electromagnetic-wave-transfer-from-emitter-receiver-controls-without-a-material-link', 78, '必修3 · 3.3.4 电磁波的实验证据及电磁场（印刷第19页）', 'q1', 'q3'),
    ('V058', 'same'): ('geography.latitudinal-zonation-heat-gradient-and-matched-transects', 87, '高中选择性必修1 · 自然地理基础 · 1.9', 'q1', 'q3'),
    ('V058', 'cross'): ('biology.ecology-quadrat-random-placement-boundary-and-strata', 5, '课程目标 · 科学探究（第 7 页）', 'q1', 'q3'),
    ('V059', 'same'): ('geography.field-profile-chainage-elevation-and-vertical-exaggeration', 51, '高中选修9 · 地理野外实习 · 9.4', 'ung-profile-stations-basic', 'ung-profile-stations-transfer'),
    ('V059', 'cross'): ('physics.pick-a-length-measuring-tool-by-checking-range-resolution-and-surface-shape', 12, '运动和相互作用 · 机械运动和力 · 2.2.1 测量、估测长度和时间（印刷第15页）', 'q1', 'q3'),
    ('V060', 'same'): ('geography.select-viewing-distance-and-angle-for-landform-evidence', 35, '高中必修 · 地理1 · 1.4', 'tourism-35-basic', 'tourism-35-transfer'),
    ('V060', 'cross'): ('science.look-from-other-side-hidden-part', 8, '第一学段 · 印刷第9–10页 · 学段目标：科学思维', 'r699-p8-basic', 'r699-p8-transfer'),
    ('V205', 'same'): ('science.weather-time-location-record', 5, '第一学段 · 印刷第11页 · 学段目标：探究实践（3）', 'r700-p5-basic', 'r700-p5-transfer'),
}
ENGINE['PICKS'].clear()
ENGINE['PICKS'].update(PICKS)


def build():
    rows = read(HERE / 'alternates.json')
    groups = ENGINE['build'](rows, unpaired=())
    return groups


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--check', action='store_true')
    args = cli.parse_args()
    dest = HERE / 'routes.json'
    text = json.dumps(build(), ensure_ascii=False, indent=2) + '\n'
    if args.check:
        if text.encode() != dest.read_bytes():
            raise SystemExit('Outdated R753 review table')
    else:
        dest.write_text(text, encoding='utf-8')
    print('R753 review routes OK')
