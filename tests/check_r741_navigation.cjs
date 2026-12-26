'use strict';
// node tests/check_r741_navigation.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname,'../handoff/R741');
const files = JSON.parse(execFileSync('python3.13',['-B','-c',`
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import json
pack = Path('Knowhow-R741-handoff.zip')
assert sha256(pack.read_bytes()).hexdigest() == json.loads(Path('state.json').read_bytes())['sha256']
with ZipFile(pack) as z:
    print(json.dumps({file:z.read(file).decode() for file in (
        'index.html','student/练习.html','teacher/分册选练.html','student/分册选练.html'
    )},ensure_ascii=False))
`],{cwd, encoding:'utf8', maxBuffer:8*1024*1024}));

// Use a file URL with a space to exercise real path resolution after extraction.
const root='file:///Knowhow%20R741/';
const home='index.html', practice='student/练习.html';
const guide='teacher/分册选练.html', extra='student/分册选练.html';
const url=file=>new URL(file,root).href;
const checked=new Set();

function open(file){
  const dom=new JSDOM(files[file],{url:url(file),runScripts:'outside-only'});
  const w=dom.window, doc=w.document, errors=[];
  w.addEventListener('error',event=>errors.push(event.error));
  w.HTMLMediaElement.prototype.pause=()=>{};
  w.eval(doc.querySelector('script:not([type])').textContent);
  const data=JSON.parse(doc.getElementById('data').textContent);
  const one=selector=>doc.querySelector(selector);
  const all=selector=>Array.from(doc.querySelectorAll(selector));
  function select(code){
    const input=one('#search');
    input.value=code;
    input.dispatchEvent(new w.Event('input'));
    const button=one('#list button[data-code="'+code+'"]');
    assert(button,code);
    button.click();
  }
  function follow(link){
    dom.reconfigure({url:link.href});
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  }
  function current(code,mode){
    assert.deepEqual(errors,[]);
    assert.deepEqual(all('#list [aria-current=true]').map(b=>b.dataset.code),[code]);
    assert.deepEqual(all('#card [aria-pressed=true]').map(b=>b.textContent),[mode]);
  }
  return {data,one,all,select,follow,current,close:()=>w.close()};
}

function checkPair(staffFile,studentFile,volume){
  const staff=open(staffFile), student=open(studentFile);
  const modes=volume?['原选题','异版题']:['本页练习','同科复习','跨科复习','跨科追问'];
  try{
    // The two launchers and their two return links must preserve the user's role.
    const hub=volume?'#back':'header a[href$="分册选练.html"]';
    assert.equal(staff.one(hub).href,url(volume?home:guide));
    assert.equal(student.one(hub).href,url(volume?practice:extra));
    assert.equal(staff.data.rows.length,volume?21:114);
    assert.deepEqual(student.data.rows.map(r=>r.id),staff.data.rows.map(r=>r.id));
    assert(!Object.hasOwn(student.data,'solutions'));
    for(const r of staff.data.rows){
      staff.select(r.id);
      for(const [index,mode] of modes.entries()){
        if(index)staff.all('#card [aria-pressed]')[index].click();
        staff.current(r.id,mode);
        const links=staff.all('#sources a').filter(a=>a.textContent.includes('学生练习'));
        assert.equal(links.length,1,r.id);
        const [link]=links;
        assert.equal(link.href,url(studentFile+'#'+r.id+'/'+index));
        assert(!checked.has(link.href),link.href);
        checked.add(link.href);
        student.follow(link);
        student.current(r.id,mode);
        assert.equal(student.one('#card h2').textContent,staff.one('#card h2').textContent);
        assert.equal(student.one('#card a,#card details,#sources'),null);
        const task=index===3;
        const pair=task?[]:index===0?r.pair:volume?r.other:r.links[index-1].pair;
        for(const page of [staff,student]){
          assert.deepEqual(page.all('#card .question h3').map(n=>n.textContent),
                           pair.map(id=>staff.data.questions[id].mode+'　'+id));
          assert.deepEqual(page.all('#card .question > p').map(n=>n.textContent),
                           pair.map(id=>staff.data.questions[id].prompt));
          assert.equal(page.one('#task .prompt')?.textContent,task?r.activity:undefined);
        }
        if(task)assert(!student.one('#card').textContent.includes(r.rubric));
      }
    }
  }finally{
    staff.close();
    student.close();
  }
}
checkPair(home,practice,false);
checkPair(guide,extra,true);
assert.equal(checked.size,498);
console.log('R741 navigation OK — 4 entry and return links, 456 workbook and 42 volume links');
