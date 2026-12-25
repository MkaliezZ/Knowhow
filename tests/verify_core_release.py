"""Verify the current core export, including new five-four editions and grade worksheets."""
import argparse
from collections import Counter, defaultdict
from urllib.parse import urlsplit
import json
from pathlib import Path
import runpy
from zipfile import ZipFile

HANDOFF = Path(__file__).resolve().parents[1] / 'handoff'
# Keep published checks reproducible against the original R688 download.
BASE = runpy.run_path(str(HANDOFF / 'R688/verify.py'))
require, rows, table = (BASE[k] for k in ('require', 'rows', 'table'))


def read(path):
    return json.loads(path.read_bytes())


def verify_activities(package, prefix, guide, grade, catalog, seen):
    """Classroom tasks may follow another direct edge than the one in the route index."""
    pairs = {row[2]: row[5:8] for row in guide}
    student = table(package, prefix + 'student/关联练习')
    teacher = table(package, prefix + 'teacher/关联练习参考')
    for work, key in zip(student, teacher, strict=True):
        code = work[0]
        require(code not in seen and code == key[0] and all(key), code)
        seen.add(code)
        task = catalog[code]
        require(prefix == f"grade-{task['grade']}/{task['subject']}/", code)
        require(work[1:] == [task['mode'], task['prompt'], ''], code)
        require(key[1] == task['topic'] and key[7] == task['peer'], code)
        require(key[3:5] == [task['teacher'], task['model']], code)
        require(1 <= int(key[6]) <= int(grade) and key[10:] == pairs[key[1]], code)


def verify_routes(path, graph, bank, senior=False, alignments=None, worksheets=None, added=(), reused=()):
    """Check both kinds of pairs, graph edges and review grade limits against the full exports."""
    with ZipFile(path) as z:
        index = list(table(z, 'grade-routes'))
    topics = {r[0]: r for r in table(graph, 'topics')}
    lo, hi, count = (10, 12, 3066) if senior else (1, 9, 9503 + len(added))
    selected = {k for k, r in topics.items() if r[1] in ('数学', '英语') and lo <= int(r[2]) <= hi}
    require(len(index) == len(selected) == count and {r[2] for r in index} == selected, 'index')
    types = {('数学', '普通题组'): 1940, ('数学', '含教材专项题'): 12,
             ('英语', '普通题组'): 1097, ('英语', '含教材专项题'): 17} if senior else {
        ('数学', '普通题组'): 4102, ('数学', '含教材专项题'): 159,
        ('英语', '普通题组'): 4310, ('英语', '含教材专项题'): 850, ('英语', '课堂观察及课前题'): 82}
    for entry in added:
        types[entry['subject'], '普通题组'] += 1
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
        # Some previously published exercises appear only in the full practice bank.
        for p in reused:
            if p['subject'] != subject:
                continue
            for qid, mode in zip(p['questions'], ('基础', '迁移'), strict=True):
                task, answer = student[qid], teacher[qid]
                require(task[1:3] == [p['topic'], str(p['topic_grade'])] and task[4:6] == [mode, '否']
                        and task[6] and answer[1:3] == [p['topic'], p['title']] and answer[4]
                        and all(answer[-2:]), qid)
                if task[3] == '单选':
                    require(answer[3] in ('A', 'B', 'C', 'D')
                            and answer[4] == task[7 + 'ABCD'.index(answer[3])], qid)
                else:
                    require(task[3] == '数值' and task[11] == answer[5] and answer[6], qid)
        for qid, (root, task, key) in (worksheets or {}).items():
            if not root.endswith('/' + subject + '/'):
                continue
            # Each archive assigns its own figure numbers and audio paths.
            full = student[qid]
            require(task[:13] == full[:13] and not task[-1] and not full[-1]
                    and list(map(bool, task[13:15])) == list(map(bool, full[13:15]))
                    and key == teacher[qid] and key[4] and all(key[-2:]), qid)
            if task[3] == '单选':
                require(key[3] in ('A', 'B', 'C', 'D') and key[4] == task[7 + 'ABCD'.index(key[3])], qid)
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


def verify_grades(path, manifest, routes, records, activities, added=()):
    """Check the linked or offline worksheets against the current manifests."""
    catalog = {task['id']: task for task in activities}
    seen = set()
    require(len(catalog) == len(activities) == 2530, 'review task count')
    selected = {p['topic']: p for p in manifest + records}
    activity_topics = {p['topic'] for p in records if p['subject'] == '英语'}
    task_pairs = {}
    index = {}
    if routes:
        with ZipFile(routes) as z:
            index = {r[2]: r for r in table(z, 'grade-routes')}
    topics, questions, media = set(), set(), set()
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
            if subject == '数学' or int(grade) >= 3:
                verify_activities(z, prefix, guide, grade, catalog, seen)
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
                    if 'location' in p:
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
    added_questions = {q for p in added for q in p['diagnostic_questions']}
    require((len(topics), len(questions), observed, scoped) ==
            (9503 + len(added), 23167 + len(added_questions), 82, 2202), 'Grades 1–9 totals')
    expected_matches = Counter({
        ('数学', '教材两题同条登记'): 4261,
        ('英语', '教材两题同条登记'): 5160,
        ('英语', '预备级课堂观察'): 82})
    expected_matches.update((p['subject'], '教材两题同条登记') for p in added)
    require(not selected and counts_by_match == expected_matches, counts_by_match)
    require(len(placements) == 2 * len(topics), 'grade placements')
    require(len(activity_ids) == len(activity_topics) == 23 and performance == task_pairs,
            'English classroom tasks')
    require(seen == catalog.keys(), 'missing classroom tasks')
    return placements, alignments


def conditional_page():
    """The reading passage and the vocabulary appendix share a topic and one question."""
    record = read(HANDOFF / 'R704/conditional.json')
    entry = record['entry']
    key = 'english.second-conditional-hypothesis'
    require(record['topic'] == key and entry['diagnostic_questions'] == [key + '.q1', key + '.q4']
            and entry['reference'].endswith('/61.jpg') and entry['grade'] == 9, key)
    return dict(entry, topic=key, subject='英语', topic_grade=9, printed=51, leaf=61,
                title='用第二条件句设想与现实有距离的结果', questions=entry['diagnostic_questions'],
                standard='en-comp-2025', section='附录 4 第 141 页 · 三（七）2 状语从句',
                standard_reference='https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=144')


def verify_placements(graph, pages, total, shanghai, changes=()):
    placements = {}
    audited = [p for p in pages if '五四' in p['name']]
    require(len(audited) == 4, 'R694 five-four pairs')
    report, = [p for p in read(HANDOFF / 'R698/review.json')
               if p['topic'] == 'english.procedure-sequence-dependencies']
    audited.append(report)
    audited.extend(p for p in read(HANDOFF / 'R699/review.json') if '五四' in p['name'])
    audited.extend(p for p in read(HANDOFF / 'R701/review.json') if '五四' in p['name'])
    audited.extend(p for p in read(HANDOFF / 'R702/review.json') if '五四' in p['name'])
    audited.extend(p for p in read(HANDOFF / 'R703/review.json') if '五四' in p['name'])
    audited.extend(p for p in read(HANDOFF / 'R704/review.json') if '五四' in p['name'])
    audited.append(conditional_page())
    require(len(audited) == 37, 'R704 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R705/review.json') if '五四' in p['name'])
    require(len(audited) == 42, 'R705 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R706/review.json') if '五四' in p['name'])
    require(len(audited) == 45, 'R706 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R707/review.json') if '五四' in p['name'])
    require(len(audited) == 46, 'R707 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R708/review.json') if '五四' in p['name'])
    require(len(audited) == 52, 'R708 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R709/review.json') if '五四' in p['name'])
    require(len(audited) == 53, 'R709 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R710/review.json') if '五四' in p['name'])
    require(len(audited) == 59, 'R710 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R711/review.json') if '五四' in p['name'])
    require(len(audited) == 59, 'R711 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R712/review.json') if '五四' in p['name'])
    require(len(audited) == 65, 'R712 five-four review pages')
    audited.extend(p for p in read(HANDOFF / 'R713/review.json') if '五四' in p['name'])
    # An introduction and a body page can share the same two questions.
    expected = {(*p['questions'], p['reference']): p for p in audited}
    require(len(expected) == len(audited) == 75, 'five-four review pages')
    require(len(shanghai) == 8 and all(p['subject'] == '英语' and p['grade'] == 6
                                      and '五四' in p['name'] for p in shanghai), 'R718 Shanghai')
    expected.update({(*p['questions'], p['reference']): p for p in shanghai})
    require(len(expected) == 83, 'R718 five-four review pages')
    # Replacing a pair at an existing math placement does not add a textbook page.
    revised = [p for p in changes if '五四' in p['name']]
    added = sum(p['grade'] == p['topic_grade'] for p in revised)
    expected.update({(*p['questions'], p['reference']): p for p in revised})
    require(len(expected) == 83 + len(revised), 'duplicate five-four review pages')
    for r in rows(graph, 'placements'):
        require(r[0] not in placements, r[0])
        placements[r[0]] = r
        p = expected.pop(tuple(r[12:15]), None)
        if p:
            require(r[1:12] == [p['subject'], p['name'], p['volume'], str(p['grade']), p['unit'],
                                 p['chapter'], str(p['printed']), str(p['leaf']), p['topic'],
                                 p['title'], str(p['topic_grade'])], r[0])
            require(r[14:16] == [p['reference'], p['reader']], r[0])
    require(not expected and len(placements) == total + len(shanghai) + added, 'five-four placement inventory')
    counts = Counter((bool(r[7]), bool(r[8])) for r in placements.values())
    require(counts == {(True, True): 20914 + added, (True, False): 1292,
                       (False, True): 11, (False, False): 28}, 'five-four page and image fields')
    branches = set()
    local_peers = {(p['topic'], branch): p[field] for p in revised
                   for field, branch in (('five_four_same', '同科'), ('five_four_cross', '跨科')) if field in p}
    for r in rows(graph, 'steps'):
        require(r[11] in placements, f'No five-four source for {r[4]} → {r[7]} ({r[2]})')
        start, source = placements[r[0]], placements[r[11]]
        require(r[1] == start[4] and int(r[12]) <= int(r[1]), r[0])
        require(r[7] == source[9] and r[17:19] == source[12:14], r[0])
        if r[2] == '起点':
            require(r[0] == r[11], r[0])
        if r[2] == '同科':
            require(r[8] == start[1] and r[7] != start[9], r[0])
        if r[3] == '1' and (start[9], r[2]) in local_peers:
            require(r[7] == local_peers.pop((start[9], r[2])), r[0])
        if r[2] != '跨科' or r[8] != start[1]:
            branches.add((r[0], r[2]))
    require(branches == {(code, branch) for code in placements
                         for branch in ('起点', '同科', '跨科')}, 'incomplete routes')
    require(not local_peers, 'missing five-four peer')
    require(not any(rows(graph, 'general-review')), 'fallback')


def review_edges(graph, pages, declared=None):
    """Check placement-grade limits even for neighbours outside the nine-subject ZIP."""
    subjects = HANDOFF.parent / 'content/subjects'
    levels = {r[0]: (r[1], int(r[2])) for r in table(graph, 'topics')}
    # Some non-core topics (including science.read-temperature-scale) live in the base file.
    base = read(subjects.parent / 'curriculum.json')
    external = {t['id']: (t['subject'], t['grade']) for t in base['topics'] if t['subject'] == '科学'}
    external_links = list(base['links'])
    for name in ('arts', 'information-technology', 'science', 'labor', 'physical-education'):
        data = read(subjects / f'{name}.json')
        external_links.extend(data['links'])
        for topic in data['topics']:
            external[topic['id']] = (topic['subject'], topic['grade'])
    needed = set()
    for p in pages:
        for kind in ('same', 'cross'):
            key = p[kind]
            if key in external:
                needed.add(frozenset((p['topic'], key)))
                subject, grade = external[key]
            else:
                subject, grade = levels[key]
            require(1 <= grade <= p['grade'] and (subject == p['subject']) == (kind == 'same'), key)
    banks = ['math'] + (['english-primary', 'english-links'] if any(
        p['cross'] in external and p['subject'] == '英语' for p in pages) else [])
    for bank in banks:
        external_links.extend(read(subjects / f'{bank}.json')['links'])
    edges = set()
    for link in external_links:
        a, b, reason = link['prerequisite'], link['unlocks'], link['reason']
        if not reason.strip() or (a not in external and b not in external):
            continue
        if frozenset((a, b)) in needed:
            edges.add((a, b))
        if declared and (a, b, reason) in declared:
            declared[a, b, reason] -= 1
    require({frozenset(edge) for edge in edges} == needed, 'external review connections')
    return edges


def verify_sources(graph, pages, grade_pages, reviewed=(), new_pages=(), latest=(), columns=(), updates=()):
    all_pages = pages + list(reviewed) + list(columns)
    # M37 and M38 have separate source rows for both names of the same printing.
    all_pages.extend(dict(p, name=name) for p in columns for name in p['editions'][1:])
    expected = {(q, p['reference'], p['name'], p['unit'], p['chapter']): p
                for p in [*all_pages, *updates] for q in p['questions']}
    corrections = {}
    if reviewed:
        sources = {(p['volume'], p['printed']): p for p in read(HANDOFF / 'R719/sources.json')}
        for topic, suffix, volume, printed, chapter in [
            ('english.infer-unfamiliar-word-from-contrast-or-explanation',
             'shanghai54-g6-upper-poem-humour', '六年级上册', 106, '文学角 · 用诗中意外对比解释幽默'),
            ('english.poem-rhyme-and-rhythm-use-audible-pattern-as-evidence',
             'yilin8-season-read', '八年级上册', 82, 'Unit 6 · Reading A · 回查诗中的韵脚'),
        ]:
            for mode in ('basic', 'transfer'):
                corrections[f'{topic}.{suffix}-{mode}', chapter] = sources[volume, printed]
    seen = set()
    registrations = r721_registrations() if latest else set()
    for r in table(graph, 'practice-sources'):
        if registrations:
            registrations.discard((r[0], r[3], *r[7:14]))
        if grade_pages and r[6] == '已登记页码':
            grade_pages.discard(tuple(r[:4] + r[5:6] + r[7:14]))
        if (r[0], r[11]) in corrections:
            fixed = corrections.pop((r[0], r[11]))
            require(r[7:9] == [fixed['edition'], fixed['volume']] and r[13] == fixed['reference']
                    and r[12].startswith(f"印刷第 {fixed['printed']} 页"), r[0])
        key = (r[0], r[13], r[7], r[10], r[11])
        if key not in expected:
            continue
        p = expected[key]
        require(key not in seen and r[3] == p['topic'], key)
        if 'current' in p:
            mode = ('基础', '迁移')[p['questions'].index(r[0])]
            require(r[1:7] == [mode, p['subject'], p['topic'], p['title'], str(p['topic_grade']), '已登记页码'], key)
        require(r[7:10] == [p['name'], p['volume'], str(p['grade'])], key)
        if 'location' in p:
            require(r[12] == p['location'] and r[14] == p['reader'], key)
        else:
            require(r[12].startswith(f"印刷第 {p['printed']} 页 · {p['observation']}。"), key)
            require(p['book'] in r[14], key)
        seen.add(key)
    require(seen == expected.keys() and not corrections, 'missing practice sources')
    require(not registrations, f'Missing R721 registered pages: {list(registrations)[:2]}')
    require(not grade_pages, f'Unmatched grade pages: {list(grade_pages)[:2]}')
    keys = {p['topic'] for p in [*all_pages, *updates]}
    edges = set()
    new_keys = {p['topic'] for p in new_pages}
    recent_links = Counter((e['prerequisite'], e['unlocks'], e['reason'])
                           for e in read(HANDOFF / 'R721/links.json')) if latest else Counter()
    if latest:
        require(len(recent_links) == 27 and all(reason.strip() for _, _, reason in recent_links), 'R721 links')
    additions = Counter((e['prerequisite'], e['unlocks'], e['reason'])
                        for e in read(HANDOFF / 'R722/links.json')) if columns else Counter()
    if updates:
        additions.update((e['prerequisite'], e['unlocks'], e['reason'])
                         for e in read(HANDOFF / 'R723/links.json'))
    require(all(a != b and reason.strip() and n == 1 for (a, b, reason), n in additions.items()),
            'Duplicate or empty review relation')
    published = Counter()
    for a, b, *_, reason in table(graph, 'relations'):
        if (a in keys or b in keys) and reason.strip():
            edges.add((a, b))
        if (a in new_keys or b in new_keys) and (a, b, reason) not in additions:
            published[a, b, reason] += 1
        if (a, b, reason) in recent_links:
            recent_links[a, b, reason] -= 1
        if (a, b, reason) in additions:
            additions[a, b, reason] -= 1
    require(not any(recent_links.values()), 'R721 missing or duplicated link')
    if new_keys:
        declared = Counter((e['prerequisite'], e['unlocks'], e['reason'])
                           for e in read(HANDOFF / 'R720/links.json')
                           if not e['prerequisite'].startswith('it.'))
        counts = {p['topic']: 2 + ('five_four_same' in p) + ('five_four_cross' in p) for p in new_pages}
        require(published == declared and len(published) == 57
                and Counter(b for a, b, _ in published) == counts,
                'R720 same-subject and cross-subject links')
    # R723 also reuses existing pairs outside the grade supplements. Those have no assigned peers.
    supplements = [p for p in updates if 'same' in p]
    if reviewed or new_pages or columns or updates:
        edges.update(review_edges(graph, [*reviewed, *new_pages, *latest, *columns, *supplements], additions))
    require(not any(additions.values()), 'Missing or duplicated review relation')
    sections = {(r[0], r[4]): (r[1], r[2]) for r in table(graph, 'outcomes') if r[4] in keys}
    evidence = {(topic, q, *sections[uid, topic]) for uid, topic, q, _ in table(graph, 'outcome-questions')
                if topic in keys}
    for p in [*all_pages, *supplements]:
        k = p['topic']
        if 'prior_section' in p:
            if 'new_cross' in p:
                require((p['new_cross'], k) in edges, k)
            for q in p['prior_questions']:
                require((k, q, p['standard'], p['prior_section']) in evidence, q)
        else:
            for peer in (p['same'], p['cross']):
                require((peer, k) in edges or ('location' in p and (k, peer) in edges), (k, peer))
        for q in p['questions']:
            require((k, q, p['standard'], p['section']) in evidence, q)
    if updates:
        registered = defaultdict(set)
        for topic, qid, source, section in evidence:
            registered[topic, qid, source].add(section)
        for p in updates:
            common = set.intersection(*(registered[p['topic'], q, p['standard']] for q in p['questions']))
            require(common and ('section' not in p or p['section'] in common), p['topic'])


def reviewed_pages(release):
    """Replay documented location corrections on the original alignment records."""
    records = BASE['reviewed']()
    by_topic = {p['topic']: p for p in records}
    updated = set()
    for change in read(release / 'corrections.json'):
        key = change['topic']
        if key not in by_topic:
            continue
        page = by_topic[key]
        before, after = change['previous'], change['current']
        fields = ('grade', 'name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')
        require(all(page[k] == before[k] for k in fields)
                and page['questions'] == before['diagnostic_questions'], key)
        require(dict(before, location=after['location']) == after and before != after, key)
        page['location'] = after['location']
        updated.add(key)
    require(updated == {'math.model-unordered-pair-counts-as-a-quadratic-in-the-number-of-participants'},
            'R688 alignment corrections')
    return records


def verify_beijing(release, routes, activities):
    """Replay each Beijing release against its own grade index."""
    grade, prior, volume, count, previous_size, lengths_expected, edits = {
        'R705': (3, 'R704', '三年级上册', 36, 8837, (2120, 1819, 4584, 380), (3, 2)),
        'R706': (4, 'R705', '四年级上册', 38, 8903, (2175, 1802, 4630, 364), (3, 5)),
        'R707': (5, 'R706', '五年级上册', 40, 8971, (2231, 1786, 4677, 347), (2, 2)),
        'R708': (6, 'R707', '六年级上册', 40, 9041, (2287, 1770, 4727, 331), (2, 5)),
        'R709': (3, 'R708', '三年级下册', 36, 9115, (2339, 1754, 4773, 315), (5, 4)),
        'R710': (4, 'R709', '四年级下册', 36, 9181, (2391, 1738, 4819, 299), (8, 5)),
        'R711': (5, 'R710', '五年级下册', 39, 9247, (2446, 1722, 4867, 283), (0, 6)),
        'R712': (6, 'R711', '六年级下册', 40, 9318, (2502, 1706, 4924, 267), (1, 6)),
        'R713': (9, 'R712', '九年级上册', 43, 9399, (2577, 1674, 4997, 235), (0, 0)),
    }[release.name]
    baseline = HANDOFF / prior
    with ZipFile(baseline / f'Knowhow-{baseline.name}-grade-routes.zip') as z:
        old = {r[2]: r for r in table(z, 'grade-routes')}
    with ZipFile(routes) as z:
        index = {r[2]: r for r in table(z, 'grade-routes')}
    lesson_prefix, review_prefix = ('D', 'F') if volume.endswith('下册') else ('C', 'E')
    if release.name in ('R711', 'R712', 'R713'):
        lesson_prefix, review_prefix = 'F', 'G'
    english_count = {'R708': 34, 'R711': 32, 'R712': 41, 'R713': 41}.get(release.name, 30)
    math_book = '北京版' if release.name in ('R710', 'R711', 'R712') else '北京版（2022课标）'
    english_book = '北京版小学英语（2022课标）' if grade == 3 else '北京版小学英语（平台教材）'
    pair_count = 32 if release.name == 'R713' else 16
    if release.name == 'R713':
        math_book = '北京版数学（平台教材）'
        english_book = '北师大版英语（平台教材）'
    new, joint = read(release / 'new.json'), read(release / 'review.json')
    require(Counter((p['subject'], p['name'], p['volume']) for p in new) == {
        ('数学', math_book, volume): count,
        ('英语', english_book, volume): english_count}, 'Beijing editions')
    require(len(old) == previous_size and old.keys() <= index.keys()
            and index.keys() - old.keys() == {p['topic'] for p in new}, f'{release.name} new topics')
    require(Counter((r[0], r[9].count(' → ')) for r in index.values()) == {
        ('数学', 1): lengths_expected[0], ('数学', 2): lengths_expected[1],
        ('英语', 1): lengths_expected[2], ('英语', 2): lengths_expected[3]}, 'grade route lengths')
    shortened = set()
    for key, before in old.items():
        after = index[key]
        require(before[:8] == after[:8] and before[11:] == after[11:], key)
        lengths = before[9].count(' → '), after[9].count(' → ')
        if lengths[0] != lengths[1]:
            require(lengths == (2, 1), key)
            shortened.add(key)
    expected = {p['topic'] for p in joint}
    additional = {
        'R705': ('english.follow-a-body-part-and-action-in-an-english-direction', 'math.mirror-pose-one-change'),
        'R706': ('math.pep4b-menu', 'english.beijing-four-upper-match-each-order-to-a-menu-column'),
        'R707': ('english.read-habit-advice-distinguish-tip-and-sign-rule', 'math.undo-equal-scaling'),
    }
    if release.name in additional:
        extra, peer = additional[release.name]
        require(index[extra][9] == extra + ' → ' + peer, extra)
        expected.add(extra)
    require(shortened == expected, f'{release.name} shorter paths')

    tasks = {a['id']: a for a in activities}
    lessons = read(release / 'lessons.json')
    require(len(lessons) == count + english_count + 2 * pair_count and all(tasks[a['id']] == a for a in lessons), f'{release.name} activities')
    pairs = {p['activity']: p for p in new + joint}
    codes = {f'{prefix}{i:02d}' for prefix, n in
             [(f'MA{grade}-{lesson_prefix}', count), (f'EN{grade}-{lesson_prefix}', english_count), (f'MA{grade}-{review_prefix}', pair_count), (f'EN{grade}-{review_prefix}', pair_count)] for i in range(1, n + 1)}
    require(pairs.keys() == codes == {a['id'] for a in lessons}, f'{release.name} activity codes')
    for code, p in pairs.items():
        key, task = p['topic'], tasks[code]
        r = index[key]
        require(task['topic'] == key and task['peer'] == p['cross'] and task['subject'] == p['subject']
                and task['grade'] == p['topic_grade'] == p['grade'] == grade, code)
        require(r[:4] == [p['subject'], str(grade), key, p['title']]
                and r[5:10] == [p['route_section'], *p['route_questions'], p['same'], key + ' → ' + p['cross']], key)
        if key in old:
            require(p['previous_route'] == old[key][9] and p['route'] == r[9], key)
        else:
            require(r[4] == '普通题组' and r[6:8] == r[11:] == p['questions'], key)
    for i in range(1, pair_count + 1):
        math, english = pairs[f'MA{grade}-{review_prefix}{i:02d}'], pairs[f'EN{grade}-{review_prefix}{i:02d}']
        require(math['subject'] == '数学' and english['subject'] == '英语'
                and math['cross'] == english['topic'] and english['cross'] == math['topic'], i)

    # The original edition, section and two questions survive location edits.
    with ZipFile(baseline / f'Knowhow-{baseline.name}-grades-1-9.zip') as z:
        previous = {r[0]: r for subject in ('数学', '英语')
                    for r in table(z, f'grade-{grade}/{subject}/teacher/同页选练')}
    reviewed = {p['topic']: p for p in joint}
    fixes = read(release / 'corrections.json')
    fields = ('name', 'volume', 'unit', 'chapter', 'location', 'reference', 'reader')
    require(len({c['topic'] for c in fixes}) == len(fixes) == sum(edits) and
            Counter(reviewed[c['topic']]['subject'] for c in fixes) == Counter({'数学': edits[0], '英语': edits[1]}), f'{release.name} corrections')
    for change in fixes:
        key = change['topic']
        before, after = change['previous'], change['current']
        require(before != after and dict(before, location=after['location']) == after, key)
        require(previous[key][6:] == [before[k] for k in fields] + before['diagnostic_questions'], key)
        require(all(reviewed[key][k] == after[k] for k in fields)
                and reviewed[key]['questions'] == after['diagnostic_questions'], key)


def verify_politics(graph, release):
    """Check both uses of a page, including the original cross-reading location."""
    work = {r[0]: r for r in table(graph, 'politics/student')}
    answers = {r[0]: r for r in table(graph, 'politics/teacher')}
    require(len(work) == 476 and work.keys() == answers.keys(), 'politics questions')
    pages = list(table(graph, 'politics/pages'))
    require(len(pages) == 228 and len({r[0] for r in pages}) == 154, 'politics pages')
    for p in read(release / 'others.json'):
        key = p['topic']
        require([key, p['title'], p['name'], p['volume'], str(p['grade']), p['chapter'],
                 p['location'], p['reference'], *p['questions']] in pages, key)
        for q, mode in zip(p['questions'], ('基础', '迁移'), strict=True):
            require(work[q][1:3] == [key, mode] and answers[q][1] == key and
                    answers[q][2] in work[q][4].split(' / ') and answers[q][3], q)

    content = HANDOFF.parent / 'content'
    topics = {p['id']: p for p in read(content / 'subjects/politics.json')['topics']}
    tasks = read(content / 'practice/politics-cross-reading.json')
    student = list(table(graph, 'politics/reading-student'))
    teacher = list(table(graph, 'politics/reading-teacher'))
    require(len(student) == len(teacher) == len(tasks) * 2 == 36, 'politics cross-reading')
    shared = 0
    for i, task in enumerate(tasks):
        key = task['topic']
        use = [e for e in topics[key]['editions'] if e['volume'] == task['volume']
               and e.get('reference') == task['reference']]
        original, = [e for e in use if not e.get('diagnostic_questions')]
        shared += len(use) > 1
        for j, field in enumerate(('basic', 'transfer')):
            question, answer = student[2 * i + j], teacher[2 * i + j]
            code = f'POL-READ-{i + 1:02d}-{field}'
            require(question[0] == answer[0] == code and question[4] == task[field], code)
            require(answer[2] == key and answer[5:7] == [original['location'], task['reference']]
                    and answer[9:11] == [task['support'], task[field + '_key']], code)
    require(shared == 5, 'shared politics page references')


def verify_r716_changes(previous, routes, grades):
    """Keep the historic Beijing checks on R713 and audit the subsequent route changes."""
    with ZipFile(previous) as old, ZipFile(routes) as new, ZipFile(grades) as worksheets:
        before = {r[2]: r for r in table(old, 'grade-routes')}
        after = {r[2]: r for r in table(new, 'grade-routes')}
        require(before.keys() == after.keys(), 'unexpected change in grade topics')
        if before == after and not any(n.endswith('/分册补充题.csv') for n in worksheets.namelist()):
            return
        expected = {p['topic'] for p in read(HANDOFF / 'R716/math.json')
                    if p['grade'] == 1 and before[p['topic']][9].count(' → ') == 2}
        changes, shortened = set(), set()
        for key, r in after.items():
            prior = before[key]
            require(r[:9] + r[11:] == prior[:9] + prior[11:], key)
            if r[9] != prior[9]:
                changes.add(key)
                old_steps, steps = (row[9].count(' → ') for row in (prior, r))
                require(1 <= steps <= old_steps <= 2, key)
                if steps < old_steps:
                    shortened.add(key)
        require(len(changes) == 18 and shortened == expected and len(expected) == 6, 'R716 paths')
        require(Counter((r[0], r[9].count(' → ')) for r in after.values()) ==
                {('数学', 1): 2583, ('数学', 2): 1668, ('英语', 1): 4997, ('英语', 2): 235}, 'R716 steps')
        ids = {q[0] for name in worksheets.namelist() if name.endswith('/student/题目.csv')
               for q in table(worksheets, name[:-4])}
        for grade, count in [(1, 14), (6, 2)]:
            root = f'grade-{grade}/数学/'
            tasks = list(table(worksheets, root + 'student/分册补充题'))
            answers = list(table(worksheets, root + 'teacher/分册补充答案'))
            pages = list(table(worksheets, root + 'teacher/分册补充出处'))
            require(len(tasks) == len(answers) == count == len(pages) * 2, root)
            for n, (task, answer) in enumerate(zip(tasks, answers, strict=True)):
                qid = task[1]
                page = pages[n // 2]
                require(qid not in ids and qid == page[14 + n % 2] == answer[0], qid)
                require(task[0] == page[3] == str(grade) and task[2] == page[0] == answer[1], qid)
                require(task[5] == ('基础', '迁移')[n % 2] and all(answer[-2:]), qid)
                ids.add(qid)
        require(len(ids) == 23143, 'R716 distinct questions')
        tasks = list(table(worksheets, 'grade-2/英语/student/听说任务'))
        answers = list(table(worksheets, 'grade-2/英语/teacher/听说任务参考'))
        require(len(tasks) == len(answers) == 28, 'R716 listening tasks')
        for n, (task, answer) in enumerate(zip(tasks, answers, strict=True)):
            require(task[:2] == answer[:2] == [f'EN2L-{n // 2 + 1:02d}', ('基础', '迁移')[n % 2]]
                    and all(answer[2:6]) and answer[3] not in task[2], task[0])


def verify_grade_changes(previous, routes, grades, previous_grades):
    batch = HANDOFF / 'R717'
    additions = {r['topic'] for r in read(batch / 'topics.json')}
    with ZipFile(previous) as old, ZipFile(routes) as new:
        before = {r[2]: r for r in table(old, 'grade-routes')}
        after = {r[2]: r for r in table(new, 'grade-routes')}
        require(len(additions) == 8 and after.keys() - before.keys() == additions, 'new topics')
        require(before.keys() <= after.keys(), 'missing grade topics')
        peers = paths = shorter = 0
        for key, prior in before.items():
            row = after[key]
            require(row[:8] + row[11:] == prior[:8] + prior[11:], key)
            peers += row[8] != prior[8]
            paths += row[9] != prior[9]
            steps = row[9].count(' → ')
            require(1 <= steps <= prior[9].count(' → '), key)
            shorter += steps < prior[9].count(' → ')
        require((peers, paths, shorter) == (3, 30, 4), 'R717 paths')
        require(Counter((r[0], r[9].count(' → ')) for r in after.values()) ==
                {('数学', 1): 2593, ('数学', 2): 1664, ('英语', 1): 4999, ('英语', 2): 235}, 'R717 steps')
    check = runpy.run_path(str(batch / 'verify.py'))['verify']
    check(batch / 'Knowhow-R717-handoff.zip', grades, previous_grades)


def textbook_sources(p):
    """Expand publication aliases and check print-page to platform-image offsets."""
    names = p['editions'] if 'editions' in p else [p['edition']]
    math = p['subject'] == '数学'
    publication = (names[0], p['volume'])
    if publication == ('人教版初中英语（新教材）', '九年级下册'):
        # These three pages were checked against a public reprint, not platform images.
        url = urlsplit(p['reference'])
        require(url.scheme == 'https' and url.hostname in ('q7.itc.cn', 'q2.itc.cn', 'q0.itc.cn')
                and url.path.startswith('/q_70/images01/20261020/') and url.path.endswith('.jpeg')
                and p['printed'] in (15, 27, 82), p['topic'])
        reader = 'https://www.sohu.com/a/1090222739_122740674'
        leaf = None
    else:
        book = p['reference'].split('/assets/')[1].split('.t/')[0]
        offsets = {
            ('青岛版（平台教材）', '七年级下册'): 7,
            ('人教版初中英语（新教材）', '九年级上册'): 9,
            ('外研版初中英语（五四学制·新教材）', '六年级下册'): 6,
            ('外研版初中英语（五四学制·新教材）', '九年级全一册'): 6,
            ('沪教版初中英语（五四学制·新教材）', '九年级上册'): 7,
        }
        if publication in offsets:
            offset = offsets[publication]
        elif math:
            offset = 7 if '五四' in names[0] else 5
        else:
            offset = {'六年级下册': 7, '六年级上册': 9, '八年级上册': 1}[p['volume']]
        leaf = p['printed'] + offset
        require(p['reference'].endswith(f'/image/{leaf}.jpg'), p['topic'])
        subcatalog = 'dzjc' if math or names[0] == '人教版初中英语（新教材）' else 'tchMaterial'
        reader = ('https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId='
                  + book + '&catalogType=tchMaterial&subCatalog=' + subcatalog)
    return [dict(p, name=name, reader=reader, leaf=leaf, questions=p['diagnostic_questions'],
                 topic_grade=p.get('topic_grade', p['grade']), standard='moe-math-2025' if math else 'en-comp-2025')
            for name in names]


def r721_registrations():
    """Check retained secondary headings and restored pages independently of exported pairs."""
    batch = HANDOFF / 'R721'
    pages = read(batch / 'math-review.json') + read(batch / 'pep3.json')
    for r in read(batch / 'pep46.json')['restored']:
        pages.append(dict(r['original'], topic=r['topic'], edition=r['original']['name'],
                          diagnostic_questions=r['diagnostic_questions']))
    for r in read(batch / 'three.json'):
        for alias in r['aliases']:
            pages.append(dict(alias['current'], topic=r['topic'], edition=r['edition']))
    expected = {(q, p['topic'], p['edition'], p['volume'], str(p['grade']), p['unit'], p['chapter'],
                 p['location'], p['reference']) for p in pages for q in p['diagnostic_questions']}
    # One Grade 3 entry retains twelve questions. The other entries have a single pair.
    require(len(pages) == 137 + 84 + 3 + 10 and len(expected) == 2 * len(pages) + 10, 'R721 registrations')
    return expected


def r721_source(p):
    """Resolve a single publication. Some ranges point to the second page of the spread."""
    label, volume, ref = p['edition'], p['volume'], p['reference']
    first, *rest = map(int, str(p['printed']).split('–'))
    leaf, reader = None, p.get('reader', '')
    if '#page=' in ref:
        if p['subject'] == '数学':
            require(label == '人教版（旧版）' and volume == '九年级上册' and first in (53, 54)
                    and ref.endswith(f'.pdf#page={first + 7}'), ref)
        else:
            reader = 'https://p.20190723.xyz/file/r2:r2_1789022712885_2t7h85.pdf'
            require(volume == '五年级下册' and ref == f'{reader}#page={first + 6}', ref)
    else:
        book = ref.split('/assets/')[1].split('.t/')[0]
        if p['subject'] == '数学':
            offset = 7
        elif label.startswith('译林版'):
            offset = 1
        elif 'PEP' in label:
            offset = 5
        else:
            offset = 9
        require(not rest or (volume, first, rest) == ('八年级上册', 36, [37]), ref)
        leaf = (rest or [first])[0] + offset
        require(ref.endswith(f'/image/{leaf}.jpg'), ref)
        # The reader links on three lower volumes now use a different asset ID from
        # the retained image URLs. Check the actual registrations independently.
        book = {
            '67432bc9-6583-48f2-9a4e-0ea769fda248': '9eb54ff2-1c7b-4441-abff-c44b714a2302',
            'cccf4bf4-cb37-41a2-a4fa-25d3ade47437': 'e87a217b-7e40-4ac1-9531-e6e6fb6cddf3',
            'e5f301c2-717a-415b-93db-d4e5f3a1dd10': '5f12c902-f141-4ae2-9dcb-e2c504a7783b',
        }.get(book, book)
        url = 'https://basic.smartedu.cn/tchMaterial/detail?'
        if p['subject'] == '数学' and p['grade'] == 7:
            reader = url + f'contentType=assets_document&contentId={book}&catalogType=tchMaterial&subCatalog=dzjc'
        if p['subject'] == '英语':
            # Original chapter registrations use both Smart Education reader catalog labels.
            if volume == '七年级上册' or label.startswith('译林版小学'):
                reader = url + f'catalogType=tchMaterial&contentId={book}&contentType=assets_document&subCatalog=tchMaterial'
            else:
                dzjc = ('PEP' in label and p['grade'] > 3) or (volume == '八年级上册' and first in (26, 57))
                reader = (url + f'contentType=assets_document&contentId={book}&catalogType=tchMaterial&subCatalog='
                          + ('dzjc' if dzjc else 'tchMaterial'))
        if reader:
            require('contentId=' + book in reader, ref)
    return dict(p, name=label, reader=reader, leaf=leaf, questions=p['diagnostic_questions'],
                standard='moe-math-2025' if p['subject'] == '数学' else 'en-comp-2025')


def r721_pairs(batch):
    subjects = [read(batch / f'{name}.json') for name in ('three', 'primary', 'english')]
    pairs = [p for group in subjects for p in group]
    require(list(map(len, subjects)) == [10, 16, 23] and all(
        p['subject'] == '英语' and p['topic_grade'] <= p['grade'] for p in pairs), 'R721 English pairs')
    # This existing pair is offered at the earlier placement. Both headings share one page.
    audit = read(batch / 'math-review.json')
    a, b = audit[114:116]
    require(len(audit) == 137 and all(p['grade'] < p['topic_grade'] for p in audit)
            and a['diagnostic_questions'] == b['diagnostic_questions']
            and a['reference'] == b['reference'] and a['chapter'] != b['chapter']
            and a['grade'] == 7 and a['topic_grade'] == 8, 'R721 earlier math pair')
    pairs.append(dict(a, cross='geography.relative-elevation-from-common-sea-level-datum'))
    return pairs


def verify_changes(version, previous, routes, grades, previous_grades):
    """Compare consecutive route and worksheet packages, including linked and offline audio."""
    batch = HANDOFF / version
    files = {'R720': ('math', 'six', 'nine'), 'R721': ('math',)}.get(version, ('math', 'english'))
    new = [p for name in files for p in read(batch / f'{name}.json')]
    if version == 'R721':
        pairs = r721_pairs(batch)
    else:
        pairs = [] if version == 'R720' else read(batch / 'pairs.json')
    added = {p['topic'] for p in new}
    old_main, old_extra, old_topics = {
        'R718': (23143, 72, 9491), 'R719': (23167, 84, 9503), 'R720': (23193, 100, 9516),
        'R721': (23247, 100, 9543),
    }[version]
    if version == 'R718':
        require(Counter(p['subject'] for p in new) == {'数学': 4, '英语': 8} and len(pairs) == 6,
                'R718 manifests')
    elif version == 'R719':
        require(Counter((p['subject'], p['grade']) for p in new) ==
                {('数学', 3): 2, ('数学', 5): 3, ('英语', 6): 3, ('英语', 8): 5}
                and len(pairs) == 8, 'R719 manifests')
    elif version == 'R720':
        require(Counter((p['subject'], p['grade']) for p in new) ==
                {('数学', 7): 8, ('英语', 6): 5, ('英语', 9): 14}
                and sum('五四' in p['edition'] for p in new) == 15
                and len({q for p in new for q in p['diagnostic_questions']}) == 54,
                'R720 manifests')
    else:
        require(Counter((p['subject'], p['grade']) for p in new) == {('数学', 8): 10, ('数学', 9): 2}
                and len({q for p in new + pairs for q in p['diagnostic_questions']}) == 124,
                'R721 manifests')
    require(len(added) == len(new), version + ' duplicate topics')
    if version != 'R721':
        require(all(p['subject'] == '数学' and p['grade'] < p['topic_grade']
                    for p in pairs), version + ' grade-specific pairs')
    with ZipFile(previous) as old, ZipFile(routes) as current:
        before = {r[2]: r for r in table(old, 'grade-routes')}
        after = {r[2]: r for r in table(current, 'grade-routes')}
    require(len(before) == old_topics and before.keys() <= after.keys()
            and after.keys() - before.keys() == added, version + ' grade topics')
    peers = paths = 0
    shortened = set()
    changed_routes = set()
    for key, prior in before.items():
        row = after[key]
        if version == 'R719' and key == 'math.two-time-series-common-axes-comparison':
            # Both old questions are now also registered against the earlier outcome.
            require(prior[5] == '第三学段 · 统计与概率 · 内容要求 1. 数据的收集、整理与表达（3） · 印刷第40页', key)
            prior[5] = '第三学段 · 统计与概率 · 内容要求 1. 数据的收集、整理与表达（2） · 印刷第39页'
        require(row[:8] + row[11:] == prior[:8] + prior[11:], key)
        peers += row[8] != prior[8]
        paths += row[9] != prior[9]
        if version == 'R721':
            if row[8] != prior[8]:
                require(row[8] in added, key)
            if row[9] != prior[9]:
                changed_routes.add(key)
            else:
                require(row[10] == prior[10], key)
        elif version == 'R720':
            if row[8] != prior[8]:
                require(row[8] in added, key)
            if row[9] != prior[9]:
                require(added.intersection(row[9].split(' → ')), key)
                changed_routes.add(key)
            else:
                require(row[10] == prior[10], key)
        steps = row[9].count(' → ')
        require(1 <= steps <= prior[9].count(' → '), key)
        if steps < prior[9].count(' → '):
            shortened.add(key)
    if version == 'R718':
        require((peers, paths) == (2, 18) and shortened == {
            'math.adjacent-angle-add-subtract-check-inner-ray',
            'math.carbon-footprint-convert-activity-with-matching-factor-units'}, 'R718 routes')
        require(Counter((r[0], r[9].count(' → ')) for r in after.values()) ==
                {('数学', 1): 2599, ('数学', 2): 1662, ('英语', 1): 5007, ('英语', 2): 235}, 'R718 steps')
    elif version == 'R719':
        require((peers, paths, len(shortened)) == (1, 60, 13), 'R719 routes')
        require(Counter((r[0], r[9].count(' → ')) for r in after.values()) ==
                {('数学', 1): 2617, ('数学', 2): 1649, ('英语', 1): 5015, ('英语', 2): 235}, 'R719 steps')
    elif version == 'R720':
        require((peers, paths) == (6, 2) and not shortened and changed_routes == {
            'english.fltrp-seven-lower-distinct-leisure-chart',
            'math.simple-random-sample-draw-distinct-ids-from-full-frame'}, 'R720 routes')
        require(Counter((r[0], r[9].count(' → ')) for r in after.values()) ==
                {('数学', 1): 2625, ('数学', 2): 1649, ('英语', 1): 5034, ('英语', 2): 235}, 'R720 steps')
        # Two review activities point to IT. The nine-subject ZIP has a separate English link.
        route_links = {e['unlocks']: e['prerequisite'] for e in read(batch / 'links.json')
                       if e['unlocks'].startswith('math.') and e['prerequisite'].startswith('english.')
                       and e['reason'].strip()}
    elif version == 'R721':
        require((peers, paths) == (2, 4) and shortened == {
            'math.interpret-signed-deviations-and-their-zero-sum',
            'english.nonfinite-ing-ed-recognize-role-in-context'} and changed_routes == shortened | {
            'math.triangle-rigidity-under-fixed-side-lengths-and-diagonal-bracing',
            'english.question-word-to-infinitive-fit-the-missing-decision'}, 'R721 routes')
        require(Counter((r[0], r[9].count(' → ')) for r in after.values()) ==
                {('数学', 1): 2638, ('数学', 2): 1648, ('英语', 1): 5035, ('英语', 2): 234}, 'R721 steps')
    for p in new:
        key, ids = p['topic'], p['diagnostic_questions']
        row = after[key]
        # The grade index considers both general and five-four direct neighbours.
        same = min(p['same'], p.get('five_four_same', p['same']))
        cross = min(p['cross'], p.get('five_four_cross', p['cross']))
        if version == 'R720' and cross.startswith('it.'):
            cross = route_links[key]
        require(row[:10] == [p['subject'], str(p['grade']), key, p['title'], '普通题组',
                             p['section'], *ids, same, key + ' → ' + cross]
                and row[11:] == ids, key)

    indexes = runpy.run_path(str(HANDOFF / 'R717/verify.py'))['indexes']
    with ZipFile(previous_grades) as old, ZipFile(grades) as current:
        earlier, previous_extra, original = indexes(old)
        main, extra, pages = indexes(current)
        supplements = supplement_index(current)
        books = Counter(tuple(r) for name in current.namelist() if name.endswith('/teacher/教材.csv')
                        for r in table(current, name[:-4]) if r[1] in added)
    require((len(earlier), len(previous_extra), len(original)) == (old_main, old_extra, old_topics),
            version + ' baseline')
    require((len(main), len(extra), len(pages)) ==
            (old_main + 2 * len(new), old_extra + 2 * len(pairs), old_topics + len(new)),
            version + ' inventory')
    require(previous_extra.items() <= extra.items() and original.items() <= pages.items(),
            version + ' lost previous supplements or same-page pairs')
    for qid, (root, task, answer) in earlier.items():
        folder, current, key = main[qid]
        if version == 'R719' and qid == 'math.rectangular-prism-net-opposite.q1':
            require(task[6] == '一个木盒的正面长 9、宽 4 厘米。其相对的背面尺寸应怎样？', qid)
            task[6] = '一个长方体木盒的正面长 9 厘米、宽 4 厘米。它的背面尺寸应怎样？'
        # Offline and linked audio use different paths to the same listening task.
        require(folder == root and answer == key and task[:-2] == current[:-2]
                and bool(task[-2]) == bool(current[-2]) and not current[-1], qid)
    require(main.keys() - earlier.keys() == {q for p in new for q in p['diagnostic_questions']},
            version + ' grade worksheet additions')
    require(extra.keys() - previous_extra.keys() == {q for p in pairs for q in p['diagnostic_questions']},
            version + ' grade supplement additions')
    extras = {tuple(r[14:16]): r for r in supplements}
    require(len(extras) == len(supplements) == old_extra // 2 + len(pairs)
            and {q for ids in extras for q in ids} == extra.keys(), version + ' supplement index')

    sources, tasks = [], {}
    for p in new + pairs:
        key, subject, grade = p['topic'], p['subject'], str(p['grade'])
        entries = [r721_source(p)] if version == 'R721' else textbook_sources(p)
        sources.extend(entries)
        names, reader = [item['name'] for item in entries], entries[0]['reader']
        ids, ref = p['diagnostic_questions'], p['reference']
        volume = [p['volume'], p['unit'], p['chapter'], p['location'], ref]
        primary = str(p.get('topic_grade', grade))
        require(after[key][1] == primary, key)
        if key in added:
            for name in names:
                for qid in ids:
                    row = (qid, key, grade, name, p['volume'], p['unit'], p['location'], ref, reader)
                    require(books.pop(row, 0) == 1, qid)
            require(pages[key] == [key, p['title'], grade, grade, '同年级', '教材', names[0],
                                   *volume, reader, *ids], key)
        else:
            r = extras[tuple(ids)]
            require(r[:11] == [key, p['title'], primary, grade, '／'.join(names), *volume, p['section']]
                    and r[11] and r[13].endswith(f'.pdf#page={int(r[12]) + 3}'), key)
            for i, peer in [(16, p['same']), (20, p['cross'])]:
                require(r[i] == peer and r[i+1] and 1 <= int(r[i+2]) <= int(grade) and r[i+3], peer)
        for qid, mode in zip(ids, ('基础', '迁移'), strict=True):
            root, task, answer = tasks[qid] = (main if key in added else extra)[qid]
            kind = '单选'
            if version == 'R721':
                require(task[5] == ('是' if subject == '英语' else '否'), qid)
                if qid == 'math.interpret-signed-deviations-and-their-zero-sum.pep7u-p006-transfer':
                    kind = '数值'
                    require(task[11] == '厘米' and answer[3:6] == ['', '0.4', '厘米'], qid)
            require(root == f'grade-{grade}/{subject}/' and task[:5] == [qid, key, primary, kind, mode]
                    and task[6] and not task[-1] and answer[:3] == [qid, key, p['title']], qid)
    require(not books and len(tasks) == 2 * (len(new) + len(pairs)), version + ' textbook and question inventory')
    return sources, main | extra, new


def verify_senior_changes(senior):
    """Only the last cross-subject step of two senior routes changed in R719."""
    expected = {
        'math.count-real-nth-roots-by-the-parity-of-the-index-and-sign-of-the-target',
        'math.verify-origin-symmetry-by-checking-both-signs-of-a-rational-power',
    }
    with ZipFile(HANDOFF / 'R713/Knowhow-R713-senior-routes.zip') as old, ZipFile(senior) as current:
        before = {r[2]: r for r in table(old, 'grade-routes')}
        after = {r[2]: r for r in table(current, 'grade-routes')}
    require(before.keys() == after.keys() and {k for k, r in before.items() if after[k] != r} == expected,
            'R719 senior routes')
    for key in expected:
        prior, row = before[key], after[key]
        require(prior[:9] + prior[11:] == row[:9] + row[11:] and prior[10] == '物理' and row[10] == '英语'
                and prior[9].split(' → ')[:-1] == row[9].split(' → ')[:-1], key)


def verify_r720_senior(previous, senior):
    """Only the review destinations of three mathematics topics change in R720."""
    with ZipFile(previous) as old, ZipFile(senior) as current:
        before = {r[2]: r for r in table(old, 'grade-routes')}
        after = {r[2]: r for r in table(current, 'grade-routes')}
    key = 'math.round-a-continuous-threshold-time-to-the-first-valid-integer-period'
    start = key + ' → math.inequality-integer-endpoint → '
    require(before[key][9] == start + 'english.sflep-seven-upper-apply-quantity-limits-to-interview-bingo', key)
    before[key][9] = start + 'english.fl54-nine-select-both-duration-and-deadline-in-advice'
    for key in ('math.pepa2-serial-tail',
                'math.stat-distinguish-equal-inclusion-chances-from-equal-chances-for-complete-samples'):
        start = key + ' → math.simple-random-sample-draw-distinct-ids-from-full-frame → '
        prior = 'math.distinguish-simple-random-selection-from-guaranteed-balance-in-one-realized-sample'
        require(before[key][9:11] == [start + prior + ' → biology.jishao-r357-finite-trials', '生物'], key)
        before[key][9:11] = [
            start + 'math.audit-equal-draw-chances-when-list-rows-repeat-a-person → '
            'english.family-name-and-given-name-check-fields-and-order', '英语']
    require(before == after and len(after) == 3066, 'R720 senior routes')


def verify_r721_revisions(practice, worksheets):
    """The fifteen edits affect the complete bank, outside both worksheet selections."""
    review = read(HANDOFF / 'R721/math-review.json')
    changed = {c['id']: c for p in review for c in p['changes']}
    require(len(changed) == 15 and changed.keys().isdisjoint(worksheets), 'R721 revision inventory')
    student = {r[0]: r for r in table(practice, 'student/数学') if r[0] in changed}
    teacher = {r[0]: r for r in table(practice, 'teacher/数学') if r[0] in changed}
    for qid, change in changed.items():
        task, key = student[qid], teacher[qid]
        require(qid in review[change['index']]['diagnostic_questions'] and not change['in_r720']
                and change['reason'].strip() and change['before'] != change['after'], qid)
        values = dict(prompt=task[6], options=[v for v in task[7:11] if v], hint=key[8], feedback=key[9])
        require(all(values[k] == v for k, v in change['after'].items()), qid)
        if task[3] == '单选':
            require(key[3] in ('A', 'B', 'C', 'D') and task[7 + 'ABCD'.index(key[3])] == key[4], qid)


def verify_r721_senior(previous, senior):
    """The new perpendicular-bisector lesson shortens one route from the parabola definition."""
    with ZipFile(previous) as old, ZipFile(senior) as current:
        before = {r[2]: r for r in table(old, 'grade-routes')}
        after = {r[2]: r for r in table(current, 'grade-routes')}
    key = 'math.conic-translate-equal-distance-to-a-focus-and-a-directrix-into-the-parabola-definition'
    require(before[key][9].count(' → ') == 3 and before[key][10] == '化学', key)
    before[key][9:11] = [key + ' → math.compare-distances-on-a-constructed-perpendicular-bisector'
                          ' → physics.sk8u-mirror-record', '物理']
    require(before == after and len(after) == 3066, 'R721 senior routes')


def supplement_index(package):
    return [r for name in package.namelist() if name.endswith('/teacher/分册补充出处.csv')
            for r in table(package, name[:-4])]


def compare_supplement_release(version, old, routes, grades, senior, edges, expected):
    """Review links may change, while existing practice and answers must stay unchanged."""
    for archive, name, count in ((routes, 'grade', 9555), (senior, 'senior', 3066)):
        with ZipFile(old / f'Knowhow-{old.name}-{name}-routes.zip') as base, ZipFile(archive) as new:
            prior = {r[2]: r for r in table(base, 'grade-routes')}
            current = list(table(new, 'grade-routes'))
        require(len(current) == len(prior) == count and {r[2] for r in current} == prior.keys(), name)
        changed = same = cross = shorter = 0
        for row in current:
            key = row[2]
            before = prior[key]
            require(row[:8] + row[11:] == before[:8] + before[11:], key)
            changed += row != before
            if row[8] != before[8]:
                require(frozenset((key, row[8])) in edges, key)
                same += 1
            if row[9:11] != before[9:11]:
                path = row[9].split(' → ')
                previous = before[9].count(' → ')
                require(path[0] == key and 1 <= len(path) - 1 <= previous
                        and any(frozenset(pair) in edges for pair in zip(path, path[1:])), key)
                cross += 1
                shorter += len(path) - 1 < previous
        require((changed, same, cross, shorter) == expected[name], f'{version} changed {name} routes')

    indexes = runpy.run_path(str(HANDOFF / 'R717/verify.py'))['indexes']
    with ZipFile(old / f'Knowhow-{old.name}-grades-1-9.zip') as base, ZipFile(grades) as new:
        original, previous, pages = indexes(base)
        main, extra, current = indexes(new)
        sources = supplement_index(new)
        require(Counter(map(tuple, supplement_index(base))) <= Counter(map(tuple, sources)),
                f'{version} changed an earlier supplement source')
    require(main.keys() == original.keys() and pages == current and previous.items() <= extra.items(),
            f'{version} changed the main selection, an earlier supplement or a same-page pair')
    for qid, (root, task, answer) in original.items():
        folder, sheet, solution = main[qid]
        require(root == folder and answer == solution and task[:-2] == sheet[:-2]
                and bool(task[-2]) == bool(sheet[-2]) and not sheet[-1], qid)
    return main, extra, previous, sources


def verify_r722_changes(routes, grades, senior):
    """Keep the R721 selections. Count each added pair once but retain every textbook heading."""
    batch, old = HANDOFF / 'R722', HANDOFF / 'R721'
    edges = {frozenset((e['prerequisite'], e['unlocks'])) for e in read(batch / 'links.json')}
    require(len(edges) == 32 and sum(a.partition('.')[0] == b.partition('.')[0] for a, b in edges) == 1,
            'R722 new edges')
    main, extra, previous, sources = compare_supplement_release(
        'R722', old, routes, grades, senior, edges, {'grade': (36, 0, 36, 18), 'senior': (3, 0, 3, 2)})
    columns, groups = [], defaultdict(list)
    aliases = {36: ('新增', '加法运算律', '17–18', 22), 37: ('复用', '乘法运算律', '26', 31)}
    for file, subject, source in [('english', '英语', 'en-comp-2025'), ('math', '数学', 'moe-math-2025')]:
        for p in read(batch / f'{file}.json'):
            key, e = p['topic'], p['current']
            ids = tuple(p['diagnostic_questions'])
            require(p['subject'] == subject and len(set(ids)) == len(ids) == 2 and p['edition'] == e['name']
                    and e.get('grade', p['topic_grade']) == p['grade'] and e.get('reader', '') == p['reader']
                    and all(p[k] == e[k] for k in ('unit', 'chapter', 'volume', 'location', 'reference',
                                                  'diagnostic_questions')), key)
            names = [p['edition']]
            if subject == '数学' and p['index'] in aliases:
                action, unit, printed, leaf = aliases.pop(p['index'])
                require(key == 'math.identify-an-operation-law-in-a-letter-equality'
                        and p['edition'] == p['original']['name'] == '人教版（2011课标）'
                        and p['volume'] == '四年级下册' and p['grade'] == p['topic_grade'] == 4
                        and (p['action'], p['unit'], str(p['printed'])) == (action, unit, printed)
                        and p['reference'] == p['original']['reference']
                        and p['reference'].endswith(f'#page={leaf}'), key)
                names.append('人教版（旧版）')
            entry = dict(p, name=p['edition'], editions=names, questions=ids, standard=source)
            columns.append(entry)
            if p['action'] == '新增':
                groups[ids].append(entry)
    require(not aliases and Counter((p['subject'], p['action']) for p in columns) ==
            {('英语', '新增'): 446, ('数学', '新增'): 9, ('数学', '复用'): 32}, 'R722 columns')
    require(Counter(records[0]['subject'] for records in groups.values()) == {'英语': 409, '数学': 9}
            and len({(*p['questions'], p['reference'], p['unit'], p['chapter']) for p in columns}) == 487,
            'R722 distinct pairs and placements')
    additions = {q for ids in groups for q in ids}
    reused = {q for p in columns if p['action'] == '复用' for q in p['questions']}
    require(len(reused) == 64 and len(reused & main.keys()) == 52 and reused.isdisjoint(extra),
            'R722 reused math questions')
    by_ids = {tuple(r[14:16]): r for r in sources}
    require(len(additions) == 836 and additions == extra.keys() - previous.keys()
            and len(sources) == len(by_ids) == 518 and {q for ids in by_ids for q in ids} == extra.keys(),
            'R722 supplement index')
    verify_new_supplements(groups, by_ids, extra)
    return columns, main | extra


def verify_new_supplements(groups, by_ids, extra):
    for ids, records in groups.items():
        r = by_ids[ids]
        # The grade pack picks one heading. The core export must report every heading.
        p, = [p for p in records if p['chapter'] == r[7] and p['reference'] == r[9]]
        key, subject, grade, primary = p['topic'], p['subject'], str(p['grade']), str(p['topic_grade'])
        require(r[:11] == [key, p['title'], primary, grade, '／'.join(p['editions']), p['volume'], p['unit'],
                           p['chapter'], p['location'], p['reference'], p['section']]
                and r[11] and r[13].endswith(f'.pdf#page={int(r[12]) + 3}'), key)
        for i, peer in [(16, p['same']), (20, p['cross'])]:
            require(r[i] == peer and r[i+1] and 1 <= int(r[i+2]) <= int(grade) and r[i+3].strip(), peer)
        for qid, mode in zip(ids, ('基础', '迁移'), strict=True):
            folder, task, answer = extra[qid]
            require(folder == f'grade-{grade}/{subject}/' and task[:6] == [qid, key, primary, '单选', mode, '是']
                    and all(task[6:10]) and len(set(task[7:10])) == 3 and not any(task[10:])
                    and answer[:3] == [qid, key, p['title']] and answer[3] in ('A', 'B', 'C')
                    and answer[4] == task[7 + 'ABC'.index(answer[3])] and all(answer[-2:]), qid)


def verify_r723_changes(routes, grades, senior):
    """Only review paths and seven new math supplements may change in the grade packs."""
    batch, old = HANDOFF / 'R723', HANDOFF / 'R722'
    links = read(batch / 'links.json')
    edges = {frozenset((e['prerequisite'], e['unlocks'])) for e in links}
    require(len(edges) == len(links) == 266 and all(e['strength'] == 'helpful' for e in links), 'R723 edges')
    main, extra, previous, sources = compare_supplement_release(
        'R723', old, routes, grades, senior, edges, {'grade': (150, 48, 109, 36), 'senior': (23, 1, 22, 6)})
    pairs = [p for p in read(HANDOFF.parent / 'content/practice/volume-pairs.json')
             if any('.r723-unit-' in q for q in p['diagnostic_questions'])]
    by_ids = {tuple(r[14:16]): r for r in sources}
    added = {q for p in pairs for q in p['diagnostic_questions']}
    require(len(pairs) == 7 and len(added) == 14 and added == extra.keys() - previous.keys()
            and len(sources) == len(by_ids) == 525 and {q for ids in by_ids for q in ids} == extra.keys(),
            'R723 supplement index')
    groups = {}
    math = read(batch / 'math.json')
    for p in pairs:
        ids = tuple(p['diagnostic_questions'])
        record, = [x for x in math if x['current']['diagnostic_questions'] == list(ids)]
        entry = record['current']
        require(p['subject'] == '数学' and p['supplement_only'] and p['chapter'] == entry['chapter']
                and p['topic'] == record['topic'] == record['lesson']['topic']
                and p['grade'] == record['grade'] == entry['grade'] < record['topic_grade']
                and p['section'] == record['section'], p['topic'])
        groups[ids] = [dict(record, **entry, subject='数学', questions=ids, editions=[entry['name']],
                            same=p['same'], cross=p['cross'], standard='moe-math-2025', reader='')]
    verify_new_supplements(groups, by_ids, extra)
    return [records[0] for records in groups.values()], main | extra


def r723_sources(graph, supplements):
    """Two corrected math topics and eighty English headings reuse existing questions."""
    batch = HANDOFF / 'R723'
    english, math, align = (read(batch / name) for name in ('english.json', 'math.json', 'align.json'))
    records = {p['index']: p for p in english}
    require(len(english) == len(records) == 80 and len({p['topic'] for p in english}) == 68
            and len({tuple(p['current']['diagnostic_questions']) for p in english}) == 70,
            'R723 English headings')
    sections = {p['index']: p['section'] for p in align}
    require(len(align) == len(sections) == 28 and len(set(sections.values())) == 20
            and len({(p['section'], q) for p in align for q in p['missing']}) == 35, 'R723 alignment')
    for p in align:
        entry = records[p['index']]
        require(p['topic'] == entry['topic'] and p['diagnostic_questions'] == entry['current']['diagnostic_questions']
                and p['missing'] and set(p['missing']) <= set(p['diagnostic_questions']), p['index'])
    topics = {r[0]: r[1:4] for r in table(graph, 'topics')}
    corrected = [p for p in math if p['topic'] != p['lesson']['topic']]
    require(len(math) == 9 and {p['id'] for p in corrected} == {259, 369}, 'R723 math corrections')
    updates = list(supplements)
    for p in english + corrected:
        entry = p['current']
        key = p.get('lesson', p)['topic']
        subject, year, title = topics[key]
        ids = entry['diagnostic_questions']
        require(len(set(ids)) == len(ids) == 2 and 1 <= entry['grade'] <= 9, key)
        item = dict(entry, current=entry, subject=subject, topic=key, topic_grade=int(year), title=title,
                    reader=entry.get('reader', ''), questions=ids)
        if 'lesson' in p:
            require(subject == '数学', key)
            item.update(standard='moe-math-2025', section=p['section'])
        else:
            require(subject == '英语' and ids == p['donor']['diagnostic_questions'], key)
            item['standard'] = 'en-comp-2025'
            if p['index'] in sections:
                item['section'] = sections[p['index']]
        updates.append(item)
    require(len(updates) == 89 and len({(q, p['reference'], p['name'], p['unit'], p['chapter'])
                                      for p in updates for q in p['questions']}) == 178, 'R723 sources')
    return updates


def verify(path, practice_path, routes, grades, senior):
    release = HANDOFF / 'R713'
    prior = HANDOFF / 'R695'
    state = read(release / 'state.json')
    batches = (prior, HANDOFF / 'R696', HANDOFF / 'R697', HANDOFF / 'R698', HANDOFF / 'R699',
               HANDOFF / 'R700', HANDOFF / 'R701', HANDOFF / 'R702', HANDOFF / 'R703', HANDOFF / 'R704', HANDOFF / 'R705', HANDOFF / 'R706', HANDOFF / 'R707', HANDOFF / 'R708', HANDOFF / 'R709', HANDOFF / 'R710', HANDOFF / 'R711', HANDOFF / 'R712', release)
    additions = [p for batch in batches for p in read(batch / 'new.json')]
    reviews = read(prior / 'english.json') + read(HANDOFF / 'R697/english.json')
    for batch, grade, count in [(HANDOFF / 'R698', 7, 12), (HANDOFF / 'R699', 9, 15),
                                (HANDOFF / 'R700', 5, 12), (HANDOFF / 'R701', 6, 12), (HANDOFF / 'R702', 7, 12),
                                (HANDOFF / 'R703', 8, 16), (HANDOFF / 'R704', 9, 16), (HANDOFF / 'R705', 3, 16), (HANDOFF / 'R706', 4, 16), (HANDOFF / 'R707', 5, 16), (HANDOFF / 'R708', 6, 16), (HANDOFF / 'R709', 3, 16), (HANDOFF / 'R710', 4, 16), (HANDOFF / 'R711', 5, 16), (HANDOFF / 'R712', 6, 16), (release, 9, 32)]:
        joint = read(batch / 'review.json')
        require(Counter((p['subject'], p['grade']) for p in joint) ==
                {('数学', grade): count, ('英语', grade): count}, f'Grade {grade} reviews')
        reviews.extend(joint)
    activities = read(HANDOFF.parent / 'content/practice/grade-review-tasks.json')
    for previous in ('R705', 'R706', 'R707', 'R708', 'R709', 'R710', 'R711', 'R712'):
        verify_beijing(HANDOFF / previous, HANDOFF / previous / f'Knowhow-{previous}-grade-routes.zip', activities)
    previous_routes = release / 'Knowhow-R713-grade-routes.zip'
    verify_beijing(release, previous_routes, activities)
    previous_batch = HANDOFF / 'R716'
    previous_grades = previous_batch / 'Knowhow-R716-grades-1-9.zip'
    previous_routes_716 = previous_batch / 'Knowhow-R716-grade-routes.zip'
    verify_r716_changes(previous_routes, previous_routes_716, previous_grades)
    routes_717 = HANDOFF / 'R717/Knowhow-R717-grade-routes.zip'
    grades_717 = HANDOFF / 'R717/Knowhow-R717-grades-1-9.zip'
    verify_grade_changes(previous_routes_716, routes_717, grades_717, previous_grades)
    # The offline package may be renamed. Replay each earlier release from its own archives.
    with ZipFile(routes) as z:
        count = sum(1 for _ in table(z, 'grade-routes'))
    require(count in (9503, 9516, 9543, 9555), f'Unsupported grade-route inventory: {count}')
    routes_718 = routes if count == 9503 else HANDOFF / 'R718/Knowhow-R718-grade-routes.zip'
    grades_718 = grades if count == 9503 else HANDOFF / 'R718/Knowhow-R718-grades-1-9.zip'
    recent, worksheets, _ = verify_changes('R718', routes_717, routes_718, grades_718, grades_717)
    changes, added, reviewed, new_pages, latest, columns, supplements = [], [], [], [], [], [], []
    if count >= 9516:
        routes_719 = routes if count == 9516 else HANDOFF / 'R719/Knowhow-R719-grade-routes.zip'
        grades_719 = grades if count == 9516 else HANDOFF / 'R719/Knowhow-R719-grades-1-9.zip'
        senior_719 = senior if count == 9516 else HANDOFF / 'R719/Knowhow-R719-senior-routes.zip'
        verify_senior_changes(senior_719)
        changes, worksheets, added = verify_changes('R719', routes_718, routes_719, grades_719, grades_718)
        audit = read(HANDOFF / 'R719/audit.json')
        revised = [p for p in audit if p['action'] == '改题']
        require(len(audit) == 74 and revised == read(HANDOFF / 'R719/pairs.json')
                and len({q for p in audit for q in p['diagnostic_questions']}) == 148
                and sum(len(p['editions']) for p in audit) == 87, 'R719 reviewed math pages')
        reviewed = [entry for p in audit if p['action'] != '改题' for entry in textbook_sources(p)]
        if count >= 9543:
            routes_720 = routes if count == 9543 else HANDOFF / 'R720/Knowhow-R720-grade-routes.zip'
            grades_720 = grades if count == 9543 else HANDOFF / 'R720/Knowhow-R720-grades-1-9.zip'
            senior_720 = senior if count == 9543 else HANDOFF / 'R720/Knowhow-R720-senior-routes.zip'
            verify_r720_senior(senior_719, senior_720)
            new_pages, worksheets, batch = verify_changes('R720', routes_719, routes_720, grades_720, grades_719)
            changes.extend(new_pages)
            added.extend(batch)
            if count == 9555:
                # R722 and R723 added only textbook pairs. Route counts cannot identify these batches.
                with ZipFile(grades) as z:
                    size = len(supplement_index(z))
                require(size in (100, 518, 525), 'Unsupported supplement inventory')
                routes_721 = routes if size == 100 else HANDOFF / 'R721/Knowhow-R721-grade-routes.zip'
                grades_721 = grades if size == 100 else HANDOFF / 'R721/Knowhow-R721-grades-1-9.zip'
                senior_721 = senior if size == 100 else HANDOFF / 'R721/Knowhow-R721-senior-routes.zip'
                verify_r721_senior(senior_720, senior_721)
                latest, worksheets, batch = verify_changes('R721', routes_720, routes_721, grades_721, grades_720)
                changes.extend(latest)
                added.extend(batch)
                if size == 525:
                    prior_722 = HANDOFF / 'R722'
                    columns, _ = verify_r722_changes(prior_722 / 'Knowhow-R722-grade-routes.zip',
                                                     prior_722 / 'Knowhow-R722-grades-1-9.zip',
                                                     prior_722 / 'Knowhow-R722-senior-routes.zip')
                    supplements, worksheets = verify_r723_changes(routes, grades, senior)
                elif size == 518:
                    columns, worksheets = verify_r722_changes(routes, grades, senior)
    current = [p for p in read(HANDOFF / 'R694/pages.json') if p['subject'] == '数学']
    require(len(current) == 46, 'R694 math pages')
    previous = read(HANDOFF / 'R688/pages.json')
    records = reviewed_pages(HANDOFF / 'R704')
    grade_pages, alignments = verify_grades(
        grades, previous + additions + reviews + [conditional_page()], routes, records, activities, added)
    with ZipFile(path) as graph, ZipFile(practice_path) as practice:
        require(graph.testzip() is None and practice.testzip() is None, 'CRC')
        verify_politics(graph, HANDOFF / 'R711')
        catalog = {r[0]: r for r in table(graph, 'review/smartedu')}
        require(len(catalog) == 1050 and all(int(r[7]) > 0 and int(r[9]) > 0 for r in catalog.values()), 'catalog')
        require(sum(1 for _ in table(graph, 'review/textbooks')) == state['pending_textbook_references'],
                'unresolved references')
        for p in previous:
            book = catalog[p['book']]
            grade = '一二三四五六七八九'[p['grade'] - 1] + '年级'
            require(book[1] == p['subject'] and book[2].startswith(p['band']), p['book'])
            require(book[4] == grade and grade + book[5] == p['volume'], p['book'])
        extra = [p for p in read(HANDOFF / 'R700/others.json') if p['subject'] == '英语']
        require(len(extra) == 4, 'Grade 4 English textbook-only pairs')
        if latest:
            verify_r721_revisions(practice, worksheets)
        updates = r723_sources(graph, supplements) if supplements else []
        verify_sources(graph, records + previous + current + additions + reviews + extra + recent + changes,
                       grade_pages, reviewed, new_pages, latest, columns, updates)
        verify_placements(graph, current, state['five_four_placements'],
                          [p for p in recent if p['subject'] == '英语'], changes + reviewed)
        BASE['practice'](practice, previous + current + additions)
        verify_routes(routes, graph, practice, alignments=alignments, worksheets=worksheets, added=added,
                      reused=[p for p in columns if p['action'] == '复用'])
        verify_routes(senior, graph, practice, senior=True)
    print('Core exports, five-four paths and grade worksheets OK')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('path', type=Path)
    parser.add_argument('practice_path', type=Path)
    for flag in ('routes', 'grades', 'senior'):
        parser.add_argument('--' + flag, type=Path, required=True)
    verify(**vars(parser.parse_args()))
