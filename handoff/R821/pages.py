"""Check the five R821 reading supplements offline. --sources DIR reads four local PDFs."""
import argparse
import hashlib
import json
import re
from pathlib import Path

CONTENT = Path(__file__).resolve().parents[2] / 'content'
GUIDE = 'https://geology.teacherfriendlyguide.org/'
PLANET = 'https://pressbooks.openeducationalberta.ca/planetearth/'
FAIR = 'biology.biotech-ethics-benefits-burdens-and-fair-access'
FIELD = GUIDE + 'index.php/fieldwork-gen-sc/fieldwork-documentation-gen'
PDF = {
    'geo/teacher': GUIDE + 'downloads/sc/tfggsc_11_fieldwork.pdf',
    'geo/planet': PLANET + 'open/download?type=print_pdf',
    'bio/unesco': 'https://bioethics.org.gr/wp-content/uploads/2024/04/universal-declaration-on-bioethics-and-human-rights.pdf',
    'bio/berk': 'https://s3.amazonaws.com/berkley-center/051019UNESCOUniversalDeclarationBioethicsHumanRights.pdf',
}
SHA = {
    'geo/teacher': '15acbcfc5d1a9ed9f2beb1d93d0c060cf41115108459db0daa5a11b440a97814',
    'geo/planet': '773e6aea02cadd28ddc12ada8e249df1947f6aa622ef26d0e97ba3339cdf58b0',
    'bio/unesco': '351ad83d5d92898cebe63cd1ba8e45d474829d1737e1371d10d8b30622667244',
    'bio/berk': '2687e3155be0b1a951a155d977086d6ee419a77ff4e96e13f2fd885cdad9003c',
}
# Each pair gives a file page followed by the number printed on that page.
ETHICS = ('bio/unesco', [(4, 77), (5, 78)])
EXPECTED = {
    ('geography.field-station-id-map-position-photo-and-field-book-link', '0'):
        (FIELD, 'geo/teacher', [(12, 352)]),
    ('geography.field-materials-sampling-permission-coding-and-origin-trace', '1'):
        (FIELD, 'geo/teacher', [(15, 355)]),
    ('geography.river-terrace-relative-sequence-deposits-surface-and-incision', '0'):
        (PLANET + 'chapter/surface-water-lakes-and-rivers/', 'geo/planet', [(151, 143)]),
    (FAIR, '0'): ('https://www.unesco.org/en/legal-affairs/universal-declaration-bioethics-and-human-rights', *ETHICS),
    (FAIR, '2'): (PDF['bio/berk'] + '#page=9', *ETHICS),
}


def check(ok, where):
    if not ok:
        raise ValueError(where)


def check_index():
    data = json.loads((CONTENT / 'textbooks/companion-pages.json').read_bytes())
    check(set(data) == {tid for tid, _ in EXPECTED} and
          {(t, i) for t in data for i in data[t]} == set(EXPECTED), 'registration keys')
    editions, questions = {}, {}
    for subject in ('biology', 'geography'):
        bank = json.loads((CONTENT / 'subjects' / (subject + '.json')).read_bytes())
        editions.update({t['id']: t['editions'] for t in bank['topics'] if t['id'] in data})
        questions.update({q['id']: q for q in bank['questions'] if q['topic'] in data})
    for (tid, i), (ref, book, pages) in EXPECTED.items():
        row = data[tid][i]
        old = editions[tid][int(i)]
        check(set(row) == {'previous', 'title', 'note', 'links'} and row['previous'] == old
              and old['reference'] == ref and row['title'].strip() and row['note'].strip(), (tid, i))
        check(len(row['links']) == len(pages), (tid, i))
        for link, (leaf, printed) in zip(row['links'], pages):
            prefix = f'印刷第 {printed} 页（PDF {leaf}）· '
            check(link['label'].startswith(prefix) and link['label'][len(prefix):].strip()
                  and link['url'] == PDF[book] + f'#page={leaf}'
                  and all(e['reference'] != link['url'] for e in editions[tid]), (tid, i, leaf))

    # Snapshot of the ordered exercise IDs for every edition of these four topics before R821.
    pairs = {tid: [e.get('diagnostic_questions', []) for e in items] for tid, items in editions.items()}
    raw = json.dumps(pairs, sort_keys=True, separators=(',', ':')).encode()
    check(hashlib.sha256(raw).hexdigest() == '2fbee18788f2c8c3049f9140119316e84ab28ae7333c776476c84d856b2a7fcd',
          'exercise selection changed')
    for tid, groups in pairs.items():
        for group in groups:
            for i, qid in enumerate(group):
                q = questions[qid]
                check(q['topic'] == tid and q.get('transfer', False) == bool(i) and not q.get('preview'), qid)
    print('5 registrations and 7 links checked. Exercise pairs unchanged across 4 topics.')


def check_sources(folder):
    import pypdfium2 as pdf
    pages = {book: {} for book in PDF}
    for _, book, entries in EXPECTED.values():
        pages[book].update(entries)
    pages['geo/teacher'].update({13: 353, 14: 354})  # Existing links referenced by the two notes.
    pages['bio/unesco'][1] = 74
    pages['bio/berk'] = dict.fromkeys((7, 8, 9))  # No printed pagination on the booklet.
    text = {}
    for book, entries in pages.items():
        path = folder / (book + '.pdf')
        digest = hashlib.sha256()
        with path.open('rb') as f:
            for chunk in iter(lambda: f.read(1 << 20), b''):
                digest.update(chunk)
        check(digest.hexdigest() == SHA[book], path)
        with pdf.PdfDocument(path) as doc:
            for n, printed in entries.items():
                page = doc[n - 1]
                t = page.get_textpage()
                if printed:
                    footer = t.get_text_bounded(0, 0, page.get_width(), page.get_height() * 0.07)
                    check(re.search(rf'\b{printed}\b', footer), (book, n, footer))
                text[book, n] = re.sub('[^a-z0-9]', '', t.get_text_bounded().lower())
    for n, phrase in [(12, 'positionsofsamplesphotographsandobservations'), (13, 'locationandorientation'),
                      (14, 'siteyouarevisitingislegal'), (15, 'figure112thisspecimenlabel')]:
        check(phrase in text['geo/teacher', n], ('teacher', n))
    check('abandonedfloodplainonthevalleysides' in text['geo/planet', 151], 'terraces')
    check('36universaldeclarationonbioethicsandhumanrights' in text['bio/unesco', 1], 'resolution')
    for article, annex, booklet in [(6, 4, 7), (8, 4, 8), (10, 4, 8), (15, 5, 9)]:
        pattern = rf'article{article}(.+?)article{article + 1}'
        a = re.search(pattern, text['bio/unesco', annex])
        b = re.search(pattern, text['bio/berk', booklet])
        check(a and b and a[1] == b[1], ('article', article))
    print('4 PDF hashes, 8 printed numbers, geography passages and 4 matching articles checked.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Folder with geo/{teacher,planet}.pdf and bio/{unesco,berk}.pdf')
    args = parser.parse_args()
    check_index()
    if args.sources:
        check_sources(args.sources)
