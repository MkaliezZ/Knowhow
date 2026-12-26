"""Sixth-grade alternatives for 21 unresolved original references. No bank reload."""
import csv
import io
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
PREVIOUS = HERE.parent / 'R741'
CONTENT = HERE.parents[1] / 'content'

# Replace R741's spreads and the lesson continued on the following page.
SINGLE_PAGE = {
    'V225': ('pep-grade6-lower-2013', 2),
    'V228': ('jijiao-grade6-upper', 83),
    'V237': ('jijiao-grade6-upper', 49),
}

TIPS = {
    'V109': '先扣除预留量，再按份数分配，最后验算总量。',
    'V224': '把每幅习惯图和行动短句配对，检查海报读者能否一眼看懂。',
    'V225': '先圈出两个高度，交换比较对象，再决定用 taller 还是 shorter。',
    'V226': '按时间分开旅行者的行动和画家的记录，再核对六月到访者。',
    'V227': '先找主持人，再按更新后的节目顺序邀请下一位。',
    'V228': '只把日期与日期对照，再说明春节的公历日期为什么要注明年份。',
    'V229': '为进步举出一个行动实例，再提出能回查的计划。',
    'V230': '把宽底和高边各自解决的问题说清楚。',
    'V231': '比较两种传信方式的共同目的，再补充在线交谈的条件。',
    'V232': '分别标出台词、动作和内心话，按先后顺序接话。',
    'V233': '先为新读者补充地点，再根据最新地图修正海报路线。',
    'V234': '分开复述双方的选择和理由，再讨论如何协商。',
    'V235': '回看开场问题，检查节能证据和结尾建议能否回答它。',
    'V236': '只改变一个试验条件，再判断记录能支持多大的结论。',
    'V237': '把同一地点两次调查的日期与植被记录配对，再说明变化。',
    'V238': '知识点主年级为七年级，六上只练一般过去时入门，保留日记时间线。',
    'V239': '分栏记录已知事实、想查的问题和调查后的发现。',
    'V240': '把传说中的观察与展品记录分开，分别说明能证明什么。',
    'V242': '根据收件人和参赛目标用 wish 表达祝愿，邀请另练。',
    'V243': '感谢卡要写出对方做过的事，再说明具体帮助。',
}


def _read(path):
    return json.loads(path.read_bytes())


def _single_page(record):
    edition, page = SINGLE_PAGE[record['id']]
    catalog = _read(CONTENT / f'textbooks/english-primary-{edition}.json')
    lesson, = (item for item in catalog['lessons']
               if item['topic'] == record['topic'] and item['printed_pages'] == [page]
               and record['section'] in item['requirements'])
    return dict(name=catalog['edition'], volume=catalog['volume'], grade=6, band='小学',
                location=f"印刷第 {page} 页 · {lesson['unit']} · {lesson['outcome']}",
                reference=lesson['reference'], diagnostic_questions=lesson['questions'])


def load_alternates():
    """Return the 20 registered pairs and V241's offline bridge in V-number order."""
    inventory = _read(CONTENT / 'standards/english-inventory.json')['en-comp-2025']
    pages = {item['section']: item['printed_page'] for item in inventory['items']}
    rows = {}
    for record in [_read(PREVIOUS / 'V109.json'), *_read(PREVIOUS / 'english.json')]:
        code, topic = record['id'], record['topic']
        if code == 'V241':
            p = _read(HERE / 'privacy.json')
            if topic != p['topic']:
                raise ValueError('V241 topic mismatch')
            rows[code] = dict(topic=topic, grade=p['topic_grade'], year=p['grade'], book=p['source'],
                              location=f"印刷第 {p['page']} 页 · {p['unit']} · {p['section']}",
                              source=p['url'], ids=[q['id'] for q in p['questions']],
                              section=p['standard'], standardUrl=p['standard_reference'],
                              use='五四学制初中六上拓展，未登记。课标仅对应小学五下人教 PEP 第 5 页的对照题。'
                                  '用虚构回帖检查作品保存、隐私和分享范围。')
            continue
        if record.get('peer', topic) != topic:
            raise ValueError(f'{code} points to a different topic')
        book = _single_page(record) if code in SINGLE_PAGE else record.get('book', record['edition'])
        section = record['section']
        # The English standard's first numbered page is PDF leaf 4.
        url = (record['standard_reference'] if code == 'V109' else
               f"{inventory['reference']}#page={pages[section] + 3}")
        stage = '五四学制初中六年级' if book['band'] == '初中' else '小学六年级'
        rows[code] = dict(topic=topic, grade=record.get('topic_grade', record['grade']), year=book['grade'],
                          book=f"{book['name']} · {book['volume']}", location=book['location'],
                          source=book['reference'], ids=book['diagnostic_questions'],
                          section=section, standardUrl=url, use=f'{stage}选练。{TIPS[code]}')
    return rows


def teacher_table(alternates):
    """Write optional practice and the outstanding original-page status side by side."""
    names = {r['id']: r['title'] for r in _read(PREVIOUS / 'english.json')}
    names['V109'] = '按给定的比拆分总量'
    privacy = _read(HERE / 'privacy.json')
    comparison = privacy['comparison_source']
    out = io.StringIO(newline='')
    writer = csv.writer(out)
    writer.writerow(['组号', '知识点', '主年级', '教材年级', '原指定资料', '原页核验状态',
                     '选练版本与册次', '教材位置', '教材原页', '基础题', '迁移题', '课标适用范围',
                     '课标条目', '课标原页', '选练提示', '五下对照教材', '五下原页', '五下基础题',
                     '五下迁移题', '知识点编号'])
    for code, row in alternates.items():
        if code == 'V109':
            original = ['Math Is Fun · Ratios', '网页未分页，印刷依据待核']
        else:
            original = ['人教 PEP（三年级起点，2024 年审定）六年级下册', '指定版活动原页待核']
        scope, extra = '选练两题均已登记', ['', '', '', '']
        if code == 'V241':
            scope = '仅五下对照题登记，六上拓展未登记'
            extra = [f"{comparison['source']} · 第 {comparison['page']} 页",
                     comparison['url'], *privacy['comparison']]
        writer.writerow([code, names[code], row['grade'], row['year'], *original,
                         row['book'], row['location'], row['source'], *row['ids'], scope,
                         row['section'], row['standardUrl'], row['use'], *extra, row['topic']])
    return out.getvalue().encode('utf-8-sig')
