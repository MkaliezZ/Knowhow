"""Join science practice pairs by the original curriculum registration."""
import csv
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R760'
CONTENT = HERE.parents[1] / 'content'
GRADES = {'V157': (8, 9), 'V158': (8, 7), 'V167': (4, 4)}


def _read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def rows() -> list[dict]:
    with (PREVIOUS / 'review.csv').open(encoding='utf-8-sig', newline='') as stream:
        archived = {r['组号']: r for r in csv.DictReader(stream)}
    result = [r | {'练习包': 'R760'} for r in archived.values() if r['科学知识点'] == r['配题知识点']]
    materials = _read(PREVIOUS / 'pages.json') + _read(PREVIOUS / 'reuse.json')
    records = {r['id']: r for r in _read(HERE / 'remaining.json')
               if r['subject'] == '科学' and r['kind'] == 'standard'}
    for p in _read(HERE / 'alternates.json'):
        code = p['id']
        old = archived[code]
        src, = p['sources']
        std, = p['standard_sources']
        if ((int(old['登记年级']), p['grade']) != GRADES[code]
                or p['topic'] != old['科学知识点'] or p['standard'] != 'moe-science-2025'
                or src['url'] != p['reference'] or src['printed'] != p['printed']
                or (src.get('image') or src['pdf']) != p['leaf'] or len(p['questions']) != 2):
            raise ValueError('Wrong supplementary source for ' + code)
        # Retain the six original registration fields, including its grade and reference.
        result.append(old | {
            '类型': '科学补充阅读' if code == 'V167' else '科学教材',
            '配题学科': p['subject'], '教材年级': str(p['grade']), '知识点主年级': str(p['topic_grade']),
            '版本': p['name'], '册次': p['volume'], '教材印刷页': str(p['printed']),
            '文件页或平台图': ('平台原图' if src.get('image') else 'PDF') + str(p['leaf']),
            '教材原页': src['url'], '其余页链接': '', '配题知识点': p['topic'],
            '配题课标条款': p['section'], '配题课标原页': std['url'],
            '基础题号': p['questions'][0], '迁移题号': p['questions'][1],
            '教材原件SHA256': src['sha256'], '练习包': 'R764',
        })
        materials.append(p | {'sha256': src['sha256']})

    if (len(records) != 31 or len(result) != 34 or len({r['组号'] for r in result}) != 34
            or {r['登记号'] for r in result} != records.keys()
            or {r['组号'] for r in result if r['练习包'] == 'R764'} != GRADES.keys()):
        raise ValueError('Expected 34 science pairs for 31 registrations')
    sources = {tuple(p['questions']): p for p in materials}
    science = _read(CONTENT / 'subjects/science.json')
    topics = {t['id']: t for t in science['topics']}
    bank = {q['id']: q for q in science['questions']}
    clauses = _read(CONTENT / 'standards/science.json')['moe-science-2025']
    used = set()
    for r in result:
        code = r['登记号']
        original = records[code]
        key = original['topic']
        topic = topics[key]
        pair = (r['基础题号'], r['迁移题号'])
        source = sources[pair]
        entry, = [e for e in topic['editions'] if e['name'] == original['edition']
                  and e['volume'] == original['volume']]
        book, = [e for e in topic['editions'] if e.get('diagnostic_questions') == list(pair)
                 and e.get('reference') == r['教材原页'] and e['chapter'] == source['chapter']]
        rule, = [c for c in clauses if c['section'] == r['配题课标条款']]
        # V162 kept the 2022 assessment PDF (p. 52) in the queue. The teaching
        # entry now uses the specific curriculum requirement on printed p. 49.
        if code == 'V162':
            if (original['reference'] != 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582355009892.pdf#page=59'
                    or entry['reference'] != 'https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743119388357.webp'
                    or rule['reference'] != entry['reference'] or rule['printed_pages'] != [49]):
                raise ValueError('Wrong V162 assessment PDF or teaching page')
        elif original['reference'] != entry['reference']:
            raise ValueError('Changed curriculum reference for ' + code)
        if (r['科学知识点'] != key or r['配题知识点'] != key or source['topic'] != key
                or r['配题学科'] != '科学' or topic['subject'] != '科学'
                or str(entry['grade']) != r['登记年级'] or str(topic['grade']) != r['知识点主年级']
                or entry['location'] != r['补充材料定位'] or entry['reference'] != r['课标书影']
                or (r['练习包'] == 'R760' and r['登记年级'] != r['教材年级'])):
            raise ValueError('Unmatched registration for ' + r['组号'])
        if (source['id'] != code or str(source['printed']) != r['教材印刷页'].split('、')[0]
                or any(source[k] != book[k] for k in ('name', 'volume', 'grade', 'reference', 'location'))
                or (book['name'], book['volume'], str(book['grade'])) != (r['版本'], r['册次'], r['教材年级'])
                or source['sha256'] != r['教材原件SHA256']):
            raise ValueError('Unmatched book for ' + r['组号'])
        if (source['section'] != rule['section']
                or rule['reference'] != r['配题课标原页'] or key not in rule['topics']
                or not set(pair) <= set(rule['questions']) or not used.isdisjoint(pair)
                or any(bank[q]['topic'] != key or bank[q].get('transfer', False) != bool(i)
                       for i, q in enumerate(pair))):
            raise ValueError('Unmatched science pair for ' + r['组号'])
        used.update(pair)
    return sorted(result, key=lambda r: r['组号'])
