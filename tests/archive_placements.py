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
