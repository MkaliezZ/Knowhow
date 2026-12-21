"""Check the live replacements before validating the original R659–R668 page records."""
import json
from pathlib import Path

REVIEW = Path(__file__).resolve().parents[1] / 'handoff/R700'
MOVE = json.loads((REVIEW / 'placement-fix.json').read_bytes())
CHANGES = [(MOVE['old']['topic'], MOVE['old']['edition'], MOVE['new']['topic'], MOVE['new']['edition'])]
CHANGES.extend((fix['topic'], fix['previous'], fix['topic'], fix['current'])
               for version in ('R700', 'R701')
               for fix in json.loads((REVIEW.parent / version / 'fixes.json').read_bytes()))


def historical_edition(topics, page):
    key, reference = page['topic'], page['reference']
    editions = topics[key]['editions']
    for source, before, target, after in CHANGES:
        if (source, before['reference']) != (key, reference):
            continue
        current = [e for e in topics[target]['editions'] if e['reference'] == after['reference']]
        if current != [after] or before in editions:
            raise AssertionError(f'Reviewed replacement differs for {key} in {page["book"]}')
        return before
    entry, = [e for e in editions if e['reference'] == reference]
    return entry
