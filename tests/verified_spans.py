"""Verify direct citations separately from pre-existing scan registries."""
import json
from pathlib import Path

SPANS = json.loads((Path(__file__).resolve().parents[1] / 'content/textbooks/book-spans.json').read_bytes())


def span_choices(topic, detail):
    records = SPANS.get(topic['id'], {})
    expected, paired = {}, set()
    for key, span in records.items():
        index = int(key)
        entry = topic['editions'][index]
        if entry != span['previous'] or topic['subject'] != span['subject']:
            raise ValueError(f"Stale registration {topic['id']}/{key}")
        expected[key] = {k:v for k,v in span.items() if k not in ('previous','subject')}
        if entry.get('diagnostic_questions'):
            paired.add(index)
    if detail.get('book_spans', {}) != expected:
        raise ValueError(f"Unexpected book spans {topic['id']}")
    return paired
