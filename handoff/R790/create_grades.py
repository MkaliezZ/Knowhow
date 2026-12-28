"""Select one student textbook pair for each of the 31 science standard supplements."""
import argparse
import csv
from io import StringIO
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
CONTENT = HERE.parents[1] / 'content'
INDEX = HERE / 'grades.csv'

# Edition slot, printed page(s), file page or platform image, standard page, student label.
# Use the primary topic grade for V157 and V158 even though their original supplements are junior-level.
SELECTION = {
    'V147': (4, '10', 17, 20, '手镯和生活用品'),
    'V148': (3, '31', 39, 79, '雨前雨后的动物'),
    'V149': (16, '54', 59, 102, '小船的设计图'),
    'V150': (3, '18', 25, 35, '展台上的磁铁'),
    'V151': (3, '61', 69, 73, '月亮观察日记'),
    'V152': (2, '8', 13, 11, '和老师约好的任务'),
    'V153': (3, '28', 33, 49, '看图和读书'),
    'V154': (2, '56', 63, 84, '大家的生活空间'),
    'V155': (2, '12', 17, 79, '花坛里的发现'),
    'V156': (2, '23', 28, 29, '搅拌后再观察'),
    'V157': (6, '63', 68, 43, '吊起同一组钩码'),
    'V158': (3, '76', 81, 36, '小孔后的光屏'),
    'V159': (3, '56', 61, 12, '研究大雁的行程'),
    'V160': (3, '12', 17, 49, '辨认动物的特征'),
    'V161': (7, '29', 36, 49, '呼吸时的变化'),
    'V162': (3, '20', 26, 49, '凤仙花的生长记录'),
    'V163': (6, '70', 75, 91, '列车和模型车'),
    'V164': (5, '54', 61, 43, '小球和木块'),
    'V165': (3, '97', 102, 36, '排练室的声音'),
    'V166': (4, '63', 68, 85, '校园用水调查'),
    'V167': (6, '77', 82, 85, '回收点的告示'),
    'V168': (7, '59', 65, 85, '从矿物到制品'),
    'V169': (2, '31', 36, 29, '橡皮泥和纸盒'),
    'V170': (4, '79', 84, 79, '水在什么地方'),
    'V171': (1, '36、37、38', 39, 67, '成长记录'),
    'V172': (5, '28', 33, 20, '空气成分卡'),
    'V173': (4, '31', 36, 91, '果实和搭扣'),
    'V174': (4, '119', 124, 13, '学习记录中的星级'),
    'V175': (6, '20', 25, 85, '海洋资源分类图'),
    'V176': (4, '65', 68, 44, '太阳灶和烘干箱'),
    'V177': (7, '53', 58, 74, '给探测资料归档'),
}


def records():
    pending = json.loads((HERE.parent / 'R789/remaining.json').read_bytes())
    gaps = {r['id']: r for r in pending if r['subject'] == '科学' and r['kind'] == 'standard'}
    if gaps.keys() != SELECTION.keys():
        raise ValueError('科学课标补充登记与选练编号不符')
    pack = json.loads((CONTENT / 'subjects/science.json').read_bytes())
    topics = {t['id']: t for t in pack['topics']}
    bank = {q['id']: q for q in pack['questions']}
    rules = json.loads((CONTENT / 'standards/science.json').read_bytes())['moe-science-2025']
    volumes = {g: (f'{label}年级上册', f'{label}年级下册') for g, label in enumerate('一二三四五六', 1)}
    used = set()
    rows = []
    for code, (index, printed, leaf, page, title) in SELECTION.items():
        gap = gaps[code]
        key = gap['topic']
        topic = topics[key]
        grade = topic['grade']
        book = topic['editions'][index]
        ref = book['reference']
        mark = re.search(r'印刷第\s*([\d、]+)\s*页', book['location'])
        image = ref.endswith(f'/transcode/image/{leaf}.jpg')
        if (book.get('grade') != grade or book['volume'] not in volumes.get(grade, ())
                or not mark or mark[1] != printed or ref == gap['reference']
                or not (image or ref.endswith(f'#page={leaf}'))):
            raise ValueError(f'{code} 教材、年级或原页不符')
        pair = book['diagnostic_questions']
        questions = [bank[q] for q in pair]
        if ([q.get('transfer', False) for q in questions] != [False, True]
                or any(q['topic'] != key or q.get('preview') for q in questions)
                or len(set(pair) - used) != 2):
            raise ValueError(f'{code} 题组重复或题型不符')
        used.update(pair)
        matches = [r for r in rules if r['printed_pages'] == [page] and key in r['topics']
                   and set(pair).issubset(r['questions'])]
        if len(matches) != 1:
            raise ValueError(f'{code} 未找到唯一的两题共同课标')
        clause = matches[0]
        if (clause['reference'] != gap['reference']) != (code in ('V157', 'V158')):
            raise ValueError(f'{code} 请复查教材学段和原登记的课标学段')
        rows.append(dict(id=code, topic=key, index=index, grade=grade, printed=printed, leaf=leaf,
                         format='image' if image else 'PDF', section=clause['section'],
                         basic=pair[0], transfer=pair[1], title=title, name=book['name'],
                         volume=book['volume'], chapter=book['chapter'], reference=ref,
                         standard_reference=clause['reference'], standard_page=page))
    return rows


def document():
    rows = records()
    output = StringIO(newline='')
    writer = csv.DictWriter(output, fieldnames=list(rows[0]), lineterminator='\n')
    writer.writeheader()
    writer.writerows(rows)
    return output.getvalue().encode('utf-8-sig')


def verify():
    if INDEX.read_bytes() != document():
        raise ValueError('grades.csv 与教材、题组或课标不符')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='重新导出同年级选练表')
    if parser.parse_args().write:
        INDEX.write_bytes(document())
    verify()
    print('R790 · 31 组科学同年级选练，62 道不同题目')
