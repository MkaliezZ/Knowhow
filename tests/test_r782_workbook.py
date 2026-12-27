"""Exercise the seven portable R782 pairs, marking, print state and source navigation."""
import csv
from html import unescape
import io
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R782'
FOLIOS = {
    'V016': ('', '1'), 'V016-web': ('', ''), 'V016-book': ('8', '8'),
    'V012': ('7', '7'), 'V013': ('', '7'), 'V014': ('', '9'), 'V015': ('6', '6'),
}


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


def cards(html):
    found = dict(re.findall(r'<article id="([^"]+)"[^>]*>(.*?)</article>', html, re.S))
    if len(found) != html.count('<article '):
        raise ValueError('Missing or duplicate card ID')
    return found


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R782-handoff.zip') as z:
            if len(z.namelist()) != len(set(z.namelist())):
                raise ValueError('Duplicate ZIP member')
            cls.files = {name: z.read(name) for name in z.namelist()}
        cls.html = {name: data.decode() for name, data in cls.files.items() if name.endswith('.html')}
        cls.rows = table(cls.files['review.csv'])
        cls.keys = table(cls.files['teacher/answers.csv'])

    def test_build_and_originals(self):
        rebuilt = run_path(str(HERE / 'build.py'))['documents']()
        self.assertEqual(self.files.keys(), rebuilt.keys())
        for name, data in rebuilt.items():
            self.assertTrue(self.files[name] == data, f'ZIP differs from the offline build for {name}')
        for name in ('review.csv', 'remaining.json', 'remaining.csv', 'emulator.html'):
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for name, data in self.files.items():
            if name.startswith('teacher/') and name.endswith('.json'):
                self.assertEqual(data, (HERE / Path(name).name).read_bytes())
        prev = json.loads((HERE.parent / 'R781/remaining.json').read_bytes())
        gaps = json.loads(self.files['remaining.json'])
        self.assertEqual(len(gaps), 144)
        changed = set()
        for old, row, line in zip(prev, gaps, table(self.files['remaining.csv']), strict=True):
            self.assertEqual([line[k] for k in ('登记号', '知识点编号', '待核理由', '原登记链接')],
                             [row[k] for k in ('id', 'topic', 'reason', 'reference')])
            if old == row:
                continue
            changed.add(row['id'])
            self.assertEqual(row, dict(old, reason=row['reason'], sources=row['sources']))
            self.assertEqual(row['sources'][:len(old['sources'])], old['sources'])
            for source in row['sources'][len(old['sources']):]:
                self.assertEqual((source['printed'], source['pdf']), (None, None))
        self.assertLessEqual({'V016', 'V055', 'V205'} | {f'V0{i}' for i in range(20, 30)}, changed)
        self.assertEqual(set(cards(self.html['sources.html'])), changed | set(FOLIOS))

    def test_edition_pairs_and_grade_keys(self):
        bank = json.loads((ROOT / 'content/subjects/information-technology-senior.json').read_bytes())
        topics = {t['id']: t for t in bank['topics']}
        questions = {q['id']: q for q in bank['questions']}
        teacher, student, sources = [cards(self.html[name]) for name in ('teacher.html', 'index.html', 'sources.html')]
        for groups in (teacher, student):
            self.assertEqual(list(groups), list(FOLIOS))
        self.assertEqual([r['题组'] for r in self.rows], list(FOLIOS))
        self.assertEqual(len(self.keys), 14)
        self.assertEqual(len({r['题号'] for r in self.keys}), 14)
        for row in self.rows:
            code = row['题组']
            topic = topics[row['知识点编号']]
            pair = [row['基础题号'], row['迁移题号']]
            self.assertEqual(row['原登记'], code.split('-')[0])
            self.assertEqual((row['印刷页'], row['PDF页']), FOLIOS[code])
            edition, = [e for e in topic['editions'] if e.get('diagnostic_questions') == pair]
            self.assertEqual((edition['reference'], topic['grade'], edition['grade']), (row['原件'], 12, 12))
            self.assertIn(row['原件'], unescape(sources[code]))
            self.assertIn(row['课标原件'], unescape(sources[code]))
            self.assertIn(row['课标条款'], sources[code])
            self.assertIn(f'href="teacher.html#{code}"', sources[code])
            self.assertEqual(re.findall(r'href="sources.html#([^"]+)"', teacher[code]), [code])
            answers = [r for r in self.keys if r['题组'] == code]
            self.assertEqual([r['题号'] for r in answers], pair)
            self.assertEqual(re.findall('data-key="([A-C])"', teacher[code]), [r['答案'] for r in answers])
            for i, ans in enumerate(answers):
                q = questions[ans['题号']]
                self.assertEqual((q['topic'], q['transfer'], ans['类型']), (topic['id'], bool(i), ('基础', '迁移')[i]))
                self.assertEqual((ans['答案'], ans['解析']), ('ABC'[q['correct']], q['feedback']))
                for group in (teacher, student):
                    sets = re.findall(r'<fieldset[^>]*>(.*?)</fieldset>', group[code], re.S)
                    self.assertEqual(len(sets), 2)
                    self.assertIn(q['prompt'], unescape(sets[i]))
                    self.assertEqual([unescape(opt) for opt in re.findall(r'<span>[A-C]\. (.*?)</span>', sets[i])],
                                     q['options'])
                self.assertIn(q['feedback'], unescape(teacher[code]))
                for name in ('index.html', 'emulator.html'):
                    self.assertNotIn(q['feedback'], unescape(self.html[name]))

    def test_internal_links_and_isolation(self):
        for name, html in self.html.items():
            student = name in ('index.html', 'emulator.html')
            if student:
                self.assertNotRegex(html, r'data-key=|<details|答案与解析|teacher[./]|sources\.html|answers\.csv|id="check"')
            for href in re.findall(r'href="([^"]+)"', html):
                if href.startswith('https://'):
                    self.assertFalse(student)
                    continue
                file, _, anchor = href.partition('#')
                file = file or name
                self.assertIn(file, self.files)
                if student:
                    self.assertIn(file, ('reader.css', 'index.html', 'emulator.html'))
                if anchor:
                    self.assertEqual(self.html[file].count(f'id="{anchor}"'), 1)
        self.assertIn('href="index.html#V016"', self.html['emulator.html'])
        for name in ('index.html', 'teacher.html'):
            self.assertIn('href="emulator.html"', self.html[name])

    def test_group_navigation_and_marking(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Install jsdom to replay offline controls')
        data = dict(docs=[self.html[k] for k in ('index.html', 'teacher.html')], groups=list(FOLIOS),
                    keys=[r['答案'] for r in self.keys])
        subprocess.run([node, '-e', DOM], input=json.dumps(data), cwd=ROOT, text=True, check=True, timeout=40)


DOM = r"""
const {JSDOM} = require('jsdom'), assert = require('node:assert/strict');
const {docs, groups, keys} = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
async function replay(html, teacher) {
  const printed = [];
  const {window:w} = new JSDOM(html, {runScripts:'dangerously', url:'file:///pack/'+
      (teacher?'teacher':'index')+'.html#V016-book',beforeParse(w){w.scrollTo=()=>{};}});
  const q=s=>w.document.querySelector(s), active=()=>q('article:not([hidden])');
  const jump=action=>new Promise(resolve=>{w.addEventListener('hashchange',resolve,{once:true}); action();});
  const result=()=>q('#result').textContent.replace(/\s+/g,' ');
  assert.equal(!!q('#check'), teacher);
  assert.equal(active().id,'V016-book');
  assert.deepEqual(Array.from(q('#which').options,o=>o.value),groups);
  await jump(()=>q('#prev').click());
  assert.equal(active().id,'V016-web');
  await jump(()=>active().querySelector('a[href="#V016"]').click());
  w.print=()=>{
    w.dispatchEvent(new w.Event('beforeprint'));
    printed.push(active().querySelectorAll('details[open]').length);
    w.dispatchEvent(new w.Event('afterprint'));
  };
  for (let i=0; i<groups.length; i++) {
    if (i===1) await jump(()=>q('#next').click());
    if (i>1) await jump(()=>{q('#which').value=groups[i];q('#which').dispatchEvent(new w.Event('change',{bubbles:true}));});
    assert.equal(active().id,groups[i]);
    assert.equal(w.document.querySelectorAll('article:not([hidden])').length,1);
    assert.equal(q('#count').textContent,(i+1)+' / 7');
    assert.equal(q('#prev').disabled,i===0);
    assert.equal(q('#next').disabled,i===6);
    const [basic,transfer]=active().querySelectorAll('fieldset');
    const pick=(f,val)=>f.querySelector('input[value="'+val+'"]').click();
    assert.equal(active().querySelector('input:checked'),null);
    pick(basic,keys[2*i]);
    if (teacher) {
      q('#check').click();
      assert.equal(result(),'答对 1 答错 0 未答 1');
      pick(transfer,keys[2*i+1]==='A'?'B':'A');
      assert.equal(result(),'');
      q('#check').click();
      assert.equal(result(),'答对 1 答错 1 未答 0');
      basic.querySelector('details').open=true;
    }
    pick(transfer,keys[2*i+1]);
    if(teacher){q('#check').click();assert.equal(result(),'答对 2 答错 0 未答 0');}
    q('#print').click();
    assert.equal(w.document.querySelectorAll('details[open]').length,teacher?1:0);
    if(teacher)assert.equal(basic.querySelector('details').open,true);
    if(i)q('#clear').click();
    else if(teacher)basic.querySelector('details').open=false;
    if(i)assert.equal(active().querySelector('input:checked,details[open]'),null);
  }
  assert.deepEqual(printed,groups.map(()=>teacher?2:0));
  await jump(()=>{w.location.hash='V016';});
  assert.equal(active().querySelectorAll('input:checked').length,2);
  q('#clear').click();
  assert.equal(w.document.querySelector('input:checked,details[open]'),null);
  w.close();
}
const guard=setTimeout(()=>{throw Error('Missing navigation event');},15000);
Promise.all([replay(docs[0],false),replay(docs[1],true)]).then(()=>clearTimeout(guard));
"""


if __name__ == '__main__':
    unittest.main()
