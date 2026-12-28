"""Select existing questions for a curriculum self-check, without editing book registrations."""
import json
from pathlib import Path
from runpy import run_path


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STANDARD = 'moe-science-2025'
SUPPLEMENT = 'Knowhow 义教科学课标补充'


def read(path):
    return json.loads(path.read_bytes())


def selections():
    """Return the ordered teacher index and the 62 questions needed by both worksheets."""
    rows = read(HERE / 'science.json')
    if [r['id'] for r in rows] != [f'V{n}' for n in range(147, 178)]:
        raise ValueError('Expected the 31 science registrations V147–V177 in order')
    catalog = read(ROOT / 'content/subjects/science.json')
    archive = run_path(str(ROOT / 'tests/r761_placements.py'))
    before_r792 = archive['before_r792']
    standards = read(ROOT / 'content/standards/science.json')[STANDARD]
    topics = {t['id']: t for t in catalog['topics']}
    questions = archive['before_r792_bank']({q['id']: q for q in catalog['questions']})
    originals = {r['id']: r for r in read(HERE.parent / 'R747/standards.json')}
    bank = {}
    for row in rows:
        code = row['id']
        original = originals[code]
        first, selected = topics[row['original_topic']], topics[row['topic']]
        entry, = [b for b in before_r792(first) if b['name'] == SUPPLEMENT]
        if (original['topic'] != first['id'] or entry['volume'] != original['volume']
                or entry.get('diagnostic_questions') or entry['reference'] != original['url']
                or entry['grade'] != original['grade'] or row['original_grade'] != entry['grade']
                or (row['original_title'], row['original_topic_grade']) != (first['title'], first['grade'])
                or (row['title'], row['topic_grade']) != (selected['title'], selected['grade'])
                or not row['subject'] == selected['subject'] == first['subject'] == '科学'):
            raise ValueError(f'{code}: original or selected topic changed')
        pair = row['questions']
        clause, = [s for s in standards if s['section'] == row['section']]
        if (row['standard'] != STANDARD or selected['id'] not in clause['topics']
                or not row['reference'] == clause['reference'] == original['url']
                or clause['printed_pages'] != [row['printed']]
                or any(row[k] != original[k] for k in ('locator', 'printed', 'sha256'))
                or len(pair) != 2 or any(clause['questions'].count(k) != 1 for k in pair)):
            raise ValueError(f'{code}: the selected pair must share the registered curriculum page and clause')
        if code in ('V157', 'V158'):
            # Both primary topics have a direct path to a different secondary topic.
            edge = row['link']
            book = row['book']
            edition, = [b for b in selected['editions'] if b.get('diagnostic_questions') == pair]
            if (row['kind'] != 'linked' or edge not in catalog['links']
                    or (edge['prerequisite'], edge['unlocks']) != (first['id'], selected['id'])
                    or not 7 <= selected['grade'] <= 9 or row['grade'] != book['grade']
                    or any(book[k] != edition[k] for k in ('grade', 'name', 'volume', 'reference'))
                    or not edition['location'].startswith(f"印刷第{book['printed']}页")
                    or book['reference'] == row['reference']):
                raise ValueError(f'{code}: incorrect secondary route or textbook for the linked pair')
        elif (row['kind'] != 'same' or first['id'] != selected['id']
              or not row['grade'] == entry['grade'] == selected['grade']):
            raise ValueError(f'{code}: expected a same-topic, same-grade self-check')
        for i, key in enumerate(pair):
            q = questions[key]
            if (key in bank or q['topic'] != selected['id'] or q.get('preview')
                    or q.get('transfer', False) is not bool(i) or q['type'] != 'choice'
                    or bool(q.get('textbook_only')) != (code == 'V157')
                    or len(q['options']) != 3 or q['correct'] not in range(3)):
                raise ValueError(f'{code}: invalid or repeated question {key}')
            # The earlier V157 basic question uses the default false transfer flag.
            bank[key] = dict(q, transfer=bool(i))
    return rows, bank


if __name__ == '__main__':
    groups, questions = selections()
    print(f'R775 science OK · {len(groups)} pairs, {len(questions)} existing questions')
