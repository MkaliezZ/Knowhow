"""Verify the R685 senior physics and chemistry practice in a regenerated core graph or the handoff ZIP."""
import csv
import io
import json
import hashlib
from pathlib import Path
import argparse
from zipfile import ZipFile


def require(ok, message):
    if not ok:
        raise ValueError(message)


def rows(z, name):
    with z.open('routes/five-four/' + name + '.csv') as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
        next(reader)
        yield from reader


def table(z, name):
    with z.open(name + '.csv') as f:
        reader = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
        next(reader)
        yield from reader


def practice(z, pages):
    for name in ('物理', '化学'):
        subset = [p for p in pages if p['subject'] == name]
        verify_subject(z, subset, name)


def verify_subject(z, pages, name):
    need = {q: (r['topic'], str(r['grade']), mode)
            for r in pages
            for q, mode in zip(r['questions'], ['基础', '迁移'], strict=True)}
    options = {}
    figures = set()
    for side in ('student', 'teacher'):
        found = set()
        for r in table(z, side + '/' + name):
            if r[0] not in need:
                continue
            topic, grade, mode = need[r[0]]
            require(r[0] not in found and r[1] == topic, r[0])
            if side == 'student':
                require(r[2] == grade and r[4] == mode and r[6], r[0])
                require(not r[-1], r[0])
                options[r[0]] = dict(zip('ABCD', r[7:11], strict=True))
                if r[13]:
                    from xml.etree import ElementTree
                    svg = ElementTree.fromstring(z.read('student/' + r[13]))
                    require(svg.findtext('{http://www.w3.org/2000/svg}title') == r[12] and r[12], r[0])
                    figures.add(r[13])
                for media in r[13:15]:
                    if media:
                        require('student/' + media in z.namelist(), media)
            else:
                require(r[4] and options[r[0]].get(r[3]) == r[4], r[0])
                require(r[-1] and r[-2], r[0])
            found.add(r[0])
        require(found == need.keys(), side + name)
    require(len(figures) == {'物理': 4}.get(name, 0), "missing diagrams")


def verify_routes(path, graph, bank):
    """Check both kinds of pairs, graph edges and review grade limits against the full exports."""
    from collections import Counter, defaultdict
    with ZipFile(path) as z:
        index = list(table(z, 'grade-routes'))
    topics = {r[0]: r for r in table(graph, 'topics')}
    senior = {k for k, r in topics.items() if r[1] in ('数学', '英语') and 10 <= int(r[2]) <= 12}
    require(len(index) == len(senior) == 3066 and {r[2] for r in index} == senior, 'senior index')
    require(Counter((r[0], r[4]) for r in index) == {
        ('数学', '普通题组'): 1940, ('数学', '含教材专项题'): 12,
        ('英语', '普通题组'): 1097, ('英语', '含教材专项题'): 17}, 'pair types')
    edges = {(a, b) for a, b, *_, reason in table(graph, 'relations') if reason.strip()}
    adjacent = edges | {(b, a) for a, b in edges}
    sections = {(r[0], r[4]): (r[1], r[2]) for r in table(graph, 'outcomes') if r[4] in senior}
    evidence = defaultdict(set)
    for uid, key, qid, _ in table(graph, 'outcome-questions'):
        if key in senior:
            evidence[key, qid].add(sections[uid, key])
    for subject, source in [('数学', 'moe-senior-math-2025'), ('英语', 'en-senior-2025')]:
        student = {r[0]: r for r in table(bank, 'student/' + subject) if r[1] in senior}
        teacher = {r[0]: r for r in table(bank, 'teacher/' + subject) if r[1] in senior}
        for row in index:
            if row[0] != subject:
                continue
            _, grade, key, title, kind, section, basic, transfer, peer, path, target, *ordinary = row
            require(topics[key][1:4] == [subject, grade, title], key)
            require((source, section) in evidence[key, basic] & evidence[key, transfer], key)
            require((key, peer) in adjacent and topics[peer][1] == subject, key)
            chain = path.split(' → ')
            require(chain[0] == key and topics[chain[-1]][1] == target != subject, key)
            require(all(int(topics[k][2]) <= int(grade) for k in [peer, *chain]), key)
            require(all((a, b) in adjacent and topics[a][1] == subject
                        for a, b in zip(chain, chain[1:])), key)
            require(len(ordinary) == 2, key)
            for i, qid in enumerate([basic, transfer, *ordinary]):
                q, answer = student[qid], teacher[qid]
                require(q[1:3] == [key, grade] and q[4] == ('基础', '迁移')[i % 2], qid)
                require(answer[1] == key and answer[4] and answer[-1], qid)
                if i >= 2:
                    require(q[5] == '否', qid)
            scoped = any(student[q][5] == '是' for q in [basic, transfer])
            require(scoped == (kind == '含教材专项题'), key)


def verify_grades(path):
    """Check the linked or offline Grades 1–9 package without a working checkout."""
    from urllib.parse import urlsplit
    topics, questions, media = set(), set(), set()
    observed = scoped = 0
    with ZipFile(path) as z:
        require(z.testzip() is None, 'grades CRC')
        cards = list(table(z, 'grade-6/英语/student/原创任务'))
        guide = list(table(z, 'grade-6/英语/teacher/原创任务参考'))
        require(len(cards) == len(guide) == 20, 'Grade 6 cards')
        for i, (task, key) in enumerate(zip(cards, guide, strict=True), 1):
            require(task[0] == key[0] == f'EN6B-{i:02d}' and all(key), key[0])
            require(task[1] and task[2] and task[4] and not task[3] and not task[5], task[0])
        summary = list(table(z, 'summary'))
        require(len(summary) == 18 and {(r[0], r[1]) for r in summary}
                == {(str(i), s) for i in range(1, 10) for s in ('数学', '英语')}, 'grade groups')
        for grade, subject, *counts in summary:
            prefix = f'grade-{grade}/{subject}/'
            sheets = list(table(z, prefix + 'student/题目'))
            answers = list(table(z, prefix + 'teacher/答案'))
            guide = list(table(z, prefix + 'teacher/选练'))
            require([q[0] for q in sheets] == [r[0] for r in answers], prefix)
            sources = set()
            for row in table(z, prefix + 'teacher/教材'):
                require(row[2] == grade and all(row[:8]), row[0])
                sources.add((row[0], row[1]))
            wanted, ordinary = {}, set()
            tasks = 0
            for row in guide:
                key = row[2]
                require(key not in topics and row[:2] == [subject, grade], key)
                topics.add(key)
                require(all(row[:17]) and row[8] != key and row[9].startswith(key + ' → ')
                        and row[10] != subject, key)
                if row[4] == '课堂观察及课前题':
                    require(subject == '英语' and int(grade) <= 2 and all(row[17:20]), key)
                    tasks += 1
                for basic, transfer in (row[6:8], row[11:13]):
                    for qid, mode in [(basic, '基础'), (transfer, '迁移')]:
                        require(wanted.setdefault(qid, (key, mode)) == (key, mode), qid)
                ordinary.update(row[11:13])
            figures, sounds = set(), set()
            require(len(sheets) == len(wanted), prefix)
            for q, answer in zip(sheets, answers, strict=True):
                qid = q[0]
                require(qid not in questions and wanted[qid] == (q[1], q[4]), qid)
                questions.add(qid)
                require(q[2] == grade and q[6] and not q[-1] and answer[1] == q[1], qid)
                require(answer[4] and all(answer[-2:]), qid)
                if q[5] == '是':
                    require(qid not in ordinary and (qid, q[1]) in sources, qid)
                    scoped += 1
                if q[13]:
                    require(q[12] and q[13].startswith('figures/'), qid)
                    figures.add(q[13])
                if q[14]:
                    sounds.add(q[14])
            for relative in figures | sounds:
                if relative.startswith('https://'):
                    url = urlsplit(relative)
                    require(relative in sounds and url.netloc == 'raw.githubusercontent.com'
                            and url.path.startswith('/MkaliezZ/Knowhow/') and url.path.endswith('.wav'), relative)
                else:
                    media.add(prefix + 'student/' + relative)
            observed += tasks
            require([len(guide), len(sheets), len(figures), len(sounds), tasks] == list(map(int, counts)), prefix)
        require(media == {n for n in z.namelist() if n.endswith(('.svg', '.wav'))}, 'media')
    require((len(topics), len(questions), observed, scoped) == (8465, 20551, 82, 2046), 'Grades 1–9 totals')


def verify(path, practice_path=None, images=None, routes=None, grades=None):
    if grades:
        verify_grades(grades)
    require(not routes or practice_path, 'Supply both full exports with --routes')
    manifest = Path(__file__).with_name('pages.json')
    pages = json.loads(manifest.read_bytes())
    if images:
        for p in pages:
            checks = [(p['first_slide'], 'first_sha256'), (p['slide'], 'sha256')]
            if 'toc' in p:
                checks.append((p['toc_slide'], 'toc_sha256'))
            for slide, key in checks:
                f = Path(images) / f"{p['book']}-{slide}.jpg"
                require(hashlib.sha256(f.read_bytes()).hexdigest() == p[key], f)
    require(len(pages) == 32 and len({p['topic'] for p in pages}) == 32, 'page activities')
    require(len({q for p in pages for q in p['questions']}) == 64, 'question pairs')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(z, 'review/smartedu')}
        require(len(catalog) == 1050 and sum(r[7] == '0' for r in catalog.values()) == 60, 'catalog')
        require(sum(1 for _ in table(z, 'review/textbooks')) == 21, 'unresolved references')
        if practice_path is None:
            for filename in ('pages.json', 'state.json', 'verify.py', 'README.md'):
                require(z.read(filename) == manifest.with_name(filename).read_bytes(), filename)
        else:
            wanted = {(q, p['reference']): p for p in pages for q in p['questions']}
            seen = set()
            for r in table(z, 'practice-sources'):
                key = (r[0], r[13])
                if key not in wanted:
                    continue
                p = wanted[key]
                require(key not in seen and r[3] == p['topic'], key)
                require(r[7:10] == [p['name'], p['volume'], str(p['grade'])], key)
                require(r[12].startswith(f"印刷第 {p['printed']} 页（国家平台第 {p['slide']} 图"), key)
                require(p['book'] in r[14], key)
                seen.add(key)
            require(seen == wanted.keys(), 'missing practice sources')
            targets = {p['topic']: p for p in pages}
            edges = {(a, b) for a, b, *_, reason in table(z, 'relations') if b in targets and reason.strip()}
            sections = {(r[0], r[4]): (r[1], r[2]) for r in table(z, 'outcomes') if r[4] in targets}
            evidence = {(topic, question, *sections[uid, topic])
                        for uid, topic, question, _ in table(z, 'outcome-questions') if topic in targets}
            for topic, p in targets.items():
                for peer in (p['same'], p['cross']):
                    require((peer, topic) in edges, topic)
                for question in p['questions']:
                    require((topic, question, p['standard'], p['section']) in evidence, question)
        for grade, count in [('一年级', 18), ('二年级', 18), ('三年级', 17), ('四年级', 17), ('五年级', 17), ('六年级', 18), ('七年级', 24), ('八年级', 23), ('九年级', 23)]:
            math = [r for r in catalog.values() if r[1] == '数学' and r[4] == grade]
            require(len(math) == count and all(int(r[9]) > 0 for r in math), grade)
        for subject, count in [('数学', 0), ('英语', 0), ('地理', 15), ('地理图册', 25), ('生物学', 20), ('物理', 0), ('化学', 0)]:
            require(sum(r[1] == subject and r[7] == '0' for r in catalog.values()) == count, subject)
        require(len({p['book'] for p in pages}) == 32, 'duplicate books')
        for p in pages:
            book = catalog[p['book']]
            require(book[1:4] == [p['subject'], p['stage'], p['edition']]
                    and [p['catalog_grade'], p['volume']] == book[4:6], p['book'])
            volume = book[5]
            if book[1] == '物理':
                module = volume.split()[0] + str('一二三'.index(volume[-2]) + 1)
                grade = {'必修1': 10, '必修2': 10, '必修3': 11,
                         '选择性必修1': 11, '选择性必修2': 12, '选择性必修3': 12}[module]
            else:
                module = volume.split()[0]
                grade = {'必修': 10, '选择性必修1': 11, '选择性必修3': 12}[module]
            require(p['grade'] == grade and p['section'].startswith(module + ' ')
                    and book[7:10] == ['1', '2', '1'], p['book'])
        require(sum(int(r[9]) > 0 for r in catalog.values()) == 990, 'catalog pairs')
        for name, total in [('数学', 38), ('英语', 56), ('物理', 36), ('化学', 20)]:
            records = [r for r in catalog.values() if r[1] == name and r[4] == '高中年级']
            require(len(records) == total and all(int(r[9]) > 0 for r in records), name)
        for grade, count in [('三年级', 108), ('四年级', 70), ('五年级', 47), ('六年级', 56), ('七年级', 49), ('八年级', 32), ('九年级', 16)]:
            prior = [r for r in catalog.values() if r[1] == '英语' and r[4] == grade]
            require(len(prior) == count and all(int(r[9]) > 0 for r in prior), grade + '英语')
        for subject, count in [('地理', 20), ('地理图册', 18), ('生物学', 18)]:
            records = [r for r in catalog.values() if r[1] == subject and r[4] == '七年级']
            require(len(records) == count and all(int(r[9]) > 0 for r in records), subject)
        eighth = [r for r in catalog.values() if r[4] == '八年级']
        require(len(eighth) == 134 and all(int(r[9]) > 0 for r in eighth), '八年级')
        ninth = [r for r in catalog.values() if r[4] == '九年级']
        require(len(ninth) == 79 and all(int(r[9]) > 0 for r in ninth), '九年级')
        earlier = [r for r in catalog.values() if r[4] != '高中年级']
        require(len(earlier) == 802 and all(int(r[9]) > 0 for r in earlier), 'catalog pairs')
        books = {'f3aae044-a6fe-4141-a778-7f57df62673f': (1, 16),
                 'feed11fe-4e18-4ff0-9567-9df9eb5314db': (3, 12),
                 '2b637f8b-046b-449f-be01-16f26e4a8c64': (5, 12)}
        lessons = {book: set() for book in books}
        placements = {}
        for row in rows(z, 'placements'):
            code = row[0]
            require(code not in placements, code)
            placements[code] = row
            for book, (grade, count) in books.items():
                if book in row[15]:
                    require(book in row[14] and row[4] == str(grade) and all(row[12:14]), code)
                    lessons[book].add(int(row[6].split('课')[0][1:]))
        for book, (_, count) in books.items():
            require(lessons[book] == set(range(1, count + 1)), book)
        require(len(placements) == 22224, 'placements')
        branches = set()
        for r in rows(z, 'steps'):
            start, source = placements[r[0]], placements[r[11]]
            require(r[1] == start[4] and int(r[12]) <= int(r[1]), r[0])
            require(r[7] == source[9] and r[17:19] == source[12:14], r[0])
            if r[2] == '起点':
                require(r[0] == r[11], r[0])
            if r[2] == '同科':
                require(r[8] == start[1] and r[7] != start[9], r[0])
            if r[2] != '跨科' or r[8] != start[1]:
                branches.add((r[0], r[2]))
        require(branches == {(code, branch) for code in placements
                             for branch in ('起点', '同科', '跨科')}, 'incomplete routes')
        require(not any(rows(z, 'general-review')), 'fallback')
        if practice_path is None:
            practice(z, pages)
    if practice_path is not None:
        with ZipFile(practice_path) as companion:
            require(companion.testzip() is None, 'practice CRC')
            practice(companion, pages)
            if routes:
                with ZipFile(path) as graph:
                    verify_routes(routes, graph, companion)
    print('R685 OK')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path')
    parser.add_argument('practice_path', nargs='?')
    parser.add_argument('--grades', help='Grades 1–9 math and English worksheets ZIP')
    parser.add_argument('--routes', help='Senior math and English index ZIP')
    parser.add_argument('--images', help='Directory with <book>-<slide>.jpg files')
    verify(**vars(parser.parse_args()))
