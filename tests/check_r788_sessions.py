"""Exercise every R788 web reading through its own edition, then resume after restart."""
import argparse
from pathlib import Path

from check_r745_sessions import ROOT, exercise, read
from page_reference import has_page
from r761_placements import before_r793


STEMS = {
    '化学': 'chemistry', '地理': 'geography', '生物': 'biology',
    '信息科技': 'information-technology-senior', '历史': 'history', '思想政治': 'politics',
}


def records():
    cases, bank = [], {}
    rows = read(ROOT / 'handoff/R788/anchors.json')
    for subject, stem in STEMS.items():
        data = read(ROOT / f'content/subjects/{stem}.json')
        topics = {t['id']: t for t in data['topics']}
        questions = {q['id']: q for q in data['questions']}
        for row in rows:
            if row['subject'] != subject:
                continue
            topic = topics[row['topic']]
            book = topic['editions'][row['index']]
            grade = row['grade']
            if (book['grade'] != grade or topic['grade'] != grade or has_page(book)
                    or before_r793(topic)[row['index']]['reader'] != row['reader']
                    or any(book[k] != row[k] for k in ('reference', 'chapter'))
                    or book['diagnostic_questions'] != row['questions'] or len(row['questions']) != 2):
                raise ValueError(f"{row['id']}: wrong reading, year or question pair")
            for i, qid in enumerate(row['questions']):
                q = questions[qid]
                if (qid in bank or q['topic'] != row['topic'] or q.get('preview')
                        or q['type'] != 'choice' or q['transfer'] is not bool(i)):
                    raise ValueError(f"{row['id']}: wrong basic or transfer question")
                bank[qid] = q
            source = dict(row, reader=book['reader'], edition=book, name=book['name'], volume=book['volume'])
            cases.append((source, grade, grade - 1))
    if len(cases) != len(rows) or len({c['id'] for c, _, _ in cases}) != 64 or len(bank) != 128:
        raise ValueError('Expected 64 distinct web readings with 128 questions')
    return cases, bank


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('executable', type=Path)
    exercise(parser.parse_args().executable.resolve(), 'R788', *records())
