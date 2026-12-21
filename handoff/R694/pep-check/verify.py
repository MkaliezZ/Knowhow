"""Check the independent PEP lesson guide against local Knowhow data."""
from pathlib import Path
import csv, json, re
HERE = Path(__file__).resolve().parent
ROOT = next(p for p in HERE.parents if (p / 'content/standards/english.json').is_file())
def load(path):
    return json.loads(path.read_bytes())
def practice(name):
    path = f'english-six-lower-{name}.json'
    return load(HERE / path if (HERE / path).exists() else ROOT / 'content/practice' / path)
def csv_rows(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))
old = csv_rows(ROOT / 'handoff/R689/pep-check/checklist.csv')
notes = load(HERE / 'review.json')
table = csv_rows(HERE / 'teacher.csv')
cards = practice('activities')
transfer = practice('transfer')
sources = load(HERE / 'sources.json')
dropped = load(HERE / 'excluded.json')
standards = {r['section']: r for r in load(ROOT / 'content/standards/english.json')['en-comp-2025']}
assert sources['approval'] == 2024 and sources['existing_topics'] == 14 and sources['new_topics'] == 0
assert sources['pending_topics'] == len(notes) == len({n['topic'] for n in notes}) == 20
assert [p['printed'] for p in sources['samples']] == [None] * 4 + list(range(2, 8))
assert len(dropped['candidates']) == 3
assert dropped['target_image']['sha256'] == sources['samples'][2]['sha256']
for pic in [*sources['samples'], *(pic for item in dropped['candidates'] for pic in item['images'])]:
    assert re.fullmatch('[a-f0-9]{64}', pic['sha256']) and pic['reference'].startswith('https://')
wanted = set()
for i, (row, note, teach, card, tx) in enumerate(zip(old, notes, table, cards, transfer, strict=True), 1):
    assert f'EN6B-{i:02d}' == row['活动'] == note['id'] == teach['活动']
    key = row['知识点编号']
    assert key == note['topic'] == card['topic'] == tx['topic']
    assert note['topic_grade'] == int(row['主年级']) == int(teach['主年级'])
    assert note['activity_grade'] == int(teach['选练年级']) == 6
    assert note['book_printed'] is None and note['pending_reason'] == teach['教材原页未通过原因']
    assert note['teacher'] == teach['教学提示'] and all(card.values()) and all(tx.values())
    assert note['section'] == teach['课堂活动课标参考']
    st = standards[note['section']]
    assert st['printed_pages'][0] == note['standard_printed'] == int(teach['课标印刷页'])
    assert note['standard_reference'] == teach['课标原文'] == sources['standard']['reference'] + '#page=' + str(note['standard_printed'] + 3)
    assert (key in st['topics']) == note['topic_in_section'] == (i != 15)
    assert note['same']['subject'] == '英语' and note['cross']['subject'] == teach['跨科'] != '英语'
    assert note['cross']['id'] == tx['peer']
    for branch in ('same', 'cross'):
        p = note[branch]
        assert p['title'] == teach['同科知识点' if branch == 'same' else '跨科知识点']
        assert max(p['topic_grade'], p['exercise_grade']) <= min(6, note['topic_grade'])
        assert {p['id'], key} == {p['prerequisite'], p['unlocks']}
        assert len(set(p['practice_ids'])) == 2
        wanted.add((p['prerequisite'], p['unlocks'], p['reason']))
assert len(wanted) == 40
for path in [ROOT / 'content/curriculum.json', *sorted((ROOT / 'content/subjects').glob('*.json'))]:
    doc = load(path)
    if isinstance(doc, dict):
        for edge in doc.get('links',[]):
            wanted.discard((edge['prerequisite'], edge['unlocks'], edge['reason']))
assert not wanted, wanted
print('PEP 6B: 20 independent activity pairs, 40 verified links, 20 pending textbook checks.')
