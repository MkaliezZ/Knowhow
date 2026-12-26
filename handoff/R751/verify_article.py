"""Offline V132 check. Supply the journal PDF, Europe PMC result and OpenAlex erratum."""
import argparse
import hashlib
import html
import json
from pathlib import Path
import re
import unicodedata

import pypdfium2 as pdf


def require(condition, message):
    if not condition:
        raise ValueError(message)


def digest(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def normalized(text):
    plain = html.unescape(re.sub(r'<[^>]*>', '', text))
    return ''.join(unicodedata.normalize('NFKC', plain).split()).replace('\xad', '')


def article(path, record):
    data = path.read_bytes()
    require(len(data) == record['pdf_bytes'] and hashlib.sha256(data).hexdigest() == record['pdf_sha256'],
            'Journal PDF size or SHA-256 mismatch')
    first, last = record['first'], record['last']
    doc = pdf.PdfDocument(data)
    try:
        require(len(doc) == record['pages'] == last - first + 1, 'Wrong article page count')
        for i, page in enumerate(doc):
            try:
                text = page.get_textpage().get_text_range()
            finally:
                page.close()
            header = text.splitlines()[0].split()
            require(str(first + i) in (header[0], header[-1]), f'Wrong printed number on PDF page {i+1}')
            if i == 0:
                front = text
        tail = text.partition('Supporting Information')[2]
        require(f"doi/{record['doi']}/suppinfo" in tail, 'Missing article DOI on last page')
    finally:
        doc.close()
    citation = (f"{record['journal']}, {record['volume']}({record['issue']}), "
                f"{record['year']}, pp. {first}–{last}")
    heading, start, body = front.partition('Abstract.')
    abstract, end, _ = body.partition('Key words')
    heading = ' '.join(heading.split())
    require(start and end and citation in heading and record['title'] in heading, 'Wrong article heading')
    for author in record['authors']:
        _, found, heading = heading.partition(author)
        require(found, f'Author missing or out of order: {author}')
    # PDFium can emit a noncharacter at a line break within a word.
    return normalized(abstract).replace('\ufffe', '')


def indexed_abstract(data, record):
    row, = data['resultList']['result']
    journal = row['journalInfo']
    require(row['pmid'] == record['pmid'] and row['doi'] == record['doi']
            and row['title'].rstrip('.') == record['title']
            and journal['journal']['title'] == record['journal']
            and journal['yearOfPublication'] == record['year']
            and journal['volume'] == str(record['volume']) and journal['issue'] == str(record['issue'])
            and row['pageInfo'] == f"{record['first']}-{record['last']}", 'Wrong Europe PMC record')
    correction = record['erratum']
    require(any(c['type'] == 'Erratum in' and c['id'] == correction['pmid']
                and correction['doi'] in c['reference'] for c in row['commentCorrectionList']['commentCorrection']),
            'Europe PMC does not link this correction to the article')
    return normalized(row['abstractText'])


def check_erratum(data, correction):
    require(data['type'] == 'erratum' and data['doi'] == 'https://doi.org/' + correction['doi']
            and data['ids']['pmid'].rstrip('/') == 'https://pubmed.ncbi.nlm.nih.gov/' + correction['pmid'],
            'Wrong OpenAlex erratum')
    index = data['abstract_inverted_index']
    ordered = sorted((pos, word) for word, positions in index.items() for pos in positions)
    require([p for p, _ in ordered] == list(range(38)), 'Missing or duplicate erratum word positions')
    text = ' '.join(word for _, word in ordered)
    require(digest(text) == correction['abstract_sha256'] and correction['abstract_verified'] is True
            and correction['printed_page_verified'] is False, 'Wrong erratum digest or verification scope')


def verify(args):
    record = json.loads(Path(__file__).with_name('evidence.json').read_bytes())
    expected = record['abstract']
    require(record['id'] == 'V132' and expected['pdf'] == 1 and expected['printed'] == record['first'],
            'Wrong V132 abstract location')
    original = article(args.pdf, record)
    indexed = indexed_abstract(json.loads(args.europe_pmc.read_bytes()), record)
    require(original == indexed and expected['identical'] is True and len(original) == expected['length']
            and digest(original) == expected['sha256'], 'Normalized article abstract mismatch')
    check_erratum(json.loads(args.openalex.read_bytes()), record['erratum'])
    print(f"V132 OK · PDF SHA-256 and pages {record['first']}–{record['last']} · "
          f"{len(original)} matching abstract characters · OpenAlex erratum abstract only")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('pdf', 'europe_pmc', 'openalex'):
        parser.add_argument(name, type=Path)
    try:
        verify(parser.parse_args())
    except (OSError, ValueError, KeyError, IndexError, TypeError, pdf.PdfiumError) as error:
        parser.exit(1, f'V132 failed · {error}\n')
