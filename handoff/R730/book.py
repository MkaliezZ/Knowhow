"""Assemble every registered selection for the legacy PEP Grade 9 second-term math volume."""
from hashlib import sha256
import json
from zipfile import ZipFile

from build import (BASELINE, HERE, archive, catalog, collect, curriculum_entries, edition_note,
                   payload, prior, question_pack, read, related, render, selection, signature, table, valid)

NAME = 'Knowhow-R730-math-9.zip'


def build():
    _, _, codes, matched = catalog()
    pages = read(HERE/'volume.json')
    by_url = {r['url']: int(n) for n, r in pages.items()}
    valid(set(by_url.values()) == set(range(1, 113)), 'All textbook pages')
    with ZipFile(HERE.parent / 'R729/Knowhow-R729-handoff.zip') as z:
        rows = [r for r in payload(z, 'math-9.html')['rows'] if r['reference'] in by_url]
    rows.sort(key=lambda p: (by_url[p['reference']], p['id']))
    chapter = read(HERE/'changes.json')['M1136']
    assignments = {}
    tasks = read(HERE/'math.json')
    for key, r in matched.items():
        if r['reference'] in by_url:
            valid(r['topic'] not in assignments, key)
            assignments[r['topic']] = key
    valid(len(assignments) == 124, 'Original prompts')
    extra = read(HERE/'extra.json')
    for r in rows:
        if r['id'] in extra:
            valid(r['topic'] not in assignments, r['id'])
            assignments[r['topic']] = r['id']
    tasks.update(extra)
    valid(len(extra) == 41 and len(assignments) == 165 and len(rows) == 177, 'Full volume')
    topics, books, bank, ordinary, links = collect()
    standards = curriculum_entries()
    direct = prior['common_sections'](bank)
    files, public, teachers, seen = {}, [], [], set()
    # Reuse classroom numbers for the 124 topics also in the multi-grade workbook.
    # New question numbers are local to this volume. Bank IDs are kept in both exports.
    original, questions, solutions, sheets, keys, media = question_pack(files, codes, bank, topics, direct)
    classes = [['练习号', '知识点', '任务', '题面', '我的答案']]
    answers = [['练习号', '知识点编号', '参考答案', '解析', '教学观察']]
    guide = [['页序', '印刷页', '平台图号', '组号', '知识点编号', '知识点', '实际栏目', '原件', 'SHA-256',
              '基础课堂题', '迁移课堂题', '题库基础题', '题库迁移题', '课标条目', '考查内容', '课标印刷页', '课标原文']]
    routes = [['组号', '关联', '学科', '主年级', '知识点编号', '名称', '经由知识点', '第一步', '第二步', '基础题号', '迁移题号']]
    for r in rows:
        code, topic, url = r['id'], r['topic'], r['reference']
        seq = by_url[url]
        page = pages[str(seq)]
        if code == chapter['id']:
            r.update(chapter['after'])
        valid(topics[topic] == ('数学', 9, r['title']), code)
        valid(sum(signature(topic, 9, e) == selection(r, 9) for e in books[topic]
                  if e.get('diagnostic_questions') and 9 in prior['grades'](e, 9)) == 1, code)
        ids = r['basic'] + r['transfer']
        valid(len(ids) == 2 and all(r['section'] in direct[q] for q in ids), code)
        pair = [original(q) for q in ids]
        number = assignments[topic]
        lesson = tasks[number]
        classroom = []
        for field, mode, suffix in [('basic', '基础', 'A'), ('transfer', '迁移', 'B')]:
            key = 'N'+number+suffix
            classroom.append(key)
            if key in questions:
                continue
            prompt, answer, explanation = lesson[field]
            valid(prompt not in seen and all(x.strip() for x in (prompt, answer, explanation, lesson['focus'])), key)
            seen.add(prompt)
            questions[key] = dict(mode=mode, type='短答', prompt=prompt, options=[], caption='', unit='', figure='', audio='')
            solutions[key] = dict(answer=answer, feedback=explanation)
            classes.append([key, r['title'], mode, prompt, ''])
            answers.append([key, topic, answer, explanation, lesson['focus']])
        first = page['printed']
        label = f'印刷第 {first} 页' if first else '章首图，无页脚'
        position = f"正文页序 {seq} · 国家平台图 {page['image']} · {label}"
        section = r['section']
        outcome, start, standard = standards['数学', section]
        valid(standard == r['standardUrl'], code)
        heading, location = r['chapter'], r['location']
        if not first:
            heading = heading.replace(f'第{seq}页', f'章首页序 {seq}')
            if location.startswith('教材第'):
                location = f"章首页序 {seq}（无页脚，国家平台图 {page['image']}）。" + location.split('。', 1)[1]
        guide.append([seq, first or '', page['image'], code, topic, r['title'], heading, url, page['sha256'],
                      *classroom, *pair, section, outcome, start, standard])
        card = dict(id=code, pick=code, grade=9, subject='数学', title=r['title'], edition=r['edition'],
                    volume=r['volume'], unit=r['unit'], chapter=heading, printed=str(first or ''), image=page['image'],
                    ordinal=seq, kind=label, classroom=classroom, bank=pair, supplement=[])
        public.append(card)
        token = ['page', 9, r['edition'], r['volume'], r['unit'], r['chapter'], url, r['location'], sorted(ids)]
        paths = related(code, r, 9, topics, links, ordinary, routes)
        teachers.append(dict(**card, topic=topic, main=9, origin=position, original=url, reference=url,
                             location=location, token=token, evidence=[], focus=lesson['focus'], status=r['status'],
                             section=section, standardUrl=standard, number=start, outcome=outcome, note=r['note'],
                             school=edition_note('数学', 9, r['edition']), paths=paths, alternative=[]))
    valid(len(seen) == 330 and len(keys) == 355 and len(media) == 1, 'Volume exercise totals')
    for name, data in [('student/题库练习', sheets), ('teacher/题库答案', keys), ('student/课堂题', classes),
                       ('teacher/课堂答案', answers), ('teacher/逐页对照', guide), ('teacher/关联', routes)]:
        files[name+'.csv'] = table(data)
    template = (HERE/'workbook.html.in').read_text(encoding='utf-8')
    files['index.html'] = render(template, dict(volume=True, rows=teachers, questions=questions, solutions=solutions))
    files['student/练习.html'] = render(template, dict(volume=True, rows=public, questions=questions))
    files['使用说明.txt'] = (HERE/'九下数学.txt').read_bytes()
    dest = HERE/NAME
    archive(files, dest)
    state = dict(revision='R730', baseline=BASELINE, sha256=sha256(dest.read_bytes()).hexdigest(),
                 placements=len(rows), pages=len(pages), printed=sum(bool(p['printed']) for p in pages.values()),
                 topics=len(assignments), classroom=len(seen), bank=len(keys)-1, added=len(extra)*2,
                 standards=len({r['section'] for r in rows}), figures=sum(n.endswith('.svg') for n in files),
                 via=sum(bool(r['via']) for r in rows))
    (HERE/'book-state.json').write_text(json.dumps(state, indent=2)+'\n', encoding='utf-8')
    print(state)


if __name__ == '__main__':
    build()
