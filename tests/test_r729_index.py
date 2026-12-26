"""Validate the shipped R729 selectors directly against the graph and the earlier offline archives."""
from collections import Counter, defaultdict
import csv
from hashlib import sha256
import io
import json
import unittest
from zipfile import ZipFile

from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from archive_placements import before_r730, before_r735
from page_reference import has_page, page_numbers


HERE = CONTENT.parent / 'handoff/R729'
PACK = HERE / 'Knowhow-R729-handoff.zip'
LAST = HERE.parent / 'R728/Knowhow-R728-handoff.zip'
ORIGIN = HERE.parent / 'R726/Knowhow-R726-handoff.zip'
SUBJECTS = {'数学': ('math', 'M'), '英语': ('english', 'E')}
ALIASES = {'同页参照': 1161, '同单元参照': 741, '同册参照': 156, '新增原页': 4,
           '同页同栏': 57, '同名参照': 4, '同章参照': 1}


def digest(path):
    checksum = sha256()
    with path.open('rb') as file:
        for block in iter(lambda: file.read(1024 * 1024), b''):
            checksum.update(block)
    return checksum.hexdigest()


def payload(archive, name):
    html = archive.read(name)
    marker = b'<script id="data" type="application/json">'
    start = html.index(marker) + len(marker)
    end = html.index(b'</script>', start)
    raw = html[start:end]
    del html
    return json.loads(raw)


def rows(archive, name):
    with io.TextIOWrapper(archive.open('teacher/' + name + '.csv'), encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        next(reader)
        yield from reader


def position(grade, key, item, ids):
    # Keep only the digest for each live position. The rendered row separates the two question modes.
    fields = (grade, key, item.get('name', item.get('edition')), item['volume'], item.get('unit', ''),
              item.get('chapter', ''), item['location'], item.get('reference', ''), sorted(ids))
    return sha256(json.dumps(fields, ensure_ascii=False).encode()).digest()


def row_digest(row):
    return sha256(json.dumps(row, ensure_ascii=False, sort_keys=True).encode()).digest()


def baseline(archive, filename):
    # Avoid keeping both the R728 and R729 catalog trees for the same grade.
    expected = []
    for row in payload(archive, filename)['rows']:
        headings = row.pop('headings', ())
        expected.append((row_digest(row), headings))
    return expected


def original_routes():
    """Match original labels to their selected exercises by R726 group ID, including multi-item groups."""
    with ZipFile(ORIGIN) as z:
        picks = {r[0]: r for r in rows(z, '题目出处')}
        for r in rows(z, '原入口'):
            selected = picks.pop(r[0])
            if r[14] != '校正栏目' and int(r[13]) <= 9:
                yield r, selected
        if picks:
            raise AssertionError('Unmatched source rows')


class GradeIndex(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = read(HERE / 'state.json')
        cls.sources = read(HERE / 'sources.json')
        recent = read(HERE / 'changes.json')
        previous = read(LAST.parent / 'changes.json')
        edits = {(x['topic'], x['index']): x for x in [*previous.values(), *recent]}
        if (len(previous), len(recent), len(edits)) != (14, 62, 76):
            raise AssertionError('Overlapping or missing corrections')
        cls.topics, cls.bank, cls.entries, cls.before = {}, {}, {}, {}
        cls.empty = Counter()
        cls.edges, cls.ordinary = defaultdict(set), defaultdict(set)
        paths = [CONTENT / 'curriculum.json', *(CONTENT / 'subjects').glob('*.json')]
        for path in sorted(paths, key=lambda f: -f.stat().st_size):
            data = read(path)
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if edge['reason'].strip():
                    cls.edges[a].add(b)
                    cls.edges[b].add(a)
            for q in data['questions']:
                key, transfer = q['topic'], bool(q.get('transfer'))
                if q.get('preview'):
                    continue
                if not q.get('textbook_only'):
                    cls.ordinary[key].add(transfer)
                if key.startswith(('math.', 'english.')):
                    cls.bank[q['id']] = dict(topic=key, transfer=transfer)
            for t in data['topics']:
                key, main, subject = t['id'], t['grade'], t['subject']
                cls.topics[key] = (subject, t['title'], main)
                if subject not in SUBJECTS or main > 9:
                    continue
                for index, p in enumerate(before_r735(key, t['editions'])):
                    p = before_r730(key, index, p)
                    ids = p.get('diagnostic_questions', [])
                    edit = edits.pop((key, index), None)
                    if edit and any(p[k] != v for k, v in edit['after'].items()):
                        raise AssertionError((key, index, edit['after']))
                    year = p.get('grade', main)
                    lo, hi = p.get('grade_range', [year, year])
                    for grade in range(max(1, lo), min(hi, 9) + 1):
                        sig = position(grade, key, p, ids)
                        if not ids:
                            cls.empty[sig] += 1
                            continue
                        if sig in cls.entries:
                            raise AssertionError(('Ambiguous position', key, index))
                        band = p.get('band', '小学' if grade <= 6 else '初中')
                        cls.entries[sig] = (index, band, 'page' if has_page(p) else 'section')
                        if edit:
                            cls.before[sig] = dict(p, **edit['before'])
            del data
        if edits or len(cls.before) != 76:
            raise AssertionError('Not all 76 historical corrections were resolved')
        cls.direct = standard_rows(cls.bank, cls.topics)
        cls.curriculum = curriculum_entries()

    def test_archives_and_reference_totals(self):
        for path in (PACK, LAST, ORIGIN):
            state = read(path.parent / 'state.json')
            stamp = state['archives'][path.name] if path == ORIGIN else state['sha256']
            self.assertEqual(digest(path), stamp)
        self.assertEqual(len(self.entries), 61373)
        self.assertEqual(sum(self.empty.values()), 2124)
        self.assertEqual(len(self.sources), 195)
        self.assertEqual(self.state['aliases'], ALIASES)

    def check_pair_and_route(self, row, subject, grade, ids):
        code, key = row['id'], row['topic']
        self.assertEqual(self.topics[key], (subject, row['title'], row['main']), code)
        self.assertTrue(row['basic'] and row['transfer'] and row['note'].strip(), code)
        self.assertEqual(len(ids), len(set(ids)), code)
        for mode, field in enumerate(('basic', 'transfer')):
            for q in row[field]:
                item = self.bank[q]
                self.assertEqual((item['topic'], item['transfer']), (key, bool(mode)), (code, q))
        shared = set.intersection(*(self.direct[q] for q in ids))
        if row['status'] == '同条登记':
            self.assertIn(row['section'], {name for _, name in shared}, code)
        else:
            self.assertFalse(shared, code)
            self.assertEqual(row['status'], '课堂观察' if grade <= 2 else '备课参考')
        self.assertEqual(row['standardUrl'], self.curriculum[subject, row['section']][2], code)
        steps = [row['cross']] if not row['via'] else [row['via'], row['cross']]
        for path in ([row['same']], steps):
            current = key
            for peer, title, main in path:
                other, name, year = self.topics[peer]
                self.assertNotEqual(peer, key, code)
                self.assertIn(peer, self.edges[current], code)
                self.assertEqual((title, main), (name, year), code)
                self.assertTrue(1 <= main <= grade, code)
                self.assertEqual(other != subject, peer == row['cross'][0], code)
                self.assertEqual(self.ordinary[peer], {False, True}, code)
                current = peer

    def check_aliases(self, row, grade, prior, requested, empty, counts):
        for values in row.get('alternatives', []):
            code, action, unit, chapter, location, reference = values
            origin, picked = requested.pop(code)
            subject, title, main = self.topics[row['topic']]
            self.assertEqual(origin[1:7], [subject, str(grade), row['edition'], row['volume'], unit, chapter], code)
            self.assertEqual(origin[8:10], [location, reference], code)
            self.assertEqual(origin[11:], [row['topic'], title, str(main), action], code)
            label = dict(name=row['edition'], volume=row['volume'], unit=unit, chapter=chapter,
                         location=location, reference=reference)
            empty[position(grade, row['topic'], label, [])] -= 1
            self.assertEqual(picked[1:5], [prior[field] for field in ('unit', 'chapter', 'location')]
                             + [prior.get('reference', '')], code)
            ids = prior.get('diagnostic_questions', row['basic'] + row['transfer'])
            self.assertEqual(picked[5].split('、'), [q for q in ids if not self.bank[q]['transfer']], code)
            self.assertEqual(picked[6].split('、'), [q for q in ids if self.bank[q]['transfer']], code)
            counts[action] += 1

    def test_all_eighteen_selectors(self):
        remaining, empty = set(self.entries), self.empty.copy()
        requested = {r[0]: (r, chosen) for r, chosen in original_routes()}
        self.assertEqual(len(requested), 2124)
        modes, status, aliases = Counter(), Counter(), Counter()
        topics, questions, appended = set(), set(), set()
        legacy = 0
        with ZipFile(PACK) as current, ZipFile(LAST) as previous:
            landing = current.read('index.html').decode()
            for subject, (slug, prefix) in SUBJECTS.items():
                for grade in range(1, 10):
                    filename = f'{slug}-{grade}.html'
                    old = baseline(previous, filename)
                    data = payload(current, filename)
                    self.assertEqual((data['subject'], data['grade']), (subject, grade))
                    self.assertIn(f'href="{filename}"', landing)
                    self.assertGreaterEqual(len(data['rows']), len(old))
                    legacy += len(old)
                    for n, row in enumerate(data['rows'], 1):
                        code, key = row['id'], row['topic']
                        self.assertEqual(code, f'{prefix}{grade}-{n:04d}')
                        ids = row['basic'] + row['transfer']
                        sig = position(grade, key, row, ids)
                        self.assertTrue(sig in remaining, code)
                        remaining.remove(sig)
                        index, band, mode = self.entries[sig]
                        self.assertEqual((row['band'], row['mode']), (band, mode), code)
                        self.assertEqual(has_page(row), mode == 'page', code)
                        self.check_pair_and_route(row, subject, grade, ids)
                        self.check_aliases(row, grade, self.before.get(sig, row), requested, empty, aliases)
                        if n <= len(old):
                            prior, headings = old[n - 1]
                            retained = {k: v for k, v in row.items() if k not in ('mode', 'alternatives')}
                            self.assertEqual(row_digest(retained), prior, code)
                            self.assertEqual(mode, 'page', code)
                            for group, unit, chapter in headings:
                                self.assertIn((group, unit, chapter), [(a[0], a[2], a[3])
                                                                       for a in row['alternatives']], code)
                        else:
                            source = self.sources[code]
                            self.assertEqual((source['topic'], source['index'], source['grade']), (key, index, grade))
                            self.assertEqual((row['kind'], row['scope']), (source['kind'], source['scope']))
                            self.assertEqual(row['printed'], page_numbers(row)[0] if mode == 'page' else '', code)
                            self.assertTrue(row['lesson'].strip() and row['focus'].strip(), code)
                            appended.add(code)
                        modes[mode] += 1
                        status[row['status']] += 1
                        topics.add(key)
                        questions.update(ids)
                    del old, data
        self.assertFalse(remaining)
        self.assertFalse(requested)
        self.assertFalse({k: n for k, n in empty.items() if n})
        self.assertEqual(legacy, 61178)
        self.assertEqual(appended, self.sources.keys())
        self.assertEqual(aliases, ALIASES)
        self.assertEqual(modes, {'page': 61240, 'section': 133})
        self.assertEqual(status, {'同条登记': 61233, '备课参考': 58, '课堂观察': 82})
        self.assertEqual((len(topics), len(questions)), (9555, 62026))
        self.assertEqual((modes, status, legacy + len(appended)),
                         (self.state['modes'], self.state['standards'], self.state['records']))

    def test_teacher_student_and_grade_identifiers(self):
        activities = {}
        for name in ('primary', 'fltrp', 'sample'):
            for lesson in read(HERE / (name + '.json')):
                for code in lesson['groups']:
                    self.assertNotIn(code, activities)
                    activities[code] = lesson
        self.assertEqual(activities.keys(), self.sources.keys())
        with ZipFile(PACK) as current, ZipFile(LAST) as old:
            teacher = payload(current, 'teacher/备课.html')['rows']
            student = payload(current, 'student/练习.html')
            for name, cards in (('teacher/备课.html', teacher), ('student/练习.html', student['rows'])):
                previous = payload(old, name)
                self.assertEqual(len(previous['rows']), 140)
                self.assertEqual(len(cards), 335)
                for a, b in zip(cards[:140], previous['rows'], strict=True):
                    self.assertEqual(a, b, a['id'])
                for key, item in previous.get('questions', {}).items():
                    self.assertEqual(student['questions'][key], item, key)
            exercises, bank = set(), {}
            cards = {t['id']: t for t in teacher[140:]}
            self.assertEqual(cards.keys(), self.sources.keys())
            new = {s['id']: s for s in student['rows'][140:]}
            self.assertEqual(new.keys(), cards.keys())
            for name, prefix in SUBJECTS.values():
                for year in range(1, 10):
                    if not any(code.startswith(f'{prefix}{year}-') for code in cards):
                        continue
                    data = payload(current, f'{name}-{year}.html')
                    for row in data['rows']:
                        code = row['id']
                        if code not in self.sources:
                            continue
                        card = cards.pop(code)
                        task, lesson = new.pop(code), activities.pop(code)
                        self.assertEqual((card['grade'], card['subject']), (year, data['subject']))
                        for k in ('topic', 'main', 'title', 'edition', 'volume', 'unit', 'chapter', 'printed',
                                  'location', 'reference', 'lesson', 'kind', 'section', 'mode', 'standardUrl'):
                            self.assertEqual(card[k], row[k], (code, k))
                        self.assertEqual(card['extra'], row['checks'])
                        self.assertEqual((row['lesson'], row['focus']), (lesson['title'], lesson['focus']))
                        for k in ('same', 'cross'):
                            self.assertEqual(card[k][:3], row[k])
                        for k in task.keys() - {'questions', 'bank'}:
                            self.assertEqual(task[k], card[k], (code, k))
                        self.assertEqual(task['bank'], [q['id'] for q in card['bank']])
                        self.assertEqual([q['bankId'] for q in card['bank']], row['basic'] + row['transfer'])
                        for q in card['bank']:
                            self.assertEqual(bank.setdefault(q['id'], q['bankId']), q['bankId'])
                            self.assertEqual(student['questions'][q['id']]['prompt'], q['prompt'])
                        self.assertEqual(task['questions'], [q['id'] for q in card['questions']])
                        for field, mode, suffix, q in zip(('basic', 'transfer'), ('基础', '迁移'),
                                                           ('A', 'B'), card['questions'], strict=True):
                            self.assertEqual(q['id'], 'N' + lesson['groups'][0] + suffix)
                            self.assertEqual((q['mode'], q['type'], q['bankId']), (mode, '课堂任务', ''))
                            self.assertEqual([q['prompt'], q['answer'], q['feedback']], lesson[field])
                            self.assertEqual(student['questions'][q['id']]['prompt'], q['prompt'])
                            exercises.add(q['id'])
                    del data
            self.assertFalse(cards or new or activities)
            self.assertEqual((len(exercises), len(bank), len(set(bank.values()))), (288, 324, 324))
            self.assertEqual((self.state['cards'], self.state['reviewed'], self.state['new_tasks']), (335, 195, 288))


if __name__ == '__main__':
    unittest.main()
