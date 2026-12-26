"""Recover earlier headings only when checking a frozen R727–R729 index."""
from pathlib import Path
import json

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
R735 = {}
for item in json.loads((Path(__file__).resolve().parents[1] / 'handoff/R735/lessons.json').read_bytes()):
    if item['added']:
        R735.setdefault(item['topic'], {})[item['index']] = item['edition']


def before_r735(key, editions):
    additions = R735.get(key)
    if not additions:
        return editions
    start = len(editions) - len(additions)
    if start < 0 or any(additions.get(i) != book for i, book in enumerate(editions[start:], start)):
        raise ValueError(f'Unexpected R735 placement for {key}')
    return editions[:start]
