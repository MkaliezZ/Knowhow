"""离线校验查证索引和历次摘要。指定 --originals 时另核 17 份原件，仅读取文件。"""
import argparse
from hashlib import sha256
from pathlib import Path
from urllib.parse import quote

from notes import DEST, HERE, LIST, PEP, UNL, build, load, require


# Pin file names, URLs and hashes, including the six sources newly archived in R815.
FINGERPRINT = 'da246938512b59a5a1a8f3f32e504a4cec898b9bb3e7204b4fb5b5dd08ed2513'
MASS = 'unl/sec-6-4-mass.html'
RATIO = 'ratio-share.html'
EXAMPLES = {'V226': (4, 5, 6), 'V227': (5,), 'V235': (6,), 'V238': (4,)}


def identity(r):
    return r['url'], r['sha256'], r.get('printed')


def check_sources(files, web):
    entries = ''.join(f'{name} {r["url"]} {r["sha256"]}\n' for name, r in sorted(files.items()))
    require(sha256(entries.encode()).hexdigest() == FINGERPRINT, '原件文件名、网址或摘要变化')
    previous = load(HERE.parent / 'R749/priority.json')['sources']
    require(web['sample']['url'] == previous['S0']['url'] and
            web['pep']['url'] == previous['P5']['url'] == PEP, '样本或出版社网址')
    for key in ['M1', *(f'B{i}' for i in range(2, 8))]:
        source = files[RATIO if key == 'M1' else key + '.webp']
        require(all(source.get(k) == previous[key][k] for k in ('url', 'sha256', 'printed')), key)
    ratio = load(HERE.parent / 'R754/ratio.json')['sources']
    pep = load(HERE.parent / 'R754/pep.json')['new_exclusions']
    images = [r for item in pep if item['label'] == 'Unit 1 Happy together'
              for r in item['sources'] if r.get('printed') in (4, 5, 6)]
    for old, names in [(ratio, (RATIO, 'main4.js', 'citation.html', 'citation.js')),
                       (images, ('B4.webp', 'B5.webp', 'B6.webp'))]:
        require(sorted(map(identity, old)) == sorted(identity(files[n]) for n in names),
                f'R754 {names}')
    require(files['list.pdf']['url'] == LIST and files['list.pdf']['printed'] ==
            files['list.pdf']['pdf'] == 5, '用书目录')
    require(files['unl/frontmatter.html']['date'] == '2024-10-18' and
            files['unl/frontmatter-2.html']['edition'] == 2019, 'UNL 书名页和版次')


def check_links(files, web):
    rows = load(DEST)
    require(rows == build(), '查证索引与原登记、题号不一致')
    by_code = {r['id']: r for r in rows.values()}
    require(len(rows) == len(by_code) == 22, '查证索引数量')
    for number in range(224, 244):
        code = f'V{number}'
        urls = [files[f'B{p}.webp']['url'] for p in EXAMPLES.get(code, ())]
        urls = (urls or [web['sample']['url']]) + [LIST + '#page=5', PEP]
        require([item['url'] for item in by_code[code]['links']] == urls, code)
    old = {r['topic']: r for r in load(HERE.parent / 'R689/math-web.json')}
    ratio, mass = files[RATIO], files[MASS]
    require(ratio['headings'] == ['The 3-Step Method', 'Example: The Plaster Mix'], 'V109 小标题')
    require(mass['anchor'] == 'sec-6-4-mass-7-7', 'V111 连续质量分布公式')
    # Hyphens in a text fragment must be percent-encoded even though quote leaves them alone.
    fragments = [ratio['url'] + '#:~:text=' + quote(h).replace('-', '%2D') for h in ratio['headings']]
    formula = mass['url'] + '#' + mass['anchor']
    front = [files['unl/' + name + '.html']['url'] for name in
             ('frontmatter', 'frontmatter-2', 'frontmatter-4')]
    for tid, row in rows.items():
        code = row['id']
        if code not in ('V109', 'V111'):
            continue
        source, url, links = (ratio, ratio['url'], fragments) if code == 'V109' else (
            mass, formula, [formula, *front])
        require([item['url'] for item in row['links']] == links, code + ' 网页定位')
        require(row['previous']['reference'] == old[tid]['reference'] == url and
                old[tid]['sha256'] == source['sha256'] and
                row['previous']['diagnostic_questions'] == old[tid]['questions'], code + ' R689')


def check_originals(files, folder):
    # Page footers in the six images and directory were read visually. Match those exact bytes.
    text = {}
    for name, source in files.items():
        raw = (folder / name).read_bytes()
        require(sha256(raw).hexdigest() == source['sha256'], name + ' SHA-256')
        if name.endswith(('.html', '.js')):
            text[name] = raw.decode('utf-8')
    for title in files[RATIO]['headings']:
        require(f'<h3>{title}</h3>' in text[RATIO], title)
    require('maintained by Rod Pierce' in text['aboutmathsisfun.html'] and
            'document.lastModified' in text['main4.js'] and
            "localStorage.setItem('citation'" in text['main4.js'] and
            'images/citation.js' in text['citation.html'] and
            "localStorage.getItem('citation')" in text['citation.js'], 'V109 引用工具')
    require('bepress_citation_date" content="2019"' in text['unl-record.html'] and
            UNL + 'index.html' in text['unl-record.html'] and
            'class="date">October 18, 2024<' in text['unl/frontmatter.html'] and
            'Edition</b> 2019' in text['unl/frontmatter-2.html'] and
            'print-on-demand' in text['unl/frontmatter-4.html'], 'V111 版本')
    section = text[MASS].partition('id="sec-6-4-mass-7"')[2].partition('</section>')[0]
    formula = section.partition('id="' + files[MASS]['anchor'] + '"')[2].partition('</article>')[0]
    require('>6.4.4<' in section and 'continuous mass distribution' in formula and
            r'\frac{\int_a^b x \rho(x) \, dx}{\int_a^b \rho(x) \, dx}' in formula,
            'V111 第 6.4.4 节公式')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='含 B2.webp、list.pdf 和 unl/ 等文件的目录')
    args = parser.parse_args()
    manifest = load(HERE / 'references.json')
    check_sources(manifest['files'], manifest['web'])
    check_links(manifest['files'], manifest['web'])
    print('R815 · 22 项查证链接和 R689、R749、R754 的既有摘要一致。')
    if args.originals:
        check_originals(manifest['files'], args.originals)
        print('R815 · 17 份原件摘要、引用工具及第 6.4.4 节公式定位核对通过。')
