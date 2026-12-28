"""Check the 31 curriculum self-checks separately from textbook coverage."""
import csv
import hashlib
import json
import os
import re
import runpy
import shutil
import subprocess
import tempfile
import unittest
import xml.etree.ElementTree as ET
from html import escape
from pathlib import Path

from r761_placements import before_r792, before_r792_bank


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R775'
CODES = [f'V{n}' for n in range(147, 178)]
PAGES = [20, 79, 102, 35, 73, 11, 49, 84, 79, 29, 44, 38, 12, 49, 49, 49,
         91, 43, 36, 85, 85, 85, 29, 79, 67, 20, 91, 13, 85, 44, 74]
KEYS = 'ABAABABCABBCABAABCCAACBCBCABCCCBBCBAABCCABBACCAABBAABCABBABCCC'


def load(path):
    return json.loads(path.read_bytes())


def table(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


class ScienceSelfCheck(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        module = runpy.run_path(str(HERE / 'render_science.py'))
        cls.rows, cls.bank = module['selections']()
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.out = Path(tmp.name)
        module['render'](cls.out)

    def test_supplements_stay_separate_from_books(self):
        old = table(HERE.parent / 'R768/grades.csv')
        pending = {r['id']: r for r in load(HERE / 'remaining.json') if r['id'] in CODES}
        self.assertEqual(set(pending), set(CODES))
        self.assertEqual(self.rows, load(HERE / 'science.json'))
        self.assertEqual([r['id'] for r in self.rows], CODES)
        self.assertEqual([r['printed'] for r in self.rows], PAGES)
        self.assertEqual([r['id'] for r in self.rows if r['kind'] == 'linked'], ['V157', 'V158'])
        originals = {r['id']: r for r in load(HERE.parent / 'R747/standards.json')}
        self.assertEqual(len(self.bank), 62)
        previous = {e[k] for e in old for k in ('基础题号', '迁移题号')}
        self.assertEqual(len(previous.intersection(self.bank)), 16)
        catalog = load(ROOT / 'content/subjects/science.json')
        topics = {t['id']: t for t in catalog['topics']}
        questions = before_r792_bank({q['id']: q for q in catalog['questions']})
        clauses = load(ROOT / 'content/standards/science.json')['moe-science-2025']
        for r in self.rows:
            code = r['id']
            with self.subTest(code=code):
                item = pending[code]
                self.assertEqual((item['topic'], item['edition'], item['kind']),
                                 (r['original_topic'], 'Knowhow 义教科学课标补充', 'standard'))
                topic = topics[item['topic']]
                edition, = [e for e in before_r792(topic) if e['name'] == item['edition']]
                self.assertFalse(edition.get('diagnostic_questions'))
                self.assertEqual(edition['volume'], item['volume'])
                original = originals[code]
                self.assertEqual((edition['reference'], r['reference'], r['locator']),
                                 (original['url'], original['url'], original['locator']))
                prior = [e for e in old if e['登记号'] == code]
                self.assertTrue(prior)
                for e in prior:
                    self.assertEqual((e['科学知识点'], int(e['登记年级']), e['课标书影'], e['登记课标SHA256']),
                                     (item['topic'], r['original_grade'], r['reference'], r['sha256']))
                rule, = [c for c in clauses if c['section'] == r['section']]
                self.assertEqual((r['standard'], rule['reference'], rule['printed_pages']),
                                 ('moe-science-2025', r['reference'], [r['printed']]))
                self.assertIn(r['topic'], rule['topics'])
                for i, key in enumerate(r['questions']):
                    self.assertEqual(rule['questions'].count(key), 1)
                    q = questions[key]
                    self.assertEqual(self.bank[key], dict(q, transfer=bool(i)))
                    self.assertEqual((q['topic'], q['type'], bool(q.get('transfer')), bool(q.get('textbook_only'))),
                                     (r['topic'], 'choice', bool(i), code == 'V157'))
                    self.assertEqual(len(set(q['options'])), 3)
                if code in ('V157', 'V158'):
                    self.assertIn(r['link'], catalog['links'])
                    edge = r['link']
                    self.assertEqual((edge['prerequisite'], edge['unlocks'], edge['strength']),
                                     (item['topic'], r['topic'], 'helpful'))
                    self.assertNotEqual(r['topic'], item['topic'])
                    grade, primary, source, page, leaf = ((9, 8, 6, 14, 21) if code == 'V157'
                                                        else (7, 7, 5, 160, 167))
                    self.assertEqual((r['original_grade'], r['grade'], r['topic_grade'], topic['grade']),
                                     (8, grade, primary, source))
                    book = r['book']
                    self.assertEqual((book['grade'], book['printed']), (grade, page))
                    self.assertTrue(book['reference'].endswith(f'/image/{leaf}.jpg'))
                    found, = [b for b in topics[r['topic']]['editions']
                              if b.get('diagnostic_questions') == r['questions']]
                    self.assertEqual(found['reference'], book['reference'])
                    self.assertNotEqual(found['reference'], edition['reference'])
                else:
                    self.assertEqual(r['kind'], 'same')
                    self.assertNotIn('book', r)
                    self.assertNotIn('link', r)
                    self.assertEqual(r['topic'], item['topic'])
                    self.assertEqual({r['original_grade'], r['grade'], r['topic_grade']}, {topic['grade']})
                    self.assertEqual({e['配题课标条款'] for e in prior}, {r['section']})

    def test_19_curriculum_images(self):
        urls = {r['url']: r['sha256'] for r in load(HERE.parent / 'R768/audit.json')
                if r['url'].endswith('.webp')}
        self.assertEqual(len(urls), 19)
        self.assertEqual({r['reference']: r['sha256'] for r in self.rows}, urls)
        self.assertEqual(len({(r['printed'], r['reference']) for r in self.rows}), 19)
        for r in self.rows:
            self.assertEqual(r['sha256'], urls[r['reference']])

    @unittest.skipUnless(os.getenv('R775_EVIDENCE'), 'Set R775_EVIDENCE to the R775 evidence directory')
    def test_local_webp(self):
        folder = Path(os.environ['R775_EVIDENCE']) / 'main'
        for page, expected in {(r['printed'], r['sha256']) for r in self.rows}:
            with self.subTest(page=page):
                img = (folder / f'science{page}.webp').read_bytes()
                self.assertEqual((img[:4], img[8:12]), (b'RIFF', b'WEBP'))
                self.assertEqual(hashlib.sha256(img).hexdigest(), expected)

    def test_teacher_tables(self):
        index = table(self.out / 'science.csv')
        answers = table(self.out / 'teacher/science-answers.csv')
        self.assertEqual([v['登记号'] for v in index], CODES)
        self.assertEqual([a['题号'] for a in answers], [k for r in self.rows for k in r['questions']])
        self.assertEqual(''.join(a['答案'] for a in answers), KEYS)
        for row, item in zip(self.rows, index, strict=True):
            for column, key in [('登记年级', 'original_grade'), ('选题年级', 'grade'), ('课标原页', 'reference'),
                                ('课标书影SHA256', 'sha256'), ('课标印刷页', 'printed'), ('课标条目', 'section'),
                                ('选题说明', 'reason'), ('原知识点编号', 'original_topic'), ('选题知识点编号', 'topic')]:
                self.assertEqual(item[column], str(row[key]))
            self.assertEqual([item['基础题号'], item['迁移题号']], row['questions'])
            self.assertEqual(item['教材原页'], row.get('book', {}).get('reference', ''))
            self.assertEqual(item['教材印刷页'], str(row.get('book', {}).get('printed', '')))
        for i, a in enumerate(answers):
            q, r = self.bank[a['题号']], self.rows[i // 2]
            self.assertEqual((a['登记号'], a['题型'], a['年级'], a['选项内容'], a['解析']),
                             (r['id'], ('基础', '迁移')[i % 2], str(r['grade']), q['options'][q['correct']], q['feedback']))

    def test_shared_figures_private_answers(self):
        student = (self.out / 'student/science.html').read_text(encoding='utf-8')
        teacher = (self.out / 'science.html').read_text(encoding='utf-8')
        self.assertEqual(re.findall('href="([^"]+)"', student), ['index.html'])
        self.assertNotRegex(student, r'<details|<aside|data-key|dataset.key|id="score"|答案|解析|teacher/|https?://')
        self.assertEqual(''.join(re.findall('data-key="([ABC])"', teacher)), KEYS)
        self.assertEqual(teacher.count('<details>'), 62)
        for text in (student, teacher):
            self.assertIn('两次月相观测相隔多日', text)
            self.assertIn('迁移题按题干里的文字资料卡作答', text)
            self.assertIn('href="index.html"', text)
            self.assertEqual(re.findall('<article id="([^"]+)"', text), CODES)
            self.assertEqual(text.count('<fieldset'), 62)
            self.assertEqual(text.count('<svg '), 2)
            for r, card in zip(self.rows, text.split('<article ')[1:], strict=True):
                if text is teacher:
                    self.assertIn(escape(r['reference']), card)
                    self.assertIn(escape(r['section']), card)
                    self.assertIn(escape(r['reason']), card)
                for key, block in zip(r['questions'], card.split('<fieldset')[1:], strict=True):
                    q = self.bank[key]
                    self.assertIn(escape(q['prompt']), block)
                    self.assertEqual(block.count(f'name="{key}"'), 3)
                    for letter, option in zip('ABC', q['options'], strict=True):
                        self.assertIn(f'{letter}. {escape(option)}</span>', block)
                    self.assertIn(escape(q['feedback']), teacher)
                    self.assertNotIn(escape(q['feedback']), student)
                    if q.get('hint'):
                        self.assertNotIn(escape(q['hint']), student)
                    if 'figure' in q:
                        self.assertIn(r['id'], ('V151', 'V170'))
                        fig = q['figure']
                        svg = ET.fromstring(re.search(r'<svg .*?</svg>', block).group())
                        self.assertEqual(svg.attrib['aria-label'], fig['caption'])
                        self.assertEqual(svg.attrib['viewBox'], f"0 0 {fig['width']} {fig['height']}")
                        for m, mark in zip(fig['marks'], svg, strict=True):
                            if m['type'] == 'line':
                                self.assertEqual(mark.tag, 'line')
                                self.assertEqual([int(mark.attrib[k]) for k in ('x1', 'y1', 'x2', 'y2')],
                                                 m['from'] + m['to'])
                            else:
                                self.assertEqual((mark.tag, mark.text), ('text', m['text']))
                                self.assertEqual([int(mark.attrib[k]) for k in ('x', 'y')], m['at'])

    def test_filters_scoring_and_print(self):
        if not shutil.which('node') or subprocess.run(
                ['node', '-e', "require.resolve('jsdom')"], capture_output=True).returncode:
            self.skipTest('Set NODE_PATH to include jsdom for DOM checks')
        subprocess.run(['node', '-e', JS, str(self.out)], check=True, timeout=30)


JS = r"""
const {JSDOM}=require('jsdom'), assert=require('node:assert/strict'), fs=require('node:fs');
for(const role of ['student/','']){
 const html=fs.readFileSync(process.argv[1]+'/'+role+'science.html','utf8');
 const dom=new JSDOM(html,{runScripts:'dangerously',url:'file:///science.html#V158'});
 const w=dom.window,d=w.document,get=id=>d.getElementById(id);
 const set=(id,val)=>{get(id).value=val;get(id).dispatchEvent(new w.Event(id==='query'?'input':'change'))};
 const shown=()=>[...d.querySelectorAll('article:not([hidden])')].map(el=>el.id);
 assert.deepEqual(shown(),['V158']);
 get('reset').click();assert.equal(shown().length,31);
 set('kind','same');assert.equal(shown().length,29);
 set('kind','linked');assert.deepEqual(shown(),['V157','V158']);
 set('original','8');set('grade','9');assert.deepEqual(shown(),['V157']);
 assert.equal(get('count').textContent,'1 组 · 2 题');
 let printed=0;w.print=()=>printed++;get('print').click();assert.equal(printed,1);
 if(!role){
   const fields=[...get('V157').querySelectorAll('fieldset')];
   fields[0].querySelector('input[value='+fields[0].dataset.key+']').click();
   get('score').click();assert.equal(get('result').textContent,'答对 1 题，答错 0 题，未答 1 题');
   fields[1].querySelector('input:not([value='+fields[1].dataset.key+'])').click();
   assert.equal(get('result').textContent,'');
   get('score').click();assert.equal(get('result').textContent,'答对 1 题，答错 1 题，未答 0 题');
   get('V157').querySelector('details').open=true;
   w.dispatchEvent(new w.Event('beforeprint'));assert.equal(d.querySelectorAll('details[open]').length,2);
   w.dispatchEvent(new w.Event('afterprint'));assert.equal(d.querySelectorAll('details[open]').length,1);
 }
 set('grade','7');assert.deepEqual(shown(),['V158']);
 if(!role){get('score').click();assert.equal(get('result').textContent,'答对 0 题，答错 0 题，未答 2 题')}
 set('query','V151');assert.equal(shown().length,0);assert.ok(!get('empty').hidden&&get('print').disabled);
 get('reset').click();set('query',' 月亮 ');assert.deepEqual(shown(),['V151']);
 set('query','v170');assert.deepEqual(shown(),['V170']);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
