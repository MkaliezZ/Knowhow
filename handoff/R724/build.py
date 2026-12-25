"""Build the R724 workbook from the shared textbook exporter and reviewed teaching notes."""
from pathlib import Path
import re
import runpy

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R723'
EXPORT = runpy.run_path(str(BASE / 'build.py'))
read, table, valid = (EXPORT[k] for k in ('read', 'table', 'valid'))


def supplement(topics, pages, notes, files, add_row):
    original = {p[0]: p for p in pages[1:]}
    evidence = {}
    for name in ['math.json', 'english.json']:
        for record in read(HERE / name):
            for group in record['groups']:
                valid(group not in evidence and original[group][12] == record['topic'], group)
                evidence[group] = record
    valid(len(evidence) == 1585, 'Reviewed textbook entries')
    # Copy only explicit printed-page labels. A file offset, a chapter start
    # inferred from the contents or a platform image number is not a page label.
    for p in original.values():
        label = re.match(r'第\s*([1-9]\d*)\s*页(?=\s*·|（国家平台| Unit \d)', p[9])
        if p[10] and not p[8] and label:
            p[8] = label[1]

    # Lessons are original exercises. Keep both their IDs and their source fields
    # separate from the textbook exercises, even when multiple volumes share one lesson.
    alternatives = {}
    for lesson in read(HERE / 'lessons.json'):
        origins = lesson['groups']
        key = lesson['topic']
        subject, main, title = topics[key]
        grade = original[origins[0]][2]
        for group in origins:
            p = original[group]
            valid(group not in alternatives and p[3] == subject and p[2] == grade and
                  main <= grade < 10 <= p[14] and not p[19], group)
        page = dict(name='教师自编', volume=f'{grade}年级适龄练习', unit=title,
                    chapter='对应原组 ' + '、'.join(origins), location='原创课堂题，教材出处见原组。')
        tasks = []
        for mode in ('basic', 'transfer'):
            task = lesson[mode]
            tasks.append(dict(id=f'R724-{origins[0]}-{mode}', topic=key, type='text',
                              transfer=mode == 'transfer', prompt=task['prompt'], accepted=[task['answer']],
                              hint='请用题中的条件说明理由。', feedback=task['explanation']))
        code = add_row(key, grade, page, '适龄练习', tasks, lesson)
        notes.append([code, lesson['note'], '可接受有依据的等义表达。'])
        for group in origins:
            alternatives[group] = pages[-1]
    valid(alternatives.keys() == {g for g, p in original.items() if p[18] == '无义教条目'}, 'Bridges')
    related = {r['group']: r for r in read(HERE / 'english-pages.json')}
    review = [['原组号', '学科', '选练年级', '主年级', '原组课标对应', '原组查阅编号', '核对依据', '课堂追问',
               '适龄练习组号', '适龄知识点', '课堂参考编号', '适龄基础题', '适龄迁移题']]
    same_page = [['原组号', '原页', '核对结果', '使用边界', '同页适龄知识点', '主年级', '栏目', '课标条目',
                  '题库基础题号', '题库迁移题号']]
    for group, r in sorted(evidence.items()):
        p = original[group]
        alt = alternatives.get(group)
        valid(p[20] == r['section'] and bool(p[19]) == (alt is None), group)
        review.append([group, p[3], p[2], p[14], p[18], p[19], r['reason'], r['tip'],
                       *([alt[0], alt[13], alt[19], alt[16], alt[17]] if alt else [''] * 5)])
        if not alt:
            continue
        if group in related:
            item = related[group]
            peer = item.get('related')
            valid(item['reference'] == p[10] and (not peer or peer['reference'] == p[10]), group)
            tail = ([peer['title'], peer['topic_grade'], peer['chapter'], peer['section'], *peer['questions']]
                    if peer else [''] * 6)
            same_page.append([group, p[10], item['status'], item['reason'], *tail])
        else:
            same_page.append([group, p[10], '同页数学', r['reason'], alt[13], alt[14], p[7],
                              r['teaching_section'], *r['alternative_questions']])
    files['teacher/选练核对.csv'] = table(review)
    files['teacher/同页参照.csv'] = table(same_page)
    files['teacher/适龄练习.md'] = (HERE / 'lessons.md').read_bytes()


if __name__ == '__main__':
    EXPORT['build'](output=HERE, revision='R724', baseline='9500f84583801042e1e67a5bbc142bb58412cc62',
                    supplement=supplement)
