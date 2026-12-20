"""Verify the R688 math and English practice in a regenerated core graph or the handoff ZIP."""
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
    for name in ('数学', '英语'):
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
    require(len(figures) == 0, "missing diagrams")


def verify_routes(path, graph, bank, senior=False, alignments=None):
    """Check both kinds of pairs, graph edges and review grade limits against the full exports."""
    from collections import Counter, defaultdict
    with ZipFile(path) as z:
        index = list(table(z, 'grade-routes'))
    topics = {r[0]: r for r in table(graph, 'topics')}
    lo, hi, count = (10, 12, 3066) if senior else (1, 9, 8472)
    selected = {k for k, r in topics.items() if r[1] in ('数学', '英语') and lo <= int(r[2]) <= hi}
    require(len(index) == len(selected) == count and {r[2] for r in index} == selected, 'index')
    types = {('数学', '普通题组'): 1940, ('数学', '含教材专项题'): 12,
             ('英语', '普通题组'): 1097, ('英语', '含教材专项题'): 17} if senior else {
        ('数学', '普通题组'): 3558, ('数学', '含教材专项题'): 159,
        ('英语', '普通题组'): 3823, ('英语', '含教材专项题'): 850, ('英语', '课堂观察及课前题'): 82}
    require(Counter((r[0], r[4]) for r in index) == types, 'pair types')
    edges = {(a, b) for a, b, *_, reason in table(graph, 'relations') if reason.strip()}
    adjacent = edges | {(b, a) for a, b in edges}
    sections = {(r[0], r[4]): (r[1], r[2]) for r in table(graph, 'outcomes') if r[4] in selected}
    evidence = defaultdict(set)
    for uid, key, qid, _ in table(graph, 'outcome-questions'):
        if key in selected:
            evidence[key, qid].add(sections[uid, key])
    preparation = Counter()
    for subject, source in [('数学', 'moe-senior-math-2025' if senior else 'moe-math-2025'),
                            ('英语', 'en-senior-2025' if senior else 'en-comp-2025')]:
        student = {r[0]: r for r in table(bank, 'student/' + subject) if r[1] in selected}
        teacher = {r[0]: r for r in table(bank, 'teacher/' + subject) if r[1] in selected}
        for row in index:
            if row[0] != subject:
                continue
            _, grade, key, title, kind, section, basic, transfer, peer, path, target, *ordinary = row
            require(topics[key][1:4] == [subject, grade, title], key)
            if kind == '课堂观察及课前题':
                require(subject == '英语' and int(grade) <= 2 and section.startswith('预备级 表21 '), key)
            else:
                require((source, section) in evidence[key, basic] & evidence[key, transfer], key)
            if alignments:
                match = alignments[key]
                shared = evidence[key, match[2]] & evidence[key, match[3]]
                if match[4] == '教材两题同条登记':
                    require((source, match[5]) in shared, key)
                elif match[4] == '另用登记题组':
                    require(not any(s == source for s, _ in shared), key)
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
            scoped = sum(student[q][5] == '是' for q in [basic, transfer])
            if kind == '课堂观察及课前题':
                preparation[scoped] += 1
            else:
                require(bool(scoped) == (kind == '含教材专项题'), key)
    require(preparation == ({} if senior else {0: 68, 2: 14}), 'preparatory pairs')


def reviewed():
    return json.loads(Path(__file__).with_name('alignment.json').read_bytes())


def verify_grades(path, manifest, routes=None):
    """Check the linked or offline Grades 1–9 package without a working checkout."""
    from urllib.parse import urlsplit
    records = reviewed()
    selected = {p['topic']: p for p in manifest + records}
    activity_topics = {p['topic'] for p in records if p['subject'] == '英语'}
    task_pairs = {}
    index = {}
    if routes:
        with ZipFile(routes) as z:
            index = {r[2]: r for r in table(z, 'grade-routes')}
    topics, questions, media = set(), set(), set()
    from collections import Counter
    placements = set()
    counts_by_match = Counter()
    alignments = {}
    observed = scoped = 0
    activity_ids = set()
    performance = {}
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
            pages = list(table(z, prefix + 'teacher/同页选练'))
            matches = list(table(z, prefix + 'teacher/同页课标'))
            references = table(z, prefix + 'teacher/课标查阅')
            require([p[0] for p in pages] == [r[2] for r in guide], prefix)
            require([q[0] for q in sheets] == [r[0] for r in answers], prefix)
            if subject == '英语' and int(grade) >= 3:
                tasks = list(table(z, prefix + 'student/课堂活动'))
                notes = list(table(z, prefix + 'teacher/课堂活动参考'))
                for task, note in zip(tasks, notes, strict=True):
                    code = task[0]
                    require(code.startswith(f'EN-{grade}-') and code == note[0] and code not in activity_ids, code)
                    require(task[1] and task[2] and not task[3] and all(note[4:]), code)
                    require(note[1] not in performance and note[4] not in task[2], code)
                    performance[note[1]] = note[7:9]
                    activity_ids.add(code)
            sources = set()
            for row in table(z, prefix + 'teacher/教材'):
                require(row[2] == grade and all(row[:8]) and '高中' not in row[3], row[0])
                sources.add((row[0], row[1]))
            wanted, ordinary = {}, set()
            tasks = 0
            for row, page, match, ref in zip(guide, pages, matches, references, strict=True):
                key = row[2]
                require(match[:4] == page[:2] + page[13:] and match[5], key)
                require(ref[:4] == match[:2] + match[4:6] and ref[7:9] == match[6:], key)
                require(ref[4].strip() and int(ref[5]) > 0 and ref[6].startswith('https://')
                        and ref[6].endswith(f'.pdf#page={int(ref[5]) + 3}'), key)
                require(ref[9] == row[-2] and bool(ref[9]) == (match[4] == '预备级课堂观察'), key)
                if match[4] == '教材两题同条登记':
                    require(match[6:] == page[13:] and row[4] != '课堂观察及课前题', key)
                else:
                    kind = '预备级课堂观察' if row[4] == '课堂观察及课前题' else '另用登记题组'
                    require(match[4] == kind and match[5:] == row[5:8], key)
                counts_by_match[subject, match[4]] += 1
                alignments[key] = match
                require(page[:6] == [key, row[3], grade, grade, '同年级', '教材'], key)
                if key in activity_topics:
                    task_pairs[key] = row[6:8]
                if routes:
                    require(row[:13] == index[key], key)
                if key in selected:
                    p = selected.pop(key)
                    require(ref[6] == p['standard_reference'], key)
                    require(page[6:10] == [p['name'], p['volume'], p['unit'], p['chapter']], key)
                    require(match[4:] == ['教材两题同条登记', p['section'], *p['questions']], key)
                    if 'prior_section' in p:
                        require(page[10] == p['location'] and page[12] == p['reader'], key)
                    require(page[11] == p['reference'] and page[13:] == p['questions'], key)
                require('高中' not in page[6] and all(page[6:12]) and page[11].startswith('https://'), key)
                for qid, mode in zip(page[13:], ('基础', '迁移'), strict=True):
                    placements.add((qid, mode, subject, key, grade, page[6], page[7],
                                    page[3], page[8], page[9], page[10], page[11]))
                    sources.add((qid, key))
                require(key not in topics and row[:2] == [subject, grade], key)
                topics.add(key)
                require(all(row[:17]) and row[8] != key and row[9].startswith(key + ' → ')
                        and row[10] != subject, key)
                if row[4] == '课堂观察及课前题':
                    require(subject == '英语' and int(grade) <= 2 and all(row[17:20]), key)
                    tasks += 1
                for basic, transfer in (row[6:8], row[11:13], page[13:15]):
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
    require((len(topics), len(questions), observed, scoped) == (8472, 21105, 82, 2202), 'Grades 1–9 totals')
    require(not selected and counts_by_match == {
        ('数学', '教材两题同条登记'): 3717,
        ('英语', '教材两题同条登记'): 4673,
        ('英语', '预备级课堂观察'): 82}, counts_by_match)
    require(len(placements) == 2 * len(topics), 'grade placements')
    require(len(activity_ids) == len(activity_topics) == 23 and performance == task_pairs,
            'English classroom tasks')
    return placements, alignments


def verify_sources(directory, pages):
    files = {}
    for p in pages:
        url = p['reference'].split('#')[0]
        suffix = '.jpg' if url.endswith('.jpg') else '.pdf'
        leaf = 'book-' + hashlib.sha256(url.encode()).hexdigest()[:14] + suffix
        standard = 'm.pdf' if p['subject'] == '数学' else 'e.pdf'
        for name, digest in [(leaf, p.get('source_sha256') or p['sha256']), (standard, p['standard_sha256'])]:
            require(files.setdefault(name, digest) == digest, name)
    require(len(files) == 256, 'source file count')
    for name, digest in files.items():
        with (Path(directory) / name).open('rb') as stream:
            require(hashlib.file_digest(stream, 'sha256').hexdigest() == digest, name)


def verify(path, practice_path=None, sources=None, routes=None, grades=None, senior=None):
    require(not senior or practice_path, 'Supply both full exports with --senior')
    require(not routes or practice_path or grades, 'Supply both full exports or --grades with --routes')
    manifest = Path(__file__).with_name('pages.json')
    pages = json.loads(manifest.read_bytes())
    grade_pages, alignments = verify_grades(grades, pages, routes) if grades else (set(), {})
    records = reviewed()
    all_pages = records + pages
    if sources:
        verify_sources(sources, all_pages)
    require(len(records) == 428 and len({p['topic'] for p in all_pages}) == 435, 'alignment topics')
    require(len({p['reference'] for p in records}) == 339, 'textbook pages')
    require(sum(p['prior_section'] != p['section'] for p in records) == 59, 'changed target')
    require(sum('new_cross' in p for p in records) == 20, 'added review links')
    for p in all_pages:
        require(p['standard_reference'].endswith('#page=' + str(p['standard_pages'][0] + 3)), p['topic'])
        require(p['reference'].startswith('https://') and len(p['questions']) == 2, p['topic'])
    require(len(pages) == len({p['topic'] for p in pages}) == 7, 'page activities')
    require(len({p['reference'] for p in pages}) == 6 and len({p['book'] for p in pages}) == 4, 'books')
    require(len({q for p in all_pages for q in p['questions']}) == 870, 'question pairs')
    require(sum(p['new_cross'] for p in pages) == 7, 'new links')
    with ZipFile(path) as z:
        require(z.testzip() is None, 'CRC')
        catalog = {r[0]: r for r in table(z, 'review/smartedu')}
        require(len(catalog) == 1050 and all(int(r[7]) > 0 and int(r[9]) > 0 for r in catalog.values()), 'catalog')
        require(sum(1 for _ in table(z, 'review/textbooks')) == 21, 'unresolved references')
        if practice_path is None:
            for filename in ('pages.json', 'alignment.json', 'state.json', 'verify.py', 'README.md'):
                require(z.read(filename) == manifest.with_name(filename).read_bytes(), filename)
        else:
            # A lesson and an activity within it can reuse the same question on the same page.
            wanted = {(q, p['reference'], p['name'], p['unit'], p['chapter']): p
                      for p in all_pages for q in p['questions']}
            seen = set()
            for r in table(z, 'practice-sources'):
                if grade_pages and r[6] == '已登记页码':
                    grade_pages.discard((r[0], r[1], r[2], r[3], r[5], r[7], r[8], r[9], r[10], r[11], r[12], r[13]))
                key = (r[0], r[13], r[7], r[10], r[11])
                if key not in wanted:
                    continue
                p = wanted[key]
                require(key not in seen and r[3] == p['topic'], key)
                require(r[7:10] == [p['name'], p['volume'], str(p['grade'])], key)
                if 'prior_section' in p:
                    require(r[12] == p['location'] and r[14] == p['reader'], key)
                else:
                    require(r[12].startswith(f"印刷第 {p['printed']} 页 · {p['observation']}。"), key)
                    require(p['book'] in r[14], key)
                seen.add(key)
            require(seen == wanted.keys(), 'missing practice sources')
            require(not grade_pages, f'Unmatched grade pages: {list(grade_pages)[:2]}')
            targets = {p['topic']: p for p in all_pages}
            edges = {(a, b) for a, b, *_, reason in table(z, 'relations') if (a in targets or b in targets) and reason.strip()}
            sections = {(r[0], r[4]): (r[1], r[2]) for r in table(z, 'outcomes') if r[4] in targets}
            evidence = {(topic, question, *sections[uid, topic])
                        for uid, topic, question, _ in table(z, 'outcome-questions') if topic in targets}
            for topic, p in targets.items():
                if 'prior_section' in p:
                    if 'new_cross' in p:
                        require((p['new_cross'], topic) in edges, topic)
                    for question in p['prior_questions']:
                        require((topic, question, p['standard'], p['prior_section']) in evidence, question)
                else:
                    for peer in (p['same'], p['cross']):
                        require((peer, topic) in edges, topic)
                for question in p['questions']:
                    require((topic, question, p['standard'], p['section']) in evidence, question)
        for p in pages:
            book = catalog[p['book']]
            grade = '一二三四五六七八九'[p['grade'] - 1] + '年级'
            require(book[1] == p['subject'] and book[2].startswith(p['band']), p['book'])
            require(book[4] == grade and grade + book[5] == p['volume'], p['book'])
        placements = {}
        for row in rows(z, 'placements'):
            code = row[0]
            require(code not in placements, code)
            placements[code] = row
        require(len(placements) == 22232, 'placements')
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
                    verify_routes(routes, graph, companion, alignments=alignments)
            if senior:
                with ZipFile(path) as graph:
                    verify_routes(senior, graph, companion, senior=True)
    print('R688 OK')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path')
    parser.add_argument('practice_path', nargs='?')
    parser.add_argument('--grades', help='Grades 1–9 math and English worksheets ZIP')
    parser.add_argument('--routes', help='Grades 1–9 math and English index ZIP')
    parser.add_argument('--senior', help='Senior math and English index ZIP')
    parser.add_argument('--sources', help='Directory with book-<URL hash>.jpg or .pdf, m.pdf and e.pdf')
    verify(**vars(parser.parse_args()))
