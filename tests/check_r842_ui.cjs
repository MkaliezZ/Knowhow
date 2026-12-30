// Check the selected review's question IDs and all accumulated reverse links.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const totals = {842:[98,33],843:[65,7],844:[58,2],845:[56,3],846:[53,2],847:[51,0],848:[51,0]};
const arg = process.argv.slice(2).find(x=>!/^--r\d+$/.test(x));
if (!arg) throw Error('Pass an extracted index.html or the local server URL');
const url = /^https?:/i.test(arg) ? new URL(arg) : pathToFileURL(arg);
const read = rev=>require('../content/standards/r'+rev+'.json');
const revision = Number(process.argv.find(x=>/^--r\d+$/.test(x))?.slice(3) || 842);
assert.ok(totals[revision],'Unsupported science review R'+revision);
const {sources} = read(842);
const clauses = {};
let review = read(842).review;
const source = readFileSync(join(__dirname,'../handoff/R833/study/science.js'),'utf8');
const {tasks} = JSON.parse(source.slice(source.indexOf('{'),source.lastIndexOf('}')+1));
const roles = ['基础题','迁移题'];
const expected = {};

// Retain sets of original IDs per clause. Two clauses on one question still
// count as one question, and two different clauses are not a same-clause pair.
for (const {topic} of Object.values(review)) {
  const {title,grade,pair,refs} = tasks[topic];
  const groups = Object.fromEntries(refs.map(([code,role])=>[code,new Set(pair
    .filter((_,i)=>role==='两题'||role===roles[i]).map(q=>q.id))]));
  expected[topic] = {title,grade,pair,groups};
}
function add(topic,code,ids) {
  if (!code || !expected[topic]) return;
  const group = expected[topic].groups[code] ??= new Set();
  for (const q of expected[topic].pair) if (ids.includes(q.id)) group.add(q.id);
}
for (const [code,{topics,questions}] of Object.entries(read(836).entries))
  for (const topic of topics) add(topic,code,questions);
for (const [topic,{ref,question}] of Object.entries(read(837))) add(topic,ref,[question]);
for (const rev of [838,839])
  for (const [topic,{ref,questions}] of Object.entries(read(rev).review)) add(topic,ref,questions);
for (const [id,{topic,ref}] of Object.entries(read(841).review)) add(topic,ref,[id]);
for (let rev=842;rev<=revision;rev++) {
  const next = read(rev);
  assert.deepEqual(next.sources,sources);
  if (rev>842) {
    const pending = Object.keys(review).filter(id=>!review[id].ref);
    assert.deepEqual(Object.keys(next.review).sort(),pending.sort(),'R'+rev+' pending IDs');
  }
  assert.deepEqual([Object.keys(next.review).length,Object.values(next.review).filter(x=>x.ref).length],totals[rev]);
  Object.assign(clauses,next.clauses);
  for (const [id,{topic,ref,reason,page,source}] of Object.entries(next.review)) {
    assert.equal(review[id].topic,topic,id);
    const {pair,groups} = expected[topic];
    assert.ok(pair.some(q=>q.id===id) && !Object.values(groups).some(set=>set.has(id)),id);
    assert.ok(reason.trim() && sources[source].year && page>0,id);
    add(topic,ref,[id]);
  }
  review = next.review;
}
for (const task of Object.values(expected)) {
  const {groups,pair} = task;
  task.refs = Object.entries(groups).map(([code,set])=>[code,set.size===2?'两题':
    set.size===0?'仅任务':roles[pair.findIndex(q=>set.has(q.id))]]);
  const count = pair.filter(q=>Object.values(groups).some(set=>set.has(q.id))).length;
  task.status = task.refs.some(([,r])=>r==='两题')?'同条直引两题':['仅条目','单题直引','分条直引'][count];
  delete task.groups;
}

async function check(browser) {
  const errors = [];
  const page = await browser.newPage({viewport:{width:360,height:780},offline:url.protocol==='file:',reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url.href,{timeout:60000});
  const counts = await page.evaluate(({expected,review,sources,clauses,roles,revision})=>{
    const d = window.studyData.find(row=>row.name==='science');
    const find = sel=>document.querySelector(sel);
    const expect = (ok,msg)=>{if (!ok) throw Error(msg);};
    const fits = id=>expect(document.documentElement.scrollWidth<=innerWidth+1,'Overflow '+id);
    const current = ()=>find('.mini-quiz')?.dataset.question;
    const reference = q=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'科学',q}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    const total = {questions:0,cited:0,reverse:0};
    for (const [id,{topic,ref,reason,page,source}] of Object.entries(review)) {
      const {pair,grade,title,status} = expected[topic];
      const step = pair.findIndex(q=>q.id===id), q = pair[step];
      reference(id);
      const row = find('.source-row');
      expect(find('.match-count')?.textContent==='1 条' && row.querySelector('h3').textContent===title &&
        row.querySelector('small').textContent.includes(status),'Lookup '+id);
      fits(id);
      row.querySelector('.source-actions .study-primary').click();
      expect(current()===id && d.tasks[topic].grade===grade,'Open '+id);
      for (const i of [1-step,step]) {
        document.querySelectorAll('.task-tabs button')[i].click();
        expect(current()===pair[i].id && find('.task-tabs [aria-pressed=true]').textContent===roles[i],'Tab '+id);
      }
      const proof = find('.lesson-task .study-fold');
      proof.open=true;
      const note = roles[step]+(ref?'':'暂缓')+'（'+sources[source].year+' 版第'+page+'页）'+reason;
      expect(proof.textContent.includes('R'+revision+' · ') && proof.textContent.includes(note) &&
        proof.textContent.includes(' · '+status) && proof.textContent.includes(pair.map(x=>x.id).join(' / ')),'Evidence '+id);
      const quiz = find('.mini-quiz'), choices = quiz.querySelectorAll('.option-row');
      expect(quiz.querySelector('.question-text').textContent===q.prompt && choices.length===q.options.length &&
        q.options.every((v,i)=>choices[i].textContent==='ABCD'[i]+v),'Options '+id);
      const correct = choices[q.answer.charCodeAt(0)-65];
      correct.click();
      quiz.querySelector('.study-primary').click();
      const result = quiz.querySelector('.result.correct');
      expect(correct.classList.contains('right') && result && !result.hidden &&
        result.textContent.includes(q.answer) && result.textContent.includes(q.feedback),'Feedback '+id);
      fits(id);
      total.questions++;
      if (ref) total.cited++;
    }
    for (const [topic,{pair,title,status,refs}] of Object.entries(expected)) {
      const task = d.tasks[topic];
      expect(task.status===status && JSON.stringify(task.refs)===JSON.stringify(refs),'Scope '+topic);
      for (const [code,role] of refs) {
        const [section,link,outcome,ids,selected] = d.standards[code];
        expect(ids.filter(id=>id===topic).length===1,'Membership '+topic+' '+code);
        if (clauses[code]) {
          const c = clauses[code], src = sources[c.source];
          expect(section===c.section && outcome===c.outcome &&
            link===src.url+'#page='+(c.printed+src.offset),'New clause '+code);
        }
        reference(code);
        const row = [...document.querySelectorAll('.source-row')].find(el=>el.querySelector('small').textContent===code);
        expect(row?.querySelector('.source-actions a')?.getAttribute('href')===link,'Source '+code);
        const select = row.querySelector('select');
        if (select) {
          expect(select.value===(selected||ids[0]),'Default '+code);
          select.value=topic;
          select.dispatchEvent(new Event('change',{bubbles:true}));
        }
        const label = select?select.selectedOptions[0]:row;
        expect(label?.textContent.includes(' · '+role+' · '+title),'Label '+topic+' '+code);
        row.querySelector('.source-actions .study-primary').click();
        expect(current()===pair[role==='迁移题'?1:0].id,'Reverse '+topic+' '+code);
        total.reverse++;
      }
    }
    return total;
  },{expected,review,sources,clauses,roles,revision});
  assert.deepEqual(errors,[]);
  const [questions,cited] = totals[revision];
  assert.deepEqual(counts,{questions,cited,
    reverse:Object.values(expected).reduce((sum,t)=>sum+t.refs.length,0)});
  console.log('R'+revision,url.protocol,counts);
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try { await check(browser); }
  finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
