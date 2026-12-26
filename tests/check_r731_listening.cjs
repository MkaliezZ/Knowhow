'use strict';
// Run with jsdom on NODE_PATH. Open the shipped files with file: URLs.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R731');
const data = name=>JSON.parse(readFileSync(path.join(cwd,name+'.json'),'utf8'));
const tasks = {...data('listening36'),...data('listening78')};
const files = JSON.parse(execFileSync('python3.13',['-B','-c',`
import json, zipfile
with zipfile.ZipFile('Knowhow-R731-handoff.zip') as z:
    print(json.dumps([z.read(n).decode() for n in ['student/英语听辨单.html','teacher/英语朗读稿.html']],ensure_ascii=False))
`],{cwd,encoding:'utf8'}));
assert.equal(data('state').listening,Object.keys(tasks).length);
for(const [i,html] of files.entries()){
  const dom = new JSDOM(html,{url:'file:///R731/'+(i?'teacher':'student')+'/sheet.html',runScripts:'dangerously'});
  const {document,Event}=dom.window;
  const get=k=>document.getElementById(k);
  const shown=()=>[...document.querySelectorAll('section:not([hidden])')];
  function search(key){
    get('search').value=key;
    get('search').dispatchEvent(new Event('input'));
  }
  assert.equal(shown().length,Object.keys(tasks).length);
  const sections=shown();
  for(const [id,[question,words,note]] of Object.entries(tasks)){
    search(id.toLowerCase());
    assert.deepEqual(shown().map(row=>row.id),[id]);
    const row=shown()[0];
    assert.equal(row.querySelector('.prompt').textContent,question);
    if(i){
      assert.equal(row.querySelector('.script').textContent,words);
      assert(row.textContent.includes(note));
      assert(row.textContent.includes('参考答案'));
    }else{
      assert(!row.textContent.includes(words));
      assert.equal(row.querySelectorAll('.line').length,2);
      assert(!row.textContent.includes('参考答案'));
    }
  }
  search('Ｊ０２０１');
  assert.deepEqual(shown().map(r=>r.id),['NJ0201A','NJ0201B']);
  search('');
  for(let g=3;g<=8;g++){
    get('grade').value=String(g);
    get('grade').dispatchEvent(new Event('change'));
    assert(shown().length);
    assert.deepEqual(shown(),sections.filter(s=>Number(s.dataset.grade)===g));
  }
  let printed;
  dom.window.print=()=>{printed=shown().map(t=>t.id)};
  get('print').click();
  assert.deepEqual(printed,shown().map(t=>t.id));
  search('Missing');
  assert(get('print').disabled && shown().length===0);
  dom.window.close();
}
console.log('R731 listening sheets OK',Object.keys(tasks).length);
