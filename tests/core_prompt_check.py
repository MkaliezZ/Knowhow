"""Catch numeric-only variants before writing either nine-subject archive."""
import re
import unicodedata


def check_text_key(question):
    """Match catalog.rs short-answer validation before packaging."""
    if question['type'] != 'text':
        return
    answers = question['accepted']
    seen = set()
    for answer in answers:
        value = ' '.join(answer.split()).replace('’', "'")
        if not question.get('case_sensitive', False):
            value = ''.join(ch.lower() for ch in value)
        if not value or value in seen or len(answer) > 150:
            raise ValueError(f"Invalid short answer: {question['id']}")
        seen.add(value)
    if not seen:
        raise ValueError(f"Missing short answer: {question['id']}")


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
