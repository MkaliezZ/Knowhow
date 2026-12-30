// node tests/check_r859_ui.cjs <offline index.html or local service URL> [screenshot directory]
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=/^https?:/.test(process.argv[2])?new URL(process.argv[2]):pathToFileURL(process.argv[2]);

async function run(browser,width){
  const capture=width>1000&&process.argv[3],narrow=width<600;
  const p=await browser.newPage({offline:url.protocol==='file:',hasTouch:narrow,isMobile:narrow,
    reducedMotion:'reduce',viewport:{width,height:980},deviceScaleFactor:capture?1.5:1});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&m.text().includes('<'))errors.push(m.text().slice(0,180))});
  p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==url.origin)errors.push(r.url())});
  p.setDefaultTimeout(45000);
  await p.goto(url.href,{timeout:90000});
  assert.deepEqual(errors,[]);
  const find=s=>p.locator(s);
  const open=async(course,example='')=>p.evaluate(([course,example])=>{
    history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step:0}));
    dispatchEvent(new PopStateEvent('popstate'));
  },[course,example]);
  async function shot(selector,name){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflows');
    if(capture){
      await p.mouse.move(1,1);await p.evaluate(()=>document.activeElement.blur());
      await find(selector).first().screenshot({animations:'disabled',path:path.join(capture,name+'.png')});
    }
  }
  const visit=async id=>{
    const card=await p.evaluate(id=>{
      for(const d of [...studyData,...humanities,...extendedCourses]){
        const item=d.tasks[id]||d.more[id];
        if(item)return item.card||d.subject+'/资料/'+id;
      }
      throw Error('Unknown lesson '+id);
    },id);
    await open(card,id);
  };
  const lab='.lesson-rule > .topic-lab',active=find(lab).first(),stage=active.locator('.project-stage');
  const push=async name=>{
    const option=active.getByRole('button',{name,exact:true});
    if(narrow)await option.tap();else await option.click();
  };
  const change=async(n,k=0)=>active.locator('input').nth(k).evaluate((bar,value)=>{
    bar.value=value;bar.dispatchEvent(new Event('input',{bubbles:true}));
  },n);
  const check=async()=>active.locator('.project-check').click();
  await visit('english.starting-line-g2l-check-short-and-long-clock-hands-before-the-english-reply');
  const six=stage.locator('[data-tap="0"][data-value="114"]');
  if(narrow)await six.tap();else await six.click();
  assert.match(await stage.textContent(),/half past nine/);
  await shot(lab,'read-clock');
  await visit('english.beijing-four-lower-read-a-holiday-on-the-first-monday-of-a-month');await shot(lab,'first-monday');
  await visit('english.weekend-suggest-common-time-window');await change(11);await shot(lab,'free-slot');
  await visit('english.jieli4-school-track-a-front-behind-seat-relation-with-a-fixed-facing-arrow');await push('下边');await shot(lab,'class-seats');
  await visit('math.supply-missing-corner-in-geometric-completion');await change(4);await push('补齐');await shot(lab,'complete-square');
  await visit('math.solve-a-shifted-square-equation-by-taking-both-real-square-roots');await change(-1);await check();await shot(lab,'both-roots');
  await visit('math.bnu-four-lower-both-sides');await change(14);await shot(lab,'equal-pans');
  await visit('math.recognize-a-quadratic-equation-after-collecting-terms');
  const q=find('.mini-quiz');
  assert.match(await q.getAttribute('data-question'),/after-collecting-terms.q1$/);
  await q.locator('.option-row').filter({hasText:'4x²−3x=7'}).first().click();
  await q.locator('.study-primary').click();
  assert.match(await q.locator('.result').innerText(),/两边的平方项相消/);
  await visit('arts.name-instrument-families-from-how-sounds-are-made');await shot(lab,'instrument-parts');
  await visit('arts.read-form-and-use-in-buildings-from-different-communities');await shot(lab,'colonnade');
  await visit('arts.compare-script-forms-with-a-shared-character');await shot(lab,'brush-strokes');
  await visit('practice.r859.003');await change(35);await check();await shot(lab,'penguin');
  await visit('practice.r859.017');await change(45,1);await shot(lab,'petal-loop');
  await visit('practice.r859.030');await check();await shot(lab,'turning-wheels');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of learnTopics){
      const id=learn859Key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .learn859'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {arts:Object.keys(artsMoreLabs).length,math:Object.keys(algebraLabs).length,english:Object.keys(timetableLabs).length,newLessons:learnTopics.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R859',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
