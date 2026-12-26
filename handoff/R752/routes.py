"""Rebuild two same-subject and one cross-subject R752 review pairs."""
import argparse
import json
from pathlib import Path
from runpy import run_path


HERE = Path(__file__).resolve().parent
ENGINE = run_path(str(HERE.parent / 'R749/routes.py'))
read = ENGINE['read']

# Pin the textbook topic, printed page, shared curriculum clause and question suffixes.
PICKS = {
    ('V051', 'same'): ('geography.global-river-basin-water-anomalies-and-seasonal-disaster-patterns', 102, '高中选修3 · 自然灾害与防治 · 3.6', 'q1', 'q3'),
    ('V056', 'same'): ('geography.coastal-nutrient-input-bloom-hypoxia-and-catchment-control', 77, '高中选修2 · 海洋地理 · 2.8', 'q1', 'q3'),
    ('V056', 'cross'): ('biology.plant-carbon-and-oxygen-systems', 46, '植物的生活 · 4.3.4（第18页）', 'q1', 'q3'),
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
            raise SystemExit('Outdated R752 review table')
    else:
        dest.write_text(text, encoding='utf-8')
    print('R752 review routes OK')
