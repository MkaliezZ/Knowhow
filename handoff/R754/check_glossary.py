"""Check R754's four NHGRI bibliographic records. No downloads by default."""
import argparse
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import subprocess
from urllib.request import urlopen


BASE = Path(__file__).resolve().parent
SITE = 'https://www.genome.gov'
PDF = SITE + '/sites/default/files/media/files/2022-05/NHGRI-Talking-Glossary.pdf'
PDF_SHA = '7b7d0f052141c1bdf5e088a708f5983df0de17763d6ec266f00b1efa66f784b3'
# Headword, following headword, leaf, normalized character count, PDF definition hash.
ENTRIES = {
    'V136': ('Electrophoresis', 'Environmental Factors', 7, 463,
             'bc09628d8ed0ecdad041725e9690e143d8b515b01dd133e2ff9b0af8f7dca0e0'),
    'V137': ('Cloning', 'Codominance', 4, 299,
             '1b3c999b5a6e1d6fbf7e09932ff8fa3e38016fbdc21eda863c2d951916086961'),
    'V138': ('Phenotype', 'Physical Map', 19, 198,
             '6f9bffdeb293a012296ea79410dd0cddaab327b0bde4b274a5961f949b894602'),
    'V139': ('Gamete', 'Gender', 9, 313,
             '42beafbb2a072cb5b7b0cd3d21a3603963820f63298491570ed226aedffea42e'),
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def normalized(s):
    return ' '.join(s.split())


class Definition(HTMLParser):
    """Collect only the first paragraph after the Definition heading."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.heading = None
        self.ready = self.capture = self.done = False
        self.chunks = []

    def handle_starttag(self, tag, attrs):
        if tag == 'h2':
            self.heading = []
            self.ready = False
        elif tag == 'p' and self.ready and not self.done:
            self.capture = True

    def handle_data(self, data):
        if self.heading is not None:
            self.heading.append(data)
        if self.capture:
            self.chunks.append(data)

    def handle_endtag(self, tag):
        if tag == 'h2' and self.heading is not None:
            self.ready = normalized(''.join(self.heading)) == 'Definition'
            self.heading = None
        if tag == 'p' and self.capture:
            self.done, self.capture = True, False


def verify_pdf_source(src, leaf, printed):
    require((src['url'], src['sha256'], src['pdf'], src['printed']) ==
            (PDF + f'#page={leaf}', PDF_SHA, leaf, printed), f'PDF citation at leaf {leaf}')


def metadata():
    d = json.loads((BASE / 'glossary.json').read_bytes())
    require((d['title'], d['publisher'], d['leaves'], d['imprint']) ==
            ('Talking Glossary of Genomic and Genetic Terms', 'National Human Genome Research Institute',
             26, 'April 2022'), 'book metadata')
    require(d['pdf_created'] == d['pdf_modified'] == '2022-05-09', 'PDF metadata')
    title, back = d['publication']
    verify_pdf_source(title, 1, 1)
    verify_pdf_source(back, 26, None)
    require([r['id'] for r in d['items']] == list(ENTRIES), 'missing, duplicated or reordered IDs')
    # The handoff can also be distributed separately from the historical repository.
    archive = BASE.parent / 'R751' / 'remaining.json'
    old = {r['id']: r for r in json.loads(archive.read_bytes())} if archive.exists() else None
    for row in d['items']:
        code, src = row['id'], row['original']
        word, next_word, leaf, size, digest = ENTRIES[code]
        require((row['headword'], row['next_heading'], row['characters']) == (word, next_word, size), code)
        require(src['url'] == SITE + '/genetics-glossary/' + word, code + ' URL')
        require(src['pdf'] is None and src['printed'] is None, code + ' HTML pagination')
        require(len(bytes.fromhex(src['sha256'])) == 32, code + ' HTML SHA-256')
        if old is not None:
            require((src['url'], src['sha256']) == (old[code]['reference'], old[code]['sources'][0]['sha256']),
                    code + ' R751 source')
        verify_pdf_source(row['source'], leaf, leaf)
        require(row['pdf_definition_sha256'] == row['web_definition_sha256'] == digest, code + ' digest')
        require(row['same_after_whitespace_normalization'] is True and
                row['punctuation_differences'] == row['substantive_differences'] == 0, code + ' comparison')
    print('Metadata: 4 records' + (' with R751 source checks' if old is not None else ''))
    return d['items']


def fetch(url):
    try:
        return subprocess.run(['curl', '-fsSL', '--proto', '=https', '--max-time', '35',
                               '--max-filesize', '4000000', url], check=True, stdout=subprocess.PIPE).stdout
    except FileNotFoundError:
        with urlopen(url, timeout=35) as response:
            return response.read(4000001)


def verify_files(rows, cache):
    def data(name, url):
        return (cache / name).read_bytes() if cache else fetch(url)
    require(sha256(data('nhgri.pdf', PDF)).hexdigest() == PDF_SHA, 'PDF file changed')
    print('PDF: exact file SHA-256 match')
    for row in rows:
        code, src = row['id'], row['original']
        raw = data(code + '.html', src['url'])
        parsed = Definition()
        parsed.feed(raw.decode('utf-8'))
        parsed.close()
        s = normalized(''.join(parsed.chunks))
        require(parsed.done and len(s) == row['characters'], code + ' missing or changed definition')
        require(sha256(s.encode('utf-8')).hexdigest() == row['pdf_definition_sha256'], code + ' text changed')
        exact = sha256(raw).hexdigest() == src['sha256']
        print(code, 'definition matched, HTML file', 'matched' if exact else 'changed')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--online', action='store_true', help='read the PDF and four official entry pages')
    group.add_argument('--cache', type=Path, help='check a local nhgri.pdf and V136.html through V139.html')
    args = parser.parse_args()
    items = metadata()
    if args.online or args.cache is not None:
        verify_files(items, args.cache)
