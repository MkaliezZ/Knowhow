// node tests/check_r855_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  p.setDefaultTimeout(15000);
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
  await visit('english.progressive-in-progress');
  await push('They');await change(1);assert.match(await stage.innerText(),/bikes?|ride/);
  await change(2);await change(5,1);
  assert.match(await stage.textContent(),/They are playing football now/);
  await push('提问');assert.match(await stage.textContent(),/Are they playing football now/);
  await shot(lab,'english-film');
  await visit('english.irregular-verb-forms-in-three-positions');
  await push('截至现在');await push('driven');await check();
  assert.match(await active.locator('.topic-result').innerText(),/Mia has driven a van/);
  await shot(lab,'verb-rail');
  await visit('english.ask-and-confirm-which-action-is-happening-now');
  await stage.locator('[data-tap="2"]').click();await check();
  assert.match(await stage.textContent(),/No, they aren’t/);
  await shot(lab,'photo-quiz');
  await visit('science.r855.010');
  await push('远处花丛');await change(85);
  await shot(lab,'bee-dance');
  await visit('science.r855.008');
  await change(6);await shot(lab,'ants');
  await visit('science.r855.003');await check();await shot(lab,'mimicry');
  await visit('math.maximize-a-fixed-goal-angle-on-a-parallel-line-by-a-tangent-reference-circle');
  await change(2);await check();
  assert.match(await active.innerText(),/90/);
  await shot(lab,'tangent-shot');
  await visit('math.fraction-unit');
  await push('右移');await check();
  await shot(lab,'equal-areas');
  await visit('math.subdivide-for-sharing');await change(3);await check();await shot(lab,'ribbon');
  await visit('math.hidden-extra-cube');await push('前堆顶');await check();await shot(lab,'hidden-block');
  await visit('math.pep5a-view-footprint');await change(3);await check();await shot(lab,'stack-table');
  await visit('science.r855.020');await change(4,1);await change(2);await check();await shot(lab,'flowering');
  await visit('english.comparison-as-as-matched-criterion');await change(1,1);await check();
  assert.match(await stage.textContent(),/not as tall as/);await shot(lab,'comparison');
  await visit('english.pep-seven-lower-distinct-past-ending');
  await active.locator('.project-choices').nth(1).getByRole('button').last().click();
  await check();assert.match(await stage.textContent(),/studied/);
  await shot(lab,'past-ending');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    const d=studyData.find(d=>d.name==='science');
    for(const [n] of deepTopics){
      const id='science.r855.'+String(n).padStart(3,'0'),t=d.more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .deep855'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {english:Object.keys(englishPlusLabs).length,primary:Object.keys(mathPlusLabs).length,geometry:Object.keys(geometryLabs).length,science:deepTopics.length,graded};
  });
  assert.equal(verified.graded,verified.science*2);
  assert.deepEqual(errors,[]);
  console.log('R855',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
