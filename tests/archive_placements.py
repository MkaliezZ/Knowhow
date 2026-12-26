"""Recover exact earlier textbook and curriculum records for comparisons with frozen indexes."""
from pathlib import Path
import json

TIDE_CORRECTIONS = {
    row['id']: row for row in json.loads(
        (Path(__file__).resolve().parents[1] / 'handoff/R745/corrections.json').read_bytes())
}


def current_tide_entry(topic, entry):
    """Apply only the two documented locator corrections to frozen science entries."""
    for row in TIDE_CORRECTIONS.values():
        if (topic, entry['name'], entry['volume']) != (row['topic'], row['name'], row['volume']):
            continue
        if any(entry[field] != value for field, value in row['before'].items()):
            raise ValueError(f"Incorrect original locator for {row['id']}")
        return {**entry, **row['after']}
    return entry


SCIENCE_REFERENCES = json.loads(
    (Path(__file__).resolve().parents[1] / 'handoff/R758/science.json').read_bytes())


def current_science_reference(topic, archived):
    """Resolve only exact R758 replacements. Keep other historical entries intact."""
    for row in SCIENCE_REFERENCES:
        if row['topic'] == topic and row['before'] == archived:
            after = row['after']
            if any(after.get(k) != archived.get(k) for k in ('name', 'volume', 'grade')):
                raise ValueError('Changed book for ' + row['id'])
            return after
    return archived


SCIENCE_CORRECTION, = json.loads(
    (Path(__file__).resolve().parents[1] / 'handoff/R747/corrections.json').read_bytes())


def before_r747_science(topic):
    """Recover only the V162 unit and locator, keeping every other placement intact."""
    edit = SCIENCE_CORRECTION
    if (edit['id'], edit['topic'], edit['name'], edit['volume']) != (
            'V162', 'science.habitat-conditions-use-evidence-not-guess',
            'Knowhow 义教科学课标补充', '三至四年级'):
        raise ValueError('Unexpected R747 science correction')
    if topic['id'] != edit['topic']:
        return topic
    before, after = edit['before'], edit['after']
    if (set(before) != {'unit', 'location', 'reference'} or set(after) != {*before, 'reader'}
            or after['reader'] != before['reference'] or topic['grade'] != 4
            or edit['topic_before'] != {'unit': before['unit'], 'section': before['location']}
            or edit['topic_after'] != {'unit': after['unit'], 'section': after['location'].removesuffix('（课标对照）')}
            or any(topic[k] != v for k, v in edit['topic_after'].items())):
        raise ValueError('Unexpected R747 science topic or reader')
    books = list(topic['editions'])
    i, = [i for i, e in enumerate(books) if (e['name'], e['volume']) == (edit['name'], edit['volume'])]
    identity = dict(name=edit['name'], volume=edit['volume'], grade=4)
    if books[i] != {**identity, **after}:
        raise ValueError('Unexpected R747 science placement')
    books[i] = {**identity, **before}
    return dict(topic, editions=books, **edit['topic_before'])


CHANGE = json.loads((Path(__file__).resolve().parents[1] / 'handoff/R730/changes.json').read_bytes())['M1136']
EIGHT = json.loads((Path(__file__).resolve().parents[1] / 'handoff/R733/changes.json').read_bytes())


def before_r730(key, index, book):
    for edit in EIGHT.values():
        if (key, index) == (edit['topic'], edit['index']):
            if (book.get('reference') != edit['evidence'][2]
                    or any(book[field] != value for field, value in edit['after'].items())):
                raise ValueError('Unexpected revision of the Grade 8 opening')
            return dict(book, **edit['before'])
    if key != CHANGE['topic'] or index != CHANGE['index']:
        return book
    if (book.get('reference') != CHANGE['evidence'][1]['url']
            or any(book[field] != value for field, value in CHANGE['after'].items())):
        raise ValueError('Unexpected revision of the Grade 9 train opener')
    return dict(book, **CHANGE['before'])


# New pages are appended in the live catalog. Validate the exact edition and
# question IDs before returning the earlier view used by the frozen indexes.
def appended_pages(*revisions):
    pages = {}
    root = Path(__file__).resolve().parents[1] / 'handoff'
    for revision in revisions:
        for item in json.loads((root / revision / 'lessons.json').read_bytes()):
            if item['added']:
                added = pages.setdefault(item['topic'], {})
                if item['index'] in added:
                    raise ValueError(f"Overlapping edition index for {item['topic']}")
                added[item['index']] = item['edition']
    return pages


ADDITIONS = appended_pages('R735', 'R736', 'R737')
R740_TOPICS = {
    item['topic']['id']: item['topic']
    for item in json.loads((Path(__file__).resolve().parents[1]/'handoff/R740/topics.json').read_bytes())
}
OPENINGS = json.loads((Path(__file__).resolve().parents[1] / 'handoff/R737/changes.json').read_bytes())


R743_TOPICS = {
    item['topic']['id']: item['topic']
    for item in json.loads((Path(__file__).resolve().parents[1]/'handoff/R743/topics.json').read_bytes())
}
R742_TOPICS = {
    item['topic']['id']: item['topic']
    for item in json.loads((Path(__file__).resolve().parents[1]/'handoff/R742/topics.json').read_bytes())
}
R742_EDITS = json.loads((Path(__file__).resolve().parents[1]/'handoff/R742/changes.json').read_bytes())


def restore_notes(key, editions, changes):
    for edit in changes:
        if edit['topic'] != key:
            continue
        index = edit['index']
        if index >= len(editions) or index < 0:
            raise ValueError(f'Missing textbook placement for {key}')
        book = editions[index]
        if (book['reference'] != edit['reference']
                or any(book[k] != v for k, v in edit['after'].items())):
            raise ValueError(f'Unexpected textbook revision for {key}')
        editions = list(editions)
        editions[index] = dict(book, **edit['before'])
    return editions


def outcomes_before_r743(entries):
    """Validate the N0007 addition before comparing the five R731–R733 English lessons."""
    key = ('英语', '一级 表5 人与社会 1')
    goal, printed, url = entries[key]
    original = ('从班规读出必须、可以和禁止的行动，核实当前地点和时段适用哪一条。'
                '读懂家庭规则中的使用条件，选择符合要求的替代做法。')
    addition = '读懂简短的英语提醒，分清所指的物品和地点。'
    if goal != original + addition:
        raise ValueError(f'Unexpected R743 curriculum revision for {key}')
    return {**entries, key: [original, printed, url]}


def before_r742(key, editions):
    if key in R743_TOPICS:
        if len(editions) != 1 or editions != R743_TOPICS[key]['editions']:
            raise ValueError(f'Unexpected R743 placement for {key}')
        return []
    if key in R742_TOPICS:
        if len(editions) != 1 or editions != R742_TOPICS[key]['editions']:
            raise ValueError(f'Unexpected R742 placement for {key}')
        return []
    return restore_notes(key, editions, R742_EDITS.values())


def original_openings(key, editions):
    # Four unit openers have a position in the book but no printed footer.
    # Restore the old wording solely for a comparison with the archived index.
    return restore_notes(key, before_r742(key, editions), OPENINGS)


def before_r735(key, editions):
    # R740 introduced entire topics, each with one new placement.
    if key in R740_TOPICS:
        if len(editions) != 1 or editions != R740_TOPICS[key]['editions']:
            raise ValueError(f'Unexpected R740 placement for {key}')
        return []
    editions = original_openings(key, editions)
    additions = ADDITIONS.get(key)
    if not additions:
        return editions
    start = len(editions) - len(additions)
    if start < 0 or any(additions.get(i) != book for i, book in enumerate(editions[start:], start)):
        raise ValueError(f'Unexpected placement after R734 for {key}')
    return editions[:start]


LISTENING_744 = json.loads((Path(__file__).resolve().parents[1]/'handoff/R744/listening.json').read_bytes())


def before_r744_listening(question):
    """Validate the recorded edit, then recover the exact wording in frozen worksheets."""
    edit = LISTENING_744.get(question['id'])
    if not edit:
        return question
    if (edit['before'].keys() != edit['after'].keys()
            or edit['audio'] != 'content/audio/' + question['audio']
            or any(question[k] != v for k, v in edit['after'].items())):
        raise ValueError(f"Unexpected listening revision for {question['id']}")
    return {**question, **edit['before']}
