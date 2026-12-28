"""Check the published R786 readers, including every question in the local application."""
from collections import Counter
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from r761_placements import before_r792_bank


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R786'


def payload(html):
    script, = re.findall(r'<script id="data" type="application/json">(.*?)</script>', html, re.S)
    return json.loads(script)


class Readers(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R786-handoff.zip') as archive:
            cls.pages = {name: archive.read(name).decode() for name in
                         ('teacher.html', 'index.html', 'reader.css', 'reader.js')}
        cls.teacher = payload(cls.pages['teacher.html'])
        cls.student = payload(cls.pages['index.html'])

    def test_student_projection_and_offline_assets(self):
        css, script = self.pages['reader.css'], self.pages['reader.js']
        self.assertRegex(css, r'@page\s*\{\s*size:\s*A4')
        self.assertIn('@media print', css)
        self.assertNotRegex(css, r'@import|url\(')
        self.assertNotRegex(script, r'fetch\(|XMLHttpRequest|localStorage|sessionStorage')
        for name, role in [('teacher.html', 'teacher'), ('index.html', 'student')]:
            html = self.pages[name]
            self.assertIn(f'<body data-role="{role}">', html)
            self.assertIn('href="reader.css"', html)
            self.assertIn('src="reader.js"', html)
            self.assertNotRegex(html, r'\{\{(ROLE|DATA)\}\}|(?:src|href)="(?:https?:)?//')
        self.assertNotRegex(self.pages['index.html'], r'https?://|teacher\.html|答案与解析|<details|id="check"')
        for g, student in zip(self.teacher, self.student, strict=True):
            public = {k: g[k] for k in ('id', 'subject', 'volume', 'grade', 'topic_grade',
                                         'title', 'chapter', 'page')}
            public['readings'] = [{k: r[k] for k in ('chapter', 'page', 'previous', 'scope')}
                                  for r in g['readings']]
            public['questions'] = [{k: q[k] for k in ('type', 'prompt', 'options', 'unit', 'figureHtml') if k in q}
                                   for q in g['questions']]
            self.assertEqual(student, public, g['id'])

    def test_index_and_question_bank(self):
        self.assertEqual(Counter(g['subject'] for g in self.teacher), {'科学': 483, '历史': 21})
        self.assertEqual(len({g['id'].upper() for g in self.teacher}), len(self.teacher))
        questions = [q for g in self.teacher for q in g['questions']]
        self.assertEqual(len({q['id'] for q in questions}), 964)
        self.assertEqual(Counter(q['type'] for q in questions), {'choice': 1003, 'number': 5})
        self.assertEqual(sum(bool(q.get('figureHtml')) for q in questions), 17)
        for stem, subject in [('science', '科学'), ('history', '历史')]:
            source = json.loads((ROOT / f'content/subjects/{stem}.json').read_bytes())
            topics = {t['id']: t for t in source['topics']}
            bank = {q['id']: q for q in source['questions'] if not q.get('preview')}
            if stem == 'science':
                bank = before_r792_bank(bank)
            for row in self.teacher:
                if row['subject'] != subject:
                    continue
                topic = topics[row['topic']]
                self.assertEqual((topic['grade'], topic['title']), (row['topic_grade'], row['title']))
                self.assertEqual(len(row['questions']), 2)
                ids = [q['id'] for q in row['questions']]
                # Whole-lesson entries can share the same questions and the same first page.
                # The activity itself has a separate, more specific chapter label.
                ed, = [e for e in topic['editions'] if e.get('diagnostic_questions') == ids
                       and all(e[k] == row[k] for k in ('volume', 'reference', 'grade'))
                       and ' · ' in e['chapter']]
                chapter, *parts = ed['chapter'].split(' · ')
                self.assertEqual(row['chapter'], chapter + (' · ' + parts[-1] if stem == 'science' else ''))
                page = re.fullmatch(r'印刷第 (\d+) 页 · (PDF |国家平台)第 (\d+) (页|图)', row['page'])
                self.assertIsNotNone(page, row['id'])
                self.assertRegex(ed['location'], rf'第\s*{page[1]}\s*页')
                image = page[2] == '国家平台'
                self.assertEqual(page[4], '图' if image else '页')
                end = f'/image/{page[3]}.jpg' if image else f'#page={page[3]}'
                self.assertTrue(row['reference'].endswith(end), row['id'])
                for i, q in enumerate(row['questions']):
                    q0 = bank[q['id']]
                    self.assertEqual((q0['topic'], bool(q0.get('transfer'))), (topic['id'], bool(i)))
                    for key in ('type', 'prompt', 'options', 'unit', 'value', 'correct', 'feedback', 'tolerance'):
                        self.assertEqual(q.get(key), q0.get(key), q['id'])
                    self.assertEqual(bool(q.get('figureHtml')), bool(q0.get('figure')))
                    if q.get('figureHtml'):
                        self.assertIn('<svg', q['figureHtml'])
                        self.assertNotRegex(q['figureHtml'], r'<script|href=|onload=|<image')

    def test_science_reading_ranges(self):
        lessons = {r['id']: r for r in json.loads((HERE / 'lessons.json').read_bytes())}
        self.assertEqual(len(lessons), 191)
        found = set()
        for g in self.teacher:
            if g['subject'] != '科学':
                continue
            code = g['id'].rsplit('-', 1)[0]
            lesson = lessons[code]
            found.add(code)
            self.assertEqual(g['grade'], int(lesson['book'][0]))
            folio, leaf = map(int, re.findall(r'\d+', g['page']))
            self.assertIn(folio, range(lesson['printed'], lesson['end'] + 1))
            self.assertEqual(leaf - lesson['pdf'], folio - lesson['printed'])
            spans = []
            for a, b in [('printed', 'end'), ('pdf', 'last_pdf')]:
                lo, hi = lesson[a], lesson[b]
                spans.append(str(lo) if lo == hi else f'{lo}–{hi}')
            expected = f'印刷第 {spans[0]} 页 · PDF 第 {spans[1]} 页'
            reading, = g['readings']
            self.assertEqual((reading['chapter'], reading['page'], reading['scope']),
                             (lesson['chapter'], expected, 'lesson'))
            self.assertEqual(reading['reference'], g['reference'].split('#')[0] + f"#page={lesson['pdf']}")
            if lesson['review']:
                self.assertLess(lesson['end'], lesson['review'])
        self.assertEqual(found, set(lessons))

    def test_controls_and_scoring(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to replay both offline readers')
        content = {k: v for k, v in self.pages.items() if k != 'reader.css'}
        subprocess.run([node, '-e', DOM], input=json.dumps(content, ensure_ascii=False), cwd=HERE,
                       text=True, check=True, timeout=120)


DOM = r"""
const {JSDOM, VirtualConsole} = require('jsdom');
const assert = require('node:assert/strict');
const pages = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
function run(teacher) {
  const filename = teacher ? 'teacher.html' : 'index.html';
  const html = pages[filename], errors = [];
  const list = JSON.parse(html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  const initial = list.at(-1).id;
  const {window:w} = new JSDOM(html, {runScripts:'outside-only', url:'file:///pack/'+filename+'#'+initial,
    virtualConsole:new VirtualConsole().on('jsdomError', err => errors.push(err.message))});
  const by = id => w.document.getElementById(id);
  const text = id => by(id).textContent;
  const all = s => Array.from(w.document.querySelectorAll(s));
  const fire = (target,event) => target.dispatchEvent(new w.Event(event));
  const options = () => Array.from(by('which').options, o => o.value);
  const set = (id,value) => {by(id).value=value;fire(by(id),id==='find'?'input':'change');};
  const score = () => text('result').replace(/\s+/g,' ');
  w.eval(pages['reader.js']);
  assert.equal(text('code'), initial);
  assert.equal(!!by('check'),teacher);
  assert.equal(!!by('standards'),teacher);
  assert.deepEqual(options(),list.map(g=>g.id));
  for (const volume of new Set(list.map(g=>g.volume))) {
    set('book',volume);
    const expected = list.filter(g=>g.volume===volume).map(g=>g.id);
    assert.deepEqual(options(),expected);
    assert.equal(by('prev').disabled,true);
    if (expected.length>1) {
      by('next').click(); assert.equal(text('code'),expected[1]);
      by('prev').click(); assert.equal(text('code'),expected[0]);
    }
  }
  by('reset').click();
  const labels = (g) => [g,...g.readings].map(r => r.page);
  const hasPage = (g,kind,n) => labels(g).some(label => {
    const m = label.replace(/\s+/g,'').match(new RegExp(kind+'第(\\d+)(?:–(\\d+))?页'));
    return m && Number(m[1])<=n && n<=Number(m[2] || m[1]);
  });
  for (const [query,kind,n] of [
    ['印刷第2页','印刷',2],['印刷第 ３ 页','印刷',3],['印刷4','印刷',4],
    ['pdf7','PDF',7],['PDF第 8 页','PDF',8],['ＰＤＦ９','PDF',9]
  ]) {
    set('find',query);
    const expected = list.filter(g=>hasPage(g,kind,n)).map(g=>g.id);
    assert.ok(expected.some(s=>s.startsWith('S1A-01-')),query);
    assert.deepEqual(options(),expected,query);
  }
  set('find','钓鱼');
  const fishing = list.filter(g=>[g,...g.readings].some(e=>[e.title,e.chapter,e.previous].some(t=>t?.includes('钓鱼'))));
  assert.deepEqual(options(),fishing.map(g=>g.id));
  for (const [page,chapter] of [[10,'S5B-03-'],[62,'S5B-16-']]) {
    set('find','印刷第'+page+'页');
    assert.equal(options().some(s=>s.startsWith(chapter)),false);
  }
  set('find','图２９');
  assert.deepEqual(options(),list.filter(g=>labels(g).some(p=>p.includes('国家平台第 29 图'))).map(g=>g.id));
  assert.ok(options().includes('H1-01'));
  set('find','#'+initial.toLowerCase());
  assert.deepEqual(options(),[initial]);
  set('find','第999999页');
  assert.equal(by('empty').hidden,false);
  assert.equal(by('lesson').hidden,true);
  assert.equal(by('questions').children.length,0);
  for (const key of ['print','which','next','prev']) assert.ok(by(key).disabled);
  w.location.hash=initial;
  fire(w,'hashchange');
  assert.equal(text('code'),initial);
  assert.equal(by('find').value,'');
  assert.equal(by('book').value,'');
  let prints=0;
  w.print = () => {
    fire(w,'beforeprint');
    assert.equal(by('questions').children.length,2);
    assert.equal(all('#questions details[open]').length,teacher?2:0);
    prints++;
    fire(w,'afterprint');
  };
  function answer(field,q,right) {
    if (q.type==='choice') {
      const index=teacher ? (q.correct+(right?0:1))%q.options.length : 0;
      field.querySelector('input[value="'+index+'"]').click();
    } else {
      const input=field.querySelector('input');
      input.value=right?String(teacher?q.value:1).replace('-','−'):'NaN';
      fire(input,'input');
    }
  }
  for (const [i,g] of list.entries()) {
    set('which',g.id);
    assert.equal(w.location.hash,'#'+g.id);
    assert.equal(text('code'),g.id);
    assert.equal(text('topic'),g.title);
    assert.equal(text('count'),(i+1)+' / '+list.length+' 组');
    assert.equal(by('prev').disabled,i===0);
    assert.equal(by('next').disabled,i===list.length-1);
    assert.ok(text('practice').includes(g.chapter) && text('practice').includes(g.page));
    const entries = all('#readings .entry');
    assert.equal(entries.length,g.readings.length);
    g.readings.forEach((r,j)=>{
      assert.ok(entries[j].textContent.includes(r.chapter));
      assert.ok(entries[j].textContent.includes(r.page));
      if (teacher && r.note) assert.ok(entries[j].textContent.includes(r.note));
    });
    if (teacher) {
      assert.equal(by('student').getAttribute('href'),'index.html#'+g.id);
      assert.equal(all('#standards .entry').length,g.standards.length);
      assert.deepEqual(all('main a').map(a=>a.getAttribute('href')),
                       [g,...g.readings,...g.standards].flatMap(s=>[s.reference,s.catalog]).filter(Boolean));
    } else assert.equal(all('a,details,.key,.verdict,#check,#standards').length,0);
    const fields = Array.from(by('questions').children);
    assert.equal(fields.length,2);
    fields.forEach((f,j)=>{
      const q=g.questions[j];
      assert.ok(f.querySelector('legend').textContent.endsWith(q.prompt));
      assert.equal(!!f.querySelector('figure svg'),!!q.figureHtml);
      if(q.type==='choice')assert.deepEqual(Array.from(f.querySelectorAll('.option'),o=>o.lastChild.textContent),q.options);
      if(teacher) assert.ok(f.querySelector('details').textContent.includes(q.feedback));
    });
    if(teacher) {
      by('check').click(); assert.equal(score(),'答对 0 答错 0 未答 2');
      fields.forEach((f,j)=>answer(f,g.questions[j],false));
      by('check').click(); assert.equal(score(),'答对 0 答错 2 未答 0');
    }
    fields.forEach((f,j)=>answer(f,g.questions[j],true));
    assert.equal(score(),'');
    if(teacher) {
      by('check').click(); assert.equal(score(),'答对 2 答错 0 未答 0');
      fields[1].querySelector('details').open=false;
    }
    by('print').click();
    assert.equal(all('#questions details[open]').length,teacher?1:0);
    if (i>0) {
      by('clear').click();
      assert.equal(all('input:checked,details[open],.verdict').length,0);
      for(const input of all('.number input')) assert.equal(input.value,'');
    }
    assert.deepEqual(errors,[]);
  }
  assert.equal(prints,list.length);
  set('which',list[0].id);
  assert.equal(all('#questions input:checked,#questions input[type=text]').filter(el=>el.value!=='').length,2);
  by('clear').click();
  w.close();
}
run(false);
run(true);
"""


if __name__ == '__main__':
    unittest.main()
