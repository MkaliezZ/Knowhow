"""Recover the pre-R730 train heading when checking a frozen R727–R729 index."""
from pathlib import Path
import json

CHANGE = json.loads((Path(__file__).resolve().parents[1] / 'handoff/R730/changes.json').read_bytes())['M1136']


def before_r730(key, index, book):
    if key != CHANGE['topic'] or index != CHANGE['index']:
        return book
    if (book.get('reference') != CHANGE['evidence'][1]['url']
            or any(book[field] != value for field, value in CHANGE['after'].items())):
        raise ValueError('Unexpected revision of the Grade 9 train opener')
    return dict(book, **CHANGE['before'])
