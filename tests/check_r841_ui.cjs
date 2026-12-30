// Exercise the new filters, reverse lookup, lessons and both question tabs.
'use strict';
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const details = require('../content/standards/r841-humanities.json');
const versions = ['r844','r845','r846','r847','r848'];
const revision = versions.findLastIndex(v=>process.argv.includes('--'+v));
const layers = versions.slice(0,revision+1).map(version=>({
  version,data:require('../content/standards/'+version+'-humanities.json')
}));
const arg = process.argv.slice(2).find(x=>!versions.some(v=>x==='--'+v));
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
  if (layers.length) assert.ok(r843,'Expected the R843 lessons');
  const counts = await page.evaluate(({expected,additions,layers})=>{
    const find = sel=>document.querySelector(sel);
    const expect = (ok,msg)=>{ if (!ok) throw Error(msg); };
    const visit = params=>{
      history.replaceState(null,'','#'+new URLSearchParams(params));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    const total = {tasks:0, extra:0, clauses:0, questions:0, details:0, extraDetails:0, searched:0, practice:0};
    for (const d of window.humanities) {
      const {subject,name,standards,tasks,more,details} = d;
      const task = id=>tasks[id] || more[id];
      const examples = new Map(details.map(r=>[r.topic,r]));
      const previous = additions ? expected[name].concat(additions[name].lessons) : expected[name];
      // Each release appends its original examples followed by its own authored pairs.
      // Only original examples can become the default for a clause.
      const rows = previous.slice(), cards = [], practice = [];
      const primary = new Map();
      const priorRefs = new Set(previous.map(x=>x.ref));
      for (const {version,data} of layers) {
        const delta=data[name];
        cards.push(...delta.cards);
        rows.push(...delta.lessons);
        for (const x of delta.lessons) {
          if (!priorRefs.has(x.ref)) primary.set(x.ref,x.topic);
          priorRefs.add(x.ref);
        }
        delta.practice.forEach((x,i)=>{
          const topic=name+'.'+version+'.'+String(i+1).padStart(3,'0');
          const {title,rule,ref,page}=x;
          priorRefs.add(ref);
          rows.push({topic,title,rule,ref,page});
          practice.push({...x,topic,status:version.toUpperCase()+' 原创双题'});
        });
      }
      expect(examples.size===rows.length && JSON.stringify(details)===JSON.stringify(rows),'Details '+name);
      for (const x of practice) {
        const id=x.topic, t=more[id], detail=examples.get(id);
        expect(!tasks[id] && t && t.title===x.title && t.grade===x.grade && t.card===x.card &&
          t.status===x.status && JSON.stringify(t.refs)===JSON.stringify([[x.ref,'新编两题']]) &&
          detail?.title===x.title && detail.rule===x.rule && detail.ref===x.ref && detail.page===x.page &&
          t.goal===x.why && t.pair.length===2 && x.pair.length===2,'New lesson '+id);
        const entry=standards[x.ref];
        expect(entry && entry[3].filter(k=>k===id).length===1 && entry[4]!==id,'Practice registration '+id);
        expect(t.book[1]==='课标印刷第'+x.page+'页' && t.book[2].split('#')[0]===entry[1].split('#')[0],
          'Practice source '+id);
        for (const [i,q] of x.pair.entries()) {
          const actual=t.pair[i];
          expect(actual.id===id+(i?'.transfer':'.basic') && actual.prompt===q.prompt &&
            actual.answer==='ABC'[q.answer]+' · '+q.options[q.answer] &&
            actual.feedback===q.feedback && actual.hint===q.hint &&
            JSON.stringify(actual.options)===JSON.stringify(q.options),'Practice pair '+actual.id);
        }
        total.practice++;
      }
      const ids = new Set();
      visit({tab:'home'});
      Array.from(document.querySelectorAll('.humanities-links button')).find(b=>b.textContent===subject).click();
      const picker=find('[aria-label="按年级选学"]');
      expect(picker && picker.options.length===details.length+1,'Grade chooser '+subject);
      if (additions) {
        expect(JSON.stringify(d.cards)===JSON.stringify(additions[name].cards.concat(cards)),'Cards '+name);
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
      const sourceRow=ref=>{
        visit({tab:'reference',subject,q:ref});
        return [...document.querySelectorAll('.source-row')].find(el=>el.querySelector('small').textContent===ref);
      };
      for (const [ref,[,url,,all,selected]] of Object.entries(standards)) {
        const t=task(selected);
        expect(t && url.startsWith('https://') && all.includes(selected) &&
          t.refs.some(([k,r])=>k===ref&&r==='两题'),ref);
        if (additions) {
          expect(t.card && examples.has(selected),'Default lesson '+ref);
          if (primary.has(ref)) expect(selected===primary.get(ref),'First new primary lesson '+ref);
          const row=sourceRow(ref);
          expect(row?.querySelector('.source-actions a')?.href===url,'Source link '+ref);
          row.querySelector('.source-actions .study-primary').click();
          expect(find('.detail-rule')?.textContent.includes(examples.get(selected).rule) &&
            find('.mini-quiz')?.dataset.question===t.pair[0].id,'Open from register '+ref);
        }
        for (const k of all) expect(task(k).refs.some(([code])=>code===ref),ref+' '+k);
        total.clauses++;
        ids.add(selected);
      }
      for (const x of practice) {
        const row=sourceRow(x.ref);
        const select=row.querySelector('[aria-label="选取登记任务"]');
        expect(select?.value===standards[x.ref][4],'Default original '+x.ref);
        select.value=x.topic;
        expect(select.selectedOptions[0]?.textContent.includes('新编两题'),'Practice option '+x.topic);
        select.dispatchEvent(new Event('change',{bubbles:true}));
        row.querySelector('.source-actions .study-primary').click();
        expect(find('.mini-quiz')?.dataset.question===more[x.topic].pair[0].id,'Choose practice '+x.topic);
        for (const q of more[x.topic].pair) {
          visit({tab:'reference',subject,q:q.id});
          expect(find('.match-count')?.textContent==='1 条' &&
            find('.source-row small')?.textContent.includes(x.status),'Find question '+q.id);
          find('.source-actions .study-primary').click();
          expect(find('.mini-quiz')?.dataset.question===q.id &&
            find('.detail-rule')?.textContent.includes(x.rule),'Reverse lookup '+q.id);
        }
      }
      for (const x of rows.slice(previous.length)) {
        const t=task(x.topic);
        visit({tab:'catalog',subject,grade:t.grade,q:x.title});
        const card=[...document.querySelectorAll('.study-card')].find(el=>el.dataset.key===t.card);
        expect(card?.querySelector('.study-summary')?.textContent.includes(x.rule),'Search '+x.topic);
        card.querySelector('.open-card').click();
        const buttons=()=>{
          const group=find('[aria-label="卡内要点"]');
          const fold=group.closest('details');
          if (fold && !fold.open) fold.querySelector('summary').click();
          return [...group.querySelectorAll('button')];
        };
        const active=()=>buttons().find(b=>b.getAttribute('aria-pressed')==='true')?.textContent;
        expect(active()===x.title,'Open search hit '+x.topic);
        const other=buttons().find(b=>b.textContent!==x.title);
        if (other) {
          other.click();
          expect(active()===other.textContent,'Switch away '+x.topic);
          buttons().find(b=>b.textContent===x.title).click();
          expect(active()===x.title && find('.mini-quiz')?.dataset.question===t.pair[0].id &&
            find('.detail-rule')?.textContent.includes(x.rule),'Switch back '+x.topic);
        }
        total.searched++;
      }
      for (const [id,t] of Object.entries(tasks)) {
        const decision=layers.at(-1)?.data[name].review?.[id];
        const unmatched=decision && !decision.basic && !decision.transfer;
        expect(t.grade>=1 && t.grade<=9 && t.pair.length===2 &&
          (unmatched ? t.refs.length===0 && !t.ref : t.refs.length>0),id);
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
          const fresh=practice.find(x=>x.topic===id);
          const x=fresh || examples.get(id);
          expect(t.card && (!x.card || t.card===x.card) &&
             t.refs.some(([k,r])=>k===x.ref&&r===(fresh?'新编两题':'两题')) &&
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
  },{expected:details,additions,layers});
  assert.deepEqual(errors,[]);
  const changes=layers.flatMap(({data})=>Object.values(data));
  const lessons=changes.flatMap(d=>d.lessons);
  const practice=changes.flatMap(d=>d.practice);
  assert.equal(counts.tasks,3699);
  assert.equal(counts.extra,17+practice.length);
  assert.equal(counts.clauses,561);
  assert.equal(counts.practice,practice.length);
  assert.equal(counts.searched,lessons.length+practice.length);
  assert.equal(counts.details,r843 ? 386+counts.searched : Object.values(details).flat().length);
  if (r843) {
    assert.equal(counts.extraDetails,15+lessons.filter(x=>x.topic.includes('@')).length);
    assert.equal(counts.questions,2*(counts.details+3));
  }
  console.log(layers.at(-1)?.version.toUpperCase() || (r843?'R843':'R841'),url.protocol,counts);
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try { await check(browser); }
  finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
