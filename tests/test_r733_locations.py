"""Cross-check R733 same-page lessons against the original index and the current graph."""
from collections import Counter, defaultdict
import unittest
from zipfile import ZipFile

from archive_placements import outcomes_before_r743
from export_grade_practice import curriculum_entries, standard_rows
from grade_nine_routes import CONTENT, read
from grade_stage import edition_note
from page_reference import has_page
from test_r729_index import PACK as INDEX, payload, position, rows
from test_r732_locations import embedded, normalize

HERE = CONTENT.parent / 'handoff/R733'
OPENERS = {'M8-0230': (123, 130, 'M0731'), 'M8-0263': (137, 144, 'M0751')}


def same_page_index():
    """Only the old same-page references belong here, even on pages shared by other routes."""
    with ZipFile(INDEX) as z:
        for name in z.namelist():
            if name.startswith(('english-', 'math-')):
                for page in payload(z, name)['rows']:
                    same = [a for a in page.get('alternatives', []) if a[1] == '同页参照']
                    if same:
                        yield page['id'], dict(page, alternatives=same)


class SamePageLessons(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.index = dict(same_page_index())
        cls.changes = read(HERE/'changes.json')
        if cls.changes.keys() != OPENERS.keys():
            raise AssertionError('Only the two unnumbered chapter openers changed')
        for code, (ordinal, image, alias) in OPENERS.items():
            old, change = cls.index[code], cls.changes[code]
            fields = ('chapter', 'location')
            if (change['before'] != {k: old[k] for k in fields}
                    or set(change['after']) != set(fields)
                    or any(change['after'][k] == old[k] for k in fields)
                    or change['topic'] != old['topic']
                    or (change['ordinal'], change['image']) != (ordinal, image)
                    or (old['printed'], old['image']) != (str(ordinal), str(image))
                    or change['alias'] != alias
                    or [a[0] for a in old['alternatives']] != [alias]):
                raise AssertionError(('Unexpected R729 opener or correction', code))
            cls.index[code] = dict(old, **change['after'], printed='', ordinal=str(ordinal))
        targets = {p['topic'] for p in cls.index.values()}
        peers = {p[key][0] for p in cls.index.values() for key in ('same', 'cross', 'via') if p[key]}
        ids = {qid for p in cls.index.values() for key in ('basic', 'transfer') for qid in p[key]}
        cls.topics, cls.bank, cls.edges, cls.prompts = {}, {}, defaultdict(set), set()
        for path in [CONTENT/'curriculum.json', *sorted((CONTENT/'subjects').glob('*.json'))]:
            data = read(path)
            for t in data['topics']:
                if t['id'] in targets or t['id'] in peers:
                    cls.topics[t['id']] = t
            for e in data['links']:
                a, b = e['prerequisite'], e['unlocks']
                if (a in targets or a in peers) and (b in targets or b in peers):
                    cls.edges[frozenset((a, b))].add(e['reason'])
            for q in data['questions']:
                if q['id'] in ids or q['topic'] in peers:
                    cls.bank[q['id']] = q
                if q['topic'] in targets:
                    cls.prompts.add(normalize(q['prompt']))
            del data
        cls.entries = outcomes_before_r743(curriculum_entries())
        cls.registered = standard_rows({i: cls.bank[i] for i in ids},
                                       {k: (cls.topics[k]['subject'],) for k in targets})

    def test_openers_are_bracketed_by_numbered_pages(self):
        sources = read(HERE/'sources.json')
        for code, (ordinal, image, _) in OPENERS.items():
            contents, previous, reference, following = self.changes[code]['evidence']
            self.assertEqual(reference, self.index[code]['reference'])
            self.assertEqual(sources[contents]['role'], '目录')
            self.assertEqual(sources[reference]['ordinal'], ordinal)
            self.assertNotIn('printed', sources[reference])
            root = reference.rsplit('/', 1)[0]
            for url in (contents, previous, reference, following):
                self.assertEqual(url, f"{root}/{sources[url]['image']}.jpg", code)
            for url, step in ((previous, -1), (following, 1)):
                self.assertEqual(sources[url]['image'], image + step)
                self.assertEqual(sources[url]['printed'], ordinal + step)

    def test_index_still_selects_the_registered_questions(self):
        self.assertEqual(len(self.index), 1154)
        self.assertEqual(len({p['topic'] for p in self.index.values()}), 1097)
        sizes, pages, sections, ids = Counter(), defaultdict(set), set(), set()
        for code, p in self.index.items():
            key, grade, section = p['topic'], int(code[1]), p['section']
            t = self.topics[key]
            subject = t['subject']
            self.assertEqual((subject, t['title'], t['grade']), (
                '英语' if code[0] == 'E' else '数学', p['title'], p['main']), code)
            questions = p['basic'] + p['transfer']
            self.assertTrue(p['basic'] and p['transfer'] and len(questions) == len(set(questions)), code)
            target = position(grade, key, p, questions)
            matches = []
            for item in t['editions']:
                year = item.get('grade', t['grade'])
                lo, hi = item.get('grade_range', [year, year])
                assigned = item.get('diagnostic_questions')
                if assigned and lo <= grade <= hi and position(grade, key, item, assigned) == target:
                    matches.append(item)
            self.assertEqual(len(matches), 1, code)
            if code in self.changes:
                change = self.changes[code]
                self.assertIs(matches[0], t['editions'][change['index']], code)
                self.assertNotIn('印刷第', matches[0]['location'])
                self.assertIn(str(change['ordinal']), matches[0]['location'])
            self.assertTrue(has_page(matches[0]), code)
            self.assertEqual(matches[0].get('band', '小学' if grade <= 6 else '初中'), p['band'], code)
            for qid in questions:
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (key, qid in p['transfer']), qid)
                self.assertFalse(q.get('preview'), qid)
                self.assertIn(section, {s for _, s in self.registered[qid]}, (code, qid))
                ids.add(qid)
            sizes[len(questions)] += 1
            sections.add((subject, section))
            pages[subject].add(p['standardUrl'])
        self.assertEqual(sizes, {2: 1147, 3: 1, 4: 4, 5: 1, 49: 1})
        self.assertEqual((len(sections), len(ids)), (263, 2298))
        self.assertEqual({k: len(v) for k, v in pages.items()}, {'数学': 40, '英语': 20})

    def test_word_hints_disambiguate_the_requested_spelling(self):
        # Unconstrained answers like "could" and "web" also fit the original situations.
        for code, word, length in [('E5-1036', 'should', '六'), ('E5-2562', 'internet', '八')]:
            qid, = self.index[code]['transfer']
            source = self.bank[qid]
            self.assertEqual((source['type'], source['accepted']), ('text', [word]))
            self.assertIn(f'以 {word[0]} 开头的{length}字母', source['prompt'])

    def test_workbook_keeps_all_original_routes_and_answers(self):
        with ZipFile(HERE/'Knowhow-R733-handoff.zip') as z:
            data = embedded(z)
        self.assertCountEqual((r['id'] for r in data['rows']), self.index.keys())
        self.assertEqual({r['id'] for r in data['rows'] if not r['printed']}, set(OPENERS))
        aliases, bank = set(), {}
        for r in data['rows']:
            code = r['id']
            p = self.index[code]
            names = [a[0] for a in p['alternatives']]
            self.assertEqual(r['aliases'], names, code)
            self.assertEqual(r['alias'], names[0])
            self.assertEqual(r['origins'], [[a[0], *a[3:]] for a in p['alternatives']], code)
            self.assertEqual(r['printed'], p['printed'], code)
            self.assertEqual(r.get('ordinal', ''), p.get('ordinal', ''), code)
            if code in OPENERS:
                self.assertEqual(r['image'], p['image'])
                self.assertTrue(r['reference'].endswith(f"/image/{p['image']}.jpg"), code)
                self.assertNotIn('印刷第', r['place'])
            self.assertTrue(aliases.isdisjoint(names), code)
            aliases.update(names)
            fields = ('edition', 'volume', 'unit', 'chapter', 'reference', 'location')
            for field in (*fields, 'topic', 'main', 'title', 'section', 'status', 'standardUrl', 'note'):
                self.assertEqual(r[field], p[field], (code, field))
            self.assertEqual(r['grade'], int(code[1]))
            self.assertEqual(r['subject'], self.topics[p['topic']]['subject'])
            self.assertEqual(r['school'], edition_note(r['subject'], r['grade'], r['edition']))
            self.assertEqual(tuple(self.entries[r['subject'], r['section']]),
                             (r['outcome'], r['number'], r['standardUrl']), code)
            ids = p['basic'] + p['transfer']
            self.assertEqual(r['token'], ['page', r['grade'], *(p[f] for f in fields), sorted(ids)], code)
            for n, qid in zip(r['bank'], ids, strict=True):
                q, a = data['questions'][n], data['solutions'][n]
                source = self.bank[qid]
                self.assertEqual(bank.setdefault(qid, n), n)
                self.assertEqual(a['bankId'], qid)
                self.assertIn(r['section'], a['sections'])
                self.assertEqual(q['mode'], '迁移' if source.get('transfer') else '基础')
                self.assertEqual(q['prompt'], source['prompt'], qid)
                self.assertEqual(q['options'], source.get('options', []), qid)
                self.assertEqual(a['feedback'], source['feedback'], qid)
                if source['type'] == 'choice':
                    j = source['correct']
                    expected = chr(ord('A') + j) + ' · ' + source['options'][j]
                elif source['type'] == 'number':
                    expected = f"{source['value']:g} {source.get('unit', '')}".strip()
                else:
                    expected = ' 或 '.join(source['accepted'])
                self.assertEqual(a['answer'], expected, qid)
        self.assertEqual((len(aliases), len(bank)), (1161, 2298))
        self.assertEqual(sum(len(r['aliases']) for r in data['rows'] if r['subject'] == '英语'), 107)

    def test_authored_tasks_and_grade_guidance(self):
        with ZipFile(HERE/'Knowhow-R733-handoff.zip') as z:
            data = embedded(z)
        prompts = set(self.prompts)
        for rev in ('R731', 'R732'):
            with ZipFile(HERE.parent/rev/f'Knowhow-{rev}-handoff.zip') as z:
                prompts.update(normalize(q['prompt']) for q in embedded(z)['questions'].values())
        tasks, ids = {}, set()
        for name in ('english', 'math_a', 'math_b', 'math_c'):
            batch = read(HERE/(name+'.json'))
            self.assertTrue(tasks.keys().isdisjoint(batch), name)
            self.assertTrue(all(k.startswith('E' if name == 'english' else 'M9') for k in batch), name)
            tasks.update(batch)
        self.assertEqual(set(tasks), {k for k in self.index if k.startswith(('E', 'M9'))})
        age = read(HERE/'age.json')
        self.assertEqual(set(age), {k for k, p in self.index.items() if int(k[1]) < p['main']})
        self.assertEqual(len(age), 7)
        self.assertEqual(sum(r['grade'] > r['main'] for r in data['rows']), 59)
        for r in data['rows']:
            k = r['id']
            if k in age:
                self.assertTrue(age[k].strip())
                self.assertIn(age[k], r['advice'])
            if k not in tasks:
                self.assertEqual(r['classroom'], [], k)
                continue
            self.assertEqual(r['focus'], tasks[k]['focus'])
            self.assertEqual(r['classroom'], ['N'+k+'A', 'N'+k+'B'])
            for key, mode, n in zip(('basic', 'transfer'), ('基础', '迁移'), r['classroom'], strict=True):
                q, a = data['questions'][n], data['solutions'][n]
                self.assertEqual((q['mode'], q['type']), (mode, '短答'))
                self.assertNotIn('bankId', a)
                self.assertEqual(tasks[k][key], [q['prompt'], a['answer'], a['feedback']], n)
                self.assertTrue(all(x.strip() for x in (r['focus'], *tasks[k][key])), n)
                if r['subject'] == '英语' and r['grade'] <= 6:
                    # The student reads familiar words. Phonetic transcriptions are teacher guidance.
                    self.assertNotRegex(q['prompt'], r'/[^/\s\d]+/', n)
                prompt = normalize(q['prompt'])
                self.assertNotIn(prompt, prompts, n)
                prompts.add(prompt)
                ids.add(n)
        self.assertEqual(len(ids), 790)
        self.assertEqual(ids, {n for n, a in data['solutions'].items() if 'bankId' not in a})

    def test_related_practice_edges_and_ages(self):
        with ZipFile(HERE/'Knowhow-R733-handoff.zip') as z:
            routes = list(rows(z, '关联'))
            cards = {(r['id'], path['label']): path
                     for r in embedded(z)['rows'] for path in r['paths']}
        expected = {(code, label) for code in self.index for label in ('同科', '跨科')}
        self.assertCountEqual(((r[0], r[1]) for r in routes), expected)
        self.assertEqual(cards.keys(), expected)
        self.assertEqual(sum(bool(r[6]) for r in routes), 511)
        for code, label, subject, grade, peer, title, via, first, second, basic, transfer in routes:
            p = self.index[code]
            home = self.topics[p['topic']]['subject']
            self.assertEqual([peer, title, int(grade)], p['same' if label == '同科' else 'cross'])
            self.assertEqual((subject, title, int(grade)),
                             tuple(self.topics[peer][key] for key in ('subject', 'title', 'grade')))
            self.assertEqual(subject == home, label == '同科')
            self.assertLessEqual(int(grade), int(code[1]))
            self.assertEqual(via, p['via'][0] if label == '跨科' and p['via'] else '')
            card = cards[code, label]
            self.assertEqual((card['key'], card['name'], card['subject'], card['grade']),
                             (peer, title, subject, int(grade)), code)
            self.assertEqual(card['via'], self.topics[via]['title'] if via else '', code)
            self.assertEqual((card['first'], card['second'], card['pair']),
                             (first, second, [basic, transfer]), code)
            self.assertIn(first, self.edges[frozenset((p['topic'], via or peer))])
            if via:
                self.assertEqual(self.topics[via]['subject'], home)
                self.assertLessEqual(self.topics[via]['grade'], int(code[1]))
                self.assertIn(second, self.edges[frozenset((via, peer))])
            else:
                self.assertFalse(second)
            for item, mode in ((basic, False), (transfer, True)):
                q = self.bank[item]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (peer, mode), item)
                self.assertFalse(q.get('preview') or q.get('textbook_only'), item)


if __name__ == '__main__':
    unittest.main()
