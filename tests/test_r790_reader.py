"""Verify the R790 offline pages against the editions, question bank and delivery tables."""
import csv
import io
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R790'
BUILD = run_path(str(HERE / 'build.py'))
CODES = ['V020', 'V048', 'V157', 'V158', *(f'V{n}{s}' for n in range(173, 178) for s in ('', 'B'))]


def table(raw):
    return list(csv.DictReader(io.StringIO(raw.decode('utf-8-sig'))))


def payload(raw):
    return json.loads(raw.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0])


class Workbook(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R790-handoff.zip') as archive:
            cls.files = {k: archive.read(k) for k in archive.namelist()}
            if len(cls.files) != len(archive.namelist()):
                raise ValueError('Duplicate entries')
        cls.rows = json.loads((HERE / 'pages.json').read_bytes())
        cls.teacher = payload(cls.files['teacher.html'])
        cls.student = payload(cls.files['index.html'])

    def test_rebuild_and_standalone_distribution(self):
        expected = {'index.html', 'teacher.html', 'reader.js', 'reader.css', 'teacher/answers.csv'}
        for name in ('review.csv', 'readings.csv', 'standards.csv'):
            expected.add(name)
            self.assertEqual(self.files[name], (HERE / name).read_bytes())
        for path in [HERE.parent / 'R789/remaining.csv', *HERE.glob('*.json')]:
            expected.add('teacher/' + path.name)
            self.assertEqual(self.files['teacher/' + path.name], path.read_bytes())
        self.assertEqual(self.files.keys(), expected)
        rebuilt = BUILD['documents']()
        self.assertEqual(rebuilt.keys(), expected)
        for name, body in rebuilt.items():
            self.assertTrue(self.files[name] == body, name)
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'https?://|teacher[./]|<details|"(?:correct|feedback|hint|reference|reason|standards)"')
        for name in ('index.html', 'teacher.html'):
            self.assertIn(b'href="reader.css"', self.files[name])
            self.assertIn(b'src="reader.js"', self.files[name])

    def test_originals_folios_and_standards(self):
        pending = {g['登记号']: g for g in table(self.files['teacher/remaining.csv'])}
        self.assertEqual(len(pending), 142)
        self.assertEqual([r['id'] for r in self.rows], CODES)
        tables = [table(self.files[f]) for f in ('review.csv', 'readings.csv', 'standards.csv')]
        for row, group, index, book, rule in zip(self.rows, self.teacher, *tables, strict=True):
            with self.subTest(code=row['id']):
                self.assertEqual(group['id'], row['id'])
                self.assertEqual(row['original'], row['id'].removesuffix('B'))
                self.assertEqual(book['原登记号'], row['original'])
                self.assertEqual(pending[row['original']]['知识点编号'], row['topic'])
                self.assertEqual(book['计入原登记页'], '否')
                for t in (index, book, rule):
                    self.assertEqual(t['题组'], row['id'])
                for t in (index, rule):
                    self.assertEqual([t['基础题'], t['迁移题']], row['questions'])
                self.assertEqual((book['资料名称'], book['册次'], book['章节']),
                                 (row['name'], row['volume'], row['chapter']))
                self.assertEqual([int(book[k]) for k in ('用书年级', '用书结束年级', '知识点主年级')],
                                 [row['grade'], row['end_grade'], row['topic_grade']])
                self.assertEqual([int(index[k]) for k in ('用书年级', '用书结束年级', '知识点主年级')],
                                 [row['grade'], row['end_grade'], row['topic_grade']])
                if row['id'] == 'V020':
                    expected = ('信息科技', 10, 11, 12)
                    self.assertEqual((row['printed'], row['pdf']), (20, 28))
                elif row['id'] == 'V048':
                    expected = ('地理', 12, 12, 12)
                else:
                    expected = ('科学', 6, 6, 5 if row['original'] in ('V158', 'V176') else 6)
                self.assertEqual((group['subject'], group['grade'], row['end_grade'], group['topic_grade']), expected)
                self.assertEqual(row['reference'], group['reference'])
                self.assertEqual((book['原件'], index['配题原件']), (row['reference'],) * 2)
                self.assertEqual((book['原页线索'], group['readings'][0]['note']), (row['sources'][0]['locator'],) * 2)
                self.assertEqual(group['readings'][0]['reason'], row['reason'])
                self.assertEqual(int(book['印刷页']), row['printed'])
                n = row['leaf']
                if row['format'] == 'image':
                    self.assertEqual((book['PDF 页'], book['国家平台图号']), ('', str(n)))
                    label = f'国家平台第 {n} 图'
                else:
                    self.assertTrue(row['reference'].endswith('#page=' + str(n)))
                    self.assertEqual((book['PDF 页'], book['国家平台图号']), (str(n), ''))
                    label = f'PDF 第 {n} 页'
                self.assertEqual(group['page'], f"印刷第 {row['printed']} 页 · {label}")
                self.assertEqual(index['配题页'], group['page'])
                self.assertEqual(index['两题共同对应条款数'], '1')
                self.assertEqual((rule['课标编号'], rule['课标条款'], rule['课标原件']),
                                 (row['standard'], row['section'], row['standard_reference']))
                self.assertEqual(rule['印刷页'], '、'.join(map(str, row['standard_pages'])))
                self.assertEqual(group['standards'][0]['sources'], row['standard_sources'])

    def test_answer_sheet_and_student_allowlist(self):
        bank = {}
        for subject in {r['subject'] for r in self.rows}:
            path = ROOT / 'content/subjects' / (BUILD['STEMS'][subject] + '.json')
            bank.update((q['id'], q) for q in json.loads(path.read_bytes())['questions'] if '.r790-' in q['id'])
        answers = table(self.files['teacher/answers.csv'])
        self.assertEqual([r['题号'] for r in answers], [q for r in self.rows for q in r['questions']])
        self.assertEqual(len(answers), 2 * len(self.rows))
        self.assertEqual({r['题号'] for r in answers}, bank.keys())
        answers = iter(answers)
        for r, teacher, student in zip(self.rows, self.teacher, self.student, strict=True):
            public = {k: teacher[k] for k in ('id', 'subject', 'volume', 'page', 'grade', 'topic_grade')}
            public.update(title=r['student_title'], chapter=r['subject'] + ' · 基础与迁移', readings=[], questions=[])
            for qid, task, mode in zip(r['questions'], teacher['questions'], ('基础', '迁移'), strict=True):
                q, key = bank[qid], next(answers)
                self.assertEqual((q['topic'], q['transfer']), (r['topic'], mode == '迁移'))
                self.assertEqual((key['题组'], key['题型'], key['答案'], key['解析']),
                                 (r['id'], mode, 'ABCD'[q['correct']], q['feedback']))
                self.assertEqual(task, {k: q[k] for k in ('id', 'type', 'prompt', 'options', 'correct', 'feedback')})
                public['questions'].append({k: q[k] for k in ('type', 'prompt', 'options')})
                for text in (qid, q['feedback'], q.get('hint')):
                    if text:
                        self.assertNotIn(text.encode(), self.files['index.html'])
            self.assertEqual(student, public, r['id'])

    def test_offline_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install Node.js and jsdom to exercise the reader controls')
        scripts = {n: self.files[n].decode() for n in ('index.html', 'teacher.html', 'reader.js')}
        subprocess.run([node, '-e', CONTROLS], cwd=HERE, text=True, timeout=45, check=True,
                       input=json.dumps(scripts, ensure_ascii=False))


CONTROLS = r"""
const {JSDOM, VirtualConsole} = require('jsdom'), assert = require('node:assert/strict');
const files = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
for (const teacher of [false, true]) {
  const file = teacher ? 'teacher.html' : 'index.html', errors = [];
  const w = new JSDOM(files[file], {url: 'file:///handout/'+file, runScripts:'outside-only',
    virtualConsole: new VirtualConsole().on('jsdomError', e => errors.push(String(e)))}).window;
  const get = id => w.document.getElementById(id);
  const all = query => Array.from(w.document.querySelectorAll(query));
  const fire = (el, event) => el.dispatchEvent(new w.Event(event));
  const set = (id, value) => {get(id).value=value; fire(get(id), id==='find'?'input':'change');};
  const rows = JSON.parse(get('data').textContent);
  const expect = list => assert.deepEqual(all('#which option').map(o=>o.value), list.map(g=>g.id));
  const score = () => get('result').textContent.replace(/\s+/g,' ');
  w.eval(files['reader.js']);
  expect(rows);
  assert.equal(!!get('check'), teacher);
  for(const volume of new Set(rows.map(g=>g.volume))) {
    set('book', volume); expect(rows.filter(g=>g.volume===volume));
  }
  get('reset').click();
  for(const subject of new Set(rows.map(g=>g.subject))) {
    set('find',subject); expect(rows.filter(g=>g.subject===subject));
  }
  for(const g of rows) {
    for(const part of g.page.split(' · ')) {
      set('find',part.replace(/[ 第]/g,''));
      expect(rows.filter(other=>other.page.split(' · ').includes(part)));
    }
    if(teacher) {
      const page = g.standards[0].pages[0];
      set('find','课标'+page);
      expect(rows.filter(other=>other.standards[0].pages.includes(page)));
    }
    set('find','#'+g.id.toLowerCase()); expect([g]);
    const peer = /^V17[3-7]B?$/.test(g.id) ? (g.id.endsWith('B') ? g.id.slice(0,-1) : g.id+'B') : '';
    assert.equal(!!get('peer'), !!peer);
    if(peer) {
      get('peer').click(); expect(rows);
      assert.equal(get('which').value,peer);
      get('peer').click(); assert.equal(get('which').value,g.id);
    }
  }
  set('find','不存在的题组'); expect([]);
  assert.ok(!get('empty').hidden && get('print').disabled);
  w.location.hash=rows.at(-1).id; fire(w,'hashchange'); expect(rows);
  assert.equal(get('which').value,rows.at(-1).id);
  let prints=0;
  w.print = ()=>{fire(w,'beforeprint');assert.equal(all('details[open]').length,teacher?2:0);
    fire(w,'afterprint');prints++;};
  for(const g of rows) {
    set('which',g.id); assert.equal(w.location.hash,'#'+g.id);
    if(g.id==='V020') assert.equal(get('grades').textContent,'用书 · 高一至高二　知识点 · 高三');
    assert.equal(get('topic').textContent,g.title);
    assert.ok(get('practice').textContent.includes(g.page));
    assert.equal(all('fieldset').length,2);
    assert.equal(all('input:checked').length,0);
    if(teacher){
      assert.equal(get('student').getAttribute('href'),'index.html#'+g.id);
      assert.equal(all('#practice a')[0].getAttribute('href'),g.reference);
      assert.deepEqual(all('#standards a').map(a=>a.getAttribute('href')),g.standards[0].sources.map(s=>s.url));
      get('check').click(); assert.equal(score(),'答对 0 答错 0 未答 2');
    } else assert.equal(all('details,a,#standards,.verdict').length,0);
    const fields = all('fieldset');
    g.questions.forEach((q,i)=>{
      const opts=Array.from(fields[i].querySelectorAll('.option'));
      assert.deepEqual(opts.map(o=>o.lastChild.textContent),q.options);
      opts[teacher?(q.correct+1)%opts.length:i].click();
    });
    if(teacher){
      get('check').click(); assert.equal(score(),'答对 0 答错 2 未答 0');
      g.questions.forEach((q,i)=>fields[i].querySelectorAll('input')[q.correct].click());
      get('check').click(); assert.equal(score(),'答对 2 答错 0 未答 0');
      all('details')[0].open=false;
    }
    get('print').click(); assert.equal(all('details[open]').length,teacher?1:0);
    if(get('peer')){
      get('peer').click(); assert.equal(all('input:checked').length,0);
      get('peer').click(); assert.equal(all('input:checked').length,2);
    }
    if(rows.length>1) (get('next').disabled?['prev','next']:['next','prev']).forEach(id=>get(id).click());
    assert.equal(get('which').value,g.id); assert.equal(all('input:checked').length,2);
    get('clear').click(); assert.equal(all('input:checked,.verdict,details[open]').length,0);
  }
  assert.deepEqual(errors,[]); assert.equal(prints,rows.length);
  w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
