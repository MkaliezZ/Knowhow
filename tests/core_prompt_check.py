"""Catch numeric-only variants before writing either nine-subject archive."""
import re
import unicodedata


def check_templates(questions):
    # Mirror normalize_answer and the per-topic template check in src/catalog.rs.
    seen = {}
    for topic, qid, prompt in questions:
        text = unicodedata.normalize('NFKC', prompt)
        normalized = ''.join(c.lower() for c in text if not c.isspace()).replace('−', '-')
        key = topic, re.sub('[0-9]+', '#', normalized)
        if key in seen:
            raise ValueError(f'Numeric-only question variant in {topic}: {seen[key]} and {qid}')
        seen[key] = qid
