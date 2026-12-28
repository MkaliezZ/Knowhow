"""Trace each R796 senior reading, its two original questions and its junior map."""
from collections import Counter
from html import escape
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from unittest.mock import patch

from test_r791_reader import table

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R796'
BUILD = run_path(str(HERE / 'build.py'))
EXT = BUILD['EXTRA']
V = BUILD['VERIFY']
CODES = [f'V{n:03}' for n in range(35, 62) if n != 55]
MAPS = [42, 384, 436, 1371, 620, 38, 647, 639, 694, 944, 73, 477, 180, 599, 586, 1143,
        574, 354, 936, 1092, 478, 1090, 1383, 1442, 279, 1014]


class GeographyExtension(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.groups, _ = BUILD['collect']()
        cls.docs = EXT['documents'](V, cls.groups, BUILD['BASE'])
        cls.rows = table(cls.docs['extension.csv'])
        cls.html = cls.docs['extension.html'].decode()
        cls.topics, cls.bank = V['catalog']()
        cls.anchors = {x['id']: x for x in V['read'](HERE.parent / 'R788/anchors.json')
                       if x['subject'] == '地理'}

    def test_documents(self):
        self.assertEqual(set(self.docs), {'extension.csv', 'extension.html'})
        for name, raw in self.docs.items():
            self.assertTrue((HERE / name).read_bytes() == raw, name)
        self.assertEqual(self.docs['extension.csv'][:3], b'\xef\xbb\xbf')
        self.assertNotRegex(self.html, r'@@\w+@@|<(?:script|img)\b[^>]*\bsrc=|<link\b')
        self.assertIn('@media print', self.html)
        self.assertIn('break-before:page', self.html)
        self.assertIn('页码归对应的初中教材', self.html)

    def test_senior_anchors_and_book_pairs(self):
        pending = {r['登记号']: r for r in V['table'](HERE.parent / 'R792/remaining.csv') if r['学科'] == '地理'}
        old = {r['题组']: r for r in V['table'](HERE.parent / 'R788/review.csv') if r['学科'] == '地理'}
        self.assertEqual(set(pending), set(CODES))
        self.assertEqual([r['高三网页'] for r in self.rows], CODES)
        self.assertEqual([r['初中题组'] for r in self.rows], [f'G{i:04}' for i in MAPS])
        self.assertEqual(Counter(r['用书年级'] for r in self.rows), {'6': 3, '7': 14, '8': 9})
        early = {g['id']: g for g in self.groups}
        senior_ids, junior_ids, figures = set(), set(), []
        for r in self.rows:
            code = r['高三网页']
            anchor, prev, gap = self.anchors[code], old[code], pending[code]
            topic = self.topics[gap['知识点编号']]
            entry = topic['editions'][anchor['index']]
            self.assertEqual((anchor['topic'], prev['知识点编号'], topic['grade'], anchor['grade']),
                             (topic['id'], topic['id'], 12, 12))
            self.assertEqual((anchor['printed'], anchor['pdf'], anchor['counts_as_original_page']),
                             (None, None, False))
            self.assertEqual((r['高三知识点'], r['原文定位'], r['阅读入口']),
                             (anchor['title'], anchor['locator'], anchor['reader']))
            self.assertEqual(entry['reader'], r['阅读入口'])
            self.assertEqual({r['原登记网页'], anchor['reference'], prev['配题原件'], gap['原登记链接']},
                             {entry['reference']})
            ids = [r['基础题'], r['迁移题']]
            for pair in (entry['diagnostic_questions'], anchor['questions'], [prev['基础题'], prev['迁移题']]):
                self.assertEqual(ids, pair)
            senior_ids.update(ids)
            card = self.html.split(f'<article id="{code}">', 1)[1].split('</article>', 1)[0]
            self.assertIn(escape(r['对读任务']), card)
            for i, qid in enumerate(ids):
                q = self.bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer')), q['type']), (topic['id'], bool(i), 'choice'))
                self.assertIn(escape(q['prompt']), card)
                self.assertIn(escape(q['feedback']), card)
                if q.get('figure'):
                    figures.append(code)
                    self.assertIn(BUILD['BASE']['exercise'](q)['figureHtml'], card)
            group = early[r['初中题组']]
            junior = self.topics[group['topic']]['editions'][group['index']]
            gids = [q['id'] for q in group['questions']]
            self.assertEqual(gids, junior['diagnostic_questions'])
            self.assertEqual((r['另册教材'], r['另册定位'], r['另册原页'], int(r['用书年级'])),
                             (group['volume'], group['page'], junior['reference'], group['grade']))
            self.assertNotEqual(r['另册原页'], r['原登记网页'])
            junior_ids.update(gids)
        self.assertEqual((len(senior_ids), len(junior_ids)), (52, 52))
        self.assertFalse(senior_ids & junior_ids)
        self.assertEqual(figures, ['V052', 'V053'])

    def test_reject_duplicate_book_and_changed_source(self):
        links = EXT['LINKS']
        first = links[0]
        duplicate = [(first[0], links[1][1], first[2]), *links[1:]]
        pairings = EXT['pairings']
        with patch.dict(pairings.__globals__, LINKS=duplicate), self.assertRaises(ValueError):
            list(pairings(V, self.groups))
        anchors = [dict(a, printed=1) if a['id'] == 'V035' else a for a in self.anchors.values()]
        with self.assertRaises(ValueError):
            list(pairings(dict(V, read=lambda path: anchors), self.groups))

    def test_interaction_and_print(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to run the offline geography extension controls')
        questions = {r[k]: self.bank[r[k]] for r in self.rows for k in ('基础题', '迁移题')}
        payload = dict(html=self.html, rows=self.rows, questions=questions)
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(payload, ensure_ascii=False),
                       text=True, check=True, timeout=30)


DOM = r"""
const assert = require('node:assert/strict'), {JSDOM, VirtualConsole} = require('jsdom');
const {html, rows, questions} = JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const errors = [];
const {window:w} = new JSDOM(html,{url:'file:///R796/teacher/extension.html',runScripts:'dangerously',
  virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
const d=w.document, all=(s,p=d)=>Array.from(p.querySelectorAll(s)), href=a=>a.getAttribute('href');
assert.deepEqual(all('header a').map(href),['../teacher.html','extension.csv','reports.md','field.md']);
assert.match(d.getElementById('V042').querySelector('.prompt').textContent,/死亡失踪人数/);
assert.match(d.getElementById('V058').querySelector('p').textContent,/阅读沙丘课存档/);
assert.deepEqual(all('nav a').map(href), rows.map(r=>'#'+r.高三网页));
assert.deepEqual(all('main article').map(a=>a.id), rows.map(r=>r.高三网页));
assert.equal(all('details').length,52);assert.equal(all('details[open]').length,0);
for(const r of rows){
  const card = d.getElementById(r.高三网页);
  assert.equal(card.querySelector('h2').textContent,r.高三知识点);
  assert.ok(card.textContent.includes(r.原文定位));
  assert.equal(card.querySelector('.prompt').textContent,r.对读任务);
  const links = ['#list',...new Set([r.原登记网页,r.阅读入口]),'../teacher.html#'+r.初中题组,r.另册原页];
  assert.deepEqual(all('a',card).map(href),links);
  assert.ok(card.querySelector('.reading').textContent.includes(r.另册定位));
  assert.equal(all('.task',card).length,2);
  all('.task',card).forEach((task,i)=>{
    const label=i?'迁移题':'基础题',q=questions[r[label]];
    assert.equal(task.querySelector('h3').textContent,label);
    assert.equal(task.querySelector('p').textContent,q.prompt);
    assert.equal(Boolean(task.querySelector('svg')),Boolean(q.figure));
    assert.deepEqual(all('ol[type=A] li',task).map(li=>li.textContent),q.options);
    const key=String.fromCharCode(65+q.correct);
    assert.equal(task.querySelector('details b').textContent,key);
    assert.equal(task.querySelector('details p').textContent,key+'　'+q.feedback);
    task.querySelector('summary').click();assert.ok(task.querySelector('details').open);
    task.querySelector('summary').click();assert.ok(!task.querySelector('details').open);
  });
}
const first=d.querySelector('#V052 summary');first.click();
w.dispatchEvent(new w.Event('beforeprint'));assert.equal(all('details[open]').length,52);
w.dispatchEvent(new w.Event('afterprint'));assert.deepEqual(all('details[open]'),[first.parentElement]);
assert.deepEqual(errors,[]);w.close();
"""


if __name__ == '__main__':
    unittest.main()
