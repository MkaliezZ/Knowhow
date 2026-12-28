"""Exercise both roles in the packaged R797 offline reader, including shared questions."""
from collections import Counter
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile


HERE = Path(__file__).resolve().parents[1] / 'handoff/R797'
SIDES = ('registered', 'parallel')


def embedded(html):
    block, = re.findall(r'<script\b(?=[^>]*\bid="data")(?=[^>]*\btype="application/json")[^>]*>(.*?)</script>',
                        html, flags=re.S)
    return json.loads(block)


class ReadingPairs(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R797-handoff.zip') as z:
            cls.files = {filename: z.read(filename).decode() for filename in
                         ('teacher.html', 'index.html', 'reader.js', 'reader.css')}
            cls.members = z.namelist()
        cls.teacher = embedded(cls.files['teacher.html'])
        cls.student = embedded(cls.files['index.html'])

    def test_packaged_assets(self):
        self.assertEqual(len(self.members), len(set(self.members)))
        for ref in ('teacher/cloud.md', 'teacher/hazards.md', 'teacher/chronicle.md', 'standards.csv'):
            self.assertIn(ref, self.members)
        for name in ('reader.js', 'reader.css'):
            self.assertTrue(self.files[name] == (HERE / name).read_text(), name)
        for name in ('teacher.html', 'index.html'):
            doc = self.files[name]
            self.assertIn('src="reader.js"', doc)
            self.assertIn('href="reader.css"', doc)
            self.assertNotRegex(doc, r'<(?:img|script|link)\b[^>]+(?:src|href)="(?:https?:)?//')
        self.assertRegex(self.files['reader.css'], r'@media\s+print')
        self.assertNotRegex(self.files['index.html'],
                            r'teacher[./]|"(correct|feedback|note|standards|hint|answer)"\s*:')

    def test_roles_and_repeated_questions(self):
        self.assertIs(self.teacher['teacher'], True)
        self.assertIs(self.student['teacher'], False)
        original = json.loads((HERE / 'proof.json').read_bytes())
        keys = [x['id'] for x in original]
        self.assertEqual(len(keys), 76)
        self.assertEqual(len(set(keys)), len(keys))
        self.assertEqual([r['id'] for r in self.teacher['rows']], keys)
        self.assertEqual(Counter(r['subject'] for r in self.teacher['rows']),
                         {'信息科技': 11, '化学': 4, '历史': 1, '地理': 26, '思想政治': 20, '生物': 13, '科学': 1})
        ids, drawings, pairs = Counter(), Counter(), {}
        for r, s, proof in zip(self.teacher['rows'], self.student['rows'], original, strict=True):
            key = r['id']
            self.assertEqual(r['discussion'], proof['discussion'])
            self.assertTrue(r['discussion'].strip())
            self.assertEqual({k: v for k, v in r.items() if k not in SIDES},
                             {k: v for k, v in s.items() if k not in SIDES})
            for side in SIDES:
                item, public = r[side], s[side]
                self.assertIsInstance(item['standards'], list)
                self.assertIn('note', item)
                qs = item['questions']
                expected = 0 if key == 'V065' and side == 'registered' else 2
                self.assertEqual(len(qs), expected, (key, side))
                pairs[key, side] = [q['id'] for q in qs]
                ids.update(pairs[key, side])
                for q in qs:
                    self.assertEqual(q['type'], 'choice')
                    self.assertIn(q['correct'], range(len(q['options'])))
                    self.assertTrue(q['feedback'].strip())
                    if q.get('figureHtml'):
                        drawings[key] += 1
                        self.assertIn('<svg', q['figureHtml'])
                visible = {k: v for k, v in item.items() if k not in ('standards', 'note', 'questions')}
                visible['questions'] = [{k: v for k, v in q.items() if k not in ('correct', 'feedback')} for q in qs]
                self.assertEqual(public, visible, (key, side))
        self.assertEqual((sum(ids.values()), len(ids)), (302, 288))
        self.assertEqual(drawings, {'V052': 1, 'V053': 2, 'V206': 2})
        self.assertEqual([k for k in keys if pairs[k, 'registered'] == pairs[k, 'parallel']], ['V053'])
        for left, right in [('V038', 'V043'), ('V062', 'V070'), ('V063', 'V072'),
                            ('V067', 'V087'), ('V071', 'V106'), ('V134', 'V143')]:
            self.assertEqual(pairs[left, 'parallel'], pairs[right, 'parallel'])
            self.assertTrue(set(pairs[left, 'registered']).isdisjoint(pairs[right, 'registered']))

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=HERE, capture_output=True).returncode:
            self.skipTest('Install jsdom to test R797 offline controls')
        payload = {k: v for k, v in self.files.items() if k != 'reader.css'}
        subprocess.run([node, '-e', DOM], cwd=HERE, input=json.dumps(payload, ensure_ascii=False),
                       text=True, check=True, timeout=60)


DOM = r"""
const {JSDOM, VirtualConsole}=require('jsdom'), assert=require('node:assert/strict');
const files=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
for(const teacher of [true,false]){
  const errors=[], page=teacher?'teacher.html':'index.html';
  const {window:w}=new JSDOM(files[page],{url:'file:///R797/'+page+'#V053',runScripts:'outside-only',
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))});
  const d=w.document, el=id=>d.getElementById(id), all=(s,p=d)=>[...p.querySelectorAll(s)];
  const change=(id,value)=>{el(id).value=value;el(id).dispatchEvent(new w.Event(id==='search'?'input':'change',{bubbles:true}));};
  const pick=id=>change('picker',id), visible=()=>all('#picker option').map(o=>o.value);
  const fields=()=>all('.question[data-id]'), checked=()=>all('.question input:checked');
  const {rows}=JSON.parse(el('data').textContent), ids=rows.map(r=>r.id);
  let prints=0;
  w.print=()=>{prints++};
  w.eval(files['reader.js']);
  const current=id=>{
    assert.equal(el('picker').value,id);
    assert.equal(w.location.hash,'#'+id);
    assert.equal(el('current').textContent.trim(),id);
  };
  current('V053');
  assert.equal(Boolean(el('checkAll')),teacher);
  assert.equal(Boolean(el('resources')),teacher);
  assert.deepEqual(all('#resources a').map(e=>e.getAttribute('href')),teacher?
    ['teacher/cloud.md','teacher/hazards.md','teacher/chronicle.md','standards.csv']:[]);
  assert.deepEqual(visible(),ids);
  for(const subject of new Set(rows.map(r=>r.subject))){
    change('subject',subject);
    assert.deepEqual(visible(),rows.filter(r=>r.subject===subject).map(r=>r.id));
  }
  change('subject','地理');
  change('search','V065');
  assert.ok(el('lesson').hidden&&!el('empty').hidden&&el('picker').disabled);
  change('subject','');
  assert.deepEqual(visible(),['V065']);
  current('V065');
  assert.ok(el('registered').querySelector('.empty'));
  assert.equal(fields().length,2);
  w.location.hash='V086';w.dispatchEvent(new w.Event('hashchange'));
  current('V086');
  assert.deepEqual(visible(),ids);
  change('search','第五叶背');assert.deepEqual(visible(),['V086']);
  change('search','Ｖ０５３');current('V053');
  change('search','没有这一条登记');el('showAll').click();assert.deepEqual(visible(),ids);
  pick('V016');el('next').click();current(ids[1]);el('prev').click();current('V016');
  pick('V020');
  assert.match(el('registered').querySelector('.group').textContent,/高三/);
  assert.match(el('parallel').querySelector('.group').textContent,/高一至高二/);
  pick('V016');
  let count=0;
  for(const [i,r] of rows.entries()){
    pick(r.id);current(r.id);
    assert.equal(el('counter').textContent.replace(/\s/g,''),(i+1)+'/'+rows.length);
    assert.equal(el('title').textContent,r.title);
    assert.equal(el('discussion').textContent,r.discussion);
    const seen=new Set(),qs=[];
    for(const side of ['registered','parallel']){
      const block=el(side),source=r[side];
      assert.ok(block.querySelector('.book').textContent.includes(source.title));
      assert.ok(block.querySelector('.position').textContent.includes(source.position));
      const anchor=block.querySelector('a.original');
      assert.equal(anchor.getAttribute('href'),source.url);
      assert.equal(block.querySelector('a.supplement')?.getAttribute('href'),source.extra?.url);
      assert.equal(anchor.target,'_blank');assert.ok(anchor.relList.contains('noopener'));
      const list=source.questions.filter(q=>!seen.has(q.id)&&seen.add(q.id));
      const nodes=all('fieldset.question[data-id]',block);
      assert.deepEqual(nodes.map(f=>f.dataset.id),list.map(q=>q.id));
      if(teacher){
        if(source.note)assert.ok(block.querySelector('.note').textContent.includes(source.note));
        assert.deepEqual(all('.standards a',block).map(e=>e.getAttribute('href')),
          source.standards.map(q=>q.reference).filter(Boolean));
        assert.deepEqual(all('.standards b',block).map(e=>e.textContent),source.standards.map(q=>q.kind));
        for(const rule of source.standards)assert.ok(block.querySelector('.standards').textContent.includes(rule.section));
      }else assert.equal(all('.note,.standards,.check,.feedback',block).length,0);
      nodes.forEach((f,j)=>{
        const q=list[j];qs.push(q);
        assert.ok(f.textContent.includes(q.prompt));
        assert.equal(Boolean(f.querySelector('svg')),Boolean(q.figureHtml));
        assert.deepEqual(all('input[type=radio]',f).map(e=>e.value),q.options.map((_,k)=>String(k)));
        q.options.forEach((option,k)=>assert.ok(all('label',f)[k].textContent.includes(option)));
      });
    }
    if(r.id==='V053')assert.ok(el('parallel').querySelector('.shared'));
    assert.equal(checked().length,0);assert.equal(all('.feedback').length,0);
    qs.forEach((q,j)=>fields()[j].querySelectorAll('input')[teacher?q.correct:0].click());
    assert.equal(checked().length,qs.length);count+=qs.length;
    assert.equal(el('progress').textContent,'已答 '+qs.length+' / '+qs.length);
    if(teacher){
      el('checkAll').click();
      assert.equal(all('.question.correct').length,qs.length);
      assert.equal(el('result').textContent,'本组答对 '+qs.length+' / '+qs.length+' · 未答 0');
      fields().forEach((f,j)=>{
        assert.equal(f.querySelector('.feedback p').textContent,qs[j].feedback);
        assert.ok(f.querySelector('.feedback strong').textContent.endsWith(String.fromCharCode(65+qs[j].correct)));
      });
    }else assert.equal(all('.feedback,.correct,.incorrect,.unanswered').length,0);
    el('clear').click();assert.equal(checked().length,0);assert.equal(all('.feedback').length,0);
  }
  assert.equal(count,300);
  pick('V062');
  el('parallel').querySelector('input').click();
  if(teacher)el('parallel').querySelector('.check').click();
  pick('V070');assert.equal(checked().length,1);
  assert.ok(el('parallel').querySelector('input:checked'));
  assert.ok(!el('registered').querySelector('input:checked'));
  el('registered').querySelector('input').click();
  pick('V062');assert.equal(checked().length,1);assert.ok(el('parallel').querySelector('input:checked'));
  if(teacher){
    assert.equal(all('#registered .feedback').length,0);
    assert.equal(all('#parallel .unanswered').length,1);
    const q=rows.find(r=>r.id==='V062').parallel.questions[0];
    const choose=n=>el('parallel').querySelectorAll('.question')[0].querySelectorAll('input')[n].click();
    choose((q.correct+1)%q.options.length);el('checkAll').click();
    assert.equal(all('.question.incorrect').length,1);
    choose(q.correct);assert.equal(all('#parallel .question')[0].querySelector('.feedback'),null);
    el('checkAll').click();assert.equal(all('.question.correct').length,1);
  }
  el('clear').click();pick('V070');assert.equal(checked().length,1);
  w.confirm=()=>false;el('reset').click();assert.equal(checked().length,1);
  w.confirm=()=>true;el('reset').click();pick('V070');assert.equal(checked().length,0);
  pick('V206');el('print').click();assert.equal(prints,1);
  assert.equal(all('.question svg').length,2);
  assert.deepEqual(errors,[]);w.close();
}
"""


if __name__ == '__main__':
    unittest.main()
