"""Check question templates and answer keys against the catalog rules."""
import re
import unicodedata


def normalize_answer(text):
    # Rust lowercases each character individually after compatibility normalization.
    text = unicodedata.normalize('NFKC', text)
    return ''.join(c.lower() for c in text if not c.isspace()).replace('−', '-')


def check_choice_key(question):
    if question['type'] != 'choice':
        return
    options = question['options']
    names = {normalize_answer(text) for text in options}
    correct = question['correct']
    if (len(options) < 2 or len(names) != len(options) or '' in names
            or type(correct) is not int or not 0 <= correct < len(options)):
        raise ValueError(f"Invalid choice key: {question['id']}")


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
        normalized = normalize_answer(prompt)
        key = topic, re.sub('[0-9]+', '#', normalized)
        if key in seen:
            raise ValueError(f'Numeric-only question variant in {topic}: {seen[key]} and {qid}')
        seen[key] = qid
