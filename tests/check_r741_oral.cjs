'use strict';
// node tests/check_r741_oral.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd=path.resolve(__dirname,'../handoff/R741');
const {teacher,student,rows,refs}=JSON.parse(execFileSync('python3.13',['-B','-c',`
import csv,hashlib,io,json,zipfile
from pathlib import Path
pack=Path('Knowhow-R741-grade-1-oral.zip')
assert hashlib.sha256(pack.read_bytes()).hexdigest()==json.loads(Path('state.json').read_bytes())['oral']['sha256']
with zipfile.ZipFile(pack) as z:
    assert [k for k in z.namelist() if k.startswith('student/')] == ['student/口头练习.html']
    def table(name):
        return list(csv.DictReader(io.StringIO(z.read(name).decode('utf-8-sig'),newline='')))
    rows=table('teacher/口头练习.csv')
    with open('oral.csv',encoding='utf-8-sig',newline='') as f:
        assert rows==list(csv.DictReader(f))
    print(json.dumps(dict(teacher=z.read('index.html').decode(),student=z.read('student/口头练习.html').decode(),
                          rows=rows,refs=table('teacher/课标与复习题号.csv')),ensure_ascii=False))
`],{cwd,encoding:'utf8',maxBuffer:4*1024*1024}));
const codes=Array.from({length:66},(_,i)=>'A'+String(i+1).padStart(3,'0'));
for(const records of [rows,refs])assert.deepEqual(records.map(r=>r.组号),codes);
const books=[...new Set(refs.map(r=>r.版本与册次))].sort();

function check(html,staff){
  const dom=new JSDOM(html,{runScripts:'outside-only'});
  const w=dom.window,doc=w.document,one=s=>doc.querySelector(s);
  const all=(s,root=doc)=>Array.from(root.querySelectorAll(s));
  const cards=all('article'), explain=one('#explain'), prints=[], errors=[];
  const visible=()=>cards.filter(c=>!c.hidden).map(c=>c.id);
  w.print=()=>prints.push(visible());
  w.addEventListener('error',e=>errors.push(e.error));
  w.eval(one('script').textContent);
  assert(doc.title.includes(staff?'教师用':'学生用'));
  assert.deepEqual(cards.map(c=>c.id),codes);
  assert.deepEqual(all('#book option').map(o=>o.value),['',...books]);
  assert.match(one('style').textContent,/@media print[^@]*details:not\(\[open\]\),summary\{display:none\}[^@]*break-inside:avoid/);
  assert.equal(!!explain,staff);
  if(!staff)assert.equal(one('details,summary,footer,a'),null);
  cards.forEach((card,i)=>{
    const r=rows[i], ref=refs[i], book=ref.版本与册次;
    assert.equal(r.知识点编号,ref.知识点编号);
    assert.equal(card.dataset.book,book);
    assert.equal(card.querySelector('.meta').textContent,r.组号+book);
    const title=staff?ref.知识点:ref.教材位置.match(/^(?:教材|印刷)第\s*\d+\s*页/)[0];
    assert.equal(card.querySelector('h2').textContent,title);
    const texts=selector=>all(selector,card).map(p=>p.textContent);
    const prompts=['想一想'+r.基础题,'再试试'+r.迁移题];
    assert.deepEqual(texts(':scope > p'),prompts);
    if(!staff){
      assert.equal(card.textContent.trim().replace(/\s/g,''),[r.组号,book,title,...prompts].join('').replace(/\s/g,''));
      for(const field of ['基础参考','迁移参考','教师观察点'])assert(!card.textContent.includes(r[field]),r.组号+field);
      return;
    }
    assert.deepEqual(texts('details p'),['基础'+r.基础参考,'迁移'+r.迁移参考,'留意'+r.教师观察点]);
    assert.deepEqual(texts('footer a'),[ref.教材位置,ref.对应条目]);
    assert.deepEqual(all('footer a',card).map(a=>a.getAttribute('href')),[ref.教材原页,ref.课标原文]);
    assert.deepEqual(texts('footer p'),['复习顺序　数学 · '+ref.中间知识点+' → '+ref.跨科学科+' · '+ref.跨科知识点]);
  });
  function input(id,value){
    const e=one('#'+id);
    e.value=value;
    e.dispatchEvent(new w.Event(id==='book'?'change':'input'));
  }
  function shown(ids){
    assert.deepEqual(errors,[]);
    assert.deepEqual(visible(),ids);
    assert.equal(one('output').textContent,ids.length+' / 66 组');
    assert.equal(one('#none').hidden,!!ids.length);
    assert.equal(one('#print').disabled,!ids.length);
    if(staff)assert.equal(explain.disabled,!ids.length);
  }
  shown(codes);
  assert.equal(all('details[open]').length,0);
  if(staff){
    one('summary').click();
    assert.deepEqual(all('details[open]').map(d=>d.closest('article').id),[codes[0]]);
    one('summary').click();
    for(const on of [true,false]){
      explain.click();
      assert.equal(explain.getAttribute('aria-pressed'),String(on));
      assert.equal(all('details[open]').length,on?66:0);
    }
  }
  for(const book of books){
    input('book',book);
    const group=refs.filter(r=>r.版本与册次===book).map(r=>r.组号);
    shown(group);
    input('query','  '+group[0].toLowerCase()+'  ');shown([group[0]]);
    input('query',codes.find(c=>!group.includes(c)));shown([]);
    input('query','');
  }
  one('#reset').click();shown(codes);
  input('query',rows.at(-1).迁移题);shown([codes.at(-1)]);
  if(staff)explain.click();
  one('#print').click();
  input('query','no-such-card-r741');shown([]);
  one('#print').click();
  assert.deepEqual(prints,[[codes.at(-1)]]);
  input('book',books[0]);
  one('#reset').click();shown(codes);
  assert.deepEqual([one('#book').value,one('#query').value],['','']);
  assert.equal(all('details[open]').length,0);
  if(staff)assert.equal(explain.getAttribute('aria-pressed'),'false');
  w.close();
}
check(teacher,true);
check(student,false);
console.log('R741 oral UI OK — 66 cards per role, 132 prompts, answers, filters, print and reset');
