"""Verify the live reading targets and the exact national catalog snapshot."""
import argparse
import json
from collections import Counter
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read(path):
    return json.loads(path.read_bytes())


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def verify(directory):
    files = read(HERE / 'catalog.json')
    evidence = read(HERE / 'readings.json')
    index = read(HERE.parents[1] / 'content/textbooks/source-pairs.json')
    pairs = {item['id']: item for group in index.values() for item in group}
    first = pairs['V020']
    require(first['status'] == '仅目录或索引', first['status'])
    links = [r['url'] for r in first['supplement']['links']]
    expected = []
    for i, item in enumerate(evidence['V020']):
        side = first[['registered', 'parallel'][i]]['previous']
        require(item['questions'] == [side['diagnostic_questions'][i]], item)
        require(not item['counts_as_original_page'] and '数据与数据结构' in item['book'], item)
        require(item['topic'] in index and first in index[item['topic']], item)
        require(len(item['printed']) == len(item['pdf']), item)
        for printed, pdf in zip(item['printed'], item['pdf']):
            require(pdf == printed + 7, item)
            expected.append(item['url'].split('#')[0] + f'#page={pdf}')
        files[f'v020-{i+1}.pdf'] = item
    require(links[2:] == expected and len(expected) == 3, links)

    sky = evidence['V037']
    second = pairs['V037']
    require(second in index[sky['topic']] and not sky['counts_as_original_page'], sky['topic'])
    require(second['registered']['url'] == sky['article']['url'], 'V037 article')
    require(second['supplement']['links'][0]['url'] == sky['figure']['url'], 'V037 figure')
    files['V037.html'], files['sky7.png'] = sky['article'], sky['figure']
    ratio = read(HERE.parent / 'R754/ratio.json')
    require(not ratio['counts_as_original_page'] and ratio['printed'] is None, 'V109')
    files['ratio-share.html'] = ratio['sources'][0]
    print('V020 and V037 · four supplementary links, original registrations kept')
    if directory is None:
        return
    for name, source in files.items():
        require(sha256((directory / name).read_bytes()).hexdigest() == source['sha256'], name)
    catalog = read(directory / 'data_version.json')
    require(catalog['module_version'] == 1779292744, 'snapshot')
    records, matches = [], {}
    for url in catalog['urls'].split(','):
        name = url.split('/')[-1]
        require(files[name]['url'] == url, name)
        records.extend(read(directory / name))
    for item in records:
        tags = {t['tag_name'] for t in item['tag_list']}
        if {'英语', '六年级', '下册'} <= tags:
            matches[item['id']] = tags
    require(len(records) == 3563 and len(matches) == 24, 'catalog size')
    bands = Counter(tag for tags in matches.values() for tag in tags)
    require((bands['小学'], bands['初中（五•四学制）']) == (17, 7), bands)
    wu = [key for key, tags in matches.items() if any('吴欣' in t for t in tags)]
    require(wu == ['1417c7bc-52d9-4c4d-92fd-796a92a6d275'], wu)
    print('Snapshot · 17 primary, 7 five-four, 1 Wu Xin (2013), V109 HTML and 4 reading sources verified')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--originals', type=Path)
    verify(parser.parse_args().originals)
