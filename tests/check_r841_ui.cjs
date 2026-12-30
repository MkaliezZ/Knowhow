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
  const r843 = await page.evaluate(()=>typeof registerR843==='function');
  const additions = r843 ? require('../content/standards/r843-humanities.json') : null;
  const counts = await page.evaluate(({expected,additions})=>{
    const find = sel=>document.querySelector(sel);
    const expect = (ok,msg)=>{ if (!ok) throw Error(msg); };
    const visit = params=>{
      history.replaceState(null,'','#'+new URLSearchParams(params));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    const total = {tasks:0, extra:0, clauses:0, questions:0, details:0, extraDetails:0};
    for (const d of window.humanities) {
      const {subject,name,standards,tasks,more,details} = d;
      const task = id=>tasks[id] || more[id];
      const examples = new Map(details.map(r=>[r.topic,r]));
      const rows = additions ? expected[name].concat(additions[name].lessons) : expected[name];
      expect(examples.size===rows.length && JSON.stringify(details)===JSON.stringify(rows),'Details '+name);
      const ids = new Set();
      visit({tab:'home'});
      Array.from(document.querySelectorAll('.humanities-links button')).find(b=>b.textContent===subject).click();
      const picker=find('[aria-label="按年级选学"]');
      expect(picker && picker.options.length===details.length+1,'Grade chooser '+subject);
      if (additions) {
        expect(JSON.stringify(d.cards)===JSON.stringify(additions[name].cards),'Cards '+name);
        const grades=[...new Set(rows.map(x=>task(x.topic).grade))].sort((a,b)=>a-b);
        const groups=picker.querySelectorAll('optgroup');
        expect(groups.length===grades.length,'Grade groups '+name);
        groups.forEach((group,i)=>{
          const grade=grades[i], label=grade+' 年级';
          const items=rows.filter(x=>task(x.topic).grade===grade);
          expect(group.label===label && group.children.length===items.length,'Group '+name+grade);
          items.forEach(({topic,title},j)=>{
            const option=group.children[j];
            expect(option.value===topic && option.textContent===label+' · '+title,'Grade option '+topic);
          });
        });
      }
      const first=additions && rows.find(x=>more[x.topic]) || details[0];
      picker.value=first.topic;
      picker.dispatchEvent(new Event('change',{bubbles:true}));
      expect(find('.detail-rule')?.textContent.includes(first.rule) &&
        find('.mini-quiz')?.dataset.question===task(first.topic).pair[0].id,'Selected lesson '+subject);
      total.tasks += Object.keys(tasks).length;
      total.extra += Object.keys(more).length;
      visit({tab:'reference',subject});
      expect(find('[aria-label="学科"]').value===subject &&
        find('.match-count').textContent===Object.keys(standards).length+' 条',subject);
      for (const [ref,[,url,,all,selected]] of Object.entries(standards)) {
        const t=task(selected);
        expect(t && url.startsWith('https://') && all.includes(selected) &&
          t.refs.some(([k,r])=>k===ref&&r==='两题'),ref);
        if (additions) {
          expect(t.card && examples.has(selected),'Default lesson '+ref);
          visit({tab:'reference',subject,q:ref});
          const row=[...document.querySelectorAll('.source-row')].find(el=>el.querySelector('small').textContent===ref);
          expect(row?.querySelector('.source-actions a')?.href===url,'Source link '+ref);
          row.querySelector('.source-actions .study-primary').click();
          expect(find('.detail-rule')?.textContent.includes(examples.get(selected).rule) &&
            find('.mini-quiz')?.dataset.question===t.pair[0].id,'Open from register '+ref);
        }
        for (const k of all) expect(task(k).refs.some(([code])=>code===ref),ref+' '+k);
        total.clauses++;
        ids.add(selected);
      }
      for (const [id,t] of Object.entries(tasks)) {
        expect(t.grade>=1 && t.grade<=9 && t.pair.length===2 && t.refs.length>0,id);
        for (const [k] of t.refs) expect(standards[k][3].includes(id),id+' '+k);
      }
      for (const id of examples.keys()) ids.add(id);
      const material = Object.keys(tasks).find(k=>!tasks[k].card);
      ids.add(material);
      visit({tab:'reference',q:tasks[material].pair[1].id});
      find('.source-actions .study-primary').click();
      expect(find('.mini-quiz')?.dataset.question===tasks[material].pair[1].id,material);
      for (const id of ids) {
        const t=task(id);
        const course=t.card || subject+'/资料/'+id;
        if (t.previousCard) {
          visit({tab:'catalog',course:t.previousCard,example:id,step:1});
          expect(find('.mini-quiz')?.dataset.question===t.pair[1].id &&
            find('.lesson-rule h2')?.textContent===t.card.slice(subject.length+1),'Old bookmark '+id);
        }
        visit({tab:'catalog',course,example:id});
        if (examples.has(id)) {
          const x=examples.get(id);
          expect(t.card && (!x.card || t.card===x.card) &&
             t.refs.some(([k,r])=>k===x.ref&&r==='两题') &&
             find('.detail-rule')?.textContent.includes(x.rule) &&
             find('.lesson-task .study-fold')?.textContent.includes(x.ref),'Lesson '+id);
          if (additions) {
            expect(find('.detail-rule strong')?.textContent.trim()===x.title &&
              find('.lesson-rule h2')?.textContent===t.card.slice(subject.length+1),'Lesson card '+id);
            if (id.includes('@')) {
              expect(more[id] && tasks[t.origin] && id.startsWith(t.origin+'@'),'Extra lesson '+id);
              total.extraDetails++;
            }
          }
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
  },{expected:details,additions});
  assert.deepEqual(errors,[]);
  assert.equal(counts.tasks,3699);
  assert.equal(counts.extra,17);
  assert.equal(counts.clauses,561);
  assert.equal(counts.details,r843 ? 386 : Object.values(details).flat().length);
  if (r843) {
    assert.equal(counts.extraDetails,15);
    assert.equal(counts.questions,2*(counts.details+3));
  }
  console.log(r843?'R843':'R841',url.protocol,counts);
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try { await check(browser); }
  finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
