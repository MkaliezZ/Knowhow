"""Verify direct citations separately from pre-existing scan registries."""
import json
from pathlib import Path

BOOKS = Path(__file__).resolve().parents[1] / 'content/textbooks'
SPANS = json.loads((BOOKS / 'book-spans.json').read_bytes())
ELECTIVES = json.loads((BOOKS / 'geography-electives.json').read_bytes())


def span_choices(topic, detail):
    return (_choices(topic, detail, SPANS, 'book_spans')
            | _choices(topic, detail, ELECTIVES, 'elective_scans'))


def _choices(topic, detail, table, field):
    records = table.get(topic['id'], {})
    expected, paired = {}, set()
    for key, span in records.items():
        index = int(key)
        entry = topic['editions'][index]
        if entry != span['previous'] or topic['subject'] != span['subject']:
            raise ValueError(f"Stale registration {topic['id']}/{key}")
        expected[key] = {k:v for k,v in span.items() if k not in ('previous','subject')}
        if entry.get('diagnostic_questions'):
            paired.add(index)
    if detail.get(field, {}) != expected:
        raise ValueError(f"Unexpected {field} {topic['id']}")
    return paired
