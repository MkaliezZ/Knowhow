// Exercise the new filters, reverse lookup, lessons and both question tabs.
'use strict';
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const details = require('../content/standards/r841-humanities.json');
const arg = process.argv[2];
if (!arg) throw Error('Pass an extracted index.html or the local server URL');
const url = /^https?:/i.test(arg) ? new URL(arg) : pathToFileURL(arg);

async function check(browser) {
  const errors = [];
  const page = await browser.newPage({offline:url.protocol==='file:',viewport:{width:375,height:780},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url.href,{timeout:60000});
  assert.deepEqual(errors,[]);
  assert.deepEqual(await page.locator('.humanities-links button').allTextContents(),['地理','历史','道德与法治']);
  const counts = await page.evaluate(expected=>{
    const find = sel=>document.querySelector(sel);
    const expect = (ok,msg)=>{ if (!ok) throw Error(msg); };
    const visit = params=>{
      history.replaceState(null,'','#'+new URLSearchParams(params));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    const total = {tasks:0, extra:0, clauses:0, questions:0, details:0};
    for (const d of window.humanities) {
      const {subject,name,standards,tasks,more,details} = d;
      const ids = new Set();
      visit({tab:'home'});
      Array.from(document.querySelectorAll('.humanities-links button')).find(b=>b.textContent===subject).click();
      const picker=find('[aria-label="按年级选学"]');
      expect(picker && picker.options.length===details.length+1,'Grade chooser '+subject);
      picker.value=details[0].topic;
      picker.dispatchEvent(new Event('change',{bubbles:true}));
      expect(find('.detail-rule')?.textContent.includes(details[0].rule),'Selected lesson '+subject);
      total.tasks += Object.keys(tasks).length;
      total.extra += Object.keys(more).length;
      expect(JSON.stringify(details)===JSON.stringify(expected[name]),'Details '+name);
      visit({tab:'reference',subject});
      expect(find('[aria-label="学科"]').value===subject &&
        find('.match-count').textContent===Object.keys(standards).length+' 条',subject);
      for (const [ref,[,url,,all,selected]] of Object.entries(standards)) {
        const t=tasks[selected] || more[selected];
        expect(t && url.startsWith('https://') && all.includes(selected) &&
          t.refs.some(([k,r])=>k===ref&&r==='两题'),ref);
        for (const k of all) expect((tasks[k]||more[k]).refs.some(([code])=>code===ref),ref+' '+k);
        total.clauses++;
        ids.add(selected);
      }
      for (const [id,t] of Object.entries(tasks)) {
        expect(t.grade>=1 && t.grade<=9 && t.pair.length===2 && t.refs.length>0,id);
        for (const [k] of t.refs) expect(standards[k][3].includes(id),id+' '+k);
      }
      const examples = new Map(details.map(r=>[r.topic,r]));
      for (const id of examples.keys()) ids.add(id);
      const material = Object.keys(tasks).find(k=>!tasks[k].card);
      ids.add(material);
      visit({tab:'reference',q:tasks[material].pair[1].id});
      find('.source-actions .study-primary').click();
      expect(find('.mini-quiz')?.dataset.question===tasks[material].pair[1].id,material);
      for (const id of ids) {
        const t=tasks[id] || more[id];
        const course=t.card || subject+'/资料/'+id;
        visit({tab:'catalog',course,example:id});
        if (examples.has(id)) {
          const x=examples.get(id);
          expect(find('.detail-rule')?.textContent.includes(x.rule) &&
             find('.lesson-task .study-fold')?.textContent.includes(x.ref),'Lesson '+id);
          total.details++;
        }
        for (const [step,q] of t.pair.entries()) {
          if (step) document.querySelectorAll('.task-tabs button')[step].click();
          const quiz=find('.mini-quiz');
          expect(quiz?.dataset.question===q.id && quiz.querySelector('.question-text').textContent===q.prompt,q.id);
          if (q.options) quiz.querySelectorAll('.option-row')[q.answer.charCodeAt(0)-65].click();
          else if ('value' in q) {
            const input=quiz.querySelector('input');
            input.value=String(q.value);
            input.dispatchEvent(new Event('input',{bubbles:true}));
          }
          quiz.querySelector('.study-primary').click();
          const result=quiz.querySelector('.result');
          expect(!result.hidden && result.textContent.includes(q.feedback) &&
            (!q.options && !('value' in q) || result.classList.contains('correct')),'Feedback '+q.id);
          expect(document.documentElement.scrollWidth<=innerWidth+1,'Overflow '+q.id);
          total.questions++;
        }
      }
    }
    return total;
  },details);
  assert.deepEqual(errors,[]);
  assert.equal(counts.tasks,3699);
  assert.equal(counts.extra,17);
  assert.equal(counts.clauses,561);
  assert.equal(counts.details,Object.values(details).flat().length);
  console.log('R841',url.protocol,counts);
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try { await check(browser); }
  finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
