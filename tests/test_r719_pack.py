"""R719 handoff, worksheets, diagrams and offline practice cards."""
from collections import Counter
from hashlib import sha256
from html import escape
import re
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import figure_svg, question_rows, safe
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff/R719'
PACK = RECORD / 'Knowhow-R719-handoff.zip'
FULL = RECORD / 'Knowhow-R719-grades-1-9.zip'
VERIFY = runpy.run_path(str(RECORD / 'verify.py'))


class TeachingPack(unittest.TestCase):
    def test_archives_and_relative_links(self):
        VERIFY['verify'](PACK, FULL, RECORD.parent / 'R718/Knowhow-R718-grades-1-9.zip')
        archives = read(RECORD / 'state.json')['archives']
        self.assertEqual(set(archives), {FULL.name, 'Knowhow-R719-grade-routes.zip',
                                         'Knowhow-R719-senior-routes.zip'})
        for name, digest in archives.items():
            self.assertEqual(sha256((RECORD / name).read_bytes()).hexdigest(), digest)
        with ZipFile(PACK) as z:
            for name in VERIFY['INFO'] | {'state.json'}:
                self.assertEqual(z.read(name), (RECORD / name).read_bytes())
                if name.endswith('.md'):
                    for href in re.findall(r'\]\(([^)]+)\)', z.read(name).decode()):
                        if not href.startswith('https://'):
                            self.assertIn(href, z.namelist())

    def test_printable_cards_and_keys_match_bank(self):
        with ZipFile(PACK) as z:
            tasks, answers, guide = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS']]
            html = z.read(VERIFY['PRINT']).decode()
            diagrams = {n: z.read(n) for n in z.namelist() if n.endswith('.svg')}
        qids, topics = {a[1] for a in answers}, {a[2] for a in answers}
        bank, titles = {}, {}
        for name in ['math', 'english-primary', 'english-junior-grade7', 'english-junior-grade8',
                     'english-senior']:
            data = read(f'subjects/{name}.json')
            bank.update((q['id'], q) for q in data['questions'] if q['id'] in qids)
            titles.update((t['id'], t) for t in data['topics'] if t['id'] in topics)
        self.assertEqual(bank.keys(), qids)
        self.assertEqual(titles.keys(), topics)
        self.assertEqual(Counter(t[6] for t in tasks), {'单选': 171, '数值': 3})
        self.assertNotRegex(html, r'(?:src|href)="https?://')
        for student, key in zip(tasks, answers, strict=True):
            number, qid, topic = key[:3]
            self.assertRegex(number, r'^[KM]\d{2}-[12]$')
            q, t = bank[qid], titles[topic]
            self.assertEqual(q['topic'], topic)
            self.assertFalse(q.get('audio') or q.get('preview'))
            image = f'配图/{number}.svg' if q.get('figure') else ''
            task, answer = question_rows(q, t['grade'], t['title'], image, '')
            self.assertEqual(student[5:15], [task[4], task[3], *map(safe, task[6:14])])
            self.assertEqual(key, [number, *(str(safe(v)) for v in answer)])
            card = html.split(f'<section id="{number}">')[1].split('</section>')[0]
            self.assertIn(escape(q['prompt']), card)
            self.assertEqual(re.findall(r'<li>(.*?)</li>', card), list(map(escape, q.get('options', []))))
            if image:
                self.assertEqual(diagrams['student/' + image], figure_svg(q['figure']))
                self.assertIn(diagrams['student/' + image].decode(), card)
        for row in guide:
            book = escape(' · '.join(row[2:4] + [row[5]]))
            self.assertIn(f'<option>{book}</option>', html)
            self.assertIn(f'<article id="{row[0]}" data-book="{book}">', html)


if __name__ == '__main__':
    unittest.main()
