"""Offline checks for four supplemental readings. Printed folios were read visually."""
import argparse
import csv
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
COUNTS = {'V030': 2, 'V033': 2, 'V056': 4, 'V206': 3}
COURSE = ('searching-for-articles', 'reading-the-literature')
SNAPS = '1326 1331 1336 1341 2001 2006 2011 2016 2022'.split()
WORKBOOK = '3_4_Energy_Storage_Y2016.xlsx'
FORMS = ('Form EIA-860 (2016).pdf', 'Form EIA-860 Insturctions (2016).pdf')


def read_manifest():
    return json.loads((HERE / 'observations.json').read_text(encoding='utf-8'))


def supplements():
    """Supply only the four display records, without source metadata."""
    return read_manifest()['supplements']


def require(ok, where):
    if not ok:
        raise ValueError(f'R813 原件对照未通过 · {where}')


def check_manifest(data):
    items, obs = data['supplements'], data['observations']
    require(set(items) == set(obs) == set(COUNTS), '四项编号')
    for key, count in COUNTS.items():
        row = items[key]
        require(set(row) == {'title', 'note', 'links'} and len(row['links']) == count, key)
        require(all(isinstance(row[f], str) and row[f].strip() for f in ('title', 'note')), key)
        for link in row['links']:
            require(set(link) == {'label', 'url'} and link['label'].strip()
                    and link['url'].startswith('https://'), key)
    urls = {k: [link['url'] for link in item['links']] for k, item in items.items()}
    source = obs['V030']
    require(source['anchors'] == ['s-lg-content-36881504', 's-lg-content-36881522'], 'CHM395')
    require(urls['V030'] == [f'https://guides.library.utoronto.ca/chm395/{name}#{anchor}'
                            for name, anchor in zip(COURSE, source['anchors'])], '原文锚点')
    energy = obs['V033']
    base = 'https://www.eia.gov/electricity/data/eia860/'
    require(urls['V033'] == [base, base + 'archive/xls/eia8602016.zip'], '调查链接')
    require(energy['sheet'] == 'Operable' and energy['columns'] == 'C G R T U'
            and set(energy['members']) == {WORKBOOK, *FORMS}, '储能表')
    values = energy['rows']
    require(set(values) == {'2', '29', '40', '75'}, '储能行号')
    require([values[k] for k in ('29', '40', '75')] == [
        ['58405', '1', '3', '3', 'PBB'], ['59661', 'TSP1', '32', '8', 'LIB'],
        ['60760', 'PE101', '8', '2', 'LIB']], '储能机组和单位')
    for kind, pages in [('form', [13, 14]), ('instructions', [16, 17])]:
        require([r[:2] for r in energy['printed_pdf'][kind]] == [[p, p] for p in pages], kind)
    report = obs['V056']
    pairs = [[4, 21], [15, 32], [73, 90], [77, 94]]
    require(report['station'] == '01368820' and report['report'] == 'NJ-00-3'
            and [r[:2] for r in report['printed_pdf']] == pairs, '年报实印页和文件页')
    require(urls['V056'] == ['https://pubs.usgs.gov/wdr/WDR-NJ-00-3/pdf/WDR-NJ-00-3.pdf#page='
                             + str(p) for _, p in pairs], '年报跳转')
    tide = obs['V206']
    require(tide['date'] == '2023-06-01' and tide['station'] == 'Quarry Bay'
            and tide['time'] == 'UTC+8', '测站')
    require(tide['daily'] == ['1', '1.54', '2.15', '0701', '1.69', '2005',
                              '1.06', '0026', '1.01', '1329'], '日表')
    require(set(tide['snapshots']) == set(SNAPS) and [tide['snapshots'][k] for k in SNAPS] == [
        ['13:20', '1.04'], ['13:25', '1.02'], ['13:30', '1.02'], ['13:35', '1.03'],
        ['19:55', '1.68'], ['20:00', '1.69'], ['20:05', '1.69'], ['20:10', '1.69'],
        ['20:15', '1.67']], '九次观测')
    archive = 'https://api.data.gov.hk/v1/historical-archive/'
    tide_csv = 'url=https%3A%2F%2Fdata.weather.gov.hk%2FweatherAPI%2Fhko_data%2Ftide%2FALL_en.csv'
    require(tide['archive_url'] == archive + 'get-file?' + tide_csv + '&time=20230601-'
            and tide['history'] == archive + 'list-file-versions?' + tide_csv
            + '&start=20230601&end=20230601', '潮位归档')
    require(urls['V206'] == ['https://www.hko.gov.hk/cis/aws/tide/daily_QUB_TIDE_2023.xml',
                             tide['archive_url'] + '1331', tide['archive_url'] + '2011'], '潮位链接')
    files = {'books/' + stem + '.html' for stem in COURSE} | {
        'books/eia8602016.zip', 'stem/nj00.pdf', 'stem/daily.xml', 'stem/history.json'
    } | {f'stem/{k}.csv' for k in SNAPS}
    require(set(data['sha256']) == files, '原件清单')
    for path, digest in {**data['sha256'], **energy['members']}.items():
        require(re.fullmatch('[0-9a-f]{64}', digest), path)


def check_energy(archive, record):
    with ZipFile(archive) as package:
        for name, digest in record['members'].items():
            raw = package.read(name)
            require(sha256(raw).hexdigest() == digest, name)
            if name == WORKBOOK:
                workbook = raw
            else:
                require(raw.startswith(b'%PDF-'), name)

    with ZipFile(BytesIO(workbook)) as book:
        def tree(name):
            return ET.fromstring(book.read('xl/' + name))

        sheet = tree('workbook.xml').find(".//{*}sheet[@name='Operable']")
        rel = sheet.attrib['{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id']
        target = tree('_rels/workbook.xml.rels').find(f"{{*}}Relationship[@Id='{rel}']")
        rows = tree(target.attrib['Target']).find('{*}sheetData')
        shared = [''.join(t.text or '' for t in s.iterfind('.//{*}t'))
                  for s in tree('sharedStrings.xml').findall('{*}si')]
        for number, expected in record['rows'].items():
            values = []
            for column in record['columns'].split():
                address = column + number
                cell = rows.find(f"{{*}}row[@r='{number}']/{{*}}c[@r='{address}']")
                require(cell is not None, address)
                value = cell.findtext('{*}v')
                values.append(shared[int(value)] if cell.get('t') == 's' else value)
            require(values == expected, 'Operable ' + number)


def check_tide(folder, record):
    # The daily file is served with an .xml suffix but its contents are JSON.
    tide = json.loads((folder / 'daily.xml').read_text(encoding='utf-8-sig'))['tide']
    month = tide['data'][5]
    require(tide['year'] == '2023' and month['month'] == '6'
            and month['dayData'][0] == record['daily'], '日表 6 月 1 日')
    times = json.loads((folder / 'history.json').read_text(encoding='utf-8'))['timestamps']
    for stamp, reading in record['snapshots'].items():
        require('20230601-' + stamp in times, '归档 ' + stamp)
        with (folder / (stamp + '.csv')).open(encoding='utf-8-sig', newline='') as src:
            rows = csv.reader(src)
            require(next(rows) == ['Tide Station', 'Date', 'Time', 'Height(m)'], stamp)
            require(next(rows) == [record['station'], record['date'], *reading], '潮高 ' + stamp)


def check_originals(folder, data):
    # The file digests bind the manually checked page numbers to these exact PDFs.
    for name, expected in data['sha256'].items():
        digest = sha256()
        with (folder / name).open('rb') as source:
            for block in iter(lambda: source.read(1 << 20), b''):
                digest.update(block)
        require(digest.hexdigest() == expected, name)
    evidence = data['observations']
    course = evidence['V030']
    for stem, anchor, phrase in zip(COURSE, course['anchors'],
                                   ('Backward Citation Tracking', 'Materials and Methods')):
        html = (folder / 'books' / (stem + '.html')).read_text(encoding='utf-8')
        content = html.partition(f'id="{anchor}"')[2].partition('id="s-lg-content-')[0]
        require(phrase in content and course['author'] in html and course['modified'] in html, stem)
    check_energy(folder / 'books' / 'eia8602016.zip', evidence['V033'])
    check_tide(folder / 'stem', evidence['V206'])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path, help='含 books、stem 的原件目录')
    args = parser.parse_args()
    data = read_manifest()
    check_manifest(data)
    if args.originals is not None:
        check_originals(args.originals, data)
        print('原件摘要、同课锚点、储能机组和潮位观测通过复验。')
    print('四项补读资料共 11 个链接，清单核对通过。')


if __name__ == '__main__':
    main()
