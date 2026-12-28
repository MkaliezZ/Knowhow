"""Prepare offline reading and practice. Preserve all placements but show equal pairs once."""
import argparse
from collections import Counter
import sys

from readings import HERE, load, register, require, check_index
from relations import reviewed
READER = HERE.parent / 'R808'
sys.path.insert(0, str(READER))
from build import check_archive, csv_bytes, questions, script


def collect(spans, topics):
    items, unique = [], {}
    for tid, records in spans.items():
        topic = topics[tid]
        for index, span in records.items():
            entry = span['previous']
            keys = entry.get('diagnostic_questions', [])
            key = tuple(keys)
            if keys and key in unique:
                item = unique[key]
                require((item['topic'],item['base'],item['pages'],item['location']) ==
                        (tid,span['base'],span['pages'],entry['location']), key)
                item['indices'].append(int(index))
                continue
            name = entry['name']
            sub = span['subject']
            labels = '　'.join(label + ('（第 ' + str(p) + ' 页）' if p else '（未印页码）')
                              for label,(p,_) in zip(span['labels'],span['pages'],strict=True))
            note = '　'.join(filter(None, (span.get('note'), labels)))
            item = dict(subject=sub, name=name, volume=entry['volume'],
                        uid=' · '.join((sub,name,entry['volume'])), low=entry['grade'], high=entry['grade'],
                        grade_source='登记年级', book_grade=None, topic=tid, title=topic['title'],
                        topic_grade=topic['grade'], index=int(index), indices=[int(index)],
                        unit=entry.get('unit',''), chapter=entry.get('chapter',''),
                        location=entry['location'], questions=keys, reference=entry['reference'],
                        pages=span['pages'], base=span['base'], note=note, unprinted=[])
            items.append(item)
            if keys:
                unique[key] = item
    items.sort(key=lambda r: (not r['questions'], r['subject']!='地理', r['volume'],
                              r['pages'][0][1], r['topic'], r['index']))
    table = [['编号','学科','库内年级','知识点','册次','书中页','PDF页','逐页入口','原登记编号','知识点编号','基础题','迁移题']]
    for j, item in enumerate(items,1):
        item['id'] = f'P{j:02}'
        table.append([item[k] for k in ('id','subject','low','title','volume')]
                     + ['、'.join(str(p or '未印码') for p,_ in item['pages']),
                        '、'.join(str(n) for _,n in item['pages']),
                        ' '.join(item['base']+'#page='+str(n) for _,n in item['pages']),
                        '、'.join(map(str,item['indices'])), item['topic']]
                     + (item['questions'] or ['','']))
    require((len(items),len(unique),sum(len(i['indices']) for i in items)) == (59,31,88), 'placement counts')
    return items, csv_bytes(table)


def files():
    topics, pool = load()
    index = register(topics,pool)
    check_index(index)
    items, catalog = collect(index,topics)
    tasks, answers, clauses = questions(items,pool,subjects=('geography','chemistry'),expected=62)
    for item in items:
        if not item['questions']:
            continue
        a,b = (tasks[key]['rules'] for key in item['questions'])
        common = set(a) & set(b)
        require(common, item['id'])
        if 'Weathering' in item['volume']:
            require(any('系列学业要求1（第 54 页）' in rule for _,rule in common), item['id'])
    require(Counter(q['type'] for q in tasks.values()) == {'number':4,'choice':58}, 'task types')
    require(sum('figure' in q for q in tasks.values())==3, 'figure count')
    template = (READER / 'reader.html').read_text(encoding='utf-8')
    for before, after in [
        ('R808','R813'), ('科学、化学、生物与信息科技','地理与化学'),
        ('科学 · 化学 · 生物 · 信息科技','地理 · 化学'),
        ('按页阅读与练习','读图与查证'),
        ('如 108','如 663'), ('如 水钟 PDF115','如 暗云 PDF678'),
        ('按登记年级筛选。缺少年级时，科学按册次、信息科技按知识点主年级列出。',
         '高三拓展。相同题号合并为一组。大学读本取部分图表供对读。'),
    ]:
        require(before in template, before)
        template = template.replace(before, after)
    parts = {'reader.css': (READER/'reader.css').read_bytes(), 'reader.js': (READER/'reader.js').read_bytes(),
             'data.js': script('catalog',dict(items=items,tasks=tasks))}
    tables = {'practice.csv': catalog,'standards.csv':csv_bytes(clauses)}
    teacher = '<script src="keys.js"></script><script src="relations.js"></script>'
    for name,role,extra in [('index.html','学生',''),('teacher.html','教师',teacher)]:
        parts[name] = template.replace('@@view@@',role).replace('<!--keys-->',extra).encode()
    parts.update(tables)
    parts['keys.js'] = script('answers',answers)
    parts['relations.js'] = script('relations', reviewed(items))
    parts['relations.csv'] = (HERE/'relations.csv').read_bytes()
    return parts, tables


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    args = parser.parse_args()
    full, tables = files()
    for filename, blob in tables.items():
        dest = HERE / filename
        if args.write:
            dest.write_bytes(blob)
        require(dest.read_bytes()==blob, filename)
    check_archive(HERE/'Knowhow-R813.zip',full,args.write)
    student = {name:full[name] for name in ('index.html','reader.css','reader.js','data.js')}
    check_archive(HERE/'Knowhow-R813-student.zip',student,args.write)
