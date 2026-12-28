"""Validate additions to previously unpaired books before replaying old tests."""
from functools import cache
from hashlib import sha256
import json
from pathlib import Path
import re
from runpy import run_path


HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
# Only these additions overlap archived checks. Each tuple fixes
# the first free edition index in the prior catalog and the new printed folio.
PLACEMENTS = {
    'R761': {'V189': (4, 25), 'V194': (8, 45), 'V195': (3, 3),
             'V201': (3, 34), 'V133': (4, 82)},
    'R762': {'V181': (5, 23), 'V186': (4, 45), 'V188': (7, 13),
             'V191': (4, 19), 'V199': (4, 66), 'V200': (4, 84),
             'V218': (6, 56), 'V219': (6, 96), 'V221': (5, 76)},
    'R763': {'V009': (3, 56), 'V095': (4, 28), 'V182': (5, 11),
             'V183': (6, 24), 'V187': (5, 45)},
    'R764': {'V180': (5, 7), 'V204': (5, 98), 'V157': (3, 13), 'V158': (5, 158),
             'V167': (4, 48)},
    'R766': {'V008': (3, 30), 'V093': (3, 46), 'V096': (4, 8), 'V134': (5, 4)},
    'R767': {'V098': (5, 11), 'V206': (5, 16), 'V217': (4, 93), 'V220': (5, 62)},
    'R768': {'V007': (3, 34), 'V157': (4, 115), 'V158': (6, 90), 'V167': (5, 105)},
    'R769': {'V040': (8, 1), 'V056': (7, 175), 'V208': (3, 89), 'V209': (2, 19),
             'V210': (2, 9), 'V211': (3, 86), 'V212': (2, 71), 'V213': (3, 32),
             'V214': (2, 82), 'V222': (2, 44), 'V223': (2, 45)},
    'R771': {'V104': (9, 243), 'V108': (10, 68)},
    'R773': {'V069': (4, 16), 'V078': (5, 45), 'V055': (12, None)},
    'R774': {'V077': (4, None), 'V076': (4, None), 'V033': (11, 11), 'V039': (5, 24), 'V045': (4, 48)},
    'R775': {'V012': (2, 7), 'V013': (2, None), 'V014': (4, None), 'V015': (4, 6), 'V036': (5, 39)},
    'R776': {'V038': (8, 1), 'V058': (5, 3), 'V059': (4, None), 'V060': (5, None),
             'V061': (7, None), 'V142': (6, None)},
    'R779': {'V079': (6, 39)},
    'R778': {'V078': (6, 'A1042'), 'V048': (6, None)},
    'R780': {'G4-55-1': (2, 55), 'G4-57-1': (3, 57), 'G4-61-1': (2, 61),
             'G5-19-1': (5, 19), 'G5-35-1': (5, 35), 'G6-20-1': (5, 20),
             'G6-56-1': (3, 56), 'G7-31-1': (5, 31), 'V056': (8, 5)},
    'R781': {'V038': (9, 4), 'V039': (6, 4), 'V040': (9, 12), 'V040A': (10, 3), 'V040B': (11, 5)},
    'R782': {'V016': (2, None)},
    'R783': {'V049': (6, 7), 'V051': (6, 70), 'V056': (9, 170)},
    'R787': {'V016': (3, 10), 'V157': (5, 59), 'V158': (7, 23), 'V159': (3, 56),
             'V160': (3, 12), 'V161': (7, 29), 'V162': (4, 57), 'V163': (7, 36),
             'V164': (5, 54), 'V165': (3, 97), 'V166': (6, 80), 'V167': (6, 77),
             'V168': (8, 76), 'V169': (3, 3), 'V170': (4, 79)},
    'R789': {'V051': (7, 13), 'V135': (4, 120)},
    'R790': {'V020': (4, 20), 'V048': (7, 1), 'V157': (6, 63), 'V158': (8, 8),
             'V173': (4, 31), 'V173B': (5, 78), 'V174': (4, 119), 'V174B': (5, 2),
             'V175': (6, 20), 'V175B': (7, 56), 'V176': (6, 83), 'V176B': (7, 51),
             'V177': (7, 53), 'V177B': (8, 44)},
}
GRADES = {
    'R763': {'V009': 10, 'V095': 10, 'V182': 3, 'V183': 3, 'V187': 2},
    'R764': {'V180': 1, 'V204': 4, 'V157': 9, 'V158': 7, 'V167': 4},
    'R766': {'V008': 6, 'V093': 10, 'V096': 10, 'V134': 11},
    'R767': {'V098': 11, 'V206': 6, 'V217': 10, 'V220': 11},
    'R768': {'V007': 2, 'V157': 8, 'V158': 8, 'V167': 4},
    'R769': {'V040': 12, 'V056': 12, 'V208': 10, 'V209': 11, 'V210': 11, 'V211': 11,
             'V212': 11, 'V213': 11, 'V214': 11, 'V222': 10, 'V223': 10},
    'R771': {code: 12 for code in PLACEMENTS['R771']},
    'R773': {'V069': 10, 'V078': 12, 'V055': 12},
    'R774': {code: 12 for code in PLACEMENTS['R774']},
    'R775': {code: 12 for code in PLACEMENTS['R775']},
    'R776': {code: 10 if code == 'V142' else 12 for code in PLACEMENTS['R776']},
    'R779': {'V079': 10},
    'R778': {code: 12 for code in PLACEMENTS['R778']},
}
R764_BOOKS = {
    'V157': ('华东师范大学出版社《科学》（2022年版课程标准修订教材）', '科学九年级上册'),
    'V158': ('浙江教育出版社《科学》（2022年版课程标准修订教材）', '科学七年级上册'),
    'V167': ('澳大利亚塔斯马尼亚州自然资源与环境厅（科学补充阅读）', 'WASTE A Teaching Manual · Grade 4 – Plastic'),
}
R766_BOOKS = {
    'V134': ('PLOS Biology（科学史与文献阅读）', '2017 年第 15 卷第 4 期 · e2001438'),
}
R767_BOOKS = {
    'V206': ('香港天文台（小学科学拓展阅读）', '《香港氣象及潮水觀測摘要》2023'),
}
R768_BOOKS = {
    'V157': ('人教版物理（2022课标）', '八年级下册'),
    'V158': ('人教版物理（2022课标）', '八年级上册'),
    'V167': ('统编版道德与法治（五四学制）', '四年级下册'),
}
R769_BOOKS = {
    'V040': ('人民日报海外版（高三地理专题阅读）', '2017年8月15日 · 头版'),
    'V056': ('美国地质调查局（水资源年报）', 'Water Resources Data—New Jersey, Water Year 2002, Volume 3'),
}
R771_WEB = {'V066': 0, 'V067': 0, 'V087': 1}
R773_BOOKS = {
    'V078': ('欧盟官方公报（国际会计准则选读）', '2023 年 L 237 · IAS 7 现金流量表'),
}
R773_DATA = 'https://figshare.com/articles/dataset/Species_Studied_Geography/26122111'
R774_BOOKS = {
    'V033': ('美国能源信息署（储能报告）', 'Battery Storage in the United States: An Update on Market Trends（2020 年版）'),
    'V039': ('中国地质调查局主管《钻探工程》（专题阅读）', '2022 年第 49 卷第 3 期'),
    'V045': ('科技部全民应急科普丛书（专题阅读）', '自然灾害篇 · 地震应急避险'),
}
R774_DATA = 'https://www.stats.gov.cn/sj/zxfb/202501/P020250127324149881531.xlsx'
R775_BOOKS = {
    'V036': ('世界气象组织（国际云图手册）', 'International Cloud Atlas · Volume I（1956 年版）'),
}
R776_FIELD = ('英国 WJEC 与 Field Studies Council（地理野外实习拓展）', 'Glaciated Landscapes')
R776_BOOKS = {
    'V038': ('香港文汇报（菲律賓版）', '2025年5月6日 · 文匯要聞'),
    'V058': ('英国 Field Studies Council（野外研究期刊）', 'Field Studies · Mapping Diversity in Pembrokeshire（2016 年）'),
    'V059': R776_FIELD,
    'V060': R776_FIELD,
    'V061': ('英国皇家地理学会（河流教学材料）', 'River basins and their management'),
    'V142': ('美国国家癌症研究所（公众教育读本旧版）', 'Cancer Screening Overview (PDQ®) · Patient Version（2017年4月25日更新）'),
}
SUPPLEMENTS = {'R764': (R764_BOOKS, 'standard'), 'R766': (R766_BOOKS, 'web'),
               'R767': (R767_BOOKS, 'data'), 'R768': (R768_BOOKS, 'standard'),
               'R769': (R769_BOOKS, 'web'), 'R773': (R773_BOOKS, 'web'),
               'R774': (R774_BOOKS, 'web'), 'R775': (R775_BOOKS, 'web'),
               'R776': (R776_BOOKS, 'web')}


@cache
def additions(release='R761'):
    if release == 'R789':
        return _pages_r789()
    if release in ('R780', 'R781', 'R782', 'R783', 'R787', 'R790'):
        # New readings, not resolutions of the remaining original-source gaps.
        pages = json.loads((HANDOFF / release / 'pages.json').read_bytes())
        if release in ('R787', 'R790'):
            prior = 'R785' if release == 'R787' else 'R789'
            gaps = {r['id']: r for r in json.loads((HANDOFF / prior / 'remaining.json').read_bytes())}
        if [row['id'] for row in pages] != list(PLACEMENTS[release]):
            raise ValueError(f'Unexpected {release} readings or order')
        for row in pages:
            code = row['id']
            pair = [f"{row['topic']}.{release.lower()}-{code.lower()}-{mode}" for mode in ('basic', 'transfer')]
            subject = '信息科技' if release == 'R782' else '地理'
            grade = primary = 12
            if release in ('R787', 'R790'):
                gap = gaps[code[:4]]
                subject = gap['subject']
                if release == 'R787':
                    grade = 12 if code == 'V016' else 8 if code in ('V157', 'V158') else 4
                    primary = {'V157': 6, 'V158': 5, 'V169': 3}.get(code, grade)
                else:
                    grade = {'V020': 10, 'V048': 12}.get(code, 6)
                    primary = 12 if grade >= 10 else 5 if code[:4] in ('V158', 'V176') else 6
                if (row['topic'] != gap['topic'] or row['new'] is not True
                        or (row['name'], row['volume']) == (gap['edition'], gap['volume'])
                        or row['pdf'] != row['leaf'] or row['format'] != 'PDF'
                        or not row['reference'].endswith(f"#page={row['pdf']}")):
                    raise ValueError(f'{code}: wrong {release} supplementary reading')
            end = 11 if release == 'R790' and code == 'V020' else grade
            if ((row['index'], row['printed']) != PLACEMENTS[release][code]
                    or (row['subject'], row['grade'], row['topic_grade'], row['end_grade'])
                    != (subject, grade, primary, end)
                    or row['questions'] != pair):
                raise ValueError(f'{code}: unexpected {release} placement or question pair')
            if release != 'R780' and (row['original'] != code[:4] or row['counts_as_original_page'] is not False):
                raise ValueError(f'{code}: keep the original {release} web gap')
        return {row['id']: row for row in pages}
    prior = {'R761': 'R754', 'R762': 'R761', 'R763': 'R762', 'R764': 'R763',
             'R766': 'R764', 'R767': 'R766', 'R768': 'R767', 'R769': 'R768',
             'R771': 'R769', 'R773': 'R771', 'R774': 'R773', 'R775': 'R774',
             'R776': 'R775', 'R778': 'R777', 'R779': 'R778'}[release]
    old = {r['id']: r for r in json.loads((HANDOFF / prior / 'remaining.json').read_bytes())}
    if release == 'R776':
        # All six new selections use other volumes. Keep the ordered R775 gap set.
        if ((HANDOFF / release / 'pages.json').exists() or len(old) != 146
                or old['V038']['topic'] != old['V043']['topic']):
            raise ValueError('R776 must preserve the prior web registrations')
        pages = []
    else:
        pages = json.loads((HANDOFF / release / 'pages.json').read_bytes())
    books, kind = SUPPLEMENTS.get(release, ({}, None))
    if release == 'R778':
        page, = pages
        web, = json.loads((HANDOFF / release / 'web.json').read_bytes())
        if (page['id'] != 'V078' or page['leaf'] != 8 or not page['reference'].endswith('#page=8')
                or web['id'] != 'V048' or web['leaf'] is not None
                or any(old[row['id']]['kind'] != 'web' for row in (page, web))):
            raise ValueError('R778 must separate IAS 7 folio A1042 from the unpaginated V048 charts')
        pages.append(web)
    if release in ('R773', 'R774'):
        # Each release has one paginated original and an unpaginated companion dataset.
        primary, code, kind_data, url = {
            'R773': ('V069', 'V055', 'SHP', R773_DATA),
            'R774': ('V077', 'V076', 'XLSX', R774_DATA),
        }[release]
        data, = json.loads((HANDOFF / release / 'data.json').read_bytes())
        if (data['id'] != code or data['format'] != kind_data or data['reference'] != url
                or data['reader'] != old[code]['reference'] or data['leaf'] is not None
                or [p['id'] for p in pages] != [primary]):
            raise ValueError(f'Expected one original {release} page and the unpaginated {code} companion')
        if release == 'R774' and (pages[0]['format'] != 'PDF' or pages[0]['leaf'] != 4
                                  or not pages[0]['reference'].endswith('#page=4')):
            raise ValueError('V077 must use the fourth PDF leaf without a printed folio')
        pages.append(data)
    if books:
        other = json.loads((HANDOFF / release / 'alternates.json').read_bytes())
        if ({p['id'] for p in pages} != PLACEMENTS[release].keys() - books.keys()
                or {p['id'] for p in other} != books.keys()):
            raise ValueError(f'Unexpected {release} original or supplementary practice')
        pages.extend(other)
    out = {}
    for row in pages:
        code = row['id']
        if code not in PLACEMENTS[release]:
            continue
        index, printed = PLACEMENTS[release][code]
        gap = old[code]
        if release in GRADES:
            first = GRADES[release][code]
            last = 12 if row['subject'] == '艺术' else first
            if (row['grade'], row['end_grade']) != (first, last):
                raise ValueError(f'{code}: unexpected {release} textbook grade')
        book = gap['edition'], gap['volume']
        if code in books:
            if gap['kind'] != kind or book == books[code]:
                raise ValueError(f'{code}: supplementary book must preserve the {kind} gap')
            book = books[code]
        token = code.lower() if release in ('R771', 'R773', 'R774', 'R775', 'R776', 'R778', 'R779') else f'p{printed}'
        pair = [f"{gap['topic']}.{release.lower()}-{token}-{mode}" for mode in ('basic', 'transfer')]
        if (code in out or row['index'] != index or row['printed'] != printed
                or (row['name'], row['volume']) != book
                or (row['topic'], row['subject']) != (gap['topic'], gap['subject'])
                or row['questions'] != pair or row['new'] is not True):
            raise ValueError(f'{code}: unexpected {release} book, page or question pair')
        out[code] = row
    if out.keys() != PLACEMENTS[release].keys():
        raise ValueError(f'Missing {release} additions to previously unpaired books')
    return out


def _without(release, code, topic, books):
    """Return a view with only the exact, indexed later placement removed."""
    if code not in PLACEMENTS[release]:
        return books
    row = additions(release)[code]
    index = row['index']
    expected = {k: row[k] for k in ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')}
    # V008 is the first year of lower secondary under the Shanghai 5+4 system.
    band = '小学' if row['grade'] <= 6 and code != 'V008' else '初中' if row['grade'] <= 9 else '高中'
    expected.update(band=band, diagnostic_questions=row['questions'])
    if row['subject'] == '艺术':
        first = 10 if code in ('V208', 'V217', 'V222', 'V223') else 11
        if (row['grade'], row['end_grade']) != (first, 12):
            raise ValueError(f'{code}: unexpected art grade range')
        expected['grade_range'] = [first, 12]
    elif release == 'R790' and code == 'V020':
        expected['grade_range'] = [10, 11]
    else:
        if row['end_grade'] != row['grade']:
            raise ValueError(f'{code}: unexpected single-grade placement')
        expected['grade'] = row['grade']
    if (topic['id'] != row['topic'] or index >= len(books)
            or books[index] != expected or books.count(expected) != 1):
        raise ValueError(f'{code}: {release} edition changed or duplicated')
    return books[:index] + books[index + 1:]


@cache
def _scans():
    result = {}
    for row in json.loads((HANDOFF / 'R777/scans.json').read_bytes()):
        for placement in row['placements']:
            index = placement['index']
            books = result.setdefault(placement['topic'], {})
            if index in books:
                raise ValueError('Duplicate R777 scan placement')
            books[index] = row, placement['previous_reader']
    return result


@cache
def _restore_scans():
    return run_path(str(HANDOFF / 'R777/build.py'))['archived_entry']


def _without_readings(release, topic, books):
    # Remove the highest slot first for R780 G4-55/57 and R781 V040/A/B.
    for code, row in reversed(additions(release).items()):
        if topic['id'] == row['topic']:
            books = _without(release, code, topic, books)
    return books


@cache
def _science_r783():
    """Freeze the exact 170 catalogue-only entries as they appeared in R782."""
    changes = {}
    previous = []
    for row in json.loads((HANDOFF / 'R783/science.json').read_bytes()):
        key, index = row['topic'], row['index']
        old, new = row['previous'], row['current']
        entries = changes.setdefault(key, {})
        if (index in entries or new['location'] == old['location'] or new['reference'] == old['reference']
                or new != dict(old, location=new['location'], reference=new['reference'])
                or not new['reference'].endswith(f"#page={row['pdf']}")
                or not new['location'].startswith(f"印刷第{row['printed']}页（PDF第{row['pdf']}页）")):
            raise ValueError(f'{key}: unexpected R783 textbook correction at {index}')
        entries[index] = (old, new)
        previous.append((key, index, old))
    baseline = json.dumps(sorted(previous), sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if (len(previous) != 170 or len(changes) != 140
            or sha256(baseline.encode()).hexdigest() != '5d4279afb721fed6fedc0ab1b9a1370ae1be2afebccb9c567f90cecd759a35b3'):
        raise ValueError('R783 previous entries do not match the R782 science catalogue')
    return changes


R784_UNITS = {
    'physics.distinguish-below-audible-and-above-audible-sound-from-sound-that-is-simply-weak': '声音的特性',
    'physics.trace-light-from-a-source-via-a-nonluminous-object-to-the-eye-and-locate-an-obstruction': '光的反射',
    'physics.predict-the-direction-of-density-change-from-volume-change-at-constant-mass': '密度',
}


@cache
def _locations(release):
    """Pin pre-update entries, including the explicit unit and lesson corrections."""
    if release == 'R792':
        return _science_r792()
    if release == 'R789':
        return _scans_r789()
    if release == 'R788':
        return _web_r788()
    count, topics, digest = {
        'R784': (284, 245, 'd9e8a97cf897584f07e318d79831c35abe48451e17a871d75540b4ca7dbbdb7a'),
        'R785': (64, 64, '0e8335e3eecb97cb4d63ea9f1bd104eb4fd9c77a30dfda0241d418114dc95ca0'),
        'R786': (539, 438, '8fdeee9ddc5516b86c7b1f41ea60f22961fe427727b5018a01235ef30b427127'),
    }[release]
    changes = {}
    previous = []
    for row in json.loads((HANDOFF / release / 'locations.json').read_bytes()):
        key, index = row['topic'], row['index']
        old, new = row['previous'], row['current']
        entries = changes.setdefault(key, {})
        expected = dict(old, location=new['location'], reference=new['reference'])
        if release == 'R784' and key in R784_UNITS and index == 0:
            expected['unit'] = R784_UNITS[key]
        if release == 'R786':
            # Preserve the full platform reader and all existing lesson-level question IDs.
            expected['reader'] = old['reference']
            if key == 'history.southwestern-associated-university-wartime-curricular-continuity' and index == 0:
                expected.update(unit='文化的传承与保护', chapter='第14课 文化传承的多种载体及其发展')
                if (row['scope'], row['printed'], row['pdf']) != ('conflict', 81, 86):
                    raise ValueError('R786: wrong lesson for the wartime university')
            uid = old['reference'].split('contentId=')[1].split('&')[0]
            if (new['reference'] != f"https://jks-ai.bdfz.net/pdf/{uid}#page={row['pdf']}"
                    or not key.startswith(row['stem'] + '.')):
                raise ValueError(f'{key}: wrong R786 book or PDF page at {index}')
        elif old.get('diagnostic_questions'):
            raise ValueError(f'{key}: expected an unpaired {release} reading at {index}')
        if (index in entries or new != expected
                or new['reference'] == old['reference'] or new['location'] == old['location']):
            raise ValueError(f'{key}: unexpected {release} textbook correction at {index}')
        entries[index] = (old, new)
        previous.append((key, index, old))
    baseline = json.dumps(sorted(previous), sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if (len(previous), len(changes), sha256(baseline.encode()).hexdigest()) != (count, topics, digest):
        raise ValueError(f'{release} previous entries do not match the preceding catalogue')
    return changes


def _restore_locations(release, key, books):
    for index, (old, new) in _locations(release).get(key, {}).items():
        if index >= len(books) or books[index] != new:
            raise ValueError(f'{key}: changed {release} textbook placement at {index}')
        books[index] = old.copy()


@cache
def journal_r785():
    row = json.loads((HANDOFF / 'R785/journal.json').read_bytes())
    topic = 'geography.climate-warming-ecosystem-phenology-range-and-controls'
    gap, = [r for r in json.loads((HANDOFF / 'R782/remaining.json').read_bytes()) if r['id'] == 'V055']
    book = row['current']
    if ((row['id'], row['topic'], row['index'], row['printed'], row['pdf']) != ('V055', topic, 13, 8, 8)
            or (gap['kind'], gap['subject'], gap['topic']) != ('index', '地理', topic)
            or row['subject'] != gap['subject'] or row['previous'] != gap['reference']
            or row['doi'] != '10.1111/gcb.17408'
            or (book['name'], book['volume'], book['grade']) != (gap['edition'], gap['volume'], 12)
            or book['reference'] != f"https://onlinelibrary.wiley.com/doi/pdfdirect/{row['doi']}#page=8"
            or book['reader'] != f"https://doi.org/{row['doi']}"
            or book['diagnostic_questions'] != [f'{topic}.r785-edges-{k}' for k in ('basic', 'transfer')]):
        raise ValueError('V055: expected the original publication and its R785 page-eight pair')
    return row


def _web_r788():
    """Freeze the exact indexed web changes, including both readings of a shared topic."""
    rows = json.loads((HANDOFF / 'R788/changes.json').read_bytes())
    prior = sorted((r['topic'], r['index'], r['previous']) for r in rows)
    baseline = json.dumps(prior, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if sha256(baseline.encode()).hexdigest() != '58755d42235d92b1d0fc4e92a8e998ea3b486cf989271db36e6690361ed747f6':
        raise ValueError('R788 previous entries do not match the R787 catalogue')
    anchors = {r['id']: r for r in json.loads((HANDOFF / 'R788/anchors.json').read_bytes())}
    changes = {}
    for row in rows:
        code, key, index = row['id'], row['topic'], row['index']
        old, new = row['previous'], row['current']
        anchor = anchors[code]
        expected = dict(old, reader=anchor['reader'])
        if row['subject'] == '思想政治' and not old.get('diagnostic_questions'):
            pair = [f'{key}.r788-{code.lower()}-{mode}' for mode in ('basic', 'transfer')]
            expected.update(location=new['location'], diagnostic_questions=pair)
        entries = changes.setdefault(key, {})
        if (index in entries or new == old or new != expected
                or (anchor['topic'], anchor['index'], anchor['subject']) != (key, index, row['subject'])
                or (anchor['reference'], anchor['questions']) != (old['reference'], new['diagnostic_questions'])):
            raise ValueError(f'{key}: invalid R788 reading at {index}')
        entries[index] = (old, new)
    return changes


def _pages_r789():
    gaps = {r['id']: r for r in json.loads((HANDOFF / 'R785/remaining.json').read_bytes())}
    pages = json.loads((HANDOFF / 'R789/pages.json').read_bytes())
    # Only V205 gained a pair in its existing slot. The others use new books.
    expected = dict(PLACEMENTS['R789'], V205=(1, 59))
    if len(pages) != len(expected) or {p['id'] for p in pages} != expected.keys():
        raise ValueError('Unexpected R789 readings')
    for page in pages:
        code = page['id']
        gap = gaps[code]
        original = code == 'V205'
        pair = [f"{gap['topic']}.r789-{code.lower()}-{mode}" for mode in ('basic', 'transfer')]
        if ((page['index'], page['printed']) != expected[code]
                or (page['topic'], page['subject']) != (gap['topic'], gap['subject'])
                or ((page['name'], page['volume']) == (gap['edition'], gap['volume'])) != original
                or page['counts_as_original_page'] is not original or page['original'] != code
                or page['questions'] != pair or page['new'] is not True):
            raise ValueError(f'{code}: wrong R789 reading, source or pair')
    return {p['id']: p for p in pages}


def _scans_r789():
    """Recover the R780 image records without treating file numbers as folios."""
    rows = json.loads((HANDOFF / 'R789/changes.json').read_bytes())
    prior = sorted((r['topic'], r['index'], r['previous']) for r in rows)
    baseline = json.dumps(prior, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    # Four placements at rjxx3/76 and one at rjxx5/63 keep their original scans.
    if len(rows) != 331 or sha256(baseline.encode()).hexdigest() != 'f5f46a1c3d0124bcc7404f768180cc0599f6d93001ddead14f22adc0e60dc7f4':
        raise ValueError('R789 must preserve the 331 previous science and geography entries')
    tide = additions('R789')['V205']
    changes = {}
    for row in rows:
        key, index = row['topic'], row['index']
        old, new = row['previous'], row['current']
        expected = dict(old, location=new['location'], reference=new['reference'])
        if key == tide['topic']:
            if ((index, row['printed'], row['pdf'], new['grade']) != (1, 59, 59, 12)
                    or any(tide[k] != new[k] for k in ('location', 'reference', 'unit', 'chapter', 'reader'))):
                raise ValueError('V205: expected the original tide reading on page 59')
            expected['diagnostic_questions'] = tide['questions']
        entries = changes.setdefault(key, {})
        # The original filenames in elective 7 include 04.jpg and 05.jpg.
        scan = re.fullmatch(r'https://www\.dljs\.net/uploads/allimg/rjxx([1-7])/(\d+)\.jpg', old['reference'])
        if (index in entries or new != expected
                or row['subject'] != ('科学' if key == tide['topic'] else '地理')
                or not scan or (int(scan[1]), int(scan[2])) != (row['book'], row['image'])
                or not new['reference'].endswith(f"#page={row['pdf']}")
                or not new['location'].startswith(f"印刷第{row['printed']}页")):
            raise ValueError(f'{key}: invalid R789 page mapping at {index}')
        entries[index] = (old, new)
    return changes


def _science_r792():
    """R792 attached exercises to existing standards, without changing any book."""
    rows = json.loads((HANDOFF / 'R792/pages.json').read_bytes())
    prior = sorted((r['id'], r['topic'], r['index'], r['printed'], r['previous']) for r in rows)
    baseline = json.dumps(prior, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
    if sha256(baseline.encode()).hexdigest() != '6e7ad3f04fcb10a2511901e5c6911418523f3575df8573e48155ac2521386a72':
        raise ValueError('Expected the 31 original R791 science curriculum placements')
    reused = sorted((r['id'], r['questions']) for r in rows if r['direct'])
    selected = json.dumps(reused, ensure_ascii=False, separators=(',', ':'))
    if sha256(selected.encode()).hexdigest() != '7032ee492ad8446e09c03e6f8a9299b46a74a113646e1835dfa049640da425fc':
        raise ValueError('Expected the 29 R792 pairs selected from existing curriculum clauses')
    changes = {}
    for row in rows:
        code, key, i = row['id'], row['topic'], row['index']
        pair = row['questions']
        if (not row['chapter'].strip() or len(set(pair)) != len(pair) or len(pair) != 2
                or not all(q.startswith(key + '.') for q in pair)):
            raise ValueError(f'{code}: invalid R792 curriculum selection')
        if code in ('V157', 'V158') and pair != [
                f'{key}.r792-{code.lower()}-{mode}' for mode in ('basic', 'transfer')]:
            raise ValueError(f'{code}: expected the R792 junior extension')
        old = row['previous']
        changes[key] = {i: (old, dict(old, chapter=row['chapter'], diagnostic_questions=pair))}
    return changes


def before_r793(topic):
    """Restore the archived V087 link only after checking the current MIT anchor."""
    books = topic['editions'].copy()
    if topic['id'] == 'politics.socrates-plato-aristotle-definitions-and-forms':
        url = 'https://classics.mit.edu/Plato/republic.7.vi.html'
        if books[1]['reference'] != url or books[1]['reader'] != url + '#985':
            raise ValueError('V087: expected the passage on visible things and ideas')
        books[1] = dict(books[1], reader=url + '#429')
    return books


def before_r792(topic):
    books = before_r793(topic)
    if topic['id'].startswith('science.'):
        _restore_locations('R792', topic['id'], books)
    return books


def before_r792_bank(bank):
    """Replay just the three R792 wording corrections in a full or filtered bank."""
    rows = json.loads((HANDOFF / 'R792/clarifications.json').read_bytes())

    def canonical(value):
        return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))

    # Pin both complete versions of the V163, V167 and V170 questions.
    expected = 'd26dd53dd356022e8d28841c87ea48863fadafe99e048c38ca1be4ed8cb13073'
    if sha256(canonical(rows).encode()).hexdigest() != expected:
        raise ValueError('Unexpected R792 science wording corrections')
    restored = bank.copy()
    for row in rows:
        key = row['id']
        if key in bank:
            if canonical(bank[key]) != canonical(row['current']):
                raise ValueError(f'{key}: R792 question changed before archive replay')
            restored[key] = row['previous']
    return restored


def before_r790(topic):
    return _without_readings('R790', topic, before_r792(topic))


def before_r789(topic):
    books = before_r790(topic)
    if topic['id'].startswith(('geography.', 'science.')):
        _restore_locations('R789', topic['id'], books)
    return _without_readings('R789', topic, books)


def before_r788(topic):
    books = before_r789(topic)
    _restore_locations('R788', topic['id'], books)
    return books


def before_r787(topic):
    return _without_readings('R787', topic, before_r788(topic))


def before_r786(topic):
    books = before_r787(topic)
    if topic['id'].startswith(('science.', 'history.')):
        _restore_locations('R786', topic['id'], books)
    return books


def before_r785(topic):
    books = before_r786(topic)
    key = topic['id']
    if key.startswith(('chemistry.', 'biology.', 'geography.', 'physics.')):
        _restore_locations('R785', key, books)
    if key.startswith('geography.') and key == journal_r785()['topic']:
        row = journal_r785()
        if books[row['index']:] != [row['current']]:
            raise ValueError('V055: changed or duplicated R785 reading')
        books.pop()
        prior = json.dumps(books, sort_keys=True, ensure_ascii=False, separators=(',', ':'))
        if sha256(prior.encode()).hexdigest() != '23c42e5cacba61e55800a35c5d7928a681eb1b2c6fbb72df8b50b306ecac10e7':
            raise ValueError('V055: earlier catalogue, web or data entries changed')
    return books


def before_r784(topic):
    books = before_r785(topic)
    if topic['id'].startswith(('science.', 'physics.')):
        _restore_locations('R784', topic['id'], books)
    return books


def before_r783(topic):
    books = before_r784(topic)
    if topic['id'].startswith('geography.'):
        return _without_readings('R783', topic, books)
    if not topic['id'].startswith('science.'):
        return books
    for index, (old, new) in _science_r783().get(topic['id'], {}).items():
        if index >= len(books) or books[index] != new:
            raise ValueError(f"{topic['id']}: changed R783 textbook placement at {index}")
        books[index] = old.copy()
    return books


def before_r782(topic):
    return _without_readings('R782', topic, before_r783(topic))


def before_r781(topic):
    return _without_readings('R781', topic, before_r782(topic))


def before_r780(topic):
    return _without_readings('R780', topic, before_r781(topic))


def before_r779(topic):
    books = before_r780(topic)
    if topic['id'] == additions('R779')['V079']['topic']:
        books = _without('R779', 'V079', topic, books)
    for index, (row, _) in _scans().get(topic['id'], {}).items():
        books[index] = _restore_scans()(books[index], row)
    return books


def before_r778(topic):
    """Remove the appended pair for every view of its topic, including V096."""
    books = before_r779(topic)
    for code, row in additions('R778').items():
        if topic['id'] == row['topic']:
            return _without('R778', code, topic, books)
    return books


def before_r777(topic):
    """Undo the indexed screen and caption corrections for frozen edition hashes."""
    books = before_r778(topic)
    for index, (row, reader) in _scans().get(topic['id'], {}).items():
        book = books[index].copy()
        if (book['reference'] != row['reference'] or book.get('reader') != row['reader']
                or ('reader' in book) != (row['reader'] is not None)):
            raise ValueError(f"{topic['id']}: unexpected R777 image or screen at {index}")
        book.pop('reader', None)
        if reader is not None:
            book['reader'] = reader
        books[index] = book
        # The science diagram and the two R758 marine scans already had
        # unnumbered captions. Only their reader links could have changed.
        image = str(row['image'])
        if topic['subject'] == '科学' or (row['book'] == 2 and image in ('8', '84')):
            continue
        prefix = re.match(r'电子书影第([0-9、]+)页（按文件编号定位）', book['location'])
        if not prefix or prefix[1].split('、')[0] != image:
            raise ValueError(f"{topic['id']}: incorrect R777 scan number at {index}")
        number = prefix[1]
        if book.get('diagnostic_questions'):
            token = f' · 书影{image} · '
            if number != image or book['chapter'].count(token) != 1:
                raise ValueError(f"{topic['id']}: unexpected R777 exercise caption")
            book['chapter'] = book['chapter'].replace(token, f' · 第{image}页 · ')
            number = f' {image} '
        book['location'] = f'印刷第{number}页' + book['location'][prefix.end():]
    return books


def before_r776(code, topic):
    # The two diplomatic notices share one topic and one new newspaper reading.
    return _without('R776', 'V038' if code == 'V043' else code, topic, before_r777(topic))


def before_r775(code, topic):
    # V029 shares the storage topic, but only the V015 course acquired a tutorial page.
    return _without('R775', 'V015' if code == 'V029' else code, topic, before_r776(code, topic))


def before_r774(code, topic):
    return _without('R774', code, topic, before_r775(code, topic))


def before_r773(code, topic):
    # The EU reading and the grade-10 economic lesson are two views of one topic.
    return _without('R773', 'V078' if code == 'V096' else code, topic, before_r774(code, topic))


def before_r771(code, topic):
    books = before_r773(code, topic)
    # Kant, Feuerbach and Hegel share a topic. Restore both additions in reverse order.
    if code in ('V082', 'V104', 'V108'):
        books = _without('R771', 'V108', topic, books)
        return _without('R771', 'V104', topic, books)
    if code not in R771_WEB:
        return books
    # Aristotle and Plato share a topic for V067/V087. Restore just the
    # attached questions, keeping the original web chapters in place.
    books = books.copy()
    old = {r['id']: r for r in json.loads((HANDOFF / 'R769/remaining.json').read_bytes())}
    for key in (('V066',) if code == 'V066' else ('V067', 'V087')):
        index, gap = R771_WEB[key], old[key]
        book = books[index]
        pair = [f"{gap['topic']}.r771-{key.lower()}-{mode}" for mode in ('basic', 'transfer')]
        if (topic['id'] != gap['topic'] or gap['kind'] != 'web' or book['reference'] != gap['reference']
                or (book['name'], book['volume']) != (gap['edition'], gap['volume'])
                or book.get('diagnostic_questions') != pair):
            raise ValueError(f'{key}: unexpected R771 web practice')
        books[index] = {k: v for k, v in book.items() if k != 'diagnostic_questions'}
    return books


def before_r769(code, topic):
    return _without('R769', code, topic, before_r771(code, topic))


def before_r768(code, topic):
    return _without('R768', code, topic, before_r769(code, topic))


def before_r767(code, topic):
    primary = {'V205': 'V206', 'V029': 'V015'}.get(code, code)
    books = _without('R767', primary, topic, before_r768(code, topic))
    if primary not in ('V014', 'V015', 'V206'):
        return books
    # These three unpaginated registrations already existed at index 2.
    gap, = [r for r in json.loads((HANDOFF / 'R766/remaining.json').read_bytes()) if r['id'] == primary]
    suffixes = ('.quarry-bay-hourly-01', '.quarry-bay-hourly-02') if primary == 'V206' else ('.q1', '.q2')
    book = books[2]
    if (topic['id'] != gap['topic'] or book['reference'] != gap['reference']
            or (book['name'], book['volume']) != (gap['edition'], gap['volume'])
            or book.get('diagnostic_questions') != [gap['topic'] + suffix for suffix in suffixes]):
        raise ValueError(f'{primary}: unexpected R767 web or data attachment')
    return books[:2] + [{k: v for k, v in book.items() if k != 'diagnostic_questions'}] + books[3:]


def before_r766(code, topic):
    # An alternative source for the same topic sees exactly the same appended book.
    primary = {'V101': 'V093', 'V078': 'V096', 'V143': 'V134'}.get(code, code)
    return _without('R766', primary, topic, before_r767(code, topic))


def before_r764(code, topic):
    return _without('R764', code, topic, before_r766(code, topic))


def before_r763(code, topic):
    # V182 and V199 are the 2017 and 2022 books for one topic. Undo
    # their separate, indexed pairs in reverse order for either lookup.
    return _without('R763', 'V182' if code == 'V199' else code, topic, before_r764(code, topic))


def before_r762(code, topic):
    return _without('R762', 'V199' if code == 'V182' else code, topic, before_r763(code, topic))


def before_r761(code, topic):
    return _without('R761', code, topic, before_r762(code, topic))
