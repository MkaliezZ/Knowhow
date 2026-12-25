"""R722 handoff, worksheets, diagram and offline practice cards."""
from collections import Counter
from hashlib import sha256
from html import escape
import re
import runpy
import unittest
from zipfile import ZipFile

from export_core_practice import figure_svg, question_rows, safe
from export_grade_practice import page_pair, volume_page
from grade_nine_routes import CONTENT, read


RECORD = CONTENT.parent / 'handoff/R722'
PACK = RECORD / 'Knowhow-R722-handoff.zip'
FULL = RECORD / 'Knowhow-R722-grades-1-9.zip'
VERIFY = runpy.run_path(str(RECORD / 'verify.py'))


class TeachingPack(unittest.TestCase):
    def test_archives_and_relative_links(self):
        VERIFY['verify'](PACK, FULL, RECORD.parent / 'R721/Knowhow-R721-grades-1-9.zip')
        archives = read(RECORD / 'state.json')['archives']
        self.assertEqual(set(archives), {FULL.name, 'Knowhow-R722-grade-routes.zip',
                                         'Knowhow-R722-senior-routes.zip'})
        for name, digest in archives.items():
            self.assertEqual(sha256((RECORD / name).read_bytes()).hexdigest(), digest)
        with ZipFile(PACK) as z:
            for name in VERIFY['INFO'] | {'state.json'}:
                self.assertEqual(z.read(name), (RECORD / name).read_bytes())
                if name.endswith('.md'):
                    for href in re.findall(r'\]\(([^)]+)\)', z.read(name).decode()):
                        if not href.startswith('https://'):
                            self.assertIn(href, z.namelist())

    def test_explicit_chapter_breaks_same_page_tie(self):
        # A second label can use the same questions and PDF as a reviewed selection.
        row = [''] * 13
        qids = ['a', 'b']
        questions = {q: dict(topic='k', transfer=bool(i)) for i, q in enumerate(qids)}
        evidence = {q: {(0, 'standard')} for q in qids}
        original = dict(name='人教版（2011课标）', volume='四年级上册', unit='商的变化规律',
                        chapter='原栏目', location='印刷第 90 页', reference='https://example.org/book.pdf#page=94',
                        grade=4, diagnostic_questions=qids)
        other = dict(original, chapter='别名')
        topic = dict(id='k', grade=4, editions=[other, original])
        reviewed = dict(reference=original['reference'], questions=qids, chapter='原栏目')
        self.assertEqual(page_pair(topic, questions, row, evidence, reviewed=reviewed), (original, qids))
        for change in [dict(reviewed=dict(reviewed, chapter='错页')), dict(excluded={'a'})]:
            with self.assertRaises(ValueError):
                page_pair(topic, questions, row, evidence, **change)

    def test_alias_implicit_stage_and_conflicting_stage(self):
        group = [p for p in read(RECORD / 'english.json') if p['index'] in (36636, 36638, 36639)]
        self.assertEqual(len(group), 3)
        ids = group[0]['diagnostic_questions']
        item, = [v for v in read('practice/volume-pairs.json') if v['diagnostic_questions'] == ids]
        bank = {q: dict(topic=item['topic'], transfer=bool(i)) for i, q in enumerate(ids)}
        evidence = {q: {(0, item['section'])} for q in ids}
        pages = [r['current'] for r in group]
        topic = dict(subject='英语', grade=3, editions=pages)
        result = volume_page(item, topic, bank, evidence)
        self.assertEqual(result['chapter'], item['chapter'])
        for page in pages:
            if 'band' not in page:
                page['band'] = '初中'
        with self.assertRaises(ValueError):
            volume_page(item, topic, bank, evidence)

    def test_printable_cards_and_keys_match_bank(self):
        with ZipFile(PACK) as z:
            tasks, answers, guide = [VERIFY['rows'](z, n) for n in VERIFY['SHEETS'][:3]]
            html = z.read(VERIFY['PRINT']).decode()
            figures = {n: z.read(n) for n in z.namelist() if n.endswith('.svg')}
        qids, topics = {a[1] for a in answers}, {a[2] for a in answers}
        bank, titles = {}, {}
        for name in ['curriculum', 'subjects/math', 'subjects/english-primary']:
            data = read(name + '.json')
            bank.update((q['id'], q) for q in data['questions'] if q['id'] in qids)
            titles.update((t['id'], t) for t in data['topics'] if t['id'] in topics)
        self.assertEqual(bank.keys(), qids)
        self.assertEqual(titles.keys(), topics)
        self.assertEqual(Counter(t[6] for t in tasks), {'单选': 895, '数值': 5})
        self.assertNotRegex(html, r'(?:src|href)="https?://')
        for student, key in zip(tasks, answers, strict=True):
            number, qid, topic = key[:3]
            self.assertRegex(number, r'^(?:E\d{3}|M\d{2})-[12]$')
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
        self.assertEqual(len(figures), 1)
        for row in guide:
            book = escape(' · '.join(row[2:4] + [row[5]]))
            self.assertIn(f'<option>{book}</option>', html)
            self.assertIn(f'<article id="{row[0]}" data-book="{book}">', html)


if __name__ == '__main__':
    unittest.main()
