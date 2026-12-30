// Exercise both directions of the new links and every independent science check.
'use strict';
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const layer = require('../content/standards/r847-humanities.json');
const {review} = require('../content/standards/r847.json');
const corrected=process.argv.includes('--r848') ? require('../content/standards/r848-humanities.json') : null;
const arg = process.argv[2];
if (!arg) throw Error('Pass an extracted index.html or the local server URL');
const url = /^https?:/i.test(arg) ? new URL(arg) : pathToFileURL(arg);

async function check(browser) {
  const page = await browser.newPage({offline:url.protocol==='file:',viewport:{width:360,height:780},reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url.href,{timeout:90000});
  assert.deepEqual(errors,[]);
  const counts = await page.evaluate(({layer,review,corrected})=>{
    const get = s=>document.querySelector(s);
    const expect = (ok,msg)=>{if (!ok) throw Error(msg);};
    function visit(course,example,step=0) {
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    }
    const fits = id=>expect(document.documentElement.scrollWidth<=innerWidth+1,'Overflow '+id);
    const current = ()=>get('.mini-quiz')?.dataset.question;
    const d=window.studyData.find(x=>x.name==='science');
    const totals={drills:0,links:0,flags:0};
    for(const [id,{topic,drill}] of Object.entries(review)) {
      const t=d.tasks[topic], step=t.pair.findIndex(q=>q.id===id);
      visit(t.card,topic,step);
      expect(current()===id,'Original '+id);
      const box=get('[data-drill]');
      if(!drill) {expect(!box,'Unexpected drill '+id);continue;}
      expect(box?.dataset.drill===drill.id && box.textContent.includes(drill.prompt),'Drill '+id);
      box.open=true;
      const options=box.querySelectorAll('button');
      expect(options.length===3 && Array.from(options).every((b,i)=>b.textContent==='ABC'[i]+drill.options[i]),id);
      expect(box.querySelector('a').href===d.standards[drill.ref][1],'Source '+id);
      const output=box.querySelector('[role=status]');
      options[(drill.answer+1)%3].click();
      expect(!output.hidden && output.textContent.includes('再想一想'),'Retry '+id);
      options[drill.answer].click();
      expect(!output.hidden && output.textContent.includes(drill.feedback) && output.classList.contains('correct'),id);
      expect(current()===id && !get('.mini-quiz .result.correct'),'Independent '+id);
      fits(id);
      totals.drills++;
    }
    for(const course of window.humanities) {
      const {extensions,flags}=layer[course.name];
      const tasks={...course.tasks,...course.more};
      const titles=new Map(course.details.map(x=>[x.topic,x.title]));
      const targets=new Map();
      for(const [id,topic] of Object.entries(extensions)) {
        const t=course.tasks[id];
        expect(t.explanation?.topic===topic && t.explanation.title===titles.get(topic),id);
        if(!targets.has(topic)) targets.set(topic,[]);
        targets.get(topic).push(id);
        totals.links++;
      }
      // Check every selector's complete set of destinations. Open a route in
      // each group, including the largest group and material-only examples.
      const sorted=[...targets.entries()].sort((a,b)=>b[1].length-a[1].length);
      const sampled=new Set();
      for(const [topic,ids] of sorted) {
        const t=tasks[topic];
        visit(t.card,topic);
        const select=get('[aria-label="拓展练习"]');
        expect(select && current()===t.pair[0].id,'Lesson '+topic);
        const choices=Array.from(select.options).slice(1);
        const expected=new Set(ids);
        expect(choices.length===ids.length && choices.every(o=>expected.delete(o.value) &&
          o.textContent.includes(tasks[o.value].title)),topic);
        const id=ids.find(key=>!sampled.has([!!tasks[key].card,t.grade===tasks[key].grade,!!flags[key]].join()));
        if(!id) continue;
        const other=tasks[id];
        sampled.add([!!other.card,t.grade===other.grade,!!flags[id]].join());
        select.value=id;
        select.dispatchEvent(new Event('change'));
        const link=get('[data-lesson]');
        expect(link?.dataset.lesson===topic && link.textContent.includes(titles.get(topic)),id);
        expect(current()===other.pair[0].id && !get('[data-drill]'),'Practice '+id);
        document.querySelectorAll('.task-tabs button')[1].click();
        expect(current()===other.pair[1].id,'Transfer '+id);
        fits(id);
        get('[data-lesson]').click();
        expect(current()===t.pair[0].id && get('.detail-rule').textContent.includes(titles.get(topic)),topic);
        fits(topic);
      }
      for(const [id,original] of Object.entries(flags)) {
        const reason=corrected?corrected[course.name].review[id].reason:original;
        const t=tasks[id];
        visit(t.card || course.subject+'/资料/'+id,id);
        expect(get(corrected?'.review-result':'.evidence-warning')?.textContent.includes(reason) &&
          get('.lesson-task .study-fold')?.textContent.includes(reason),id);
        totals.flags++;
      }
    }
    return totals;
  },{layer,review,corrected});
  assert.deepEqual(errors,[]);
  const sum=field=>Object.values(layer).reduce((n,d)=>n+Object.keys(d[field]).length,0);
  assert.deepEqual(counts,{drills:51,links:sum('extensions'),flags:sum('flags')});
  console.log('R847',url.protocol,counts);
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {await check(browser);}
  finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
