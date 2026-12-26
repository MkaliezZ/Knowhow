'use strict';
// node tests/check_r743_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R743');
const teacher = 'index.html', student = 'student/练习.html';
const {files, assets} = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-R743-handoff.zip') as z:
    files = {k:z.read(k).decode() for k in ('index.html','student/练习.html')}
    assets = [name for name in z.namelist() if z.getinfo(name).file_size]
print(json.dumps(dict(files=files,assets=assets), ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:64*1024*1024}));

const data = name=>JSON.parse(readFileSync(path.join(cwd,name+'.json'),'utf8'));
const tasks = data('tasks'), sources = data('sources'), state = data('state');
const [head,tail] = readFileSync(path.join(cwd,'workbook.html.in'),'utf8').split('<!--data-->');
const reviewFile = 'teacher/全年级复习.html';
assert(assets.includes(reviewFile) && assets.includes('teacher/全年级复习题号.csv'));
assert.match(head,/@media print\s*\{[^{}]*\.controls,details,audio[^{}]*\{display:none!important/);
assert.match(head,/@media print[^@]*\.question\{break-inside:avoid\}/);
assert.match(head,/@media print[^@]*\.modeLabel\{display:block\}/);
function payload(file) {
  const html = files[file];
  assert(html.startsWith(head) && html.endsWith(tail), file);
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'), file);
  return JSON.parse(raw);
}
const {rows,questions,solutions} = payload(teacher);
const unpaged = ['M0076','M0325','M0603','M0740','M0746','M0753','M0972'];
const grades=[3,4,5,7,8], math=[117,204,113,214,391], english=[21,19,27,46,76];
const expected = new Map();
for(const [prefix,subject,counts] of [['M','数学',math],['E','英语',english]]){
  let index=0;
  for(const [j,grade] of grades.entries()){
    for(let i=0;i<counts[j];i++)expected.set(prefix+String(++index).padStart(4,'0'),[subject,grade]);
    expected.set('N'+String(j+(prefix==='M'?1:6)).padStart(4,'0'),[subject,grade]);
  }
}
const pageLabel=r=>r.page===null?'无印刷页码 · '+r.locator:'第 '+r.page+' 页';
const publicRows = rows.map(({id,title,subject,year,edition,volume,page,unit,note,pair,links,activity,locator})=>
                            ({id,title,subject,year,edition,volume,page,unit,note,pair,links,activity,...(page===null?{locator}:{})}));
assert.deepEqual(payload(student), {rows:publicRows,questions});
const ids = rows.map(r=>r.id);
assert.equal(ids.length,1238);
assert.deepEqual(new Set(ids),new Set(expected.keys()));
assert.deepEqual(new Set(ids),new Set(Object.keys(tasks)));
assert.deepEqual([state.groups,state.activities,state.main,state.paths],[1238,1238,2476,2476]);
assert.equal(new Set(rows.map(r=>r.topic)).size,1238);
assert.equal(new Set(rows.map(r=>r.activity)).size,1238);
assert.equal(new Set(rows.flatMap(r=>r.pair)).size,2476);
assert.equal(new Set(Object.values(solutions).map(s=>s.bankId)).size,Object.keys(questions).length);
assert.deepEqual(rows.filter(r=>r.page===null).map(r=>r.id).sort(),unpaged);
// Search all student fields once. The projected payload above also excludes
// teacher-only fields even if a teacher note is not displayed in the UI.
const privateText=new Map();
for(const {id,rubric} of rows){
  assert(rubric.length>=8,id);
  const prefix=rubric.slice(0,8);
  if(!privateText.has(prefix))privateText.set(prefix,[]);
  privateText.get(prefix).push({id,rubric});
}
JSON.stringify({rows:publicRows,questions},(_,v)=>{
  if(typeof v!=='string')return v;
  assert(!v.includes('查看评分依据'));
  for(let i=0;i<=v.length-8;i++){
    const possible=privateText.get(v.slice(i,i+8));
    if(possible)for(const {id,rubric} of possible)assert(!v.startsWith(rubric,i),id+' student answer leak');
  }
  return v;
});
const used = new Set();
for (const q of Object.values(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
  for (const asset of [q.audio,q.figure].filter(Boolean)) {
    assert(!/(\.\.|[:\\]|^\/)/.test(asset) && assets.includes('student/'+asset),asset);
  }
}
for (const row of rows) {
  const task=tasks[row.id], source=sources[row.reference];
  assert.deepEqual([row.subject,row.year],expected.get(row.id),row.id);
  assert(!row.section.startsWith('预备级 '));
  assert.equal(row.note,row.subject+' × '+row.links[1].subject);
  assert.equal(row.page,source.printed);
  assert.match(source.sha256,/^[0-9a-f]{64}$/);
  if(source.pdf) {
    assert(row.reference.endsWith('#page='+source.pdf));
    assert.equal(row.evidence,'PDF 文件第 '+source.pdf+' 页');
  } else if(source.image) {
    assert(new URL(row.reference).pathname.endsWith('/image/'+source.image+'.jpg'));
    assert.equal(row.evidence,'国家平台第 '+source.image+' 图');
  } else {
    assert.equal(row.id,'E0181');
    assert.equal(row.evidence,'教材书影');
  }
  if(row.page===null)assert.equal(row.locator,row.evidence);
  else assert(Number.isInteger(row.page) && row.page>0);
  assert(source.codes.includes(row.id));
  assert.deepEqual([row.topic,row.paths[1].key,row.activity,row.rubric],
                   [task.topic,task.peer,task.activity,task.rubric]);
  assert.equal(source.book,row.edition+' · '+row.volume);
  for (const key of ['activity','rubric','evidence','title','location','section','outcome']) {
    assert(row[key].trim(), row.id+' '+key);
  }
  for (const url of [row.reference,row.url]) assert.match(url,/^https?:\/\//);
  assert.equal(row.paths.length,2);
  assert(row.paths.every(p=>p.first && !p.via && !p.second));
  assert.equal(row.links.length,2);
  assert.equal(row.links[0].subject,row.subject);
  assert.notEqual(row.links[1].subject,row.subject);
  assert.deepEqual(row.paths.map(p=>p.label),['同科','跨科']);
  assert(row.token[5].trim());
  const fullPage=row.pair.map(id=>solutions[id].bankId);
  assert(Number.isInteger(row.index) && row.index>=0);
  assert.deepEqual(row.token,['page',row.year,row.edition,row.volume,row.unit,row.token[5],
                              row.reference,row.location,fullPage.sort()],row.id);
  for (const [i,target] of [row,...row.links].entries()) {
    assert.deepEqual(target.pair.map(id=>questions[id].mode),['基础','迁移']);
    const bankIds = target.pair.map(id=>solutions[id].bankId);
    if (i) {
      const route = row.paths[i-1];
      assert.deepEqual(Object.keys(target).sort(),['grade','pair','subject','title']);
      assert.deepEqual([target.grade,target.subject,target.title,bankIds],
                       [route.grade,route.subject,route.name,route.pair]);
      assert(Number.isInteger(target.grade) && target.grade>=1 && target.grade<=row.year);
      assert.notEqual(row.topic,route.key);
    } else {
      for(const id of row.pair)assert(solutions[id].sections.includes(row.section),row.id);
    }
    for (const id of target.pair) used.add(id);
  }
}
assert.deepEqual(used,new Set(Object.keys(questions)));
assert.deepEqual(used,new Set(Object.keys(solutions)));
assert.equal(used.size,state.questions);
assert.equal(new Set(Object.values(questions).map(q=>q.figure).filter(Boolean)).size,state.images);

assert.equal(new Set(Object.values(questions).map(q=>q.audio).filter(Boolean)).size,state.recordings);

function exercise(file) {
  const staff = file===teacher, base = 'file:///R743/'+file;
  const dom = new JSDOM(head+tail,{url:base, runScripts:'outside-only'});
  const w = dom.window, doc = w.document, get = id=>doc.getElementById(id);
  get('data').textContent=files[file].slice(head.length,-tail.length);
  const all = sel=>Array.from(doc.querySelectorAll(sel));
  const errors = [];
  let prints = 0;
  w.print = ()=>{prints++};
  w.addEventListener('error',e=>errors.push(e.error));
  w.HTMLMediaElement.prototype.pause = ()=>{};
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('role').textContent,staff?'教师用书':'学生练习');
  assert.match(doc.title,/数学与英语跨科选练/);
  assert.match(doc.querySelector('h1').textContent,/数学与英语跨科选练/);
  assert.match(get('intro').textContent,/1238\s*组/);
  const nav=all('.top a').map(a=>a.getAttribute('href'));
  assert.deepEqual(nav,staff?[reviewFile]:[]);
  assert(!files[file].includes('分册选练.html'));
  assert.deepEqual(all('#grade option').map(o=>o.value),['',...grades.map(String)]);
  function filter(id,value) {
    get(id).value=value;
    assert.equal(get(id).value,value);
    get(id).dispatchEvent(new w.Event(id==='search'?'input':'change'));
  }
  function navigate(hash) {
    dom.reconfigure({url:base+'#'+hash});
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  }
  function count(expected) {
    assert.deepEqual(errors,[]);
    assert.equal(get('count').textContent,expected.length+' / '+rows.length+' 组');
    assert.deepEqual(all('#list button').map(b=>b.dataset.code),expected);
  }
  const panel=get('card'), list=get('list');
  const within=sel=>Array.from(panel.querySelectorAll(sel));
  let buttons,previous;
  function card(r,mode=0) {
    assert.deepEqual(errors,[]);
    const review=mode===1||mode===2, task=mode===3, shown=review?r.links[mode-1]:r;
    // Reuse the button index only when the list is unfiltered. Searching
    // through 1,238 rows at every mode switch would be quadratic.
    const current=buttons?.get(r.id) || list.querySelector('[aria-current=true]');
    assert.equal(current.dataset.code,r.id);
    assert.equal(current.getAttribute('aria-current'),'true');
    if(previous && previous!==current && previous.isConnected)assert(!previous.hasAttribute('aria-current'));
    previous=current;
    const label='跨科追问', page=pageLabel(r);
    assert(current.textContent.includes(r.year+' 年级') && current.textContent.includes(page));
    assert.equal(panel.querySelector('.code').textContent,r.id+' · '+page);
    assert.equal(panel.querySelector('.marker').textContent,r.note);
    assert.equal(panel.querySelector('h2').textContent,shown.title);
    assert.equal(get('edition').textContent,[r.year+' 年级',r.subject,r.edition,r.volume,r.unit].join(' · '));
    assert.equal(panel.querySelector('.modeLabel')?.textContent,['本页练习','同科复习','跨科复习'][mode]);
    assert.deepEqual(within('[aria-pressed=true]').map(b=>b.textContent),
                     [['本页练习','同科复习','跨科复习',label][mode]]);
    assert.equal(within('.question').length,task?0:2);
    assert.equal(within('#task').length,task?1:0);
    if (task) {
      assert.equal(within('#task .line').length,4);
      assert.equal(panel.querySelector('#task h3').textContent,label);
      assert.equal(panel.querySelector('#task .prompt').textContent,r.activity);
      if (staff) {
        const d=panel.querySelector('#task details');
        assert(!d.open);
        d.querySelector('summary').click();
        assert(d.open);
        assert.equal(d.querySelector('p').textContent,r.rubric);
        assert.equal(d.querySelector('summary').textContent,'查看评分依据');
        assert.match(d.textContent,/建议 2 分/);
        assert(d.textContent.includes(r.paths[1].first));
      }
    }
    within('.question').forEach((box,i)=>{
      const id=shown.pair[i], q=questions[id], s=solutions[id];
      assert.equal(box.querySelector('h3').textContent,q.mode+'　'+id);
      assert.equal(box.querySelector('p').textContent,q.prompt);
      assert.deepEqual(Array.from(box.querySelectorAll('li'),n=>n.textContent),q.options);
      for (const [tag,src] of [['audio',q.audio],['img',q.figure]]) {
        assert.equal(box.querySelector(tag)?.getAttribute('src'),src?(staff?'student/':'')+src:undefined);
      }
      if(q.figure) assert.equal(box.querySelector('img').alt,q.caption||'配图 '+id);
      if(q.caption) assert(box.textContent.includes(q.caption));
      if(q.unit) assert(box.textContent.includes('单位　'+q.unit));
      if (staff) {
        const d=box.querySelector('details');
        assert(!d.open);
        d.querySelector('summary').click();
        assert(d.open);
        assert.deepEqual(Array.from(d.querySelectorAll('p'),n=>n.textContent).slice(0,2),[s.answer,s.feedback]);
        assert(d.textContent.includes(s.bankId));
        if (q.audio) assert(s.transcript && d.textContent.includes(s.transcript));
      }
    });
    if (!staff) {
      assert.equal(within('a,details').length,0);
      assert(!get('card').textContent.includes(r.rubric));
      assert.doesNotMatch(get('card').textContent,/查看答案与解析|查看评分依据|查看观察依据|录音原文|主库按页练习/);
      return;
    }
    const sources=get('sources'), links=within('#sources a');
    for(const text of [r.location,r.evidence,r.guidance.use,r.guidance.advice,r.outcome,r.section,...r.paths.map(p=>p.first)]){
      assert(sources.textContent.includes(text),r.id);
    }
    assert(links[0].textContent.includes(page));
    assert.deepEqual(links.slice(0,3).map(a=>a.getAttribute('href')),
                     [r.reference,r.url,student+'#'+r.id+'/'+mode]);
    assert.equal(links.length,task?3:4);
    assert(!sources.open);
    sources.querySelector('summary').click();
    assert(sources.open);
    if (task) return;
    assert.match(sources.textContent,/启动 Knowhow 服务/);
    if(!review)assert.match(sources.textContent,/按整页选题，可能与离线两题不同/);
    const local=links[3];
    assert.equal(local.origin,'http://127.0.0.1:8799');
    const params=new URLSearchParams(local.hash.slice(1));
    assert.equal(params.get('topic'),review?r.paths[mode-1].key:r.topic);
    if (review) assert(!params.has('pick'));
    else assert.deepEqual(JSON.parse(params.get('pick')),r.token);
  }

  const targets = [...new Set(rows.map(r=>r.links[1].subject))].sort();
  assert.deepEqual(all('#target option').map(x=>x.value).sort(),['',...targets]);
  assert.deepEqual(all('#subject option').map(x=>x.value).sort(),['','数学','英语']);
  count(ids);
  for(const grade of grades){
    filter('grade',String(grade));
    for(const subject of ['数学','英语']){
      filter('subject',subject);
      const group=rows.filter(r=>r.year===grade&&r.subject===subject);
      assert.equal(group.length,1+(subject==='数学'?math:english)[grades.indexOf(grade)]);
      for(const target of ['',...targets]){
        filter('target',target);
        count(group.filter(r=>!target||r.links[1].subject===target).map(r=>r.id));
      }
    }
  }
  get('reset').click();
  for(const target of targets){
    filter('target',target);
    const matched=rows.filter(r=>r.links[1].subject===target);
    assert.equal(matched.length,state.by_subject[target]);
    count(matched.map(r=>r.id));
  }
  get('reset').click();
  const sample=rows.find(r=>r.id==='E0189');
  filter('search','0');
  count([]);
  for(const id of unpaged){
    const {locator}=rows.find(r=>r.id===id);
    filter('search',locator);
    assert(list.querySelector('[data-code="'+id+'"]'),id);
  }
  filter('search',String(sample.page));
  count(rows.filter(r=>r.page===sample.page).map(r=>r.id));
  for(const text of [sample.activity,sample.links[1].title,questions[sample.pair[0]].prompt]){
    filter('search',text);
    assert(all('#list button').some(b=>b.dataset.code===sample.id));
  }
  filter('search','not-a-real-group-r743');
  count([]);
  assert.match(get('card').textContent,/没有匹配/);
  assert.equal(within('.question,a,#task').length,0);
  get('reset').click();
  count(ids);
  for(const r of [rows[0],rows.find(x=>x.id==='N0010'),sample]){
    for(const m of [0,1,2,3]){
      filter('grade','4');
      filter('search','not-a-real-group-r743');
      navigate(r.id+'/'+m);
      count(ids);card(r,m);
      assert.equal(get('grade').value,'');
      within('.controls button').at(-1).click();
    }
  }
  assert.equal(prints,12);
  navigate('unknown/3');card(rows[0]);
  navigate(sample.id+'/4');card(sample);
  function key(name,row,handled=true){
    const event=new w.KeyboardEvent('keydown',{key:name,bubbles:true,cancelable:true});
    doc.activeElement.dispatchEvent(event);
    assert.equal(event.defaultPrevented,handled,name);
    assert.equal(doc.activeElement.dataset.code,row.id);
    assert.deepEqual(Array.from(list.querySelectorAll('[aria-current=true]')),[doc.activeElement]);
    if(handled)card(row);
  }
  filter('grade','8');filter('subject','英语');filter('search',' e012 ');
  const subset=rows.filter(r=>r.year===8&&r.subject==='英语'&&r.id.startsWith('E012'));
  count(subset.map(r=>r.id));
  list.querySelector('[aria-current=true]').focus();
  key('Home',subset[0]);key('ArrowUp',subset[0],false);
  key('ArrowDown',subset[1]);key('ArrowUp',subset[0]);
  key('End',subset.at(-1));key('ArrowDown',subset.at(-1),false);
  // Hash navigation can rebuild a filtered list or reuse the existing buttons.
  for(const id of ['M0076','E0125']){
    const i=rows.findIndex(r=>r.id===id);
    navigate(id+'/3');card(rows[i],3);
    assert.equal(doc.activeElement.dataset.code,id);
    key('ArrowDown',rows[i+1]);
  }
  get('search').focus();navigate(sample.id+'/0');
  assert.equal(doc.activeElement===get('search'),true);
  card(sample);
  for(const r of [rows[0],sample]){
    filter('search',' '+r.id.toLowerCase()+' ');
    count([r.id]);
    get('list').firstElementChild.click();card(r);
    for(const m of [1,2,3,0]){
      within('[aria-pressed]')[m].click();card(r,m);
    }
  }
  // All review and teacher links must also work as direct offline bookmarks.
  get('reset').click();
  buttons=new Map(Array.from(list.children,b=>[b.dataset.code,b]));
  assert.equal(buttons.size,1238);
  for(const r of rows){
    for(const mode of [0,1,2,3]){
      navigate(r.id+'/'+mode);card(r,mode);
    }
  }
  assert.deepEqual(all('#list [aria-current=true]').map(b=>b.dataset.code),[rows.at(-1).id]);
  assert.deepEqual(errors,[]);
  w.close();
}

exercise(teacher);
exercise(student);
console.log('R743 offline UI OK — 1,238 activities across all four modes, '+
            used.size+' bank questions, '+state.images+' figures, '+state.recordings+' clips, teacher and student');
