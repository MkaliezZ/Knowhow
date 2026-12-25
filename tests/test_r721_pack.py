"""R721 handoff, worksheets, figures and offline practice cards."""
from collections import Counter
from hashlib import sha256
from html import escape
import re
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import figure_svg, question_rows, safe
from export_grade_practice import volume_page
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff/R721'
PACK = RECORD / 'Knowhow-R721-handoff.zip'
FULL = RECORD / 'Knowhow-R721-grades-1-9.zip'
VERIFY = runpy.run_path(str(RECORD / 'verify.py'))


class TeachingPack(unittest.TestCase):
    def test_archives_and_relative_links(self):
        VERIFY['verify'](PACK, FULL, RECORD.parent / 'R720/Knowhow-R720-grades-1-9.zip')
        archives = read(RECORD / 'state.json')['archives']
        self.assertEqual(set(archives), {FULL.name, 'Knowhow-R721-grade-routes.zip',
                                         'Knowhow-R721-senior-routes.zip'})
        for name, digest in archives.items():
            self.assertEqual(sha256((RECORD / name).read_bytes()).hexdigest(), digest)
        with ZipFile(PACK) as z:
            for name in VERIFY['INFO'] | {'state.json'}:
                self.assertEqual(z.read(name), (RECORD / name).read_bytes())
                if name.endswith('.md'):
                    for href in re.findall(r'\]\(([^)]+)\)', z.read(name).decode()):
                        if not href.startswith('https://'):
                            self.assertIn(href, z.namelist())

    def test_only_equivalent_page_aliases_are_accepted(self):
        pages = read(RECORD / 'three.json')
        # Later volumes can add their own aliases. Scope this snapshot to its recorded pairs.
        pairs = {tuple(p['diagnostic_questions']) for p in pages + read(RECORD / 'math-review.json')}
        items = [r for r in read('practice/volume-pairs.json')
                 if r.get('aliases') and tuple(r['diagnostic_questions']) in pairs]
        self.assertEqual(Counter(r['subject'] for r in items), {'英语': 10, '数学': 1})
        for p in pages:
            item, = [r for r in items if r['diagnostic_questions'] == p['diagnostic_questions']]
            primary, alternate = p['current'], p['aliases'][0]['current']
            topic = dict(subject=item['subject'], grade=p['grade'], editions=[alternate, primary])
            pair = item['diagnostic_questions']
            bank = {qid: dict(topic=item['topic'], transfer=bool(i)) for i, qid in enumerate(pair)}
            evidence = {qid: {(0, item['section'])} for qid in pair}
            self.assertEqual(volume_page(item, topic, bank, evidence), primary)
            for key, value in [('chapter', '另一个栏目'), ('unit', '另一个单元'), ('reader', 'another book'),
                               ('location', '印刷第999页'), ('reference', alternate['reference'][:-4] + '9.jpg')]:
                with self.subTest(topic=p['topic'], changed=key), self.assertRaises(ValueError):
                    wrong = dict(topic, editions=[dict(alternate, **{key: value}), primary])
                    volume_page(item, wrong, bank, evidence)

    def test_links_and_grade_boundaries(self):
        with ZipFile(PACK) as z:
            guide, review = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS'][2:4]]
        self.assertEqual(Counter(row[16] for row in review if row[16]),
                         {'K01': 2, 'K02': 2, 'K03': 1, 'K04': 1})
        self.assertEqual(len({row[0] for row in review}), 134)
        wanted = {row[i] for row in guide for i in (9, 18, 21, 24) if row[i]}
        topics, reasons = {}, {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in wanted and b in wanted:
                    reasons[frozenset((a, b))] = edge['reason']
        for row in guide:
            via = row[24]
            if via:
                self.assertEqual(topics[via]['subject'], row[2])
                self.assertEqual(row[25], reasons[frozenset((row[9], via))])
            for col in (18, 21):
                start = via if col == 21 and via else row[9]
                peer, title, reason = row[col:col + 3]
                subject = topics[peer]['subject']
                self.assertEqual(subject == row[2], col == 18)
                self.assertEqual(title, topics[peer]['title'])
                self.assertEqual(reason, reasons[frozenset((start, peer))])
                grade = topics[peer]['grade']
                self.assertEqual(grade, int(row[27 if col == 18 else 29]))
                if grade > int(row[1]) or (start == via and topics[via]['grade'] > int(row[1])):
                    self.assertEqual(row[30 if col == 18 else 31], '教师参考')
                if col == 21:
                    self.assertEqual(row[28], subject)

    def test_printable_cards_and_keys_match_bank(self):
        with ZipFile(PACK) as z:
            tasks, answers, guide = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS'][:3]]
            html = z.read(VERIFY['PRINT']).decode()
            figures = {n: z.read(n) for n in z.namelist() if n.endswith('.svg')}
        qids, topics = {a[1] for a in answers}, {a[2] for a in answers}
        bank, titles = {}, {}
        for name in ['curriculum', 'subjects/math', 'subjects/english-primary',
                     'subjects/english-junior-grade7', 'subjects/english-junior-grade8',
                     'subjects/english-junior-grade9', 'subjects/english-senior']:
            data = read(name + '.json')
            bank.update((q['id'], q) for q in data['questions'] if q['id'] in qids)
            titles.update((t['id'], t) for t in data['topics'] if t['id'] in topics)
        self.assertEqual(bank.keys(), qids)
        self.assertEqual(titles.keys(), topics)
        self.assertEqual(Counter(t[6] for t in tasks), {'单选': 353, '数值': 37})
        self.assertNotRegex(html, r'(?:src|href)="https?://')
        for student, key in zip(tasks, answers, strict=True):
            number, qid, topic = key[:3]
            self.assertRegex(number, r'^(?:[KE]\d{2}|M\d{3})-[12]$')
            q, t = bank[qid], titles[topic]
            self.assertEqual(q['topic'], topic)
            self.assertFalse(q.get('audio') or q.get('preview'))
            diagram = f'配图/{number}.svg' if q.get('figure') else ''
            task, answer = question_rows(q, t['grade'], t['title'], diagram, '')
            self.assertEqual(student[5:15], [task[4], task[3], *map(safe, task[6:14])])
            self.assertEqual(key, [number, *(str(safe(v)) for v in answer)])
            card = html.split(f'<section id="{number}">')[1].split('</section>')[0]
            self.assertIn(escape(q['prompt']), card)
            self.assertEqual(re.findall(r'<li>(.*?)</li>', card), list(map(escape, q.get('options', []))))
            if diagram:
                self.assertEqual(figures['student/' + diagram], figure_svg(q['figure']))
                self.assertIn(figures['student/' + diagram].decode(), card)
            else:
                self.assertNotIn('<svg', card)
        self.assertEqual(len(figures), 3)
        for row in guide:
            book = escape(' · '.join(row[2:4] + [row[5]]))
            self.assertIn(f'<option>{book}</option>', html)
            self.assertIn(f'<article id="{row[0]}" data-book="{book}">', html)


if __name__ == '__main__':
    unittest.main()
