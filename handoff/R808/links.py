"""Build exact per-registration book links, including disjoint page lists."""
from collections import defaultdict
import json
from science import CONTENT, HERE, register, require, read

INDEX = CONTENT / 'textbooks/book-spans.json'
FILES = ('curriculum','subjects/science','subjects/biology','subjects/chemistry',
         'subjects/information-technology','subjects/information-technology-senior')
SUBJECTS = ('科学','化学','生物','信息科技')


def catalogs():
    topics, bank = {}, {}
    for file in FILES:
        d = read(CONTENT/(file+'.json'))
        for t in d['topics']:
            if t['subject'] in SUBJECTS:
                require(t['id'] not in topics, t['id'])
                topics[t['id']] = t
        for q in d['questions']:
            if not q.get('preview'):
                require(bank.setdefault(q['id'],q)==q,q['id'])
    return topics, bank


def spans(books, topics, bank):
    result = defaultdict(dict)

    def add(topic, index, pairs, base, subject, note='', book_grade=None):
        t = topics[topic]
        e = t['editions'][index]
        require(t['subject']==subject and str(index) not in result[topic], (topic,index))
        require(pairs and len({n for p,n in pairs})==len(pairs) and '#page=' not in base
                and all(n>0 and (p is None or p>0) for p,n in pairs), (topic,pairs))
        keys = e.get('diagnostic_questions', [])
        require(len(keys) in (0,2,4) and len(keys)==len(set(keys)), (topic,index))
        for j,key in enumerate(keys):
            q = bank[key]
            require(q['topic']==topic and bool(q.get('transfer'))==bool(j%2),key)
        row = dict(subject=subject,previous=e,base=base,pages=pairs)
        if note:
            row['note'] = note
        if book_grade:
            row['book_grade'] = book_grade
        result[topic][str(index)] = row

    # The shared curriculum has its own checked notes. A matching URL in a different
    # topic does not inherit them. Keep the entry and the page range attached to it.
    shared = {t['id'] for t in read(CONTENT/'curriculum.json')['topics'] if t['subject']=='科学'}
    notes = read(HERE/'openers.json')
    for uid,b in books.items():
        by_print = {p:n for n,p in b['leaves'].items()}
        for r in b['rows']:
            if r['topic'] in shared:
                continue
            pairs = [[p,by_print[p]] for p in r['pages']]
            require(r['entry']['reference']==b['url']+'#page='+str(r['leaf']),r['topic'])
            remarks = [notes[uid][str(n)] for _,n in pairs if str(n) in notes.get(uid,{})]
            add(r['topic'],r['index'],pairs,b['url'],'科学',' '.join(remarks))
    for stem,subject in [('chemistry','化学'),('biology','生物')]:
        for r in read(HERE/(stem+'.json'))['entries']:
            # The ten senior biology chapter openers already have their own index.
            if stem=='biology' and r['grade']==11:
                continue
            e = topics[r['topic']]['editions'][r['index']]
            require(e['reference']==r['reference'] and e.get('diagnostic_questions',[])==r['questions'], r['topic'])
            base = r['url'].split('#page=')[0]
            rows = [r,*r['continuation']]
            require(all(p['url']==base+'#page='+str(p['pdf']) for p in rows),r['topic'])
            add(r['topic'],r['index'],[[p['printed'],p['pdf']] for p in rows],base,subject,
                r.get('note',''),r.get('book_grade'))
    it = read(HERE/'it.json')
    docs = {doc['key']:doc for doc in it['documents']}
    for r in it['entries']:
        doc = docs[r['document']]
        numbers = {p['pdf']:p['printed'] for p in doc['pages']}
        require(r['reference']==topics[r['topic']]['editions'][r['index']]['reference'],r['topic'])
        add(r['topic'],r['index'],[[numbers[n],n] for n in r['source_pages']],doc['url'],'信息科技')
    return dict(result)


def render(index):
    return '{\n'+',\n'.join('  '+json.dumps(k)+': '+json.dumps(v,ensure_ascii=False,separators=(',',':'))
                            for k,v in sorted(index.items()))+'\n}\n'


def check(books):
    data = spans(books,*catalogs())
    require(INDEX.read_text(encoding='utf-8')==render(data), '原页和续读索引不符')
    return data
