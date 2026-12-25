"""R720 handoff, worksheets, recordings and offline practice cards."""
from collections import Counter
from hashlib import sha256
from html import escape
import re
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import question_rows, safe
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff/R720'
PACK = RECORD / 'Knowhow-R720-handoff.zip'
FULL = RECORD / 'Knowhow-R720-grades-1-9.zip'
VERIFY = runpy.run_path(str(RECORD / 'verify.py'))


class TeachingPack(unittest.TestCase):
    def test_archives_and_relative_links(self):
        VERIFY['verify'](PACK, FULL, RECORD.parent / 'R719/Knowhow-R719-grades-1-9.zip')
        archives = read(RECORD / 'state.json')['archives']
        self.assertEqual(set(archives), {FULL.name, 'Knowhow-R720-grade-routes.zip',
                                         'Knowhow-R720-senior-routes.zip'})
        for name, digest in archives.items():
            self.assertEqual(sha256((RECORD / name).read_bytes()).hexdigest(), digest)
        with ZipFile(PACK) as z:
            for name in VERIFY['INFO'] | {'state.json'}:
                self.assertEqual(z.read(name), (RECORD / name).read_bytes())
                if name.endswith('.md'):
                    for href in re.findall(r'\]\(([^)]+)\)', z.read(name).decode()):
                        if not href.startswith('https://'):
                            self.assertIn(href, z.namelist())

    def test_recommended_pairs_and_bridges(self):
        with ZipFile(PACK) as z:
            guide, earlier, bridge = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS'][2:]]
        self.assertEqual(len(set(r[0] for r in earlier if r[0])), 23)
        self.assertEqual(sum(bool(r[0]) for r in earlier), 29)
        self.assertEqual(Counter(int(r[1]) for r in guide if r[0][0] == 'K'), {6: 5, 7: 8, 9: 14})
        self.assertEqual(sum(bool(col) for r in guide for col in r[24:26]), 3)
        with ZipFile(RECORD.parent / 'R719/Knowhow-R719-handoff.zip') as z:
            old = VERIFY['rows'](z, 'teacher/教学索引.csv')
        current = {tuple(r[12:14]): r[0] for r in guide}
        previous = {tuple(r[17:19]) for r in old if r[0].startswith('K')}
        for row in bridge:
            pair = tuple(row[12:14])
            if row[14] == 'R719':
                self.assertIn(pair, previous)
                self.assertIn(row[0], ('6', '8'))
            else:
                self.assertEqual(current[pair], row[14])
                self.assertEqual(row[0], '9')

    def test_grade_specific_links_and_teacher_references(self):
        with ZipFile(PACK) as z:
            guide = VERIFY['rows'](z, 'teacher/教学索引.csv')
        wanted = {row[i] for row in guide for i in (9, 18, 21)}
        topics, reasons = {}, {}
        for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
            data = read(path)
            topics.update((t['id'], t) for t in data['topics'] if t['id'] in wanted)
            for edge in data['links']:
                a, b = edge['prerequisite'], edge['unlocks']
                if a in wanted and b in wanted:
                    reasons[frozenset((a, b))] = edge['reason']
        for row in guide:
            teacher_only = row[0] in ('P08', 'P09', 'P13')
            for col in (18, 21):
                peer, title, reason = row[col:col + 3]
                subject = topics[peer]['subject']
                self.assertEqual(subject == row[2], col == 18)
                self.assertEqual(title, topics[peer]['title'])
                self.assertEqual(reason, reasons[frozenset((row[9], peer))])
                grade = topics[peer]['grade']
                self.assertEqual(grade, int(row[27 if col == 18 else 29]))
                self.assertEqual(grade > int(row[1]), teacher_only)
                self.assertEqual(row[30].startswith('仅供教师备课'), teacher_only)
                if col == 21:
                    self.assertEqual(row[28], subject)

    def test_printable_cards_and_keys_match_bank(self):
        with ZipFile(PACK) as z:
            tasks, answers, guide = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS'][:3]]
            html = z.read(VERIFY['PRINT']).decode()
            recordings = {n: z.read(n) for n in z.namelist() if n.endswith('.wav')}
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
        self.assertEqual(Counter(t[6] for t in tasks), {'单选': 99, '短答': 1})
        self.assertNotRegex(html, r'(?:src|href)="https?://')
        for student, key in zip(tasks, answers, strict=True):
            number, qid, topic = key[:3]
            self.assertRegex(number, r'^[KP]\d{2}-[12]$')
            q, t = bank[qid], titles[topic]
            self.assertEqual(q['topic'], topic)
            self.assertFalse(q.get('figure') or q.get('preview'))
            audio = f'录音/{number}.wav' if q.get('audio') else ''
            task, answer = question_rows(q, t['grade'], t['title'], '', audio)
            self.assertEqual(student[5:14], [task[4], task[3], *map(safe, task[6:12]), audio])
            self.assertEqual(key, [number, *(str(safe(v)) for v in answer)])
            card = html.split(f'<section id="{number}">')[1].split('</section>')[0]
            self.assertIn(escape(q['prompt']), card)
            self.assertEqual(re.findall(r'<li>(.*?)</li>', card), list(map(escape, q.get('options', []))))
            if audio:
                self.assertEqual(recordings['student/' + audio], (CONTENT / 'audio' / q['audio']).read_bytes())
                self.assertIn(f'src="{audio}"', card)
                self.assertTrue(number.startswith('P'))
            else:
                self.assertNotIn('<audio', card)
        self.assertEqual(len(recordings), 15)
        for row in guide:
            if row[0].startswith('P'):
                self.assertLess(int(row[1]), int(row[11]))
                self.assertIn('不作为本年级统一达标要求', row[26])
            else:
                self.assertEqual(row[1], row[11])
            book = escape(' · '.join(row[2:4] + [row[5]]))
            self.assertIn(f'<option>{book}</option>', html)
            self.assertIn(f'<article id="{row[0]}" data-book="{book}">', html)


if __name__ == '__main__':
    unittest.main()
