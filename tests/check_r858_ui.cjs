// node tests/check_r858_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.infer-where-immersion-ends-from-a-buoyancy-rise-and-plateau');
  const marker=stage.locator('[data-control="0"]');
  await marker.scrollIntoViewIfNeeded();
  const bounds=await marker.boundingBox(),x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2;
  const dy=(await stage.boundingBox()).width*36/360;
  assert.match(await stage.textContent(),/浮力 3 N/);
  if(narrow){
    const cdp=await p.context().newCDPSession(p);
    for(const [type,delta] of [['touchStart',0],['touchMove',dy],['touchEnd',dy]])
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+delta}]});
    await cdp.detach();
  }else{
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+dy,{steps:5});await p.mouse.up();
  }
  assert.equal(await active.locator('input').first().inputValue(),'6');
  assert.match(await stage.textContent(),/浮力 4 N/);await shot(lab,'buoyancy-plot');
  await change(2);assert.match(await stage.textContent(),/浮力 2 N/);
  await visit('physics.apply-average-density-to-a-sealed-floating-structure-and-ballast');await change(3);await shot(lab,'ballast');
  await change(7);assert.match(await stage.textContent(),/下沉/);
  await visit('physics.suke8-lower-twin');await push('1.2');await shot(lab,'ball-waterline');
  await visit('physics.lever-perpendicular-arm');await change(4);assert.match(await stage.textContent(),/平衡/);await shot(lab,'fulcrum');
  await visit('physics.suke9-upper-pull-angle');await change(30);await check();await shot(lab,'moment-arm');
  await visit('physics.compare-liquid-head-with-a-fixed-side-outlet-and-landing-height');await change(5);await shot(lab,'water-jet');
  await visit('physics.suke8-lower-utube');await change(6);await shot(lab,'liquid-probe');
  await visit('physics.suke8-lower-sand');await push('加宽');await shot(lab,'footprint');
  await visit('it.infer-a-height-from-a-fixed-range-reference');await change(40);await shot(lab,'range-sensor');
  await visit('it.build-a-token-vocabulary-by-merging-frequent-neighbors');await change(1);await shot(lab,'token-merge');
  await visit('it.compare-candidate-tree-splits-on-labeled-training-cases');await push('看颜色');await shot(lab,'split-rule');
  await visit('pe.medicine-ball-level-3-officiating');await push('滚动停止');await check();await shot(lab,'first-contact');
  await visit('labor.r858.008');await push('居中');await shot(lab,'fabric-band');
  await visit('labor.r858.010');await shot(lab,'embroidery');
  await visit('labor.r858.018');await change(9);await shot(lab,'curtain-control');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of expandTopics){
      const id=expand858Key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .expand858'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {it:Object.keys(itPlusLabs).length,sport:Object.keys(sportMoreLabs).length,physics:Object.keys(mechanicsLabs).length,newLessons:expandTopics.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R858',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
