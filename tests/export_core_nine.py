"""Export the nine core subjects. Run with repository root and output ZIP path."""
import collections, json, pathlib, re
P = pathlib.Path
import itertools, sys, csv, io, zipfile
from core_prompt_check import check_templates, check_text_key
root = P(sys.argv[1]) / 'content'
names = '语文 数学 英语 物理 化学 生物 历史 地理 道德与法治'.split()
politics = {}
political_questions = {}
prompts = {}
history_answers = {}
english_answers = {}
qt = {}
diagnostic_modes = {}
t = {}
q = collections.Counter()
previews = collections.Counter()
links = []
for f in [root / 'curriculum.json', *sorted((root / 'subjects').glob('*.json'))]:
    d = json.loads(f.read_bytes())
    for x in d.get('topics', []):
        if x['subject'] in names:
            t[x['id']] = x
        elif x['subject'] == '思想政治':
            politics[x['id']] = x
    prompts.update({x['id']: x['prompt'] for x in d.get('questions', []) if 'prompt' in x})
    qt.update({x['id']: x['topic'] for x in d.get('questions', [])})
    for question in d.get('questions', []):
        check_text_key(question)
        if question['topic'].startswith('english.'):
            english_answers[question['id']] = ([question['options'][question['correct']]]
                                                if question['type'] == 'choice' else question.get('accepted', []))
        if f.name == 'history.json' and question.get('type') == 'choice':
            history_answers[question['id']] = question['options'][question['correct']]
        if not question.get('preview'):
            if question['topic'].startswith('politics.'):
                political_questions[question['id']] = question
            diagnostic_modes[question['id']] = question.get('transfer', False)
        counts = previews if question.get('preview') else q
        counts[question['topic']] += 1
    links.extend(d.get('links', []))
check_templates((topic, key, prompts[key]) for key, topic in qt.items() if topic in t)
same = collections.defaultdict(set)
cross = collections.defaultdict(set)
for e in links:
    a, b = (e['prerequisite'], e['unlocks'])
    if a in t and b in t:
        g = same if t[a]['subject'] == t[b]['subject'] else cross
        g[a].add(b)
        g[b].add(a)
dist = dict.fromkeys(cross, 0)
queue = list(dist)
parent = {}
for a in queue:
    for b in sorted(same[a]):
        if b not in dist:
            parent[b] = a
            dist[b] = dist[a] + 1
            queue.append(b)
print(len(t), sum((q[a] for a in t)), sum(map(len, same.values())) // 2, sum(map(len, cross.values())) // 2, collections.Counter((dist.get(a) for a in t)), sum((not same[a] for a in t)), sum((not q[a] for a in t)))
assert set(t) == set(dist) and all((same[a] and q[a] for a in t))
details = [['条目标识', '知识点编号', '题号', '题干']]
direct = collections.defaultdict(list)
outcome_rows = [['条目标识', '课标来源', '章节', '学习要求', '知识点编号', '知识点', '直接列出知识点', '关联题数']]
for n, subject in zip('chinese math english physics chemistry biology history geography civics'.split(), names):
    for code, entries in json.loads((root / 'standards' / (n + '.json')).read_bytes()).items():
        for i, e in enumerate(entries, 1):
            key = f'{code}/{i}'
            groups = collections.defaultdict(list)
            assert e['questions'] and e['outcome'].strip()
            for question in e['questions']:
                groups[qt[question]].append(question)
                prompt = prompts[question]
                if prompt.lstrip().startswith(('=', '+', '-', '@')):
                    prompt = "'" + prompt
                details.append([key, qt[question], question, prompt])
            if len(e['questions']) != len(set(e['questions'])):
                raise ValueError(f'{key}: repeated question in one learning outcome')
            if 'topics' in e and set(e['topics']) != set(groups):
                difference = sorted(set(e['topics']) ^ set(groups))
                raise ValueError(f'{key}: topic and question evidence disagree: {difference}')
            for a in sorted(groups):
                assert t[a]['subject'] == subject, (a, subject)
                direct[a].append(key)
                outcome_rows.append([key, code, e['section'], e['outcome'], a, t[a]['title'], '是' if a in e.get('topics', []) else '否', len(groups[a])])
related = {a: [a] for a in sorted(direct)}
todo = list(related)
for a in todo:
    for b in sorted(same[a]):
        if b not in related:
            related[b] = [b] + related[a]
            todo.append(b)
print('direct', len(direct), 'reachable', len(related), 'entries', len(set((r[0] for r in outcome_rows[1:]))))
review = [['知识点编号', '学科', '知识点', '登记条目', '核查状态', '同科查阅路径（忽略方向）', '仅供核查的邻近条目']]
for a, x in t.items():
    path = related.get(a, [])
    review.append([a, x['subject'], x['title'], ' | '.join(direct.get(a, [])), '直接登记' if a in direct else '待核查' if path else '无同科路径', ' → '.join(path) if len(path) > 1 else '', ' | '.join(direct[path[-1]]) if len(path) > 1 else ''])
def supplementary_pages(item, key, topic):
    cited = set(item['questions'])
    placements = []
    for edition in topic['editions']:
        if not cited.issubset(edition.get('diagnostic_questions', [])):
            continue
        location = edition['location']
        reference = edition['reference']
        paper = re.search(r'第\s*(\d+)\s*页', location)
        scan = re.search(r'(?:#page=|/image/)(\d+)', reference)
        if not paper or not scan:
            raise ValueError(f'Missing textbook page for {topic["id"]}')
        stated = re.findall(r'(?:平台(?:第|图)?|PDF第?)\s*(\d+)', location)
        if stated and scan[1] not in stated:
            raise ValueError(f'Inconsistent scan number for {topic["id"]}')
        grade = edition['grade']
        if item['code'] == 'zh-comp-2025':
            stage = '一二三四'[min((grade - 1) // 2, 3)]
            if not item['section'].startswith(f'第{stage}学段'):
                raise ValueError(f'Wrong learning stage for {topic["id"]}')
        placements.append([key, topic['subject'], topic['id'], topic['title'],
                           ' | '.join(item['questions']), edition['name'], edition['volume'],
                           grade, edition['chapter'], paper[1], scan[1], location, reference,
                           item['section'], item['why']])
    if not placements:
        raise ValueError(f'No matching textbook entry for {topic["id"]}')
    return placements


notes = json.loads((root / 'standards' / 'core-nine-page-notes.json').read_bytes())
pages = [['条目标识','学科','知识点编号','知识点','本次引用题号','版本','册次','年级','章节','印刷页','电子页或平台图号','原定位','原链接','待核课标章节','匹配理由']]
evidence = [['状态', '条目标识', '课标章节', '学习要求', '知识点编号', '知识点', '原来源', '题号', '题干', '匹配理由']]
by_section = {}
for record in outcome_rows[1:]:
    by_section[record[1], record[2]] = (record[0], record[3])
registered = {(k, a, i) for k, a, i, _ in details[1:]}
for item in json.loads((root / 'standards' / 'core-nine-review.json').read_bytes()):
    key, outcome = by_section[item['code'], item['section']]
    topic = item['topic']
    pending = [qid for qid in item['questions'] if (key, topic, qid) not in registered]
    if pending:
        pages.extend(supplementary_pages(dict(item, questions=pending), key, t[topic]))
    for question in item['questions']:
        if qt[question] != topic or t[topic]['source'] != item['source']:
            raise ValueError(f'Invalid source or question for {topic}')
        status = '已登记' if (key, topic, question) in registered else '补充材料待核查'
        prompt = prompts[question]
        if prompt.lstrip().startswith(('=', '+', '-', '@')):
            prompt = "'" + prompt
        evidence.append([status, key, item['section'], outcome, topic, t[topic]['title'], item['source'], question, prompt, item['why']])
pages[0].extend(['原页复核', '来源文件格式', '来源文件SHA256', '原页与练习的关系'])
for url, note in notes.items():
    kind = 'PDF' if '#page=' in url else 'JPEG'
    if (note['kind'] != kind or not re.fullmatch('[a-f0-9]{64}', note['sha256'])
            or not note['note'].strip()):
        raise ValueError(f'Invalid page evidence for {url}')
for row in pages[1:]:
    note = notes.get(row[12])
    if note:
        row.extend(['已核对原页文字', note['kind'], note['sha256'], note['note']])
    else:
        row.extend(['仅核对登记位置', '', '', ''])
def has_page(entry):
    # Mirror Edition::has_page_reference in src/catalog.rs.
    resource, _, fragment = (entry.get('reference') or '').partition('#')
    path = resource.partition('?')[0]
    fields = [s[5:] for s in fragment.split('&') if s.startswith('page=')]
    if not path.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
        return any(re.fullmatch(r'[0-9]+', s) and s.strip('0') for s in fields)
    if fields:
        return False
    return bool(re.search(r'/transcode/image/[0-9]+\.(?i:jpe?g)\Z', path)
                or re.search(r'第\s*[0-9]+(?:\s*[、，,–—至~～-]\s*[0-9]+)*\s*页', entry['location']))


def practice_sources():
    yield ['题号', '任务', '学科', '知识点编号', '知识点', '主年级', '定位状态', '版本', '册次',
           '选练年级', '单元', '栏目', '位置说明', '来源', '阅读器']
    mapped = collections.defaultdict(list)
    for key, topic in t.items():
        for e in topic['editions']:
            for qid in e.get('diagnostic_questions', []):
                mapped[qid].append(e)
    for qid, mode in sorted(diagnostic_modes.items()):
        key = qt[qid]
        if key not in t:
            continue
        topic = t[key]
        head = [qid, '迁移' if mode else '基础', topic['subject'], key, topic['title'], topic['grade']]
        if qid not in mapped:
            yield head + ['未登记题组位置'] + [''] * 8
            continue
        for e in mapped[qid]:
            status = '已登记页码' if has_page(e) else ('有链接无页码' if e.get('reference') else '无原页链接')
            yield head + [status, e['name'], e['volume'], e.get('grade', topic['grade']),
                          e.get('unit', ''), e['chapter'], e['location'], e.get('reference', ''), e.get('reader', '')]


def senior_politics(table, selected):
    """Keep supplemental material distinct from the core-nine counts."""
    folder = 'politics/'
    student = [['题号', '知识点编号', '任务', '题干', '选项或单位']]
    teacher = [['题号', '知识点编号', '答案', '解析']]
    pages = [['知识点编号', '知识点', '版本', '册次', '年级', '章节', '位置', '原页', '基础题', '迁移题']]
    routes = [['起点编号', '起点年级', '分支', '步序', '上一步', '方向', '原始理由', '知识点编号',
               '学科', '知识点', '选练年级', '基础题', '迁移题', '查题位置']]
    def safe(text):
        return "'" + text if text.startswith(('=', '+', '-', '@')) else text

    for qid, item in sorted(political_questions.items()):
        key = item['topic']
        if key not in politics or qid not in diagnostic_modes:
            raise ValueError(qid)
        if item['type'] == 'choice':
            choices = [f'{i}. {s}' for i, s in enumerate(item['options'], 1)]
            options = ' / '.join(choices)
            answer = choices[item['correct']]
        elif item['type'] == 'number':
            options = item.get('unit', '')
            answer = str(item['value']) + options
            if item.get('tolerance'):
                answer += ' ± ' + str(item['tolerance'])
        else:
            raise ValueError(qid)
        student.append([qid, key, '迁移' if diagnostic_modes[qid] else '基础', safe(item['prompt']), options])
        teacher.append([qid, key, safe(answer), safe(item['feedback'])])

    picks = {}
    for key, topic in sorted(politics.items()):
        for e in topic['editions']:
            ids = e.get('diagnostic_questions', [])
            if not ids or not has_page(e):
                continue
            pair = sorted(ids, key=diagnostic_modes.get)
            if ([diagnostic_modes[q] for q in pair] != [False, True] or
                    any(q not in political_questions or qt[q] != key for q in pair)):
                raise ValueError(f'Invalid politics exercise pair: {key}')
            grade = e.get('grade', topic['grade'])
            pages.append([key, topic['title'], e['name'], e['volume'], grade, e['chapter'],
                          e['location'], e['reference'], *pair])
            if grade <= topic['grade']:
                picks.setdefault(key, (grade, *pair))
    if picks.keys() != politics.keys():
        raise ValueError(f'Missing grade-ready politics practice: {politics.keys() - picks.keys()}')

    adj = collections.defaultdict(set)
    reasons = {}
    nodes = {**t, **politics}
    for link in links:
        a, b = link['prerequisite'], link['unlocks']
        if (a in politics or b in politics) and a in nodes and b in nodes:
            adj[a].add(b)
            adj[b].add(a)
            reasons[a, b] = link['reason']
    for start, topic in sorted(politics.items()):
        grade = topic['grade']
        def eligible(k):
            return nodes[k]['grade'] <= grade and (k in politics or selected[k][3] <= grade)
        local = sorted(k for k in adj[start] if k in politics and eligible(k))
        queue = collections.deque([[start]])
        seen = {start}
        while queue:
            path = queue.popleft()
            if path[-1] in t:
                break
            for k in sorted(adj[path[-1]]):
                if k not in seen and eligible(k):
                    seen.add(k)
                    queue.append(path + [k])
        else:
            raise ValueError(f'Missing politics crossing: {start}')
        if not local:
            raise ValueError(f'Missing politics peer: {start}')
        for branch, chain in [('起点', [start]), ('同科', local[:1]), ('跨科', path[1:])]:
            prev = '' if branch == '起点' else start
            for pos, k in enumerate(chain, int(bool(prev))):
                direction = reason = ''
                if prev:
                    forward = (prev, k) in reasons
                    direction = '顺向' if forward else '逆向回溯'
                    reason = reasons[prev, k] if forward else reasons[k, prev]
                entry = nodes[k]
                if k in politics:
                    source, pick = 'politics/', picks[k]
                else:
                    source, pick = '九科练习包', (selected[k][3], *selected[k][8:10])
                routes.append([start, grade, branch, pos, prev, direction, reason, k, entry['subject'],
                               entry['title'], *pick, source])
                prev = k
    for name, rows in [('student', student), ('teacher', teacher), ('pages', pages), ('routes', routes)]:
        table(folder + name + '.csv', rows)
    politics_reading(table)


def politics_reading(table):
    """Original extension questions use both sources and do not count as page diagnostics."""
    student = [['题号', '建议年级', '册次', '任务', '题干', '我的回答']]
    teacher = [['题号', '建议年级', '知识点编号', '知识点', '册次', '教材入口', '教材链接',
                '专题材料', '专题位置', '专题链接', '参考答案', '使用说明']]
    seen = set()
    tasks = json.loads((root / 'practice/politics-cross-reading.json').read_bytes())
    for i, row in enumerate(tasks, 1):
        key, volume = row['topic'], row['volume']
        topic = politics[key]
        if (key, volume) in seen or row['reference'] == row['support']:
            raise ValueError(f'Duplicate politics reading: {key} / {volume}')
        seen.add((key, volume))
        entries = topic['editions']
        book, = [e for e in entries if e['volume'] == volume and
                 e.get('reference') == row['reference'] and has_page(e)]
        sources = [e for e in entries if e.get('reference') == row['support']
                   and e.get('diagnostic_questions') and has_page(e)]
        if not sources or len({e['location'] for e in sources}) != 1:
            raise ValueError(f'Check politics reading evidence: {key}')
        grade = max([topic['grade']] + [e.get('grade', topic['grade']) for e in [book, *sources]])
        for mode, label in [('basic', '基础'), ('transfer', '迁移')]:
            code = f'POL-READ-{i:02d}-{mode}'
            answer = row[mode + '_key']
            if not row[mode].strip() or not answer.strip():
                raise ValueError(f'Incomplete politics activity: {code}')
            student.append([code, grade, volume, label, row[mode], ''])
            teacher.append([code, grade, key, topic['title'], volume, book['location'], row['reference'],
                            sources[0]['volume'], sources[0]['location'], row['support'], answer,
                            '原创跨模块练习，教材页仅为阅读入口。接受依据充分的等义答案。'])
    if not seen:
        raise ValueError('Missing politics reading tasks')
    table('politics/reading-student.csv', student)
    table('politics/reading-teacher.csv', teacher)


def catalog_review(table):
    """Inventory exact platform IDs, never infer a page match from a similar title."""
    source = root / 'textbooks/smartedu-core-493379552.csv'
    with source.open(encoding='utf8', newline='') as f:
        header, *books = csv.reader(f)
    ids = {r[0] for r in books}
    if len(books) != len(ids) or len(ids) != 1050 or any(len(r) != 7 or not all(r) for r in books):
        raise ValueError('Invalid SmartEdu 493379552 inventory')
    matches = collections.defaultdict(lambda: collections.defaultdict(set))
    pattern = re.compile(r'\b[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\b', re.I)
    for key, topic in itertools.chain(t.items(), politics.items()):
        for e in topic['editions']:
            links = ' '.join(e.get(field) or '' for field in ('reference', 'reader'))
            for uid in ids.intersection(pattern.findall(links.lower())):
                modes = matches[uid][key]
                for qid in e.get('diagnostic_questions', []):
                    if qt.get(qid) != key or qid not in diagnostic_modes:
                        raise ValueError(f'Invalid catalog exercise: {uid} / {qid}')
                    modes.add(qid)
    result = [header + ['同编号知识点数', '去重题数', '双题型知识点数', '核查提示', '平台入口']]
    for book in books:
        topics = matches.get(book[0], {})
        paired = sum(len({diagnostic_modes[q] for q in qs}) == 2 for qs in topics.values())
        note = ('按书名和版本核对其他来源' if not topics else
                '核对题型缺项' if paired < len(topics) else '已引用，仍需按目录核对全册')
        result.append(book + [len(topics), len(set().union(*topics.values())), paired, note,
                      'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId='
                      + book[0] + '&catalogType=tchMaterial&subCatalog=dzjc'])
    table('review/smartedu.csv', result)


def vocabulary_practice(table):
    import unicodedata

    def contains(text, form):
        # Match the token boundaries in src/vocabulary.rs, including numbered phrases.
        digits = '0-9' if re.search('[0-9]', form) else ''
        def tokens(value):
            value = unicodedata.normalize('NFC', value).lower().replace('’', "'")
            parts = re.split(f"[^a-zÀ-ÖØ-öø-ɏḀ-ỿ{digits}'-]+", value)
            return [part.strip("'-") for part in parts if part.strip("'-")]
        words, target = tokens(text), tokens(form)
        return bool(target) and any(words[i:i + len(target)] == target for i in range(len(words)))

    records = json.loads((root / 'standards/english-vocabulary.json').read_bytes())
    rows = [['词目', '登记词形', '题号', '知识点编号', '主年级', '题型用途', '词形位置',
             '词目考查状态', '同词基础题', '同词迁移题']]
    for term, refs in records.items():
        seen = set()
        pairs = collections.defaultdict(dict)
        for ref in refs:
            key = ref['question']
            topic = qt[key]
            if key in seen or key not in diagnostic_modes or t[topic]['subject'] != '英语':
                raise ValueError(f'Invalid vocabulary reference: {term}, {key}')
            seen.add(key)
            if ref.get('assesses_term', False):
                pairs[topic].setdefault(diagnostic_modes[key], key)
        complete = {k: v for k, v in pairs.items() if len(v) == 2}
        for ref in refs:
            key = ref['question']
            topic = qt[key]
            form = ref.get('form', term)
            pair = complete[min(complete, key=lambda k: (k != topic, abs(t[k]['grade'] - t[topic]['grade']), k))] if complete else {}
            locations = []
            if contains(prompts[key], form):
                locations.append('题干')
            answers = english_answers[key]
            if answers and all(contains(answer, form) for answer in answers):
                locations.append('正确答案')
            if not locations:
                raise ValueError(f'Unverified form: {form}, {key}')
            rows.append([term, form, key, topic, t[topic]['grade'],
                         '迁移' if diagnostic_modes[key] else '基础', ' | '.join(locations),
                         '直接考查' if ref.get('assesses_term', False) else '仅出现',
                         pair.get(False, ''), pair.get(True, '')])
    table('english/vocabulary.csv', rows)


def question_evidence(table, rows):
    with (root / 'textbooks/history-archives.csv').open(encoding='utf8', newline='') as source:
        archive = list(csv.reader(source))
    verified = set()
    for key, stem, answer, location, note, urls in archive[1:]:
        if (key in verified or prompts.get(key) != stem or history_answers.get(key) != answer
                or not location or not note or not all(u.startswith('https://www.archives.gov/') for u in urls.split(' | '))):
            raise ValueError(f'Invalid historical evidence: {key}')
        verified.add(key)
    table('history/archives.csv', archive)
    outcomes = collections.defaultdict(set)
    for outcome, topic, qid, _ in details[1:]:
        if qt[qid] != topic:
            raise ValueError(f'Invalid outcome topic: {qid}')
        outcomes[qid].add(outcome)
    guides = {}
    for rev in range(394, 398):
        guide = root / 'textbooks' / f'independent-r{rev}.md'
        guides[rev] = {line.split('|')[2].strip() for line in guide.read_text('utf-8').splitlines()
                       if line.startswith('| ') and line.count('|') >= 4}
    documented = collections.defaultdict(set)
    sections = collections.defaultdict(list)
    for path in sorted((root / 'textbooks').glob('*.md')):
        for line in path.read_text('utf8').splitlines():
            for url in re.findall(r'\]\((https?://[^)]+)\)', line):
                sections[url].append((line, path.relative_to(root.parent).as_posix()))
    for row in review_pairs()[1:]:
        title = row[6].split(' · ')[-1].strip()
        for line, guide in sections.get(row[8], ()):
            if len(title) < 6 or title not in line:
                continue
            for mode, ids in enumerate(row[9:11]):
                for key in ids.split(' | '):
                    if qt[key] != row[1] or diagnostic_modes[key] != bool(mode):
                        raise ValueError(f'Wrong source exercise: {key}')
                    documented[key].add(guide)
    review = [['题号', '学科', '知识点编号', '知识点', '任务', '直接登记的课标条目',
               '题目用途依据', '用途说明文件', '题组定位状态', '题干']]
    for qid, group in itertools.groupby(itertools.islice(rows, 1, None), key=lambda row: row[0]):
        records_for_id = list(group)
        if any(r[6] == '已登记页码' for r in records_for_id):
            continue
        r = records_for_id[0]
        usage, guide = '待核查', ''
        match = re.fullmatch(r'r(39[4-7])-.+', qid.removeprefix(r[3] + '.'))
        if match and r[4] in guides[int(match[1])]:
            usage, guide = '独立诊断', f'content/textbooks/independent-r{match[1]}.md'
        elif '.supplement-386-' in qid and any('原创拓展' in item[11] for item in records_for_id):
            usage, guide = '原创拓展', 'content/textbooks/supplement-386.md'
        if qid in documented and not outcomes[qid] and usage == '待核查':
            usage, guide = '网页原节选练', ' | '.join(sorted(documented[qid]))
        if qid in verified and not outcomes[qid] and usage == '待核查':
            usage, guide = '史料核答', 'history/archives.csv'
        prompt = prompts[qid]
        if prompt.lstrip().startswith(('=', '+', '-', '@')):
            prompt = "'" + prompt
        review.append([qid, r[2], r[3], r[4], r[1], ' | '.join(sorted(outcomes[qid])),
                       usage, guide, ' | '.join(sorted({item[6] for item in records_for_id})), prompt])
    table('question-evidence.csv', review)
    return review


READING_SUBJECTS = {'biology': '生物', 'chemistry': '化学', 'history': '历史', 'civics': '道德与法治'}


def guided_reading(table, paths, sources, slug, subject):
    items = json.loads((root / 'standards' / f'{slug}-reading.json').read_bytes())
    ids = {x['topic'] for x in items}
    if len(ids) != len(items) or any(t[u]['subject'] != subject for u in ids):
        raise ValueError(f'Invalid {slug} reading topics')
    routes = collections.defaultdict(list)
    for start, _, origin, target, *_ in paths[1:]:
        if start in ids:
            routes[start].append(target)
    pages = collections.defaultdict(set)
    for row in sources:
        if row[3] in ids and row[6] == '已登记页码' and row[5] == row[9] and row[13]:
            pages[row[0], row[1]].add((row[8], row[11], row[13]))
    rows = [['知识点编号','年级','知识点','教师追问','判断依据','基础题','迁移题','册次','栏目','原页链接',
             '同科查阅路径','同科终点','跨科查阅路径','目标学科','跨科终点','课标状态']]
    for item in items:
        u = item['topic']
        basic, transfer = item['questions']
        shared = pages[basic, '基础'] & pages[transfer, '迁移']
        if not shared or qt[basic] != u or qt[transfer] != u or not all(
                item[k].strip() for k in ('ask', 'criterion')):
            raise ValueError(f'Invalid reading evidence for {u}')
        local = related[u] if u not in direct else [u, min(same[u])]
        route = [u, *routes[u]]
        end = t[route[-1]]
        if end['subject'] == subject or len(local) < 2:
            raise ValueError(f'Missing reading route for {u}')
        rows.append([u, t[u]['grade'], t[u]['title'], item['ask'], item['criterion'],
                     basic, transfer, *min(shared), ' → '.join(local), t[local[-1]]['title'],
                     ' → '.join(route), end['subject'], end['title'],
                     '直接登记' if u in direct else '辅助阅读，待核查'])
    table(f'{slug}/reading.csv', [rows[0], *sorted(rows[1:], key=lambda r: (int(r[1]), r[0]))])
    return rows[1:]


def source_tables(table):
    rows = list(practice_sources())
    statuses = ('已登记页码', '有链接无页码', '无原页链接', '未登记题组位置')
    counts = collections.defaultdict(collections.Counter)
    # Rows are ordered by question ID. Count the best available locator once per question.
    for _, records in itertools.groupby(itertools.islice(rows, 1, None), key=lambda row: row[0]):
        best = min(records, key=lambda row: statuses.index(row[6]))
        counts[best[2]][best[6]] += 1
    summary = [['学科', '不同题数', *statuses]]
    for name in names:
        total = sum(counts[name].values())
        if total != sum(q[key] for key in t if t[key]['subject'] == name):
            raise ValueError(f'Question count mismatch: {name}')
        summary.append([name, total, *(counts[name][status] for status in statuses)])
    verified = [['学科', '知识点编号', '题号', '任务', '直接登记条目', '册次', '原页链接',
                 '文件格式', '来源文件SHA256', '原页复核说明']]
    links = collections.defaultdict(list)
    for key, topic, question in sorted(registered):
        links[topic, question].append(key)
    for row in rows[1:]:
        question, mode, subject, topic = row[:4]
        note = notes.get(row[13])
        if note and (topic, question) in links and row[6] == '已登记页码':
            verified.append([subject, topic, question, mode, ' | '.join(links[topic, question]),
                             row[8], row[13], note['kind'], note['sha256'], note['note']])
    table('registered-page-notes.csv', verified)
    review = question_evidence(table, rows)
    categories = ('直接登记课标', '独立诊断', '原创拓展', '史料核答', '网页原节选练', '待核查')
    evidence = collections.defaultdict(collections.Counter)
    pending = collections.defaultdict(list)
    seen = set()
    for qid, subject, topic, title, mode, outcomes, usage, *_ in review[1:]:
        category = categories[0] if outcomes else usage
        if qid in seen or category not in categories or t[topic]['subject'] != subject:
            raise ValueError(f'Invalid evidence classification: {qid}')
        seen.add(qid)
        evidence[subject][category] += 1
        if category == '待核查':
            pending[subject, topic, title].append(qid)
    totals = [['学科', '不同题数', '已登记页码', '无页码题数', *categories]]
    for subject, total, located, *_ in summary[1:]:
        counts_for_subject = evidence[subject]
        if sum(counts_for_subject.values()) != total - located:
            raise ValueError(f'Unaccounted questions: {subject}')
        totals.append([subject, total, located, total - located,
                       *(counts_for_subject[c] for c in categories)])
    table('question-evidence-counts.csv', totals)
    queue = [['学科', '知识点编号', '知识点', '待核查题数', '基础题号', '迁移题号']]
    for key, ids in sorted(pending.items(), key=lambda item: (-len(item[1]), item[0])):
        queue.append([*key, len(ids), *(' | '.join(i for i in ids if diagnostic_modes[i] == mode)
                                       for mode in (False, True))])
    table('question-review.csv', queue)
    table('practice-sources.csv', rows)
    catalog_review(table)
    table('practice-source-counts.csv', summary)
    return [r for r in rows if r[2] in READING_SUBJECTS.values()]


# Select one page per topic, keeping the two exercises on the same entry.
def select_practice(topic):
    paired = (e for e in topic['editions'] if e.get('diagnostic_questions') and has_page(e))
    def rank(entry):
        grade = entry.get('grade', topic['grade'])
        # Prefer an exact match, then the closest earlier page before later material.
        return (grade > topic['grade'], abs(grade - topic['grade']),
                '课程标准' in entry['name'], entry['name'], entry['volume'], entry['location'])
    e = min(paired, key=rank)
    ids = e['diagnostic_questions']
    return [topic['id'], topic['subject'], topic['title'], e.get('grade', topic['grade']),
            e['name'], e['volume'], e['location'], e['reference'],
            *(next(i for i in ids if diagnostic_modes[i] == mode) for mode in (False, True))]

def practice_review(topics, choices):
    rows = [['学科', '知识点编号', '知识点', '待核版本', '待核册次', '缺项原因',
             '待核位置', '待核来源', '可练版本', '可练册次', '可练位置', '可练来源', '诊断题号']]
    for key, topic in sorted(topics.items()):
        groups = collections.defaultdict(list)
        paired = {}
        for entry in topic['editions']:
            label = entry['name'], entry['volume']
            groups[label].append(entry)
            ids = entry.get('diagnostic_questions', [])
            if not ids:
                continue
            if (not entry.get('chapter') or len(ids) != len(set(ids))
                    or any(qt.get(i) != key or i not in diagnostic_modes for i in ids)
                    or {diagnostic_modes[i] for i in ids} != {False, True}):
                raise ValueError(f'Invalid textbook practice pair for {key} in {label}')
            if has_page(entry):
                paired.setdefault(label, entry)
        if not paired:
            raise ValueError(f'No page-linked practice for {key}')
        for label in sorted(groups.keys() - paired.keys()):
            entries = groups[label]
            reason = '有页码但该页未配题' if any(map(has_page, entries)) else '未登记可定位原页'
            alt = choices[key]
            ids = alt[8:10]
            if any(qt.get(i) != key or not prompts.get(i) for i in ids):
                raise ValueError(f'Invalid alternate practice for {key}')
            rows.append([topic['subject'], key, topic['title'], *label, reason,
                         ' | '.join(dict.fromkeys(e['location'] for e in entries)),
                         ' | '.join(sorted({e['reference'] for e in entries if e.get('reference')})),
                         *alt[4:8], ' | '.join(ids)])
    return rows


practice_choices = {key: select_practice(topic) for key, topic in t.items()}
gaps = practice_review(t, practice_choices)


def relation_practice(table):
    columns = ['编号', '学科', '知识点', '选练年级', '版本', '册次', '位置', '来源', '基础题号', '迁移题号']
    header = [prefix + col for prefix in ('先修', '后续') for col in columns] + ['关系理由']
    selected = practice_choices
    same_rows, cross_rows = [header], [header]
    for (a, b), reason in sorted(edges.items()):
        rows = same_rows if t[a]['subject'] == t[b]['subject'] else cross_rows
        rows.append([*selected[a], *selected[b], reason])
    table('same-practice.csv', same_rows)
    table('cross-practice.csv', cross_rows)
    prerequisite_practice(table, selected)
    destination_paths(table, selected)
    return selected


def five_four_chapter_pairs(table, review, index):
    """Link chapter summaries to their registered pages without inventing new pairs."""
    pages = {
        'civics.trace-distinct-contributions-to-a-shared-history': {131},
        'civics.connect-wartime-records-with-a-historical-role': {131},
        'civics.locate-china-and-taiwan-using-map-legends': {118, 120},
        'civics.distinguish-landscape-location-from-picture-style': {122, 123},
        'math.identify-an-operation-law-in-a-letter-equality': {10, 11, 12, 14, 16},
    }
    result = [review[0][:6] + ['所选印刷页', '记录号', '选练来源', '基础题号', '迁移题号']]
    unresolved = [review[0]]
    for item in review[1:]:
        _, key, edition, volume, location, _, missing = item[:7]
        if missing != '题组' or key not in pages:
            unresolved.append(item)
            continue
        bounds = re.search(r'印刷第(\d+)(?:–(\d+))?页', location)
        if not bounds:
            raise ValueError(f'No printed page range: {key}')
        low = int(bounds[1])
        high = int(bounds[2] or low)
        found = {}
        for r in index[1:]:
            if r[9] != key or r[2:4] != [edition, volume]:
                continue
            entry = next(e for e in t[key]['editions'] if e.get('reference') == r[14]
                         and e['name'] == edition and e['volume'] == volume
                         and all(q in e.get('diagnostic_questions', []) for q in r[12:14]))
            match = re.search(r'印刷第\s*(\d+)\s*页', entry['location'])
            if not match:
                continue
            page = int(match[1])
            if page in pages[key] and low <= page <= high:
                found.setdefault((page, *r[12:14]), r)
        if {k[0] for k in found} != pages[key]:
            raise ValueError(f'Missing chapter practice: {key}')
        for (page, basic, transfer), r in sorted(found.items()):
            result.append([*item[:6], page, r[0], r[14], basic, transfer])
    table('routes/five-four/chapters.csv', result)
    table('routes/five-four/review.csv', unresolved)


def five_four_distances(choices, grade):
    """Minimum hops to another subject using only eligible five-four placements."""
    eligible = {k for k, refs in choices.items() if any(r[0] <= grade for _, r in refs)}
    distance = {k: 1 for k in eligible if cross[k] & eligible}
    queue = collections.deque(distance)
    while queue:
        k = queue.popleft()
        for peer in same[k] & eligible:
            if peer not in distance:
                distance[peer] = distance[k] + 1
                queue.append(peer)
    return distance


def five_four_routes(table, selected):
    """Use the placement's own pair even when a topic occurs in several books."""
    import hashlib
    books = {}
    registered = set()
    school = '莱阳市高格庄中心初级中学'
    terms = {
        '2025秋': 'https://www.yantai.gov.cn/art/2025/9/22/art_72453_3290555.html',
        '2026春': 'https://www.yantai.gov.cn/col/col72453/art/2026/art_8787eba24f774ef78b58ac70b3de83c7.html',
    }
    schedule = {'中国历史第一册': (6, '2025秋'), '中国历史第二册': (6, '2026春'),
                '中国历史第三册': (7, '2025秋'), '中国历史第四册': (7, '2026春'),
                '世界历史第一册': (8, '2025秋'), '世界历史第二册': (8, '2026春')}
    counts = collections.Counter()
    local_grades = {}
    choices = collections.defaultdict(list)
    index = [['记录号', '学科', '版本', '册次', '册次年级', '单元', '章节', '印刷页',
              '平台图序', '知识点编号', '知识点', '主年级', '基础题号', '迁移题号',
              '原图', '阅读入口', '登记SHA256', '同科步数', '跨科步数']]
    steps = [['记录号', '起点年级', '分支', '步序', '来自编号', '方向', '原关系理由',
              '知识点编号', '学科', '知识点', '主年级', '选练来源', '选练年级',
              '版本', '册次', '位置', '来源', '基础题号', '迁移题号']]
    for path in sorted((root / 'textbooks').glob('five-four-r*.json')):
        for book in json.loads(path.read_bytes()).values():
            uid = book['book']
            if uid in books or not book['placements']:
                raise ValueError(f'Duplicate or empty volume: {uid}')
            books[uid] = book
            for i, x in enumerate(book['placements'], 1):
                k, e = x['topic'], x['entry']
                code = f'{uid}/{i:03d}'
                pair = e['diagnostic_questions']
                if (t[k]['subject'] != book['subject'] or x['title'] != t[k]['title']
                        or t[k]['editions'].count(e) != 1 or uid not in e['reader']
                        or uid not in e['reference'] or not e['reference'].endswith(f"/{x['leaf']}.jpg")
                        or not re.fullmatch('[0-9a-f]{64}', x['sha256']) or len(pair) != 2
                        or any(qt.get(q) != k or diagnostic_modes.get(q) != m
                               for m, q in enumerate(pair))):
                    raise ValueError(f'Invalid placement: {code}')
                ref = [e['grade'], e['name'], e['volume'], e['location'], e['reference'], *pair]
                choices[k].append((code, ref))
                registered.add((k, tuple(pair), e['reference']))
                index.append([code, book['subject'], *ref[1:3], ref[0], e['unit'], e['chapter'],
                              x['printed'], x['leaf'], k, x['title'], t[k]['grade'], *pair,
                              e['reference'], e['reader'], x['sha256']])
    if not books:
        raise ValueError('No five-four volumes')
    review = [['学科', '知识点编号', '版本', '册次', '位置', '来源', '缺项', '基础题号', '迁移题号']]
    for k, topic in sorted(t.items()):
        for e in topic['editions']:
            if '五四' not in e['name']:
                continue
            ids = e.get('diagnostic_questions', [])
            if (k, tuple(ids), e.get('reference')) in registered:
                continue
            basis = None
            if (topic['subject'] == '历史' and e['name'] in (
                    '统编历史（五四学制·2022课标修订教材）', '统编历史（五四学制·2019年审定教材）')
                    and e['volume'] in schedule and not e.get('grade')):
                grade, term = schedule[e['volume']]
                counts[e['name'], e['volume']] += 1
                basis = school + ' · ' + term
                e = dict(e, grade=grade)
            named_grade = re.fullmatch(r'([一二三四五六七八九])年级[上下]册', e['volume'])
            if named_grade:
                grade = '一二三四五六七八九'.index(named_grade[1]) + 1
                if e.get('grade', grade) != grade:
                    raise ValueError(f'Grade conflicts with volume name: {k}')
                e = dict(e, grade=grade)
            missing = [label for label, ok in [('册次年级', e.get('grade')),
                       ('原页', has_page(e)), ('题组', ids)] if not ok]
            if missing:
                pair = [next((q for q in ids if diagnostic_modes[q] == m), '') for m in (0, 1)]
                review.append([topic['subject'], k, e['name'], e['volume'], e.get('location', ''),
                               e.get('reference', ''), '、'.join(missing), *pair])
                continue
            ref = select_practice(dict(topic, editions=[e]))[3:]
            token = json.dumps([k, e], sort_keys=True).encode()
            code = 'edition-' + hashlib.sha256(token).hexdigest()[:20]
            if basis:
                local_grades[code] = basis
            choices[k].append((code, ref))
            # Keep printed, PDF and preview numbering independent. Never infer an offset.
            pages = re.match(r'印刷第\s*([1-9]\d*)\s*页（PDF\s*第\s*([1-9]\d*)\s*页(?:，国家平台第\s*([1-9]\d*)\s*图)?）',
                             e.get('location') or '')
            printed = preview = ''
            if pages:
                printed, pdf, preview = pages.groups('')
                if not e['reference'].endswith('#page=' + pdf):
                    raise ValueError(f'PDF page conflicts with location: {k}')
            elif match := re.search(r'（国家平台第 ([1-9]\d*) 图，本册原图）', e.get('location') or ''):
                preview = match[1]
                if not e['reference'].endswith('/image/' + preview + '.jpg'):
                    raise ValueError(f'Preview number conflicts with location: {k}')
                if page := re.match(r'印刷第 ([1-9]\d*) 页', e['location']):
                    printed = page[1]
            index.append([code, topic['subject'], *ref[1:3], ref[0], e.get('unit', ''), e['chapter'],
                          printed, preview, k, topic['title'], topic['grade'], *ref[-2:],
                          e['reference'], e.get('reader', ''), ''])
    if len({r[0] for r in index}) != len(index):
        raise ValueError('Duplicate five-four placement code')
    adoption = [['适用学校', '学期', '用书年级', '登记版本', '册次', '记录数', '学校目录', '适用范围']]
    for (edition, volume), count in sorted(counts.items()):
        grade, term = schedule[volume]
        adoption.append([school, term, grade, edition, volume, count, terms[term],
                         '仅按该校同名统编教材册次选练，目录未确认审定年份及具体页码。'])
    table('routes/five-four/history-schedule.csv', adoption)
    five_four_chapter_pairs(table, review, index)
    distances = {g: five_four_distances(choices, g) for g in {r[4] for r in index[1:]}}
    shortcuts = []
    fallback = [['记录号', '起点学科', '起点知识点编号', '起点知识点', '册次年级', '分支',
                 '通用选练编号', '通用选练知识点', '核对原因']]
    for row in index[1:]:
        code, grade, start = row[0], row[4], row[9]
        refs = {}

        def available(k):
            if k not in refs:
                options = [(c, r) for c, r in choices.get(k, ()) if r[0] <= grade]
                if options:
                    refs[k] = min(options, key=lambda v: (v[0] != code, v[1][1] != row[2],
                                                           -v[1][0], v[0]))
                elif max(t[k]['grade'], selected[k][3]) <= grade:
                    refs[k] = ('通用选练（核对版本）', selected[k][3:])
            return k in refs

        def neighbors(k, links):
            return sorted((p for p in links[k] if available(p)),
                          key=lambda p: (p not in choices or refs[p][0].startswith('通用'),
                                         (k, p) not in edges, p))

        if not available(start) or refs[start][0] != code:
            raise ValueError(f'Lost volume-specific start: {code}')
        peer = neighbors(start, same)[:1]
        queue = collections.deque([(start, [])])
        seen = {start}
        route = []
        while queue:
            node, trail = queue.popleft()
            targets = neighbors(node, cross)
            if targets:
                route = trail + targets[:1]
                break
            for other in neighbors(node, same):
                if other not in seen:
                    queue.append((other, trail + [other]))
                    seen.add(other)
        if not peer or not route:
            missing = 'same-subject' if not peer else 'cross-subject'
            raise ValueError(f'Missing {missing} route for {code} ({start}, grade {grade})')
        distance = distances[grade]
        short = []
        if start in distance and any(refs[k][0].startswith('通用') for k in route):
            if len(route) < distance[start]:
                short = route
            route = []
            node = start
            for remaining in range(distance[start], 0, -1):
                options = neighbors(node, cross if remaining == 1 else same)
                node = next(k for k in options if not refs[k][0].startswith('通用')
                            and (remaining == 1 or distance.get(k) == remaining - 1))
                route.append(node)
        if start in distance and len(route) != distance[start]:
            raise ValueError(f'Nonminimal five-four route: {code}')
        row.extend([len(peer), len(route)])
        row.append(local_grades.get(code, '教材登记或册名'))
        for branch, keys in [('起点', [start]), ('同科', peer), ('跨科', route), ('跨科短路径', short)]:
            prev = '' if branch == '起点' else start
            for pos, k in enumerate(keys, int(bool(prev))):
                direction = reason = ''
                if prev:
                    forward = (prev, k) in edges
                    direction = '顺向' if forward else '逆向回溯'
                    reason = edges[prev, k] if forward else edges[k, prev]
                source, ref = refs[k]
                output = shortcuts if branch == '跨科短路径' else steps
                output.append([code, grade, branch, pos, prev, direction, reason, k,
                               t[k]['subject'], t[k]['title'], t[k]['grade'], source, *ref,
                               local_grades.get(source, '')])
                if output is steps and source.startswith('通用'):
                    why = '五四题组仅见于更高年级' if k in choices else '该知识点无已登记五四选练'
                    fallback.append([code, row[1], start, row[10], grade, branch, k, t[k]['title'], why])
                prev = k
    index[0].append('年级依据')
    steps[0].append('校本年级依据')
    table('routes/five-four/placements.csv', index)
    table('routes/five-four/steps.csv', steps)
    table('routes/five-four/shortcuts.csv', [steps[0], *shortcuts])
    table('routes/five-four/general-review.csv', fallback)


def grade_routes(table, selected, folder='routes'):
    """Find the earliest feasible grade, then minimize hops at that grade."""
    rows = [['起点编号', '起点学科', '起点知识点', '起点年级', '最早可用年级', '步数',
             '沿途编号（不含起点）', '逐步查阅方向', '终点学科', '终点知识点',
             '终点基础题号', '终点迁移题号', '跨科理由']]
    floor = {k: max(t[k]['grade'], selected[k][3]) for k in t}
    pending = set(t)
    for grade in sorted(set(floor.values())):
        eligible = {k for k in t if floor[k] <= grade}
        distance = {k: 1 for k in eligible if cross[k] & eligible}
        queue = collections.deque(distance)
        while queue:
            node = queue.popleft()
            for peer in same[node]:
                if peer in eligible and peer not in distance:
                    distance[peer] = distance[node] + 1
                    queue.append(peer)
        for start in sorted(pending.intersection(distance)):
            path, directions = [], []
            node = start
            for step in range(distance[start], 0, -1):
                choices = (cross[node] & eligible if step == 1 else
                           (k for k in same[node] if distance.get(k) == step - 1))
                nxt = min(choices, key=lambda k: ((node, k) not in edges, -floor[k], k))
                directions.append('顺向' if (node, nxt) in edges else '逆向回溯')
                path.append(nxt)
                previous, node = node, nxt
            end = selected[node]
            reason = edges.get((previous, node)) or edges[node, previous]
            rows.append([*selected[start][:3], t[start]['grade'], grade, len(path),
                         ' | '.join(path), ' | '.join(directions), *end[1:3], *end[8:10], reason])
            pending.remove(start)
    if pending:
        raise ValueError(f'No cross-subject route for {min(pending)}')
    table(f'{folder}/by-grade.csv', rows)
    review = [['起点编号', '学科', '知识点', '起点年级', '最早可用年级', '复核原因',
               '选练年级', '版本', '册次', '位置', '来源', '基础题号', '迁移题号']]
    for row in rows[1:]:
        key, _, _, grade, earliest = row[:5]
        if earliest > grade:
            reason = '起点题组超年级' if floor[key] > grade else '沿途知识点或题组超年级'
            review.append([*row[:5], reason, *selected[key][3:]])
    table(f'{folder}/grade-review.csv', review)
    return {r[0]: r for r in rows[1:]}


def physics_alternatives(table, selected):
    """Offer separate teacher-selected routes without changing textbook grades."""
    cards = json.loads((root / 'practice/physics-cross-grade-alternatives.json').read_bytes())
    independent = {}
    for card in cards:
        key = card['path'][0]
        ids = card['independent']
        placed = {qid for e in t[key]['editions'] for qid in e.get('diagnostic_questions', [])}
        if (key in independent or t[key]['subject'] != '物理' or len(ids) != 2
                or placed.intersection(ids) or any(qt.get(qid) != key or
                    diagnostic_modes.get(qid) != mode for mode, qid in enumerate(ids))):
            raise ValueError(f'Invalid independent practice for {key}')
        independent[key] = ids
    header = ['起点编号', '知识点年级', '起点知识点', '目标学科', '目标知识点', '跨科任务']
    student = [header]
    teacher = [header + ['参考答案', '核答要点', '原教材选练年级', '原册次', '原页']]
    steps = [['起点编号', '顺序', '知识点编号', '学科', '知识点', '知识点年级', '题组来源',
              '基础题号', '迁移题号', '到下一步方向', '原关系理由']]
    for card in cards:
        path = card['path']
        start, end = path[0], path[-1]
        grade = t[start]['grade']
        if (len(set(path)) != len(path) or t[end]['subject'] == '物理'
                or any(t[k]['subject'] != '物理' for k in path[:-1])):
            raise ValueError(f'Invalid subject transition for {start}')
        task = [start, grade, t[start]['title'], t[end]['subject'], t[end]['title'], card['prompt']]
        student.append(task)
        teacher.append([*task, card['answer'], card['criteria'], selected[start][3],
                        selected[start][5], selected[start][7]])
        for i, key in enumerate(path):
            entry = selected[key]
            if t[key]['grade'] > grade or (key not in independent and entry[3] > grade):
                raise ValueError(f'Later material on route {start}: {key}')
            source = '独立题（无教材页码）' if key in independent else f'{entry[3]}年级 · {entry[5]} · {entry[6]}'
            pair = independent.get(key, entry[8:10])
            direction = reason = ''
            if key != end:
                nxt = path[i+1]
                forward = (key, nxt) in edges
                direction = '顺向' if forward else '逆向回溯'
                reason = edges[key, nxt] if forward else edges[nxt, key]
            steps.append([start, i+1, key, *entry[1:3], t[key]['grade'], source,
                          *pair, direction, reason])
    table('routes/physics-independent/student.csv', student)
    table('routes/physics-independent/teacher.csv', teacher)
    table('routes/physics-independent/steps.csv', steps)
    return {c['path'][0]: c['path'] for c in cards}, independent


def grade_practice(table, selected, neighbors, routes, alternatives, independent):
    """Join both branches at the start, keeping textbook choices where feasible."""
    delayed = {k for k, r in routes.items() if r[4] > r[3]}
    if delayed != set(alternatives):
        raise ValueError(f'Check independent route coverage: {delayed ^ set(alternatives)}')
    rows = [['起点编号', '起点学科', '起点知识点', '起点年级', '分支', '步序',
             '上一步编号', '查阅方向', '原关系理由', '知识点编号', '学科', '知识点',
             '知识点年级', '选练年级', '选练依据', '基础题号', '迁移题号']]
    for start, topic in sorted(t.items()):
        grade = topic['grade']
        path = alternatives[start][1:] if start in delayed else routes[start][6].split(' | ')
        branches = [('起点', [start]), ('同科', [neighbors[start]]), ('跨科', path)]
        for branch, keys in branches:
            prev = ''
            for i, key in enumerate(keys):
                entry = selected[key]
                level, pair = entry[3], entry[8:10]
                source = '原选练'
                if level > grade:
                    level, pair = t[key]['grade'], independent[key]
                    source = '独立题（教师确认进度）'
                if max(level, t[key]['grade']) > grade or not all(pair):
                    raise ValueError(f'Unusable practice from {start} to {key}')
                direction = reason = ''
                if branch != '起点':
                    prev = keys[i-1] if i else start
                    forward = (prev, key) in edges
                    direction = '顺向' if forward else '逆向回溯'
                    reason = edges[prev, key] if forward else edges[key, prev]
                rows.append([*selected[start][:3], grade, branch, i + int(bool(prev)),
                             prev, direction, reason, *entry[:3], t[key]['grade'],
                             level, source, *pair])
    table('routes/grade-practice.csv', rows)


def destination_paths(table, selected):
    """Shortest lookup paths with exactly one subject change, on the last edge."""
    summary = [['起点学科', '目标学科', '起点总数', '直接到达', '经同科到达', '无单次跨科路径', '最长步数']]
    for subject in names:
        # Seed every destination at distance zero. Crossing into another
        # subject is permitted only on this first step of the reverse BFS.
        seeds = sorted(k for k in t if t[k]['subject'] == subject)
        distance = dict.fromkeys(seeds, 0)
        pending = collections.deque(seeds)
        while pending:
            node = pending.popleft()
            for other in (same[node] if distance[node] else cross[node]):
                if other not in distance:
                    distance[other] = distance[node] + 1
                    pending.append(other)

        rows = [['起点编号', '起点学科', '起点知识点', '步数', '沿途知识点（不含起点）',
                 '逐步查阅方向', '沿途编号（不含起点）', '终点选练年级', '终点基础题号', '终点迁移题号']]
        for origin in names:
            if origin == subject:
                continue
            counts = collections.Counter()
            for start in sorted(k for k in t if t[k]['subject'] == origin):
                length = distance.get(start, 0)
                counts[length] += 1
                if not length:
                    rows.append([*selected[start][:3], '', '无单次跨科路径', '', '', '', '', ''])
                    continue
                current = start
                path, directions = [], []
                for remaining in range(length, 0, -1):
                    neighbors = same[current] if remaining > 1 else cross[current]
                    nxt = min((k for k in neighbors if distance.get(k) == remaining - 1),
                              key=lambda k: ((current, k) not in edges,
                                             abs(t[k]['grade'] - t[current]['grade']), k))
                    path.append(nxt)
                    directions.append('顺向' if (current, nxt) in edges else '逆向回溯')
                    current = nxt
                end = selected[current]
                if end[1] != subject or any(qt[qid] != current for qid in end[8:10]):
                    raise ValueError(f'Invalid destination for {start}: {current}')
                rows.append([*selected[start][:3], length, ' → '.join(t[k]['title'] for k in path),
                             ' | '.join(directions), ' | '.join(path), end[3], *end[8:10]])
            total = sum(counts.values())
            summary.append([origin, subject, total, counts[1], total - counts[0] - counts[1],
                            counts[0], max(counts, default=0)])
        table(f'routes/{subject}.csv', rows)
    table('routes/summary.csv', summary)


def prerequisite_practice(table, selected):
    required = collections.defaultdict(set)
    for link in links:
        pair = link['prerequisite'], link['unlocks']
        if pair not in edges:
            continue
        if link['strength'] == 'required':
            required[pair[1]].add(pair[0])
        elif link['strength'] != 'helpful':
            raise ValueError(f'Unknown relation strength: {pair}')

    rows = [['目标编号', '目标学科', '目标知识点', '复习层次', '角色', '知识点编号', '学科',
             '知识点', '选练年级', '基础题号', '迁移题号', '直接必需先修编号']]
    for target in sorted(required):
        # Walk backward to include every branch, then emit independent nodes together.
        pending = {target}
        stack = [target]
        while stack:
            key = stack.pop()
            missing = required.get(key, set()) - pending
            stack.extend(missing)
            pending.update(missing)
        level = 0
        while pending:
            ready = sorted(key for key in pending if not pending.intersection(required.get(key, ())))
            if not ready:
                raise ValueError(f'Cyclic prerequisite path: {target}')
            level += 1
            for key in ready:
                item = selected[key]
                if any(qt[qid] != key for qid in item[8:10]):
                    raise ValueError(f'Wrong practice topic: {key}')
                rows.append([*selected[target][:3], level, '目标' if key == target else '先修',
                             *item[:4], *item[8:10], ' | '.join(sorted(required.get(key, ())))])
            pending.difference_update(ready)
    table('required-practice.csv', rows)


def chinese_specials(table, books, entries):
    types = {'recognition_practice': '认读', 'writing_practice': '写字',
             'word_practice': '词语', 'stroke_practice': '笔画', 'radical_practice': '偏旁'}
    rows = [['版本', '册次', '专项', '字词', '拼音', '印刷页', '知识点编号', '基础题号',
             '迁移题号', '原页', '本册书写观察']]
    reading, writing = set(), collections.defaultdict(list)
    order = [grade + '年级' + term + '册' for grade in '一二三四五六' for term in '上下']
    if sorted(book['volume'] for book in books) != sorted(order):
        raise ValueError('Missing or duplicate primary Chinese volume')
    for book in sorted(books, key=lambda b: order.index(b['volume'])):
        volume = book['volume']
        asset = book['reader'].split('contentId=')[1].split('&')[0]
        seen = set()
        for field, label in types.items():
            for item in book.get(field, []):
                term = item.get('character') or item['term']
                kind = '多音' if item.get('review_reading') else label
                url, key, page = item['reference'], item['topic'], item['printed_page']
                ids = item['questions']
                section = item['section']
                locator = re.search(r'(?:#page=|/image/)(\d+)(?:\.jpg)?$', url)
                if (section in seen or not section.startswith(kind + ' · ' + term)
                        or not locator or int(locator[1]) != page + 5 or asset not in url
                        or tuple(sorted(ids)) not in entries[book['edition'], volume, section, url, key]
                        or len(ids) != 2 or {diagnostic_modes[i] for i in ids} != {False, True}):
                    raise ValueError(f'Invalid Chinese practice: {volume} {section}')
                seen.add(section)
                if label == '认读':
                    if not item['pinyin'].strip():
                        raise ValueError(f'Missing pronunciation: {section}')
                    reading.add(term)
                if label == '写字':
                    writing[term].append(f'{volume}第{page}页')
                rows.append([book['edition'], volume, kind, term, item.get('pinyin', ''), page,
                             key, *sorted(ids, key=diagnostic_modes.get), url,
                             book['writing_observation'] if label in ('写字', '笔画', '偏旁') else ''])
    table('chinese/specials.csv', rows)
    student = [['序号', '目标字', '先读整句', '再读词语或短语', '另说一句话']]
    teacher = [['序号', '目标字', '本句读音', '句中词', '复读材料', '教师提示', '写字表位置']]
    expected = set(writing) - reading
    used = set()
    with (root / 'practice/chinese-writing-reading.csv').open(encoding='utf-8') as f:
        for number, (char, sound, word, extra, sentence, note) in enumerate(list(csv.reader(f))[1:], 1):
            if (char in used or len(char) != 1 or char not in word or word not in sentence
                    or char not in extra or not sound.strip() or word == extra):
                raise ValueError(f'Invalid oral reading task: {char}')
            used.add(char)
            student.append([number, char, sentence, extra, '用含这个字的词另说一句话。'])
            teacher.append([number, char, sound, word, extra, note, ' | '.join(writing[char])])
    if used != expected:
        raise ValueError('Oral task coverage differs from writing-only characters')
    table('chinese/oral-student.csv', student)
    table('chinese/oral-teacher.csv', teacher)


def chinese_lessons(table):
    entries = collections.defaultdict(set)
    for key, topic in t.items():
        if topic['subject'] == '语文':
            for e in topic['editions']:
                if e.get('diagnostic_questions'):
                    entries[e['name'], e['volume'], e['chapter'], e['reference'], key].add(
                        tuple(sorted(e['diagnostic_questions'])))

    header = ['版本', '册次', '单元', '所属栏目', '栏目类型', '选练标题', '起页', '止页',
              '知识点编号', '基础题号', '迁移题号', '练习目标', '课标文件', '学习内容',
              '栏目练习类型', '栏目课堂观察', '原页']
    rows = [header]
    volumes = set()
    primary = []
    for path in sorted((root / 'textbooks').glob('chinese-*.json')):
        book = json.loads(path.read_bytes())
        if not isinstance(book, dict) or not book.get('lessons'):
            continue
        if 'writing_practice' in book:
            primary.append(book)
        label = book['edition'], book['volume']
        if label in volumes:
            raise ValueError(f'Duplicate Chinese book: {label}')
        volumes.add(label)
        offset = 5 if 'primary-' in path.name or 'senior-pep-selective-' in path.name else 7
        asset = book['reader'].split('contentId=')[1].split('&')[0]
        lessons = {r['section']: r for r in book['lessons']}
        if len(lessons) != len(book['lessons']):
            raise ValueError(f'Duplicate lesson in {path}')
        children = collections.defaultdict(list)
        for child in book['page_activities']:
            parent = lessons[child['parent_section']]
            if child['printed_page'] not in parent['printed_pages']:
                raise ValueError(f'Activity outside lesson: {child["section"]}')
            children[parent['section']].append(child)
        for title, lesson in lessons.items():
            pages = lesson['printed_pages']
            if pages != list(range(pages[0], pages[-1] + 1)) or not lesson['observation'].strip():
                raise ValueError(f'Invalid Chinese lesson: {title}')
            for r in [lesson, *children[title]]:
                if r is lesson:
                    key, = r['topics']
                    first, last = pages[0], pages[-1]
                    kind = r['kind']
                else:
                    key = r['topic']
                    first = last = r['printed_page']
                    kind = '逐页活动'
                url = r['reference']
                locator = re.search(r'(?:#page=|/image/)(\d+)(?:\.jpg)?$', url)
                ids = r['questions']
                if (not locator or int(locator[1]) != first + offset or asset not in url
                        or tuple(sorted(ids)) not in entries[label[0], label[1], r['section'], url, key]
                        or len(ids) != 2 or {diagnostic_modes[i] for i in ids} != {False, True}):
                    raise ValueError(f'Chinese reference or question mismatch: {path} {r["section"]}')
                rows.append([*label, lesson['unit'], title, kind, r['section'], first, last, key,
                             *sorted(ids, key=diagnostic_modes.get), r['outcome'], book['source'],
                             ' | '.join(r['learning_contents']),
                             '准备练习' if lesson.get('preparation_only') else '在线诊断',
                             lesson['observation'], url])
    if len(volumes) < 31:
        raise ValueError('Missing Chinese textbook catalog')
    table('chinese/lessons.csv', rows)
    chinese_specials(table, primary, entries)


def textbook_pages(table):
    # Asset ID, electronic offset, first and last indexed position, optional unnumbered plate.
    volume_pages(table, '地理', 'geography', {
        ('人教版（2022年课标修订）', '七年级上册'): ('4d045a6b-46f3-42de-9c91-89bc443cbeff', 5, 1, 122, None),
        ('人教版（2022年课标修订）', '七年级下册'): ('8bc3c0a8-5f4b-4d80-8427-e5d35a8669ac', 5, 1, 118, None),
        ('人教版（2022年课标修订）', '八年级上册'): ('4e916d49-8495-4606-9a97-672ba6489eb8', 5, 1, 124, None),
        ('人教版（2022年课标修订）', '八年级下册'): ('f02521c3-69db-4125-ab18-16e2232863ea', 5, 1, 111, None),
        ('人教版（普通高中）', '必修第一册'): ('e2c5fb9c-9a73-4f1a-8fb5-10b1299c7f5c', 5, 1, 124, None),
        ('人教版（普通高中）', '必修第二册'): ('8452d2cf-1a23-4656-84b9-26616cbd2eff', 5, 1, 124, None),
        ('人教版（普通高中）', '选择性必修1 自然地理基础'): ('373d48bd-c1b4-4edd-b148-628713692ba3', 5, 1, 96, None),
        ('人教版（普通高中）', '选择性必修2 区域发展'): ('db7e6c9c-44b3-4818-96c6-ce81dabb3cc7', 5, 1, 93, None),
        ('人教版（普通高中）', '选择性必修3 资源、环境与国家安全'): ('f07377f5-2ced-4d59-a59d-fe3b37800ead', 5, 1, 118, None),
    })
    volume_pages(table, '物理', 'physics', {
        ('人教版（2022课标）', '八年级上册'): ('e5618f17-c06e-4c4c-944e-0ee8ced25391', 7, 1, 159, None),
        ('人教版（2022课标）', '八年级下册'): ('aec6de38-33d2-417a-bbdb-e39154a046a9', 5, 1, 124, None),
        ('人教版（2022课标）', '九年级全一册'): ('ed5f6a59-0cc5-47e9-adc3-0033711700ea', 7, 1, 207, None),
        ('人教版（2017课标）', '必修第一册'): ('708256b6-6f06-4d14-89c7-4df16dfe3b81', 5, 1, 125, None),
        ('人教版（2017课标）', '必修第二册'): ('55baa3cc-156f-4358-8e28-bfa21a864450', 5, 1, 106, None),
        ('人教版（2017课标）', '必修第三册'): ('dcd8cc6b-5380-4008-a2d0-a061f24d34dd', 5, 1, 136, None),
        ('人教版（2017课标）', '选择性必修第一册'): ('346c3c04-1663-472c-849e-ff876dcf293f', 5, 1, 121, None),
        ('人教版（2017课标）', '选择性必修第二册'): ('2ee7d7fa-1920-4d37-a179-91d5fd59b8c1', 5, 1, 115, None),
        ('人教版（2017课标）', '选择性必修第三册'): ('2109c25c-2e52-4da3-8ab3-18cbe632ec11', 5, 1, 136, None),
    })
    volume_pages(table, '化学', 'chemistry', {
        ('人教版（2022课标）', '九年级上册'): ('8c419b19-b3a9-4dbf-a8b4-546b7d337528', 7, 1, 186, None),
        ('人教版（2022课标）', '九年级下册'): ('1998204c-f017-4f49-9000-0ba0b93d2a4d', 5, 1, 117, None),
        ('人教版（五四学制·2022课标）', '八年级全一册'): ('29d7ea64-d588-4594-b06c-21412e8c0597', 7, 1, 186, None),
        ('人教版（五四学制·2022课标）', '九年级全一册'): ('85fcce9b-ed0c-44cd-aa3a-e46ab38d5dab', 5, 1, 117, None),
        ('人教版（2017课标）', '必修第一册'): ('5cd19072-e40d-4a73-8580-7b7ada5d4005', 5, 2, 129, 138),
        ('人教版（2017课标）', '必修第二册'): ('07f7d663-a867-4eb6-ad39-03b55dbd4a65', 5, 1, 129, 138),
        ('人教版（2017课标）', '选择性必修1 化学反应原理'): ('3502fe81-b23e-4f68-aa3d-7921e7932ec9', 5, 1, 127, 138),
        ('人教版（2017课标）', '选择性必修2 物质结构与性质'): ('b82cefe7-d631-4bde-baf9-352ca033cba4', 3, 2, 105, 114),
        ('人教版（2017课标）', '选择性必修3 有机化学基础'): ('c561d8ee-7c06-4cb1-9a4d-e34036f02d53', 5, 1, 154, 162),
    })
    volume_pages(table, '道德与法治', 'civics/five-four', {
        ('统编版道德与法治（五四学制·义教修订教材）', '八年级下册'): ('87605985-2343-4f12-b4bc-c51a17dff568', 7, 1, 42, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '一年级下册'): ('4acfc766-9f04-4bc0-91e1-4abb64020ad7', 5, 1, 62, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '二年级上册'): ('e16e7a8b-dd2b-408f-b292-79f279284ef7', 5, 1, 65, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '二年级下册'): ('07a207cc-8036-42cc-b539-aad77bf82385', 5, 1, 61, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '四年级上册'): ('c9f3fb22-7b48-48c9-a9bc-1c1d9654093f', 5, 2, 40, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '五年级上册'): ('d5b96287-0ef2-4a42-a417-f641844cc99b', 5, 1, 74, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '六年级下册'): ('51d187c6-7b5e-44de-9e34-27803248a0e5', 5, 1, 65, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '九年级下册'): ('a6342782-d271-4dea-851f-f7c11b0d20ac', 5, 1, 44, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '八年级上册'): ('ff837c7b-5626-485a-86db-61c88fcbe1e5', 7, 2, 37, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '九年级上册'): ('f5c8772a-7d8d-446e-8c34-d8ad92d79dac', 7, 1, 42, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '七年级上册'): ('9be0610d-9353-b4b1-ac5b-13c27fba8c8e', 7, 18, 41, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '六年级上册'): ('0b612a58-cb04-0079-06ca-3fa0f245327f', 5, 2, 27, None),
        ('统编版道德与法治（五四学制·义教修订教材）', '三年级上册'): ('08ebb0ae-d661-4a4e-bf41-0d8b0d541484', 5, 1, 87, None),
    })


def volume_pages(table, subject, path, volumes):
    names = {name for name, _ in volumes}
    pages = collections.defaultdict(list)
    for key, topic in t.items():
        if topic['subject'] != subject:
            continue
        for e in topic['editions']:
            ids = e.get('diagnostic_questions', [])
            if not ids or e['name'] not in names:
                continue
            v = e['volume']
            label = e['name'], v
            asset, offset, first, last, plate = volumes[label]
            url = e['reference']
            address = (re.fullmatch(r'https://jks-ai\.bdfz\.net/pdf/' + asset + r'#page=(\d+)', url)
                       or re.fullmatch(r'https://r[123]-ndr\.ykt\.cbern\.com\.cn/edu_product/esp/assets/'
                                       + asset + r'\.t/zh-CN/\d+/transcode/image/(\d+)\.jpg', url))
            pos = re.search(r'(章首页序|册内序号|单元导语页序)\s*(\d+)', e['location']) or re.search(r'(第)\s*(\d+)\s*页', e['location'])
            if not address or not pos:
                raise ValueError(f'Invalid {subject} reference: {key} {v} {url}')
            number, electronic = int(pos[2]), int(address[1])
            if e['location'].startswith('卷末独立图版'):
                if electronic != plate or number != plate:
                    raise ValueError(f'Invalid plate: {key} {url}')
                kind, number = '卷末独立图版', ''
            else:
                if number + offset != electronic or not first <= number <= last:
                    raise ValueError(f'Page mismatch: {key} {v} {url}')
                kind = {'第': '印刷页', '章首页序': '章首页序', '册内序号': '无页码附图',
                        '单元导语页序': '单元导语页序'}[pos[1]]
                if '无印刷号' in e['location']:
                    kind = '相邻页推定'
            pages[label].append([v, number, kind, electronic, e['chapter'], key, topic['title'],
                             url, *(' | '.join(i for i in ids if diagnostic_modes[i] == mode)
                                    for mode in (False, True))])
    rows = [['册次', '册内序号', '定位依据', '电子页', '栏目', '知识点编号', '知识点', '原页', '基础题号', '迁移题号']]
    if path != 'geography':
        rows[0].append('版本')
    for label, (_, offset, first, last, plate) in volumes.items():
        expected = set(range(first + offset, last + offset + 1))
        if plate is not None:
            expected.add(plate)
        missing = expected - {r[3] for r in pages[label]}
        if missing:
            raise ValueError(f'Missing electronic pages in {label}: {sorted(missing)}')
        for row in sorted(pages[label], key=lambda r: (r[3], r[4], r[5])):
            rows.append(row if path == 'geography' else [*row, label[0]])
    table(f'{path}/practice.csv', rows)


def review_worklists(table, selected, routes):
    """Preserve unresolved sources separately from their usable replacement pairs."""
    from urllib.parse import urlsplit
    header = ['学科', '知识点编号', '知识点', '待核版本', '待核册次', '待核位置', '待核来源',
              '下一步核查', '主年级', '备用选练年级', '备用版本', '备用册次', '备用位置',
              '备用原页', '基础题号', '迁移题号', '跨科最早可用年级', '沿途编号', '查阅方向',
              '终点学科', '终点知识点', '终点基础题号', '终点迁移题号', '跨科理由']
    work = {name: [header] for name in ('textbooks', 'web', 'unclassified')}
    for gap in gaps[1:]:
        subject, key, title, edition, volume, reason, location, source = gap[:8]
        links = [urlsplit(url) for url in source.split(' | ') if url]
        if edition == '人教版 PEP（三年级起点·新教材）' and volume == '六年级下册':
            group = 'textbooks'
            action = '核对2024年审定本正文和活动要求，再配同页题组。目录或试教项目不能替代正文。'
        elif reason == '有页码但该页未配题':
            group = 'textbooks'
            action = '核对已定位页与题目的对应关系，分别登记基础题和迁移题。'
        elif links and all(url.scheme in ('http', 'https') and url.hostname and
                           not url.path.lower().endswith(('.pdf', '.jpg', '.png', '.webp'))
                           for url in links):
            group = 'web'
            action = '核对发布机构、标题、原节和引用范围。若为网页，保留原节定位，不补造页码。'
        else:
            group = 'unclassified'
            action = '先核实资料类型及原始出处。'
        route = routes[key]
        alt = selected[key]
        if gap[8:12] != alt[4:8] or gap[12] != ' | '.join(alt[8:10]):
            raise ValueError(f'Inconsistent alternate practice for {key}')
        work[group].append([subject, key, title, edition, volume, location, source, action,
                            route[3], *alt[3:10], route[4], *route[6:]])
    for group, entries in work.items():
        if len(entries) > 1:
            table(f'review/{group}.csv', entries)
    return work['web'][1:]


def english_six_activities(table, selected):
    """Original classroom tasks stay usable even after the textbook pages are verified."""
    cards = json.loads((root / 'practice/english-six-lower-activities.json').read_bytes())
    tasks = json.loads((root / 'practice/english-six-lower-transfer.json').read_bytes())
    transfer = {r['topic']: r for r in tasks}
    if len(transfer) != len(tasks) or transfer.keys() != {c['topic'] for c in cards}:
        raise ValueError('English transfer tasks must match the activity cards one to one')
    follow = [['活动编号', '英文材料', '跨科任务', '我的回答']]
    guide = [['活动编号', '英语知识点编号', '关联学科', '关联知识点编号', '关联知识点',
              '关联理由', '示例回答（接受等义表达）', '核答要点', '关联选练年级',
              '关联基础题号', '关联迁移题号', '使用说明']]
    pending = {r[1] for r in gaps[1:] if r[3:5] == ['人教版 PEP（三年级起点·新教材）', '六年级下册']}
    student = [['活动编号', '英文材料', '课堂任务', '我的回答']]
    teacher = [['活动编号', '知识点编号', '知识点', '示例回答（接受等义表达）', '观察要点',
                '教材状态', '备用选练年级', '基础题号', '迁移题号', '使用说明']]
    seen = set()
    for number, card in enumerate(cards, 1):
        key = card['topic']
        if key in seen or t[key]['subject'] != '英语' or not all(
                card[field].strip() for field in ('material', 'prompt', 'model', 'rubric')):
            raise ValueError(f'Invalid English activity: {key}')
        seen.add(key)
        code = f'EN6B-{number:02d}'
        student.append([code, card['material'], card['prompt'], ''])
        alt = selected[key]
        later = alt[3] > 6 or t[key]['grade'] > 6
        task = transfer[key]
        peer = task['peer']
        ref = selected[peer]
        # A transfer activity can follow a prerequisite or revisit it in reverse.
        reason = edges.get((peer, key)) or edges.get((key, peer))
        if (t[peer]['subject'] == '英语' or max(t[peer]['grade'], ref[3]) > 6
                or not reason or not all(ref[8:10])
                or not all(task[k].strip() for k in ('prompt', 'model', 'rubric'))):
            raise ValueError(f'Invalid grade six transfer task for {key}')
        follow.append([code, card['material'], task['prompt'], ''])
        note = '原创跨科练习，非教材原页题。' + ('英语仅用卡片词库，不调用高年级题。' if later else '')
        guide.append([code, key, ref[1], peer, ref[2], reason, task['model'],
                      task['rubric'], ref[3], *ref[8:10], note])
        teacher.append([code, key, t[key]['title'], card['model'], card['rubric'],
                        '新版原页待核' if key in pending else '独立活动',
                        alt[3], *(['', ''] if later else alt[8:10]),
                        '仅用本卡，暂不安排高年级练习' if later else '自选备用题，非本版原页题'])
    if pending - seen:
        raise ValueError(f'Missing English activity: {sorted(pending - seen)}')
    table('english/grade6-lower-student.csv', student)
    table('english/grade6-lower-teacher.csv', teacher)
    table('english/grade6-lower-transfer-student.csv', follow)
    table('english/grade6-lower-transfer-teacher.csv', guide)


def biology_web_review(table, pairs):
    """Keep standalone application questions separate from a source's own pair."""
    audit = json.loads((root / 'practice/biology-web-review.json').read_bytes())
    index = {entry['url']: entry for entry in audit}
    if len(index) != len(audit):
        raise ValueError('Duplicate biology URL')
    rows = [['知识点编号', '知识点', '资料名称', '册次', '页面或索引', '网址', '核查日期',
             '访问情况', '题组关联', '基础题号', '迁移题号', '同项其他阅读入口']]
    used = set()
    for gap in gaps[1:]:
        if gap[0] != '生物':
            continue
        links = gap[7].split(' | ')
        relevant = [row for row in pairs[1:] if row[:5] == gap[:5]]
        for url in links:
            if url not in index:
                continue
            used.add(url)
            record = index[url]
            direct = [row for row in relevant if row[8] == url]
            standalone = [row for row in relevant if not row[8]]
            other = sorted({row[8] for row in relevant if row[8] and row[8] != url})
            for pair in direct or standalone or [None]:
                kind = '题组登记此网址' if direct else '独立原创题，未挂原文' if standalone else '仅资料入口'
                rows.append([*gap[1:5], record['title'], url, record['checked'], record['status'],
                             kind, *(pair[9:11] if pair else ['', '']), ' | '.join(other)])
    if used != set(index):
        raise ValueError('Stale biology web review entry')
    table('review/biology-web.csv', rows)
    return rows[1:]


def review_pairs():
    rows = [['学科', '知识点编号', '知识点', '待核版本', '待核册次', '缺项原因',
             '题组章节', '题组位置', '题组来源', '基础题号', '迁移题号']]
    for gap in gaps[1:]:
        for entry in t[gap[1]]['editions']:
            if [entry['name'], entry['volume']] != gap[3:5]:
                continue
            ids = entry.get('diagnostic_questions', [])
            if not ids:
                continue
            if has_page(entry):
                raise ValueError(f'Page-linked pair in review list: {gap[1]}')
            rows.append([*gap[:6], entry['chapter'], entry['location'], entry.get('reference', ''),
                         *(' | '.join(i for i in ids if diagnostic_modes[i] == mode)
                           for mode in (False, True))])
    return rows



def outcome_pages():
    rows = [['题号', '知识点编号', '学科', '来源版本', '册次', '位置', '原页链接', '定位状态']]
    targets = {row[2] for row in details[1:]}
    for key, topic in t.items():
        seen = set()
        for entry in topic.get('editions', []):
            matching = targets.intersection(entry.get('diagnostic_questions', []))
            if not matching or not has_page(entry):
                continue
            for question in sorted(matching):
                if qt[question] != key:
                    raise ValueError(f'{question}: page belongs to a different topic {key}')
                placement = (question, key, topic['subject'], entry['name'], entry['volume'],
                             entry['location'], entry['reference'], '题号与原页同条登记')
                if placement not in seen:
                    rows.append(placement)
                    seen.add(placement)
    found = {row[0] for row in rows[1:]}
    for question in sorted(targets - found):
        key = qt[question]
        rows.append([question, key, t[key]['subject'], '', '', '', '', '该题未登记可定位原页'])
    return rows


page_rows = outcome_pages()


def grade_coverage():
    linked = {r[0] for r in page_rows[1:] if r[6]}
    pending = {r[0] for r in page_rows[1:] if not r[6]}
    if linked & pending or linked | pending != {r[2] for r in details[1:]}:
        raise ValueError('Page inventory must classify each outcome question exactly once')
    counts = collections.defaultdict(collections.Counter)
    for key, topic in t.items():
        bucket = counts[topic['subject'], topic['grade']]
        bucket['topics'] += 1
        bucket['direct'] += bool(direct.get(key))
        bucket['questions'] += q[key]
    for question in linked | pending:
        topic = t[qt[question]]
        bucket = counts[topic['subject'], topic['grade']]
        bucket['mapped'] += 1
        bucket['located' if question in linked else 'pending'] += 1
    rows = [['学科', '知识点主年级', '登记知识点', '课标直接关联知识点', '诊断题',
             '课标关联题', '其中已登记原页', '其中待定位']]
    for subject, grade in sorted(counts, key=lambda pair: (names.index(pair[0]), pair[1])):
        bucket = counts[subject, grade]
        rows.append([subject, grade, bucket['topics'], bucket['direct'], bucket['questions'],
                     bucket['mapped'], bucket['located'], bucket['pending']])
    return rows


grade_rows = grade_coverage()


def grade_neighbors(table, selected):
    rows = [['起点编号', '学科', '知识点', '主年级', '同科邻居编号', '同科知识点',
             '邻居年级', '查阅方向', '关联理由', '邻居选练年级', '基础题号', '迁移题号']]
    for key, topic in sorted(t.items()):
        grade = topic['grade']
        options = [k for k in same[key] if t[k]['grade'] <= grade]
        if not options:
            raise ValueError(f'Only later-grade neighbors for {key}')
        peer = min(options, key=lambda k: (selected[k][3] > grade, (k, key) not in edges,
                                           -t[k]['grade'], k))
        pair = selected[peer]
        direction = '回顾先修' if (peer, key) in edges else '查看后续'
        exercises = pair[8:10] if pair[3] <= grade else ['', '']
        rows.append([*selected[key][:3], grade, peer, pair[2], t[peer]['grade'],
                     direction, edges.get((peer, key)) or edges[key, peer], pair[3], *exercises])
    table('routes/same-by-grade.csv', rows)
    return {r[0]: r[4] for r in rows[1:]}


def subject_components():
    rows = [['学科', '组内最小编号', '组内知识点数', '组内同科关系数', '组内直接跨科点数',
             '知识点编号', '主年级', '知识点']]
    remaining = set(t)
    first = {}
    for key in sorted(t):
        if key not in remaining:
            continue
        remaining.remove(key)
        nodes = [key]
        for node in nodes:
            for neighbor in sorted(same[node] & remaining):
                remaining.remove(neighbor)
                nodes.append(neighbor)
        subject = t[key]['subject']
        if subject in first:
            raise ValueError(f'{subject}: no same-subject path from {first[subject]} to {key}')
        first[subject] = key
        degree_sum = sum(len(same[node]) for node in nodes)
        direct_count = sum(bool(cross[node]) for node in nodes)
        for node in sorted(nodes):
            if t[node]['subject'] != subject:
                raise ValueError(f'Unexpected subject in component {key}')
            rows.append([subject, key, len(nodes), degree_sum // 2, direct_count,
                         node, t[node]['grade'], t[node]['title']])
    if set(first) != set(names):
        raise ValueError(f'Missing subjects: {set(names) - set(first)}')
    return rows


def check_direction(topics, edges):
    """Topological traversal uses the original direction, including across subjects."""
    count = dict.fromkeys(topics, 0)
    successors = collections.defaultdict(list)
    for source, target in edges:
        successors[source].append(target)
        count[target] += 1
    ready = [key for key, degree in count.items() if not degree]
    for source in ready:
        for target in successors[source]:
            count[target] -= 1
            if not count[target]:
                ready.append(target)
    if len(ready) != len(count):
        # Each remaining node has an incoming edge from the remainder.
        parent = {b: a for a, b in edges if count[a] and count[b]}
        node = next(iter(parent))
        seen, route = {}, []
        while node not in seen:
            seen[node] = len(route)
            route.append(node)
            node = parent[node]
        cycle = [node, *reversed(route[seen[node]:])]
        raise ValueError('Directed cycle: ' + ' -> '.join(cycle))


def junior_history(table):
    guide = (root / 'textbooks/history-junior.md').read_text(encoding='utf8')
    totals = [['册次', '编号课次', '登记知识点', '原页题组', '去重题数']]
    lessons = [['册次', '课次', '课名', '知识点编号', '知识点', '目录原页', '基础题号', '迁移题号']]
    practice = [['册次', '知识点编号', '教材栏目', '位置', '原页', '基础题号', '迁移题号']]
    for volume, expected in zip((g+'年级'+s+'册' for g in '七八九' for s in '上下'),
                                (21, 22, 22, 24, 22, 23), strict=True):
        edition = '统编版（2018年审定）' if volume == '九年级下册' else '统编版'
        section = guide.split('## '+volume+'\n', 1)[1].split('\n## ', 1)[0]
        entries = {}
        for n, title, ref in re.findall(r'^\| 第(\d+)课\s+([^|]+)\| .*?\]\(([^)]+)\)', section, re.M):
            entries.setdefault(int(n), (title.strip(), ref))
        if set(entries) != set(range(1, expected+1)):
            raise ValueError(f'{volume}: incomplete history guide')
        seen, registered, questions = set(), set(), set()
        matches = collections.defaultdict(set)
        for key, topic in t.items():
            if topic['subject'] != '历史':
                continue
            for e in topic['editions']:
                if (e['name'], e['volume']) != (edition, volume):
                    continue
                registered.add(key)
                ids = e.get('diagnostic_questions', [])
                if not ids or not has_page(e):
                    continue
                ref = e['reference']
                pair = tuple(' | '.join(sorted(i for i in ids if diagnostic_modes[i] == mode))
                             for mode in (False, True))
                if (key, ref, pair) not in seen:
                    practice.append([volume, key, e['chapter'], e['location'], ref, *pair])
                    seen.add((key, ref, pair))
                questions.update(ids)
                for num in re.findall(r'第\s*(\d+)\s*课', e['chapter']+' '+e['unit']):
                    n = int(num)
                    if n in entries and ref == entries[n][1]:
                        matches[n].add((key, *pair))
        for n, (title, ref) in entries.items():
            if not matches[n]:
                raise ValueError(f'{volume} lesson {n}: no pair on the guide page')
            for key, basic, transfer in sorted(matches[n]):
                lessons.append([volume, n, title, key, t[key]['title'], ref, basic, transfer])
        totals.append([volume, expected, len(registered), len(seen), len(questions)])
    table('history/lessons.csv', lessons)
    table('history/practice.csv', practice)
    table('history/volumes.csv', totals)


def senior_history(table):
    books = {
        '中外历史纲要（上）': (30, 214, 7, 'aadd94cd-2d05-4716-aa25-dab70c9fc7a4'),
        '中外历史纲要（下）': (23, 160, 7, 'ec47ff37-71bf-4a88-b4da-f934d0cc40ea'),
        '选择性必修1 国家制度与社会治理': (18, 112, 5, '7786158e-01d7-4544-a358-5759664c78ea'),
        '选择性必修2 经济与社会生活': (15, 95, 5, '183e709c-5a7f-44b9-a633-51eb0cd81f0b'),
        '选择性必修3 文化交流与传播': (15, 96, 5, 'f2442c65-9148-47ee-9d57-37e6f801fdb4'),
    }
    summary = [['册次', '编号课次', '已配题印刷页数', '已配题知识点', '去重题数', '页码区间内待核页']]
    rows = [['册次', '类别或课次', '教材栏目', '印刷页', '知识点编号', '知识点', '原页', '基础题号', '迁移题号']]
    extra = [['册次', '教材关联页', '知识点编号', '延伸材料说明', '延伸材料链接', '题号']]
    for volume, (expected, last, offset, book_id) in books.items():
        lessons, pages, topics, questions = set(), set(), set(), set()
        for key, topic in t.items():
            if topic['subject'] != '历史':
                continue
            for e in topic['editions']:
                if e['name'] != '统编版' or e['volume'] != volume or not has_page(e):
                    continue
                ids = e.get('diagnostic_questions', [])
                if not ids:
                    continue
                page = int(re.search(r'第\s*(\d+)\s*页', e['location'])[1])
                ref = e['reference']
                if ref.startswith('https://legal.un.org/'):
                    extra.append([volume, page, key, e['location'], ref, ' | '.join(ids)])
                    continue
                scan = re.search(r'(?:#page=|/image/)(\d+)(?:\.jpg)?$', ref)
                if (book_id not in ref or not scan or int(scan[1]) != page + offset
                        or not 1 <= page <= last):
                    raise ValueError(f'{volume}: check page {page} for {key}: {ref}')
                lesson = re.search(r'第\s*(\d+)\s*课', e['chapter'])
                if lesson:
                    tag = int(lesson[1])
                elif '活动课' in e['chapter'] + e['location']:
                    tag = '活动课'
                else:
                    tag = '其他栏目'
                lessons.add(tag)
                pages.add(page)
                topics.add(key)
                questions.update(ids)
                pair = [' | '.join(sorted(q for q in ids if diagnostic_modes[q] == mode))
                        for mode in (False, True)]
                rows.append([volume, tag, e['chapter'], page, key, topic['title'], e['reference'], *pair])
        if lessons - {'其他栏目'} != set(range(1, expected+1)) | {'活动课'}:
            raise ValueError(f'{volume}: check lesson numbering and final activity')
        gaps = sorted(set(range(1, last+1)) - pages)
        summary.append([volume, expected, len(pages), len(topics), len(questions),
                        '、'.join(map(str, gaps))])
    rows[1:] = sorted(rows[1:], key=lambda r: (r[0], r[3], r[4]))
    table('history/senior-volumes.csv', summary)
    table('history/senior-practice.csv', rows)
    table('history/senior-supplements.csv', extra)


def preparatory_pack(archive, table, selected):
    """Optional classroom observations are separate from scored diagnostic questions."""
    practice = root / 'practice'
    book = json.loads((practice / 'english-preparatory.json').read_bytes())
    extra = json.loads((practice / 'english-preparatory-classroom.json').read_bytes())
    inventory = json.loads((root / 'standards/english-inventory.json').read_bytes())
    items = {r['section']: r for r in inventory[book['source']]['items']
             if r['section'].startswith('预备级 表21 ')}
    weekly = '预备级 表21 视听 2'
    if len(items) != 14 or weekly not in items or not book['optional']:
        raise ValueError('Review the optional English activity inventory')
    rows = [['表21参考活动', '类型', '名称', '关联练习知识点编号', '关联练习知识点',
             '课前准备', '活动步骤', '录音文字', '预期表现', '观察依据', '媒体文件',
             '日期', '学生代号', '实际表现', '所需提示']]
    tasks = [dict(r, topic=k) for r, k in zip(book['activities'], extra['listening_topics'], strict=True)]
    tasks.extend(extra['tasks'])
    expected = {(s, kind) for s in items if s != weekly for kind in ('基础', '迁移')}
    if len(tasks) != len(expected) or {(r['section'], r['kind']) for r in tasks} != expected:
        raise ValueError('Incomplete English classroom pairs')
    archive.write(root / book['cards'].lstrip('/'), 'english-prep/story-cards.svg')
    for task in tasks:
        topic = t[task['topic']]
        if topic['subject'] != '英语' or topic['grade'] not in (1, 2):
            raise ValueError(task['topic'])
        media = ''
        if 'audio' in task or 'video' in task:
            path = root / task['audio'].lstrip('/') if 'audio' in task else practice / task['video']
            media = path.name
            archive.write(path, 'english-prep/' + media)
        rows.append([task['section'], task['kind'], task['title'], task['topic'], topic['title'],
                     task.get('materials', ''), task['instruction'], task.get('transcript', ''),
                     task.get('expected', ''), task['criterion'], media, '', '', '', ''])
    table('english-prep/activities.csv', rows)
    observations = [['年级', '知识点编号', '知识点', '表21参考活动', '课标印刷页',
                     '课前基础题', '课前迁移题', '课堂活动建议', '观察依据',
                     '日期', '学生代号', '实际表现', '所需提示']]
    remaining = {k for k, topic in t.items()
                 if topic['subject'] == '英语' and topic['grade'] in (1, 2)}
    rechecks = [['年级', '知识点编号', '知识点', '表21参考活动', '课标印刷页', '换情境任务',
                 '可观察表现', '同科编号', '同科知识点', '同科基础题', '同科迁移题',
                 '跨科编号', '学科', '跨科知识点', '跨科基础题', '跨科迁移题',
                 '跨科关联理由', '日期', '学生代号', '实际表现', '所需提示']]
    for entry in json.loads((practice / 'english-preparatory-topics.json').read_bytes()):
        key, section = entry['topic'], entry['section']
        if key not in remaining or section not in items or section == weekly or not entry['action'].strip():
            raise ValueError(f'Invalid preparatory observation: {key}, {section}')
        remaining.remove(key)
        peers = []
        for graph in (same, cross):
            options = [k for k in graph[key]
                       if max(t[k]['grade'], selected[k][3]) <= t[key]['grade']
                       and all(selected[k][-2:])]
            if not options:
                raise ValueError(f'No age-appropriate direct link for {key}')
            peers.append(min(options, key=lambda k: (-t[k]['grade'], (k, key) not in edges, k)))
        local, other = peers
        reason = edges.get((other, key)) or edges[key, other]
        if not entry['recheck'].strip() or not entry['observable'].strip():
            raise ValueError(f'Missing classroom recheck for {key}')
        rechecks.append([t[key]['grade'], key, t[key]['title'], section, items[section]['printed_page'],
                         entry['recheck'], entry['observable'], local, t[local]['title'], *selected[local][-2:],
                         other, t[other]['subject'], t[other]['title'], *selected[other][-2:], reason,
                         '', '', '', ''])
        for field, transfer in [('basic', False), ('transfer', True)]:
            qid = entry[field]
            if qt.get(qid) != key or diagnostic_modes.get(qid) != transfer:
                raise ValueError(f'Invalid preparatory exercise: {key}, {qid}')
        observations.append([t[key]['grade'], key, t[key]['title'], section,
                             items[section]['printed_page'], entry['basic'], entry['transfer'],
                             entry['action'], items[section]['observation'], '', '', '', ''])
    if remaining:
        raise ValueError(f'Missing preparatory observations: {sorted(remaining)}')
    table('english-prep/topic-observations.csv', observations)
    table('english-prep/recheck.csv', rechecks)
    table('english-prep/weekly.csv', [['班级', '周起始日', '日期', '材料名称', '实际视听秒数', '备注']]
          + [[''] * 6 for _ in range(12)])
    archive.writestr('english-prep/README.txt', (
        '课堂选练见根目录 support-index.csv，同科和跨科邻接题组与 recheck.csv 一致。review/support-lookup.csv 仅供教师查阅，可能跨年级，不用于布置作业。\n'
        'recheck.csv 按知识点编号与首次观察配对。换材料、角色或问序后，先不提示，再按需示范。记录实际表现和提示，允许意思相同的回应。邻接题组供教师选用，按编号回查 relations.csv 的原始方向，不能用答题分数推断口语表现。\n'
        'topic-observations.csv 按知识点列出课前题号和课堂活动建议。先按表21参考活动查 activities.csv 的示范，再换用本行材料，记录实际表现和提示。课前题不能代替课堂观察。\n'
        '表21供开设预备级的一、二年级班级选用。activities.csv 每行是一项任务，按媒体文件名播放，'
        '听做故事可打印 story-cards.svg。关联知识点供课前练习，不代替课堂观察。\n'
        '视听第2项使用 weekly.csv，按班级和周汇总实际视听秒数，达到1200秒即20分钟。'
        '只记实际播放时间，排除暂停与讨论。两段短片是活动样例，不足一周时长。此项不给学生打分。'
    ).encode('utf-8-sig'))
    return observations[1:], {r[1]: (r[7], r[11]) for r in rechecks[1:]}


def support_index(table, observations, peers, readings, paths, selected):
    pending = set(t) - set(direct)
    routes = collections.defaultdict(list)
    for start, step, origin, target, *_ in paths[1:]:
        if start in pending:
            route = routes[start]
            if step != len(route) + 1 or origin != (route[-1] if route else start):
                raise ValueError(f'Broken support route: {start}')
            route.append(target)

    rows = [['编号', '学科', '年级', '知识点', '用途', '明细表', '起点基础题', '起点迁移题',
             '同科查阅路径', '同科终点', '同科基础题', '同科迁移题', '跨科查阅路径',
             '目标学科', '跨科终点', '跨科基础题', '跨科迁移题', '跨科原始方向', '跨科关系理由']]
    seen = set()

    lookup = [['起点编号', '起点年级', '同科查阅路径', '同科最高年级', '邻近课标条目（非直接登记）',
               '跨科查阅路径', '跨科最高年级', '用途']]

    def add(u, kind, filename, basic, transfer):
        if u not in pending:
            return
        if u in seen or not routes[u] or u not in related:
            raise ValueError(f'Duplicate or disconnected support topic: {u}')
        seen.add(u)
        local, route = related[u], [u, *routes[u]]
        a, b = route[-2:]
        subject = t[u]['subject']
        if (local[-1] not in direct or t[b]['subject'] == subject or
                any(t[k]['subject'] != subject for k in local + route[:-1])):
            raise ValueError(f'Invalid support endpoints: {u}')
        lookup.append([u, t[u]['grade'], ' → '.join(local), max(t[k]['grade'] for k in local),
                       ' | '.join(direct[local[-1]]), ' → '.join(route),
                       max(t[k]['grade'] for k in route), '教师查阅，不用于布置作业'])
        if u in peers:
            neighbor, b = peers[u]
            local, route, a = [u, neighbor], [u, b], u
            if (neighbor not in same[u] or b not in cross[u] or
                    any(max(t[k]['grade'], selected[k][3]) > t[u]['grade'] for k in (neighbor, b))):
                raise ValueError(f'Invalid preparatory practice route: {u}')
        edge = (a, b) if (a, b) in edges else (b, a)
        rows.append([u, subject, t[u]['grade'], t[u]['title'], kind, filename, basic, transfer,
                     ' → '.join(local), t[local[-1]]['title'], *selected[local[-1]][-2:],
                     ' → '.join(route), t[b]['subject'], t[b]['title'], *selected[b][-2:],
                     ' → '.join(edge), edges[edge]])

    for row in observations:
        add(row[1], '英语预备活动（课堂观察）', 'english-prep/topic-observations.csv', *row[5:7])
    for slug, entries in readings.items():
        for row in entries:
            add(row[0], '辅助阅读', f'{slug}/reading.csv', *row[5:7])
    if pending - seen:
        raise ValueError(f'Missing support materials: {sorted(pending - seen)}')
    table('review/support-lookup.csv', lookup)
    table('support-index.csv', [rows[0], *sorted(rows[1:], key=lambda r: (names.index(r[1]), int(r[2]), r[0]))])


def outcome_coverage():
    counts = collections.defaultdict(collections.Counter)
    gaps = [['条目标识', '学科', '章节', '学习要求', '知识点编号', '知识点', '缺少练习', '基础题数', '迁移题数']]
    for outcome, key, qid, _ in details[1:]:
        counts[outcome, key][diagnostic_modes[qid]] += 1
    rows = [['条目标识', '学科', '课标来源', '章节', '学习要求', '知识点数', '基础题数',
             '迁移题数', '同一要求下双型齐全的知识点数']]
    for outcome, group in itertools.groupby(outcome_rows[1:], key=lambda row: row[0]):
        entries = list(group)
        _, code, section, text, first, *_ = entries[0]
        total = collections.Counter()
        both = 0
        for row in entries:
            modes = counts.pop((outcome, row[4]))
            if sum(modes.values()) != row[7]:
                raise ValueError(f'Question count mismatch: {outcome} / {row[4]}')
            total.update(modes)
            both += int(bool(modes[False] and modes[True]))
            for mode, label in ((False, '基础'), (True, '迁移')):
                if not modes[mode]:
                    gaps.append([outcome, t[row[4]]['subject'], section, text, row[4], row[5],
                                 label, modes[False], modes[True]])
        rows.append([outcome, t[first]['subject'], code, section, text, len(entries),
                     total[False], total[True], both])
    if counts:
        raise ValueError('Unmatched outcome questions')
    return rows, gaps


def web_section_tables(table, pairs):
    sections = json.loads((root / 'practice/math-web-sections.json').read_bytes())
    index = {item['url']: item for item in sections}
    if len(index) != len(sections):
        raise ValueError('Duplicate math section URL')
    web_rows = [['知识点编号', '知识点', '来源', '原节', '链接', '链接复核日期', '选练说明', '基础题号', '迁移题号']]
    for row in pairs[1:]:
        if row[0] == '数学' and row[8] in index:
            source = index[row[8]]
            web_rows.append([row[1], row[2], row[3], source['section'], row[8],
                             source['checked'], row[7], row[9], row[10]])
    if set(index) != {row[4] for row in web_rows[1:]}:
        raise ValueError('Math section no longer linked to a review pair')
    table('review/math-web-sections.csv', web_rows)
    sources = json.loads((root / 'practice/web-sections.json').read_bytes())
    sections_by_url = {item['url']: item for item in sources}
    if len(sources) != len(sections_by_url):
        raise ValueError('Duplicate web review URL')
    web_records = [['学科', '知识点编号', '知识点', '来源', '册次', '原节', '优先阅读入口',
                '原始网址', '访问情况', '核查日期', '练习范围', '基础题号', '迁移题号']]
    for row in pairs[1:]:
        item = sections_by_url.get(row[8])
        if not item:
            continue
        link = row[8]
        if item['status'].startswith('存档'):
            readers = {e.get('reader', '') for e in t[row[1]]['editions']
                       if e.get('reference') == link and e.get('diagnostic_questions')
                       and e.get('chapter') == row[6]}
            if len(readers) != 1 or not next(iter(readers)).startswith('https://web.archive.org/web/'):
                raise ValueError(f'Missing archived section for {row[1]}')
            link = readers.pop()
        web_records.append([*row[:5], item['section'], link, row[8], item['status'],
                        item['checked'], row[7], row[9], row[10]])
    if set(sections_by_url) != {row[7] for row in web_records[1:]}:
        raise ValueError('Web section no longer linked to a practice pair')
    table('review/web-sections.csv', web_records)
    return web_rows[1:], web_records[1:]


def web_evidence(table, work, biology, math, sections):
    """Track each URL separately. A related page cannot verify a different URL."""
    from urllib.parse import urldefrag
    extra = json.loads((root / 'practice/web-alternates.json').read_bytes())
    pending = set(extra)
    anchors = json.loads((root / 'practice/web-anchor-checks.json').read_bytes())
    checks = {(e['topic'], e['target']): e for e in anchors}
    if len(checks) != len(anchors):
        raise ValueError('Duplicate anchor check')
    index = collections.defaultdict(set)
    for r in biology:
        index[r[0], r[2], r[3], r[5]].add((r[4], r[6], r[7], 'biology-web.csv'))
    for r in math:
        index[r[0], r[2], None, r[4]].add((r[3], r[5], '链接及原节登记', 'math-web-sections.csv'))
    for r in sections:
        index[r[1], r[3], r[4], r[7]].add((r[5], r[9], r[8], 'web-sections.csv'))
    rows = [['学科', '知识点编号', '知识点', '来源', '册次', '网址', '登记位置', '核查日期',
             '已有核查记录', '明细表', '同页已登记网址（仅定位不同）', '后续处理']]
    for item in work:
        subject, key, _, edition, volume = item[:5]
        urls = item[6].split(' | ')
        if not all(urls) or len(set(urls)) != len(urls):
            raise ValueError(f'Invalid URL list for {key}')
        for url in urls:
            prefix = key, edition, None if subject == '数学' else volume
            matches = index.get((*prefix, url), set())
            siblings = [u for u in urls if u != url and (*prefix, u) in index
                        and urldefrag(u).url == urldefrag(url).url]
            for target in siblings:
                if url != urldefrag(target).url:
                    continue
                check = checks.pop((key, target), None)
                if check:
                    if matches or not all(check[f].strip() for f in ('section', 'checked', 'status')):
                        raise ValueError(f'Invalid anchor check: {target}')
                    matches = {(check['section'], check['checked'], check['status'], '')}
            if url in extra:
                entry = extra[url]
                pending.discard(url)
                if matches or entry['topic'] != key:
                    raise ValueError(f'Alternate URL mismatch: {url}')
                matches = {(entry['section'], entry['checked'], entry['status'], '')}
            if len(matches) > 1:
                raise ValueError(f'Conflicting review records for {key}: {url}')
            detail = next(iter(matches), ('', '', '未单列此网址的核查记录', ''))
            status = detail[2]
            if not matches and siblings:
                action = '同页入口，单独核对定位'
            elif not matches:
                action = '核对该入口或确认与主入口的关系'
            elif any(s in status for s in ('待核', '异常', '超时', '503', '404', '跳转', '403')):
                action = '复查访问异常或待核定位'
            elif '标题' in status:
                action = '复核正文与题组引用范围'
            else:
                action = '按登记原节复查引用范围'
            rows.append([*item[:5], url, *detail, ' | '.join(siblings), action])
    if pending:
        raise ValueError(f'Unused alternate URLs: {pending}')
    if checks:
        raise ValueError(f'Unused anchor checks: {sorted(checks)}')
    table('review/web-evidence.csv', rows)


out = P(sys.argv[2])
edges = {}
for e in links:
    a, b = (e['prerequisite'], e['unlocks'])
    if a in t and b in t:
        assert e['reason'].strip()
        if (a, b) in edges:
            raise ValueError(f'Duplicate relation: {a} -> {b}')
        edges[a, b] = e['reason']
check_direction(t, edges)
component_rows = subject_components()
with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_DEFLATED) as z:

    def table(name, rows):
        buf = io.StringIO(newline='')
        if any(len(str(cell).encode('utf-16-le')) > 65534 for row in rows for cell in row):
            raise ValueError(f'Cell exceeds spreadsheet limit in {name}')
        csv.writer(buf).writerows(rows)
        z.writestr(name, buf.getvalue().encode('utf-8-sig'))
    vocabulary_practice(table)
    junior_history(table)
    senior_history(table)
    table('practice-review.csv', gaps)
    reading_sources = source_tables(table)
    pairs = review_pairs()
    table('review-pairs.csv', pairs)
    biology_records = biology_web_review(table, pairs)
    math_records, sections = web_section_tables(table, pairs)
    textbook_pages(table)
    chinese_lessons(table)
    selected = relation_practice(table)
    senior_politics(table, selected)
    five_four_routes(table, selected)
    z.writestr('routes/five-four/README.txt', (
        '在 placements.csv 按版本、册次、单元选记录号，在 steps.csv 查同科和跨科分支。'
        '主路径优先使用不超过册次年级的五四题组，可能涉及不同出版社和册次。'
        'shortcuts.csv 仅列可借用通用选练缩短的跨科分支，从原起点出发。'
        'general-review.csv 按步骤列主路径借用通用练习的原因。选练来源是记录号时可回查对应登记页，'
        '通用选练需另核版本。册次年级用于选题，不修改主年级。逆向查阅的理由保留原方向。'
        '按学科和题号查配套练习包。edition- 开头的记录按学科文件登记，页码见 steps.csv 位置列。'
        '册名明确写出年级时按册名补读年级。历史按高格庄中心初级中学的用书方案，涉及历史的路径也受此限制，详见 history-schedule.csv。'
        'chapters.csv 把章节指向同册页段内已有题组，不表示逐页配题。review.csv 列出尚未定位的缺项。'
        '仅覆盖已登记位置，未逐页重读，未重算图片哈希。').encode('utf-8-sig'))
    neighbors = grade_neighbors(table, selected)
    english_six_activities(table, selected)
    routes = grade_routes(table, selected)
    web_work = review_worklists(table, selected, routes)
    web_evidence(table, web_work, biology_records, math_records, sections)
    grade_practice(table, selected, neighbors, routes, *physics_alternatives(table, selected))
    z.writestr('routes/grade-practice.txt', (
        '在 grade-practice.csv 按起点编号筛选。先做第 0 步，再从起点分别进入同科或跨科分支。'
        '按学科和题号在配套练习包 student 和 teacher 目录查题、核答。'
        '逆向回溯的理由按原方向阅读。独立题需教师确认进度，可按起点查 physics-independent 的跨科任务。'
        '按年级筛选不能保证同年级内的教学顺序。').encode('utf-8-sig'))
    z.writestr('routes/physics-independent/README.txt', (
        '供教师确认学生已学相关内容后选用。student.csv 为跨科任务，teacher.csv 为核答表。'
        'steps.csv 按起点编号和顺序列练习，题号对应九科练习包各科学生卷和教师卷。'
        '独立题按知识点年级选用，不推定授课进度，也不改变教材题原有年级。'
        '逆向回溯时，理由仍按原始关联方向表述。').encode('utf-8-sig'))
    # Only these three PEP volumes are modeled. Topic grades remain unchanged.
    schedule = {'必修第三册': 10, '选择性必修第二册': 11, '选择性必修第三册': 11}
    url = 'https://www.yantai.gov.cn/col/col94288/art/2026/art_1f07c2d1730d44f6b9c2406690b2126c.html'
    local = selected.copy()
    refs = [['知识点编号', '知识点', '册次', '原选练年级', '校本用书年级', '位置', '原页',
             '基础题号', '迁移题号', '龙口崇实中学2026-2027学年教材选用目录']]
    for key, entry in sorted(selected.items()):
        if entry[1] != '物理' or entry[4] != '人教版（2017课标）' or entry[5] not in schedule:
            continue
        grade = schedule[entry[5]]
        local[key] = [*entry[:3], grade, *entry[4:]]
        refs.append([key, entry[2], entry[5], entry[3], grade, *entry[6:10], url])
    table('routes/longkou-2026/physics.csv', refs)
    grade_routes(table, local, 'routes/longkou-2026')
    observations, prep_peers = preparatory_pack(z, table, selected)
    table('supplementary-pages.csv', pages)
    table('evidence-review.csv', evidence)
    table('outcomes.csv', outcome_rows)
    coverage, gaps = outcome_coverage()
    table('outcome-coverage.csv', coverage)
    table('review/outcome-gaps.csv', gaps)
    table('outcome-questions.csv', details)
    table('outcome-pages.csv', page_rows)
    table('grade-coverage.csv', grade_rows)
    table('subject-components.csv', component_rows)
    table('standards-review.csv', review)
    table('topics.csv', [['编号', '学科', '年级', '知识点', '学习目标', '诊断题数', '同科邻点', '跨科邻点', '预览例题数']] + [[a, x['subject'], x['grade'], x['title'], x['goal'], q[a], len(same[a]), len(cross[a]), previews[a]] for a, x in t.items()])
    table('relations.csv', [['先修编号', '后续编号', '先修学科', '后续学科', '先修知识点', '后续知识点', '关系理由']] + [[a, b, t[a]['subject'], t[b]['subject'], t[a]['title'], t[b]['title'], why] for (a, b), why in edges.items()])
    paths = [['起点编号', '步序', '从', '到', '查阅方向', '出发知识点', '到达知识点', '到达学科', '原先修关系理由']]
    for start in t:
        a = start
        for i in range(dist[start] + 1):
            b = parent[a] if a in parent else min(cross[a], key=lambda k: ((a, k) not in edges, abs(t[k]['grade'] - t[a]['grade']), k))
            forward = (a, b) in edges
            paths.append([start, i + 1, a, b, '顺向' if forward else '逆向回溯', t[a]['title'], t[b]['title'], t[b]['subject'], edges[a, b] if forward else edges[b, a]])
            a = b
        assert t[a]['subject'] != t[start]['subject']
    table('paths.csv', paths)
    readings = {slug: guided_reading(table, paths, reading_sources, slug, subject)
                for slug, subject in READING_SUBJECTS.items()}
    support_index(table, observations, prep_peers, readings, paths, selected)
    z.writestr('README.txt', '九科知识图谱。review/ 按待核资料类型分表，网页按地址初筛，尚未证明原节有效。备用题组与图谱一致，不能据此认定待核版本已经配题。routes/longkou-2026/ 是龙口崇实中学2026-2027学年三册人教版物理选书情境。physics.csv 保留原选练年级、选书年级和出处。仅用选书年级重算这三册的练习门槛，知识点年级和其余教材不变。目录不能证明实际授课顺序或全国进度。routes/by-grade.csv 按沿途知识点和选练年级上限找最早可用的跨科路径，再取该年级内最短路线。逆向仅供回顾，不表示教学顺序。年级不保证学期或单元已学。registered-page-notes.csv 按题号列出直接登记且有原页复核说明的题目，哈希对应图片或整份 PDF。说明针对原页材料，题目为配套练习。support-index.csv 汇总未直接登记课标的知识点。起点题与两个终点题分开使用，终点年级见 topics.csv。英语预备活动以课堂观察为准。路径只供备课查阅。biology/reading.csv、chemistry/reading.csv、history/reading.csv 与 civics/reading.csv 提供教师追问、判断依据和同页题组。按同科与跨科查阅路径回查 relations.csv，辅助阅读不等于直接登记课标。routes/ 按目标学科分表。按起点编号查阅，先走同科关系，最后一步进入目标学科。只在这种走法中取最少步数，同步数时逐步优先顺向、年级相近、编号靠前的邻点。箭头表示查阅顺序，逆向回溯时交换两个编号查 relations.csv 的原始理由。终点题号见练习包。无单次跨科路径不排除经第三科到达。查阅路径不代表必需先修顺序。summary.csv 汇总各学科组合。question-evidence-counts.csv 按学科统计题目。无页码题优先计入直接登记课标，其余按用途分列。question-review.csv 按待核查题数降序列出知识点，用基础题号或迁移题号查 question-evidence.csv 中的题干。课标关联不能替代原页。english/vocabulary.csv 按词目查题号、词形位置和直接考查状态。末两列优先选择同知识点，否则选择主年级最接近的同词考查题组。空白表示未登记完整考查题组。仅出现不等于考查，也不替代课标或教材页码。required-practice.csv 按目标编号筛选，从第一层开始，同层可任选顺序。先做基础题，再用迁移题复核，已掌握的可跳过。仅展开项目中明确标为必需的先修关系，未列目标不代表无需基础。按直接必需先修编号和本行知识点编号查 relations.csv 对应理由。question-evidence.csv 列无页码题，课标条目来自按题号直接登记的记录，网页原节选练按题号匹配 review-pairs.csv，并核对项目说明中同一行的原链接与选练标题。仅确认用途，不代表已核网页正文或页码。史料核答见 history/archives.csv，核对答案依据，原始编题出处仍待查。空白不代表没有教学依据。practice-source-counts.csv 各科按题号去重，按列从左到右取首个满足的定位状态。practice-sources.csv 按题号列出各版题组位置，同题多行。未登记题组位置时不借用同一知识点的其他题目。已登记页码仅说明链接可定位，不代表逐字核过原文。chinese/specials.csv 按册次列出小学语文专项。oral-student.csv 为原创朗读单，oral-teacher.csv 标注语境读音与写字表位置。逐项观察整句、复读、另说一句，记录独立完成、提示后完成或待练。写字表页码只定位目标字。chinese/lessons.csv 按册次、栏目列出语文课内题组与逐页活动。课堂观察与练习类型属于所在栏目，准备练习不能代替课堂表现。civics/five-four/practice.csv 收录五四学制道德与法治13册已有连续区间，部分仅覆盖节选。physics/practice.csv 和 chemistry/practice.csv 分册列出题号及电子页。卷末独立图版没有印刷页码。化学必修第一册及选择性必修2的连续检查从第2页起。same-practice.csv 和 cross-practice.csv 分别列出同科和跨科关联，每行保留一条关联的方向和理由，两端各选同页基础与迁移题各一道。按学科和题号查练习包，选练年级优先采用来源记录，缺省用知识点年级。两端是独立练习，不要求低年级提前掌握后续内容。geography/practice.csv 按人教地理九册的册内序号列出题组，章首页序和无页码附图另标。review-pairs.csv 按知识点、版本、册次列出待核来源已有的基础与迁移题。每行只保留题组自身的位置和链接，不借用其他记录的页码。history/senior-practice.csv 按高中教材栏目登记，题号可跨页复用。senior-volumes.csv 按各册核定的印刷页范围统计。联合国文献题另列于 senior-supplements.csv，不计入教材页数。history/lessons.csv 按初中历史六册目录原页列题，一课可有多行。history/practice.csv 含其他原页及附录题组，按题号查离线练习包。subject-components.csv 按同科关系双向可达范围分组。每个知识点一行，组内各项统计重复展示，汇总前按组内最小编号去重。english-prep 文件夹含一、二年级可选英语课堂活动和视听记录表，使用方法见其中的 README.txt。grade-coverage.csv 按知识点主年级分科汇总，课标关联题按题号去重，已登记原页与待定位两列只统计这些课标关联题。跨年级复习用的教材册次另见 outcome-pages.csv。用 outcome-questions.csv 的题号查 outcome-pages.csv，按题列出同条登记的来源页。完全相同的行只列一次，一题可有多个出处。定位状态只说明题号和页码是否同条登记，未逐页校读，也不以同知识点的其他题代替。practice-review.csv 每行对应一个缺少原页配题的知识点与来源册次，含课标和拓展资料。可练列给出同一知识点在其他来源的一处练习，不能替代待核来源的原页证据。supplementary-pages.csv 按题号列出待核查材料的教材位置，同一题可能出现于多个版本。原页复核列区分已核对文字的页面和仅核对位置的页面。哈希值对应来源图片或整本 PDF。原页与练习有关联不等于直接登记课标。evidence-review.csv 列出本轮复核的题目与理由，补充材料不计入课标直接登记。按 topics.csv 的编号筛选 paths.csv 起点编号，按步序查阅。逆向回溯表示查找先修内容，理由仍按原先修方向描述。relations.csv 保留原始方向。路径用于探索关联，不代表推荐授课顺序。诊断题数不含预览例题，两类题目分列统计。outcomes.csv 按课标文件内顺序编号，列出登记的知识点及题数。按条目标识和知识点编号，在 outcome-questions.csv 筛选题号及题干。以公式符号开头的题干附加英文单引号以供表格软件安全阅读。standards-review.csv 中邻近条目仅供人工核查，不构成课标匹配证据。'.encode('utf-8-sig'))
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    with z.open('outcomes.csv') as stream:
        exported = csv.reader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''))
        expected = ([str(cell) for cell in row] for row in outcome_rows)
        if any(a != b for a, b in itertools.zip_longest(exported, expected)):
            raise ValueError('Learning outcomes changed during CSV export')
    with z.open('outcome-questions.csv') as stream:
        rows = csv.reader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''))
        if any(a != b for a, b in itertools.zip_longest(rows, details)):
            raise ValueError('Question details changed during CSV export')
    assert len(list(csv.reader(io.StringIO(z.read('topics.csv').decode('utf-8-sig'))))) == len(t) + 1
print(len(edges), len(paths) - 1)
